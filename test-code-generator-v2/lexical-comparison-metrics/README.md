# Lexical comparison metrics

Comparison between the tests generated in `output/` and the golden tests in `baseline/`.

## Metrics

- `bleu`: NLTK `sentence_bleu`, `method4` smoothing, lowercase space-separated tokens.
- `codebleu`: `codebleu` library, `lang="javascript"`, four equal 0.25 weights, plus the four components.
- `rouge1`, `rouge2`, `rougeL`: `rouge_score` with stemmer, F-measure.
- `cosine_similarity`: column present but empty, to be computed later.

Comparison is performed on `functions.js` + `spec.js` concatenated after removing comments, imports and excess blank lines.

## Usage

Put the two .xlsx in `lexical-comparison-metrics` root.

```bash
python -m venv .venv
.venv/Scripts/python -m pip install "nltk==3.9.1" "codebleu==0.7.0" "tree-sitter-javascript==0.21" "rouge-score==0.1.2" openpyxl scikit-learn numpy

.venv/Scripts/python scripts/compute_metrics.py
.venv/Scripts/python scripts/populate_xlsx.py
.venv/Scripts/python scripts/verify_metrics.py
```

`compute_metrics.py` writes `metrics-cache.jsonl`. `populate_xlsx.py` opens both workbooks, creates the columns if missing, fills the rows that have a `(model, processing, configuration, Test_Case)` key in the cache and rebuilds the `Metrics` sheet. It is re-runnable: values are overwritten and columns are not duplicated.

On first run `populate_xlsx.py` creates a `*.original.xlsx` copy of each workbook.

## Repeatability

CodeBLEU computes the `dataflow` score by iterating over Python sets: without a fixed hash seed the value changes between processes. `compute_metrics.py` and `verify_metrics.py` restart themselves with `PYTHONHASHSEED=0`, so no manual export is needed.

## After completing the workbooks

When both xlsx files have all rows, just re-run:

```bash
.venv/Scripts/python scripts/populate_xlsx.py
.venv/Scripts/python scripts/verify_metrics.py
```

`metrics-cache.jsonl` is reused: if only workbook rows change, no recalculation is needed. If the generated tests change, run `compute_metrics.py` first.

## Cosine similarity

Model: install `Qwen3-Embedding-4B` in `C:\Models\Qwen3-Embedding-4B`, bfloat16 on CUDA, 2560 dimensions, last-token pooling and L2 normalization. `COSINE_MAX_LENGTH=2048`: the longest text in the corpus is 1002 tokens, so there is no truncation.

Run it with the system Python:

```bash
COSINE_MAX_LENGTH=2048 python3 scripts/compute_cosine.py
```

It writes `embedding-cache.npz` (810 vectors) and `cosine-cache.jsonl` (790 pairs, range 0.857–0.995, mean 0.950). `populate_xlsx.py` also reads this file and fills `cosine_similarity`, adding `cosine_mean` and `cosine_std` to the `Metrics` sheet.

## Structure

```
baseline/       19 use cases, 22 test cases
output/         output folder for which metrics are computed (for example, copy results7-12)
scripts/        preprocess, metrics, compute, populate, verify
```
