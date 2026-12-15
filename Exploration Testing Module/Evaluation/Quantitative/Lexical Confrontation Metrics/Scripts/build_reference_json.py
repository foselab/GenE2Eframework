"""Build the EQ2 reference test cases (Baseline JSON) verbatim from the official baseline spreadsheets.

Each official baseline test case is a spreadsheet (`BLEU ROGUE and Static Cosine Similarity/Baseline/<id>/*.xlsx`,
template "MODELLO DI TEST CASE PER TEST DI AUTOMAZIONE") with the test case title, identifier and priority, the use
case identifier, the pre- and postconditions, and the steps with their expected results. This script copies these
fields, without any change, into the JSON format used by the metric scripts.

It was used to rebuild the references UC24_TC1 and UC26_TC1, which had been written by hand:
* UC26_TC1 described a different scenario ("Gestione e visualizzazione dati enti") instead of the official test case
  "Analisi consumo comune per POD" of use case UC2.6;
* UC24_TC1 contained steps that are not in the official baseline, which does not specify the steps of this test case
  (the rebuilt reference has no steps, and its comparison covers the title and the conditions only).

Usage (from this folder):  python build_reference_json.py [UC24_TC1 UC26_TC1 ...]
The JSON files are written to both `Baseline JSON` folders (lexical metrics and embedding cosine).
Requirements: pandas, openpyxl.
"""
import json
import sys
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
SHEETS_DIR = ROOT / 'BLEU ROGUE and Static Cosine Similarity' / 'Baseline'
JSON_DIRS = [ROOT / 'BLEU ROGUE and Static Cosine Similarity' / 'Baseline JSON',
             ROOT / 'Cosine Similarity with Embedding' / 'Baseline JSON']


def text(value):
    return '' if pd.isna(value) else str(value).strip()


def read_sheet(path):
    df = pd.read_excel(path, header=None)

    def below(label, offset=0):
        """Cell below the header cell `label`, shifted right by `offset` columns."""
        for r in range(df.shape[0]):
            for c in range(df.shape[1]):
                if text(df.iat[r, c]) == label:
                    return text(df.iat[r + 1, c + offset])
        raise ValueError(f'{label} not found in {path}')

    steps = []
    for r in range(df.shape[0]):
        step_id = text(df.iat[r, 1])
        if step_id.startswith('UC') and '_ID' in step_id:   # e.g. UC026_TC001_ID001
            steps.append({'step': text(df.iat[r, 2]), 'expected': text(df.iat[r, 3])})
    return {'test_case_id': below('TEST CASE', 1), 'title': below('TEST CASE'),
            'preconditions': below('PRECONDIZIONI'), 'postconditions': below('PRECONDIZIONI', 1),
            'test_steps': steps, 'test_type': '', 'priority': below('TEST CASE', 3),
            'use_case_id': below('USE CASE ID')}


def main():
    for name in sys.argv[1:] or ['UC24_TC1', 'UC26_TC1']:
        sheet = next((SHEETS_DIR / name).glob('*.xlsx'))
        test_case = read_sheet(sheet)
        for out_dir in JSON_DIRS:
            (out_dir / f'{name}.json').write_text(json.dumps([test_case], ensure_ascii=False, indent=2) + '\n',
                                                  encoding='utf-8')
        print(f'{name}: {sheet.name} -> {test_case["title"]} ({len(test_case["test_steps"])} steps)')


if __name__ == '__main__':
    main()
