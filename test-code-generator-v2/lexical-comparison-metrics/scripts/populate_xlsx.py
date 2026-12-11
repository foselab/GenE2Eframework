import argparse
import json
import shutil
import statistics
from collections import defaultdict
from copy import copy
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / "metrics-cache.jsonl"
COSINE_CACHE = ROOT / "cosine-cache.jsonl"
WORKBOOKS = (
    ROOT / "generazioni-single-7-12.xlsx",
    ROOT / "generazioni-batch-essentials-7-12.xlsx",
)
RESULT_COLUMNS = [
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
SUMMARY_METRICS = ["bleu", "codebleu", "rouge1", "rouge2", "rougeL"]
PROCESSING_MAP = {"batch": "batch-essentials", "batch-essentials": "batch-essentials", "single": "single"}


def load_cache(path):
    cache = {}

    with path.open(encoding="utf-8") as handle:
        for line in handle:
            if not line.strip():
                continue
            record = json.loads(line)
            key = (
                record["model"],
                record["processing"],
                record["configuration"],
                record["test_case"],
            )
            cache[key] = record

    return cache


def load_cosine(path):
    if not path.is_file():
        return {}

    return load_cache(path)


def backup(path):
    backup_path = path.with_suffix(".original.xlsx")

    if not backup_path.exists():
        shutil.copy2(path, backup_path)
        print(f"Backup: {backup_path.name}")


def header_map(worksheet):
    return {cell.value: cell.column for cell in worksheet[1] if cell.value is not None}


def ensure_columns(worksheet, headers):
    style_source = worksheet.cell(row=1, column=worksheet.max_column)

    for name in RESULT_COLUMNS:
        if name in headers:
            continue

        column = worksheet.max_column + 1
        cell = worksheet.cell(row=1, column=column, value=name)
        cell.font = copy(style_source.font)
        cell.fill = copy(style_source.fill)
        cell.border = copy(style_source.border)
        cell.alignment = copy(style_source.alignment)
        headers[name] = column

    return headers


def write_results(workbook, cache, cosine):
    worksheet = workbook["Results"]
    headers = ensure_columns(worksheet, header_map(worksheet))
    filled = 0
    not_found = 0
    present = set()

    for row in range(2, worksheet.max_row + 1):
        test_case = worksheet.cell(row=row, column=headers["Test_Case"]).value

        if not test_case:
            continue

        model = worksheet.cell(row=row, column=headers["model"]).value
        processing_raw = worksheet.cell(row=row, column=headers["processing"]).value
        processing = PROCESSING_MAP.get(processing_raw, processing_raw)
        configuration = worksheet.cell(row=row, column=headers["configuration"]).value
        key = (model, processing, configuration, test_case)
        record = cache.get(key)
        cosine_record = cosine.get(key)
        present.add((model, processing, configuration))

        if record is None:
            not_found += 1
            for name in RESULT_COLUMNS:
                if name == "metrics_status":
                    continue
                worksheet.cell(row=row, column=headers[name]).value = None
            worksheet.cell(row=row, column=headers["metrics_status"], value="not_computed")
            continue

        for name in RESULT_COLUMNS:
            if name in ("cosine_similarity", "metrics_status"):
                continue
            value = record.get(name)
            worksheet.cell(row=row, column=headers[name], value=value)

        cosine_value = cosine_record.get("cosine") if cosine_record else None
        worksheet.cell(row=row, column=headers["cosine_similarity"]).value = cosine_value
        worksheet.cell(row=row, column=headers["metrics_status"], value=record.get("status"))
        filled += 1

    return filled, not_found, present


def write_summary(workbook, cache, processing, present, cosine):
    if "Metrics" in workbook.sheetnames:
        del workbook["Metrics"]

    worksheet = workbook.create_sheet("Metrics")
    header = ["model", "processing", "configuration", "test_cases"]

    for name in SUMMARY_METRICS:
        header.extend([f"{name}_mean", f"{name}_std"])

    header.extend(["cosine_mean", "cosine_std"])
    worksheet.append(header)

    groups = defaultdict(list)

    for record in cache.values():
        if record.get("status") != "ok":
            continue
        if record["processing"] != processing:
            continue
        key = (record["model"], record["processing"], record["configuration"])
        if key not in present:
            continue
        groups[key].append(record)

    cosines = defaultdict(list)

    for key, record in cosine.items():
        if record.get("status") != "ok" or "cosine" not in record:
            continue
        if key[1] != processing or key[:3] not in present:
            continue
        cosines[key[:3]].append(record["cosine"])

    for key in sorted(groups):
        records = groups[key]
        row = [key[0], key[1], key[2], len(records)]

        for name in SUMMARY_METRICS:
            values = [record[name] for record in records]
            row.append(round(statistics.mean(values), 6))
            row.append(round(statistics.stdev(values), 6) if len(values) > 1 else 0.0)

        values = cosines.get(key, [])
        row.append(round(statistics.mean(values), 6) if values else None)
        row.append(round(statistics.stdev(values), 6) if len(values) > 1 else (0.0 if values else None))

        worksheet.append(row)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--cache", type=Path, default=CACHE)
    args = parser.parse_args()

    cache = load_cache(args.cache)
    cosine = load_cosine(COSINE_CACHE)
    print(f"Cache: {len(cache)} records | cosine: {len(cosine)} records")

    for path in WORKBOOKS:
        if not path.is_file():
            print(f"Skipped, does not exist: {path.name}")
            continue

        backup(path)
        processing = "batch-essentials" if "batch" in path.name else "single"
        workbook = openpyxl.load_workbook(path)
        filled, not_found, present = write_results(workbook, cache, cosine)
        write_summary(workbook, cache, processing, present, cosine)
        workbook.save(path)
        print(f"{path.name}: filled rows={filled} unmatched={not_found}")


if __name__ == "__main__":
    main()
