"""EQ2 similarity metrics recomputed with corrected baseline/generated pairs.

The original scripts paired some reference test cases with the wrong generated test case:

* `comprehensive_metrics_calculator.py` (BLEU and ROUGE) reads only `*.json` files, so the six malformed outputs
  saved as `*.txt` are skipped; its fallback then takes the first file whose name contains a digit of the use case
  (e.g., baseline UC1_TC2 compared with generated UC2.6_TC1), and its loose name match pairs baseline UC34_TC1 with
  generated UC3.4.1_TC1 in all nine runs. Overall, 11 of its 104 comparisons pair different test cases, and four
  comparisons are missing.
* `cosine_similarity.py` (embedding cosine) also reads the `*.txt` files, but takes the first test case of the
  (malformed) suite, which is not the reference test case for UC1_TC2 (rounds 2 and 3, few-shot) and UC3.4.2_TC2
  (round 3, few-shot).

This script pairs every reference test case `UC<xy>_TC<n>` with the generated test case `UC<x.y>_TC<n>` of each
strategy and round (9 runs x 12 reference test cases = 108 comparisons). For the `*.txt` files, the test case with
the expected identifier is extracted from the malformed suite. The metrics are computed exactly as in the original
scripts (same text extraction, preprocessing, BLEU smoothing, ROUGE stemming, embedding model and text template),
so that the values of the pairs that were already correct are unchanged.

The references UC24_TC1 and UC26_TC1 are the official baseline test cases, rebuilt verbatim from the baseline
spreadsheets by `build_reference_json.py` (the previous versions had been written by hand; see that script).

Usage (from this folder):  python eq2_metrics_fixed_pairs.py [--no-embedding]
Requirements: nltk, rouge-score, pandas (and sentence-transformers for the embedding cosine).
Output: ../Results (fixed pairs)/eq2_pairs.csv (one row per comparison) and eq2_summary_by_strategy.csv.
"""
import argparse
import json
import re
from pathlib import Path

import pandas as pd
from nltk.translate.bleu_score import SmoothingFunction, sentence_bleu
from rouge_score import rouge_scorer

ROOT = Path(__file__).resolve().parent.parent
LEXICAL_DIR = ROOT / 'BLEU ROGUE and Static Cosine Similarity'
EMBEDDING_DIR = ROOT / 'Cosine Similarity with Embedding'
BASELINE_DIR = LEXICAL_DIR / 'Baseline JSON'
GENERATED_DIR = LEXICAL_DIR / 'Generated'   # identical to EMBEDDING_DIR / 'Generated'
OUT_DIR = ROOT / 'Results (fixed pairs)'
RUNS = [f'R{r} {s}' for r in (1, 2, 3) for s in ('Zero Shot', 'One Shot', 'Few Shot')]
EMBEDDING_MODEL = 'sentence-transformers/paraphrase-multilingual-mpnet-base-v2'


# ---- pairing ----------------------------------------------------------------------------------------------
def expected_id(baseline_stem):
    """UC321_TC1 -> UC3.2.1_TC1, UC1_TC2 -> UC1_TC2 (identifier of the generated test case)."""
    uc, tc = baseline_stem.split('_')
    return 'UC' + '.'.join(uc[2:]) + '_' + tc


def json_objects(text):
    """Top-level JSON objects of a (possibly malformed) array, by brace matching outside strings."""
    objects, depth, start, in_string, escape = [], 0, None, False, False
    for i, ch in enumerate(text):
        if escape:
            escape = False
            continue
        if ch == '\\':
            escape = True
            continue
        if ch == '"':
            in_string = not in_string
            continue
        if in_string:
            continue
        if ch == '{':
            if depth == 0:
                start = i
            depth += 1
        elif ch == '}' and depth > 0:
            depth -= 1
            if depth == 0:
                try:
                    objects.append(json.loads(text[start:i + 1]))
                except json.JSONDecodeError:
                    pass
    return objects


def load_generated(run, baseline_stem):
    """Generated test case paired with a reference test case in a run, or None (with the file name)."""
    for ext in ('.json', '.txt'):
        path = GENERATED_DIR / run / f'{baseline_stem}{ext}'
        if path.exists():
            wanted = expected_id(baseline_stem)
            for obj in json_objects(path.read_text(encoding='utf-8')):
                if obj.get('test_case_id') == wanted:
                    return obj, path.name
            return None, path.name
    return None, None


