import os
import subprocess
import sys

if os.environ.get("PYTHONHASHSEED") != "0":
    environment = dict(os.environ, PYTHONHASHSEED="0")
    sys.exit(subprocess.call([sys.executable, *sys.argv], env=environment))

import json
import random
from pathlib import Path

import openpyxl

from metrics import compute_all
from preprocess import preprocess

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / "metrics-cache.jsonl"
BASELINE = ROOT / "baseline"
OUTPUT = ROOT / "output"
WORKBOOKS = (
    ROOT / "generazioni-single-7-12.xlsx",
    ROOT / "generazioni-batch-essentials-7-12.xlsx",
)
METRIC_COLUMNS = [
    "bleu",
    "codebleu",
    "codebleu_ngram",
    "codebleu_weighted_ngram",
    "codebleu_syntax",
    "codebleu_dataflow",
    "rouge1",
    "rouge2",
    "rougeL",
    "cosine_similarity",
    "metrics_status",
]


def test_key(path):
    return path.name.replace(".spec.js", "").replace(".functions.js", "")


def read_pair(folder, key):
    functions = folder / f"{key}.functions.js"
    spec = folder / f"{key}.spec.js"

    if not functions.is_file() or not spec.is_file():
        return None

    return functions.read_text(encoding="utf-8") + "\n\n" + spec.read_text(encoding="utf-8")


def main():
    problems = []
    records = [json.loads(line) for line in CACHE.read_text(encoding="utf-8").splitlines() if line.strip()]
    keys = [(r["model"], r["processing"], r["configuration"], r["test_case"]) for r in records]

    print(f"Records: {len(records)}")
    print(f"Duplicates: {len(keys) - len(set(keys))}")

    if len(keys) != len(set(keys)):
        problems.append("duplicate keys")

    ok = [r for r in records if r["status"] == "ok"]
    missing = [r for r in records if r["status"] == "missing_generated"]
    errors = [r for r in records if r["status"] not in ("ok", "missing_generated")]
    print(f"ok: {len(ok)}  missing_generated: {len(missing)}  other: {len(errors)}")

    if errors:
        problems.append(f"{len(errors)} records with unexpected status")

    checked = 0

    for record in ok:
        for name in ("bleu", "codebleu", "rouge1", "rouge2", "rougeL"):
            value = record.get(name)

            if value is None or not (0.0 <= value <= 1.0) or value != value:
                problems.append(f"{record['model']}/{record['configuration']}/{record['test_case']}: {name}={value}")
                break
        checked += 1

    print(f"Out-of-range values: {len([p for p in problems if ': ' in p and '=' in p])}")

    random.seed(7)

    for record in random.sample(ok, min(3, len(ok))):
        baseline_file = next(BASELINE.rglob(f"{record['test_case']}.spec.js"))
        generated_dir = next(
            (OUTPUT / record["processing"] / record["configuration"] / record["model"]).rglob(
                f"{record['test_case']}.spec.js"
            )
        ).parent
        baseline_key = test_key(baseline_file)
        reference = preprocess(read_pair(baseline_file.parent, baseline_key))
        candidate = preprocess(read_pair(generated_dir, record["test_case"]))
        recomputed = compute_all(reference, candidate)

        for name in ("bleu", "codebleu", "rouge1", "rouge2", "rougeL"):
            if abs(recomputed[name] - record[name]) > 1e-9:
                problems.append(
                    f"recomputed value differs for {record['model']}/{record['configuration']}/{record['test_case']} {name}"
                )

    print("Recomputation: 3 sample pairs")

    for path in WORKBOOKS:
        if not path.is_file():
            problems.append(f"missing workbook: {path.name}")
            continue

        workbook = openpyxl.load_workbook(path)
        worksheet = workbook["Results"]
        headers = {cell.value: cell.column for cell in worksheet[1] if cell.value is not None}
        missing_columns = [name for name in METRIC_COLUMNS if name not in headers]

        if missing_columns:
            problems.append(f"{path.name}: missing columns {missing_columns}")

        valued = sum(1 for row in range(2, worksheet.max_row + 1) if worksheet.cell(row=row, column=headers.get("metrics_status", 1)).value == "ok")
        cosine_filled = 0
        cosine_missing = 0
        cosine_bad = 0
        stale = 0

        for row in range(2, worksheet.max_row + 1):
            status = worksheet.cell(row=row, column=headers["metrics_status"]).value
            cosine = worksheet.cell(row=row, column=headers["cosine_similarity"]).value

            if status == "ok":
                if cosine is None:
                    cosine_missing += 1
                elif not (-1.0 <= cosine <= 1.0):
                    cosine_bad += 1
                else:
                    cosine_filled += 1
            else:
                if cosine is not None:
                    cosine_bad += 1
                for name in ("bleu", "codebleu", "rouge1", "rouge2", "rougeL"):
                    if worksheet.cell(row=row, column=headers[name]).value is not None:
                        stale += 1

        print(f"{path.name}: rows={worksheet.max_row - 1} metrics_ok={valued} cosine={cosine_filled} cosine_missing={cosine_missing} stale_values={stale}")

        if stale:
            problems.append(f"{path.name}: {stale} metric values on uncomputed rows")

        if cosine_bad:
            problems.append(f"{path.name}: {cosine_bad} cosine values out of range or on uncomputed rows")

        if cosine_missing:
            problems.append(f"{path.name}: {cosine_missing} rows without cosine")

    if problems:
        print("PROBLEMS:")
        for problem in problems:
            print(f"  - {problem}")
        return 1

    print("Verification completed without problems")
    return 0


if __name__ == "__main__":
    sys.exit(main())
