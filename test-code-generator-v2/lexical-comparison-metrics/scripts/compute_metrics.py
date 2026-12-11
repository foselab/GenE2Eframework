import os
import subprocess
import sys

if os.environ.get("PYTHONHASHSEED") != "0":
    environment = dict(os.environ, PYTHONHASHSEED="0")
    sys.exit(subprocess.call([sys.executable, *sys.argv], env=environment))

import argparse
import json
from pathlib import Path

from metrics import compute_all
from preprocess import preprocess

ROOT = Path(__file__).resolve().parents[1]
BASELINE = ROOT / "baseline"
OUTPUT = ROOT / "output"
CACHE = ROOT / "metrics-cache.jsonl"
PROCESSING = ("single", "batch-essentials")


def test_key(path):
    return path.name.replace(".spec.js", "").replace(".functions.js", "")


def read_pair(folder, key):
    functions = folder / f"{key}.functions.js"
    spec = folder / f"{key}.spec.js"

    if not functions.is_file() or not spec.is_file():
        return None

    return functions.read_text(encoding="utf-8") + "\n\n" + spec.read_text(encoding="utf-8")


def load_baseline():
    baseline = {}

    for spec in sorted(BASELINE.rglob("*.spec.js")):
        key = test_key(spec)
        content = read_pair(spec.parent, key)

        if content is None:
            raise RuntimeError(f"Incomplete baseline for {key}: {spec.parent}")

        baseline[key] = preprocess(content)

    return baseline


def cells():
    for processing in PROCESSING:
        base = OUTPUT / processing

        if not base.is_dir():
            continue

        for configuration in sorted(p for p in base.iterdir() if p.is_dir()):
            for model in sorted(p for p in configuration.iterdir() if p.is_dir()):
                yield processing, configuration.name, model.name, model


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--limit", type=int, default=None)
    parser.add_argument("--output", type=Path, default=CACHE)
    args = parser.parse_args()

    baseline = load_baseline()
    print(f"Baseline: {len(baseline)} test cases")

    records = []
    processed = 0

    for processing, configuration, model, folder in cells():
        folders = {test_key(path): path.parent for path in folder.rglob("*.spec.js")}
        keys = sorted(folders)
        missing = 0
        errors = 0

        for key in keys:
            if args.limit is not None and processed >= args.limit:
                break

            generated = read_pair(folders[key], key)
            record = {
                "model": model,
                "processing": processing,
                "configuration": configuration,
                "test_case": key,
            }

            if key not in baseline:
                record["status"] = "missing_baseline"
                records.append(record)
                processed += 1
                continue

            if generated is None:
                record["status"] = "missing_generated"
                records.append(record)
                missing += 1
                processed += 1
                continue

            try:
                values = compute_all(baseline[key], preprocess(generated))
                record["bleu"] = values["bleu"]
                record["codebleu"] = values["codebleu"]
                record["codebleu_ngram"] = values["ngram_match_score"]
                record["codebleu_weighted_ngram"] = values["weighted_ngram_match_score"]
                record["codebleu_syntax"] = values["syntax_match_score"]
                record["codebleu_dataflow"] = values["dataflow_match_score"]
                record["rouge1"] = values["rouge1"]
                record["rouge2"] = values["rouge2"]
                record["rougeL"] = values["rougeL"]
                record["status"] = "ok"
            except Exception as error:
                record["status"] = "error"
                record["error"] = f"{type(error).__name__}: {error}"
                errors += 1

            records.append(record)
            processed += 1

        print(f"{processing:17} {configuration:10} {model:24} test={len(keys):3} missing={missing} errors={errors}")

        if args.limit is not None and processed >= args.limit:
            break

    with args.output.open("w", encoding="utf-8") as handle:
        for record in records:
            handle.write(json.dumps(record, ensure_ascii=False) + "\n")

    ok = sum(1 for r in records if r["status"] == "ok")
    missing = sum(1 for r in records if r["status"] == "missing_generated")
    print(f"Wrote {len(records)} records: ok={ok} missing_generated={missing} other={len(records) - ok - missing}")
    print(f"Cache: {args.output}")

    if any(r["status"] == "error" for r in records):
        return 1

    return 0


if __name__ == "__main__":
    sys.exit(main())