# ---- metrics (copied from comprehensive_metrics_calculator.py and cosine_similarity.py) --------------------
def extract_text_content(test_case):
    parts = [str(test_case[f]) for f in ('title', 'preconditions', 'postconditions') if test_case.get(f)]
    for step in test_case.get('test_steps') or []:
        if isinstance(step, dict):
            parts += [str(step[k]) for k in ('step', 'expected') if step.get(k)]
    return ' '.join(parts)


def preprocess_text(text):
    text = re.sub(r'\s+', ' ', str(text).lower().strip())
    return re.sub(r'[^\w\sàáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿ]', ' ', text)


SMOOTHING = SmoothingFunction().method1
ROUGE = rouge_scorer.RougeScorer(['rouge1', 'rouge2', 'rougeL'], use_stemmer=True)


def lexical_metrics(reference, hypothesis):
    ref, hyp = preprocess_text(extract_text_content(reference)), preprocess_text(extract_text_content(hypothesis))
    scores = ROUGE.score(ref, hyp)
    return {'bleu': sentence_bleu([ref.split()], hyp.split(), smoothing_function=SMOOTHING),
            'rouge1': scores['rouge1'].fmeasure, 'rouge2': scores['rouge2'].fmeasure,
            'rougeL': scores['rougeL'].fmeasure}


def test_case_to_text(tc):
    parts = []
    for key, label in (('title', 'Title'), ('preconditions', 'Preconditions'), ('postconditions', 'Postconditions')):
        if key in tc:
            parts.append(f'{label}: {tc[key]}')
    if 'test_steps' in tc:
        steps = 'Test steps: '
        for i, step in enumerate(tc['test_steps'], 1):
            steps += f"{i}. {step.get('step', '')} -> {step.get('expected', '')}; "
        parts.append(steps)
    for key, label in (('test_type', 'Type'), ('priority', 'Priority')):
        if key in tc:
            parts.append(f'{label}: {tc[key]}')
    return ' '.join(parts)


# ---- main -------------------------------------------------------------------------------------------------
def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--no-embedding', action='store_true', help='skip the embedding cosine')
    args = parser.parse_args()
    model = None
    if not args.no_embedding:
        from sentence_transformers import SentenceTransformer
        model = SentenceTransformer(EMBEDDING_MODEL)

    rows = []
    for baseline_file in sorted(BASELINE_DIR.glob('*.json')):
        stem = baseline_file.stem
        reference = json.loads(baseline_file.read_text(encoding='utf-8'))[0]
        for run in RUNS:
            generated, file_name = load_generated(run, stem)
            if generated is None:
                print(f'WARNING: {expected_id(stem)} not found in {run}/{file_name}')
                continue
            row = {'baseline_file': baseline_file.name, 'run': run, 'round': run.split()[0],
                   'strategy': ' '.join(run.split()[1:]), 'generated_file': file_name,
                   'baseline_test_id': reference.get('test_case_id'), 'generated_test_id': generated['test_case_id']}
            row.update(lexical_metrics(reference, generated))
            if model is not None:
                emb = model.encode([test_case_to_text(reference), test_case_to_text(generated)], convert_to_numpy=True)
                row['cosine_embedding'] = float(emb[0] @ emb[1] / ((emb[0] @ emb[0]) ** 0.5 * (emb[1] @ emb[1]) ** 0.5))
            rows.append(row)

    df = pd.DataFrame(rows)
    OUT_DIR.mkdir(exist_ok=True)
    df.to_csv(OUT_DIR / 'eq2_pairs.csv', index=False)
    metrics = [c for c in ('bleu', 'rouge1', 'rouge2', 'rougeL', 'cosine_embedding') if c in df]
    summary = df.groupby('strategy')[metrics].agg(['mean', 'std', 'count']).round(4)
    summary.to_csv(OUT_DIR / 'eq2_summary_by_strategy.csv')
    print(f'{len(df)} comparisons ({df.groupby("strategy").size().to_dict()})')
    print(df.groupby('strategy')[metrics].mean().round(3).to_string())


if __name__ == '__main__':
    main()
