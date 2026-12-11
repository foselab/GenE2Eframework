from codebleu import calc_codebleu
from nltk.translate.bleu_score import SmoothingFunction, sentence_bleu
from rouge_score import rouge_scorer

SMOOTHING = SmoothingFunction().method4
ROUGE = rouge_scorer.RougeScorer(["rouge1", "rouge2", "rougeL"], use_stemmer=True)
CODEBLEU_WEIGHTS = (0.25, 0.25, 0.25, 0.25)


def bleu(reference, candidate):
    reference_tokens = reference.lower().split()
    candidate_tokens = candidate.lower().split()

    if not candidate_tokens:
        return 0.0

    return float(sentence_bleu([reference_tokens], candidate_tokens, smoothing_function=SMOOTHING))


def codebleu(reference, candidate):
    if not candidate.strip():
        return {
            "codebleu": 0.0,
            "ngram_match_score": 0.0,
            "weighted_ngram_match_score": 0.0,
            "syntax_match_score": 0.0,
            "dataflow_match_score": 0.0,
        }

    result = calc_codebleu(
        [reference],
        [candidate],
        lang="javascript",
        weights=CODEBLEU_WEIGHTS,
        tokenizer=None,
    )

    return {
        "codebleu": float(result["codebleu"]),
        "ngram_match_score": float(result["ngram_match_score"]),
        "weighted_ngram_match_score": float(result["weighted_ngram_match_score"]),
        "syntax_match_score": float(result["syntax_match_score"]),
        "dataflow_match_score": float(result["dataflow_match_score"]),
    }


def rouge(reference, candidate):
    if not candidate.strip():
        return {"rouge1": 0.0, "rouge2": 0.0, "rougeL": 0.0}

    scores = ROUGE.score(reference, candidate)

    return {
        "rouge1": float(scores["rouge1"].fmeasure),
        "rouge2": float(scores["rouge2"].fmeasure),
        "rougeL": float(scores["rougeL"].fmeasure),
    }


def compute_all(reference, candidate):
    metrics = {"bleu": bleu(reference, candidate)}
    metrics.update(codebleu(reference, candidate))
    metrics.update(rouge(reference, candidate))
    return metrics
