import statistics
import sys
from pathlib import Path

from transformers import AutoTokenizer

from corpus import iter_generated, load_baseline
from preprocess import preprocess

MODEL_PATH = r"C:\Models\Qwen3-Embedding-4B"


def main():
    tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)
    lengths = []

    for text in load_baseline().values():
        lengths.append(len(tokenizer(preprocess(text), add_special_tokens=False)["input_ids"]))

    for _, _, _, _, _, text in iter_generated():
        lengths.append(len(tokenizer(preprocess(text), add_special_tokens=False)["input_ids"]))

    lengths.sort()
    total = len(lengths)

    def percentile(p):
        return lengths[min(total - 1, int(total * p / 100))]

    print(f"texts: {total}")
    print(f"min: {lengths[0]}")
    print(f"p50: {percentile(50)}")
    print(f"p90: {percentile(90)}")
    print(f"p95: {percentile(95)}")
    print(f"p99: {percentile(99)}")
    print(f"max: {lengths[-1]}")
    print(f"mean: {statistics.mean(lengths):.1f}")

    for limit in (2048, 4096, 8192, 16384, 32768):
        over = sum(1 for value in lengths if value > limit)
        print(f"above {limit}: {over} ({over / total * 100:.1f}%)")

    return 0


if __name__ == "__main__":
    sys.exit(main())
