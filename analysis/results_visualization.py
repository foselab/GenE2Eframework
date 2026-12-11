# %% [markdown]
# # GenE2E (JSS) -- Results of the Test Code Generation Module
#
# Figures and tables for the evaluation of the Test Code Generation Module of GenE2E.
# Run it from the `analysis/` folder of the replication package (all paths are relative to it).
#
# * **Configuration** = model variant x processing mode (single / batch) x prompting (zero-, one-, few-shot).
#   The `-thinking` variants are the same model with the reasoning mode on (thinking ablation).
# * **Unit of analysis**: one generated test (configuration x test case); 22 test cases per configuration
#   (18 baseline test cases + the happy paths of 4 parent use cases).
#   Tests that were not generated or not executable count as failures (denominator = all test cases).
# * **Outcomes**: *executed* (not "Not executable" / not generated); *passed with parent fix*
#   ("Passed", including the children executed with a parent test corrected by hand);
#   *passed without human fix* ("Passed", and neither the test nor any of the parent tests it imports was corrected
#   by hand); *correct* (`correct_test` = yes: the expert judged the test correct, which includes the tests that
#   fail because of real defects or missing pieces of the portal, and excludes passing tests with missing or weak
#   assertions).
# * **Uncertainty**: 95% percentile bootstrap over test cases (the 22 test cases are resampled with the same
#   resamples for every configuration, N = 10,000, fixed seed); proportions are pooled over the rows of a group.
#   Times and tokens are summarised with median and interquartile range (IQR).
# * **Batch cost**: in batch mode one LLM call generates *all* test cases of a use case (not only those kept
#   for execution), and the rows of a use case repeat the values of the call. Per-test-case cost = cost of the
#   call / number of test cases generated in the call (from the input test cases in `TEST_CASES_DIR`).
#
# Inputs (`DATA_DIR`, see its `README.md`): the summary workbooks `generazioni-*.xlsx` (sheet `Results`: one row per
# configuration and test case, outcome in `passed`, expert judgement in `correct_test` and `note`, lexical metrics
# against the baseline; sheet `Summary`: summary per configuration), the metric reports
# `output/{processing}/{prompting}/{model}/{UC}/{UC}.xlsx` written by the orchestrator (one row per LLM call), the
# generated code in `output/` (imports between test cases = parent -> child dependencies), and the parent tests
# corrected by hand in `edited/{processing}/{prompting}/{model}/{UC}-edited/`.
# Energy per call = average power during the LLM call (`gpu_power_avg_w`, `cpu_power_avg_w`, sampled around the
# whole call) x duration of the call (`time_total`).
#
# Outputs (PDF figures sized for a 4.8 in text width + CSV tables) go to `analysis/plots/`.

# %%
import json
import re
from pathlib import Path

import matplotlib.pyplot as plt
import matplotlib.ticker as mtick
import numpy as np
import pandas as pd
from matplotlib.colors import LinearSegmentedColormap, to_rgba
from matplotlib.lines import Line2D
from matplotlib.patches import Patch
from scipy import stats

# ---- parameters -------------------------------------------------------------------------------------------
DATA_DIR = Path('data/results7-12')                                     # summary workbooks + output/ reports
TEST_CASES_DIR = Path('../test-code-generator-v2/input_files/test_cases')  # input test cases (batch sizes)
OUT_DIR = Path('plots')
OUT_DIR.mkdir(parents=True, exist_ok=True)

N_BOOT = 10_000
SEED = 42

MODEL_ORDER = ['llama3.3', 'qwen3-coder', 'qwen3.8', 'qwen3.8-thinking', 'muse-glimmer', 'muse-glimmer-thinking']
PROCESSING_ORDER = ['single', 'batch']
PROMPTING_ORDER = ['zero_shot', 'one_shot', 'few_shot']
SHOTS = {'zero_shot': 0, 'one_shot': 1, 'few_shot': 2}
CONFIG = ['model', 'processing', 'prompting']

pd.set_option('display.width', 200)
pd.set_option('display.max_columns', 40)

# %% [markdown]
# ## Loading
#
# `load_results` returns one long table with one row per configuration and test case:
#
# | column | meaning |
# |---|---|
# | `model`, `base_model`, `thinking`, `processing`, `prompting` | configuration |
# | `test_case`, `use_case` | test case id (e.g. `UC1_TC1`) and its use case (`UC1`, the id before the last `_TC`) |
# | `outcome` | raw outcome (`Passed`, `Failed`, `Not executable`, `Not generated` = no test generated) |
# | `correct`, `note` | expert judgement of the test (`correct_test` = yes) and reason when it is not correct |
# | `fix_fill` | human fix of parents: `parent_blocking` (failing parent corrected by hand), `child_fixed_pass` / `child_fixed_fail` (passing / failing test that imports a corrected parent), `none` |
# | `generated`, `executed`, `passed_fix`, `passed_raw` | outcomes (see the header) |
# | `formatting_error`, `human_fix` | formatting error of the response, human fix of the formatting (not recorded any more: False) |
# | `call_*` | metrics of the LLM call (shared by the rows of a use case in batch mode) |
# | `batch_size` | test cases generated by the call (1 in single mode) |
# | `tokens_prompt`, `tokens_response`, `time_generation`, `thinking_chars` | per test case (call / `batch_size`) |
# | `energy_gpu_j`, `energy_cpu_j`, `energy_j`, `energy_wh` | energy per test case (average power x call duration / `batch_size`) |
# | `bleu`, `codebleu`, `cosine` | similarity to the baseline test |
# | `compiled`, `executed_ok`, `browser` | optional, not available |

# %%
YES = {'yes', 'si', 'sì', 'true', '1', 'y'}
NOT_EXECUTED = {'Not executable', 'Not generated'}
# optional per-row columns: name in the input (lower case) -> name in the table
OPTIONAL = {
    'compiled': 'compiled', 'compilation_success': 'compiled',
    'executed_ok': 'executed_ok', 'execution_without_error': 'executed_ok',
    'bleu': 'bleu', 'bleu_score': 'bleu', 'codebleu': 'codebleu', 'code_bleu': 'codebleu',
    'cosine': 'cosine', 'cosine_similarity': 'cosine', 'browser': 'browser',
}
PER_CALL = ['n_tokens_prompt', 'n_tokens_response', 'time_total', 'time_load', 'time_generation', 'thinking_chars',
            'energy_gpu_j', 'energy_cpu_j']
IMPORT_RE = re.compile(r"from\s+['\"]\.\./([^/'\"]+)/([^/'\"]+)\.functions\.js['\"]")
CODE_DIR = {'single': 'single', 'batch': 'batch-essentials'}  # generated code of the rows in the workbooks


def to_bool(x):
    return str(x).strip().lower() in YES


def use_case_of(tc):
    return tc.rsplit('_TC', 1)[0]


def batch_sizes(test_cases_dir: Path) -> dict:
    """Number of test cases per use case in the input files (= test cases generated by one batch call)."""
    sizes = {}
    for f in sorted(test_cases_dir.glob('*.json')):
        try:
            ids = {t['test_case_id'] for t in json.loads(f.read_text(encoding='utf-8')) if 'test_case_id' in t}
        except (json.JSONDecodeError, TypeError):
            continue
        if ids:
            sizes[f.stem.replace('_', '.')] = len(ids)
    return sizes


def parents_of(data_dir: Path, processing, prompting, model, tc) -> set:
    """Test cases whose functions the generated code of `tc` imports (other use cases only)."""
    d = data_dir / 'output' / CODE_DIR.get(processing, processing) / prompting / model / use_case_of(tc)
    out = set()
    for f in d.glob(f'{tc}.*.js'):
        out |= {m[1] for m in IMPORT_RE.findall(f.read_text(encoding='utf-8', errors='ignore'))}
    return out - {tc}


def edited_tests(data_dir: Path) -> set:
    """(processing, prompting, model, test case) of the generated tests corrected by hand."""
    return {(f.parts[-5], f.parts[-4], f.parts[-3], f.name.split('.functions')[0].split('.spec')[0])
            for f in (data_dir / 'edited').glob('*/*/*/*-edited/*.js')}


def parent_fixes(df: pd.DataFrame, data_dir: Path) -> pd.Series:
    """Fix status of each row from the hand-corrected parents and the import graph (transitive)."""
    edited = edited_tests(data_dir)
    keys = list(zip(df.processing, df.prompting, df.model, df.test_case))
    parents = {k: parents_of(data_dir, *k) for k in keys}

    def fixed_ancestor(k, seen=()):
        for p in parents.get(k, ()):
            kp = k[:3] + (p,)
            if kp in seen:
                continue
            if kp in edited or fixed_ancestor(kp, seen + (k,)):
                return True
        return False

    out = []
    for k, passed in zip(keys, df.outcome == 'Passed'):
        if k in edited:
            out.append('parent_blocking')
        elif fixed_ancestor(k):
            out.append('child_fixed_pass' if passed else 'child_fixed_fail')
        else:
            out.append('none')
    unmatched = edited - set(keys)
    if unmatched:
        print('WARNING: corrected tests without a row in the workbooks:', sorted(unmatched))
    return pd.Series(out, index=df.index)


def load_results(data_dir: Path, sizes: dict) -> pd.DataFrame:
    frames = []
    for path in sorted(data_dir.glob('generazioni-*.xlsx')):
        d = pd.read_excel(path, sheet_name='Results')
        d['source'] = path.name
        frames.append(d)
    raw = pd.concat(frames, ignore_index=True)
    raw = raw.rename(columns={c: OPTIONAL[c.strip().lower()] for c in raw.columns if c.strip().lower() in OPTIONAL})
    note = raw['note'].fillna('').astype(str).str.strip()
    outcome = raw['passed'].astype(str).str.strip().where(note != 'no generation', 'Not generated')
    df = pd.DataFrame({
        'model': raw['model'].astype(str), 'processing': raw['processing'].astype(str),
        'prompting': raw['configuration'].astype(str), 'test_case': raw['Test_Case'].astype(str),
        'outcome': outcome, 'correct': raw['correct_test'].map(to_bool), 'note': note,
        'formatting_error': raw['format_error'].map(to_bool), 'human_fix': False,
        'gpu_cpu': raw['model_loaded_in_gpu'].fillna('n/d').astype(str),
        'num_ctx': raw['num_ctx'], 'source': raw['source'],
    })
    df['fix_fill'] = parent_fixes(df, data_dir)
    df['use_case'] = df['test_case'].map(use_case_of)
    df['thinking'] = df['model'].str.endswith('-thinking')
    df['base_model'] = df['model'].str.removesuffix('-thinking')
    df['generated'] = df['outcome'] != 'Not generated'
    df['executed'] = ~df['outcome'].isin(NOT_EXECUTED)
    df['passed_fix'] = df['outcome'] == 'Passed'
    df['passed_raw'] = df['passed_fix'] & (df['fix_fill'] == 'none') & ~df['human_fix']
    # batch size: test cases generated by the call
    df['batch_size'] = np.where(df['processing'] == 'batch', df['use_case'].map(sizes), 1).astype(float)
    missing = sorted(df.loc[df['batch_size'].isna(), 'use_case'].unique())
    if missing:  # fallback: test cases of the use case present in the results
        print('WARNING: batch size unknown for', missing, '-> using the test cases present in the results')
        k = df.groupby(CONFIG + ['use_case'])['test_case'].transform('nunique')
        df['batch_size'] = df['batch_size'].fillna(k)
    raw['energy_gpu_j'] = pd.to_numeric(raw['gpu_power_avg_w'], errors='coerce') * raw['time_total']
    raw['energy_cpu_j'] = pd.to_numeric(raw['cpu_power_avg_w'], errors='coerce') * raw['time_total']
    for c in PER_CALL:
        if c in raw.columns:
            df['call_' + c] = pd.to_numeric(raw[c], errors='coerce')
    df['tokens_prompt'] = df['call_n_tokens_prompt'] / df['batch_size']
    df['tokens_response'] = df['call_n_tokens_response'] / df['batch_size']
    df['time_generation'] = df['call_time_generation'] / df['batch_size']
    df['time_total'] = df['call_time_total'] / df['batch_size']
    df['thinking_chars'] = df['call_thinking_chars'] / df['batch_size']
    energy = [c for c in ('energy_gpu_j', 'energy_cpu_j') if 'call_' + c in df]
    for c in energy:
        df[c] = df['call_' + c] / df['batch_size']
    if energy:
        df['energy_j'] = df[energy].sum(axis=1, min_count=1)
        df['energy_wh'] = df['energy_j'] / 3600
    for c in ('compiled', 'executed_ok'):
        if c in raw.columns:
            df[c] = raw[c].map(to_bool)
    for c in ('bleu', 'codebleu', 'cosine'):
        if c in raw.columns:
            df[c] = pd.to_numeric(raw[c], errors='coerce')
    if 'browser' in raw.columns:
        df['browser'] = raw['browser'].astype(str)
    return df


def load_reports(data_dir: Path) -> pd.DataFrame:
    """Per-call metric reports of the orchestrator (one row per LLM call)."""
    frames = []
    for f in sorted((data_dir / 'output').glob('*/*/*/*/*.xlsx')):
        processing, prompting, model, uc = f.parts[-5:-1]
        d = pd.read_excel(f)
        d['processing'], d['prompting'], d['model'], d['use_case'] = processing, prompting, model, uc
        frames.append(d)
    rep = pd.concat(frames, ignore_index=True) if frames else pd.DataFrame()
    if len(rep):
        rep['formatting_error'] = rep['format_error'].map(to_bool)
        rep['gpu_cpu'] = rep['model_loaded_in_gpu'].fillna('n/d').astype(str)
    return rep


SIZES = batch_sizes(TEST_CASES_DIR) if TEST_CASES_DIR.exists() else {}
data = load_results(DATA_DIR, SIZES)
reports = load_reports(DATA_DIR)
MODEL_ORDER = [m for m in MODEL_ORDER if m in set(data.model)] + sorted(set(data.model) - set(MODEL_ORDER))
TEST_CASES = list(dict.fromkeys(data['test_case']))
print(f'{len(data)} rows | {data.groupby(CONFIG).ngroups} configurations | {len(MODEL_ORDER)} model variants | '
      f'{len(TEST_CASES)} test cases | {len(reports)} calls in the metric reports')
print('Outcomes:', data['outcome'].value_counts().to_dict())
print('Correct tests (expert):', data['correct'].value_counts().to_dict())
print('Human fixes of parents:', data['fix_fill'].value_counts().to_dict())
data.head()

# %% [markdown]
# ## Data checks
#
# Consistency between the rows, the `Summary` sheet, and the metric reports; anomalies worth knowing.

# %%
issues = []
grid = data.groupby(CONFIG).size()
if (grid != len(TEST_CASES)).any():
    issues.append(f'configurations without {len(TEST_CASES)} rows: {grid[grid != len(TEST_CASES)].to_dict()}')
dup = data.duplicated(CONFIG + ['test_case']).sum()
if dup:
    issues.append(f'{dup} duplicated (configuration, test case) rows')
for path in sorted(DATA_DIR.glob('generazioni-*.xlsx')):
    try:
        r = pd.read_excel(path, sheet_name='Summary').rename(columns={'configuration': 'prompting'})
    except ValueError:
        continue
    g = data[data.source == path.name].groupby(CONFIG).agg(
        p=('passed_fix', 'sum'), e=('executed', 'sum'), n=('test_case', 'size')).reset_index()
    m = r.merge(g, on=CONFIG, how='outer')
    bad = m[(m.passed != m.p) | (m.executed != m.e) | (m.total != m.n)]
    print(f'{path.name}: Summary "passed" vs passed with parent fix, "executed" vs executed:',
          'consistent with the rows' if bad.empty else f'{len(bad)} mismatching configurations')
    if len(bad):
        issues.append(f'{path.name}: Summary differs from the rows\n{bad}')
b = data[data.processing == 'batch']
nuniq = b.groupby(CONFIG + ['use_case'])[['call_n_tokens_prompt', 'call_time_generation']].nunique()
if (nuniq > 1).any().any():
    issues.append(f'batch: rows of the same use case with different call metrics:\n{nuniq[(nuniq > 1).any(axis=1)]}')
if len(reports):
    key = data.assign(rep_tc=np.where(data.processing == 'batch', data.use_case, data.test_case))
    rep = reports[CONFIG + ['Test_Case', 'n_tokens_prompt', 'time_generation']].rename(
        columns={'Test_Case': 'rep_tc', 'n_tokens_prompt': 'rep_tokens', 'time_generation': 'rep_time'})
    m = key.merge(rep, on=CONFIG + ['rep_tc'], how='left')
    miss = int(m['rep_tokens'].isna().sum())
    diff = int(((m['call_n_tokens_prompt'] != m['rep_tokens'])
                | (m['call_time_generation'] != m['rep_time'])).sum()) - miss
    print(f'Rows without a metric report: {miss}; rows whose tokens/time differ from the report: {diff}')
    if miss or diff:
        issues.append('rows and metric reports differ (see above)')
    extra = sorted(set(reports.processing) - set(data.processing))
    if extra:
        print(f'Metric reports of processing modes not in the workbooks: {extra} '
              '(the batch workbook keeps the essential test cases of the batch calls)')
ne = data[data.outcome == 'Not executable']
if len(ne):
    issues.append(f'"Not executable" rows: {ne.groupby(CONFIG).size().to_dict()} '
                  f'(with a formatting error: {int(ne.formatting_error.sum())})')
ng = data[data.outcome == 'Not generated']
if len(ng):
    issues.append(f'not generated rows (all with a formatting error: {ng.formatting_error.all()}): '
                  f'{ng[CONFIG + ["test_case"]].values.tolist()}')
hf = data[data.human_fix & data.passed_fix]
if len(hf):
    issues.append('passed after a human fix of the formatting (counted as passed with fix, not without fix): '
                  f'{hf[CONFIG + ["test_case"]].values.tolist()}')
gpu = data.groupby('model')['gpu_cpu'].agg(lambda s: s.value_counts().to_dict())
issues.append(f'GPU share per model (`gpu_cpu`): {gpu.to_dict()}')
if data[[c for c in data if c.startswith('call_')]].isna().any().any():
    issues.append('missing values in the call metrics')
print('\n'.join('* ' + i for i in issues))
if SIZES:
    print('\nBatch sizes (test cases generated per batch call):',
          {uc: SIZES.get(uc) for uc in dict.fromkeys(data.use_case)})

# %% [markdown]
# ## Estimates with bootstrap intervals over test cases

# %%
TC_IDX = {tc: i for i, tc in enumerate(TEST_CASES)}
RNG = np.random.default_rng(SEED)
BOOT_W = RNG.multinomial(len(TEST_CASES), np.ones(len(TEST_CASES)) / len(TEST_CASES), size=N_BOOT)  # (B, n_tc)


def _sums(g, col):
    idx = g['test_case'].map(TC_IDX).values
    w = np.ones(len(g)) if col is None else g[col].astype(float).values
    ok = ~np.isnan(w)
    return np.bincount(idx[ok], weights=w[ok], minlength=len(TEST_CASES))


def boot_ratio(g, num, den=None):
    """sum(num) / sum(den) over the rows of g (den=None: number of rows), and its bootstrap replicates."""
    s, n = _sums(g, num), _sums(g, den)
    with np.errstate(invalid='ignore', divide='ignore'):
        est = s.sum() / n.sum() if n.sum() else np.nan
        boot = (BOOT_W @ s) / (BOOT_W @ n)
    return est, boot


def ci(boot):
    b = boot[np.isfinite(boot)]
    return tuple(np.percentile(b, [2.5, 97.5])) if len(b) else (np.nan, np.nan)


def keyrow(by, key):
    return dict(zip(by, key if isinstance(key, tuple) else (key,)))


def rate_summary(df, by, metrics=('executed', 'passed_raw', 'passed_fix', 'correct')):
    """Pooled proportions per group of `by`, with 95% bootstrap intervals over test cases."""
    rows = []
    for key, g in df.groupby(by, sort=False):
        row = keyrow(by, key)
        row['n'] = len(g)
        for m in metrics:
            est, boot = boot_ratio(g, m)
            row[m] = est
            row[m + '_lo'], row[m + '_hi'] = ci(boot)
        rows.append(row)
    return pd.DataFrame(rows)


def boot_diff(g1, g0, num, den=None):
    """Difference of pooled ratios g1 - g0, paired bootstrap (same test-case resamples)."""
    e1, b1 = boot_ratio(g1, num, den)
    e0, b0 = boot_ratio(g0, num, den)
    return e1 - e0, ci(b1 - b0)


def median_summary(df, by, cols=('time_generation', 'tokens_prompt', 'tokens_response')):
    agg = {}
    for c in cols:
        agg[c + '_med'] = (c, 'median')
        agg[c + '_q1'] = (c, lambda x: x.quantile(.25))
        agg[c + '_q3'] = (c, lambda x: x.quantile(.75))
    return df.groupby(by, sort=False).agg(**agg).reset_index()


def per_pass(df, by, col='time_generation'):
    """Total `col` of a group divided by its passing tests (with parent fix), with bootstrap CI."""
    rows = []
    for key, g in df.groupby(by, sort=False):
        est, boot = boot_ratio(g, col, 'passed_fix')
        row = keyrow(by, key)
        row[col + '_per_pass'] = est
        row[col + '_per_pass_lo'], row[col + '_per_pass_hi'] = ci(boot)
        rows.append(row)
    return pd.DataFrame(rows)


def order(df, by):
    """Sort a summary by the canonical orders of the configuration dimensions."""
    keys = {'model': MODEL_ORDER, 'processing': PROCESSING_ORDER, 'prompting': PROMPTING_ORDER,
            'base_model': list(dict.fromkeys(m.removesuffix('-thinking') for m in MODEL_ORDER)),
            'thinking': [False, True]}
    rank = {b: df[b].map({v: i for i, v in enumerate(keys[b])}).fillna(len(keys[b])) for b in by if b in keys}
    tmp = df.assign(**{f'_r_{b}': r for b, r in rank.items()})
    return (tmp.sort_values([f'_r_{b}' for b in rank], kind='stable')
            .drop(columns=[f'_r_{b}' for b in rank]).reset_index(drop=True))


# Summary per configuration
cnt = data.groupby(CONFIG, sort=False).agg(
    n=('test_case', 'size'), n_generated=('generated', 'sum'), n_executed=('executed', 'sum'),
    n_passed_raw=('passed_raw', 'sum'), n_passed_fix=('passed_fix', 'sum'), n_correct=('correct', 'sum'),
    n_parent_blocking=('fix_fill', lambda s: (s == 'parent_blocking').sum()),
    n_child_fixed_pass=('fix_fill', lambda s: (s == 'child_fixed_pass').sum()),
    n_child_fixed_fail=('fix_fill', lambda s: (s == 'child_fixed_fail').sum()),
    n_formatting_error=('formatting_error', 'sum'),
    time_generation_total=('time_generation', 'sum'),
    thinking_chars_med=('thinking_chars', 'median')).reset_index()
summary = (cnt.merge(rate_summary(data, CONFIG).drop(columns='n'), on=CONFIG)
           .merge(median_summary(data, CONFIG), on=CONFIG)
           .merge(per_pass(data, CONFIG), on=CONFIG))
summary = order(summary, CONFIG)
summary.to_csv(OUT_DIR / 'summary_per_configuration.csv', index=False)
cols = CONFIG + ['n', 'n_executed', 'n_passed_raw', 'n_passed_fix', 'n_correct', 'passed_fix', 'passed_fix_lo',
                 'passed_fix_hi', 'passed_raw', 'correct', 'time_generation_med', 'tokens_prompt_med', 'tokens_response_med']
summary[cols].round(3)

# %% [markdown]
# ## Figures
#
# Sized for the text width of the paper (4.8 in, 345 pt), to be included without rescaling;
# fonts 8 pt (ticks 7 pt), serif. Fills use the KIT palette at alpha 0.5 with full-strength edges.

# %%
plt.rcParams.update({
    'font.family': 'serif', 'font.serif': ['DejaVu Serif', 'Times New Roman', 'Times'], 'mathtext.fontset': 'cm',
    'font.size': 8, 'axes.titlesize': 8, 'axes.labelsize': 8, 'xtick.labelsize': 7, 'ytick.labelsize': 7,
    'legend.fontsize': 7, 'axes.spines.top': False, 'axes.spines.right': False, 'axes.linewidth': 0.6,
    'xtick.major.width': 0.6, 'ytick.major.width': 0.6, 'xtick.major.size': 2.5, 'ytick.major.size': 2.5,
    'pdf.fonttype': 42, 'ps.fonttype': 42, 'hatch.linewidth': 0.5, 'legend.handlelength': 1.4,
    'legend.columnspacing': 1.0, 'legend.handletextpad': 0.4, 'figure.dpi': 120,
})
KIT = {'green': '#009682', 'blue': '#4664AA', 'red': '#A22223', 'maygreen': '#8CB63C', 'orange': '#DF9B1B',
       'purple': '#A3107C', 'cyan': '#23A1E0', 'brown': '#A7822E', 'black': '#000000', 'grey': '#7F7F7F'}
ALPHA = 0.5
INK, GRID = '#000000', '#D9D9D9'
TEXT_W = 4.8
BASE_COLOR = {'llama3.3': KIT['blue'], 'qwen3-coder': KIT['orange'], 'qwen3.8': KIT['green'],
              'muse-glimmer': KIT['red']}
_extra = iter([KIT['maygreen'], KIT['purple'], KIT['cyan'], KIT['brown']])
for _m in dict.fromkeys(data.base_model):
    BASE_COLOR.setdefault(_m, next(_extra, KIT['grey']))
LABEL = {m: m.replace('-thinking', '\n+thinking') for m in MODEL_ORDER}
SHORT = {m: m.replace('-thinking', '+think') for m in MODEL_ORDER}
HATCH_THINK = 'thinking'  # marker for the thinking variants: light fill and dashed border (no hatch patterns,
                           # which several PDF viewers do not render)
ALPHA_THINK = 0.15
DASH_THINK = (0, (2.5, 1.2))


def fill(c):
    return to_rgba(c, ALPHA)


def bar(ax, x, h, color, width, hatch=None, **kw):
    if hatch:  # thinking variant
        return ax.bar(x, h, width=width, facecolor=to_rgba(color, ALPHA_THINK), edgecolor=color, linewidth=1.2,
                      linestyle=DASH_THINK, zorder=2, **kw)
    return ax.bar(x, h, width=width, facecolor=fill(color), edgecolor=color, linewidth=0.7, zorder=2, **kw)


def bar_patch(color, label, thinking=False):
    if thinking:
        return Patch(facecolor=to_rgba(color, ALPHA_THINK), edgecolor=color, linewidth=1.2, linestyle=DASH_THINK,
                     label=label)
    return Patch(facecolor=fill(color), edgecolor=color, linewidth=0.7, label=label)


def errbar(ax, x, y, lo, hi, capsize=1.5, lw=0.7):
    y, lo, hi = (np.asarray(v, dtype=float) for v in (y, lo, hi))
    ax.errorbar(x, y, yerr=[np.clip(y - lo, 0, None), np.clip(hi - y, 0, None)], fmt='none', ecolor=INK,
                elinewidth=lw, capsize=capsize, capthick=lw, zorder=3)


def ygrid(ax):
    ax.grid(axis='y', color=GRID, linewidth=0.4, zorder=0)
    ax.set_axisbelow(True)


def percent_axis(ax, label=None, top=1.0):
    ax.set_ylim(0, top)
    ax.set_yticks([0, .25, .5, .75, 1])
    ax.yaxis.set_major_formatter(mtick.PercentFormatter(1.0, decimals=0))
    if label:
        ax.set_ylabel(label)
    ygrid(ax)


def kilo(ax):
    ax.yaxis.set_major_formatter(mtick.FuncFormatter(lambda v, _: f'{v / 1000:g}k' if v else '0'))


def model_hatch(m):
    return HATCH_THINK if m.endswith('-thinking') else None


RAW_MARK = dict(marker='o', s=9, facecolor='white', edgecolor=INK, linewidth=0.7, zorder=4)
EXEC_MARK = dict(marker='_', s=40, color=INK, linewidth=1.1, zorder=4)
H_RAW = Line2D([], [], marker='o', markersize=3.2, markerfacecolor='white', markeredgecolor=INK,
               markeredgewidth=0.7, linestyle='none', label='Passed without human fix')
H_EXEC = Line2D([], [], marker='_', markersize=6, markeredgewidth=1.1, color=INK, linestyle='none',
                label='Executed')
H_THINK = bar_patch(KIT['grey'], 'Thinking on (light, dashed)', thinking=True)


def save(fig, name):
    fig.savefig(OUT_DIR / f'{name}.pdf', metadata={'CreationDate': None})  # reproducible files
    print('saved', OUT_DIR / f'{name}.pdf', '| size (in):', np.round(fig.get_size_inches(), 2))


# %% [markdown]
# ### Figure 1 -- Effectiveness per configuration
#
# 36 bars in 4.8 in leave ~0.13 in per bar, too narrow for `S0`...`B2` tick labels at 7 pt, so the figure is
# split in two rows (single / batch processing); within each model the three bars are zero-, one-, few-shot.
# Bar = passed with parent fix (95% CI); circle = passed without human fix; dash = executed.
# Light bars with a dashed border = thinking variants (same colour as the model without thinking).

# %%
def model_positions(gap=0.8):
    pos, x = [], 0.0
    for i, _ in enumerate(MODEL_ORDER):
        if i:
            x += gap
        for _ in PROMPTING_ORDER:
            pos.append(x)
            x += 1
    return np.array(pos)


pos = model_positions()
k = len(PROMPTING_ORDER)
fig, axes = plt.subplots(2, 1, figsize=(TEXT_W, 3.5), sharex=True, layout='constrained')
for r, proc in enumerate(PROCESSING_ORDER):
    ax = axes[r]
    s = summary[summary.processing == proc].set_index(['model', 'prompting']).reindex(
        pd.MultiIndex.from_product([MODEL_ORDER, PROMPTING_ORDER]))
    for i, (m, p) in enumerate(s.index):
        if np.isfinite(s['passed_fix'].iloc[i]):
            bar(ax, pos[i], s['passed_fix'].iloc[i], BASE_COLOR[m.removesuffix('-thinking')], 0.78, model_hatch(m))
    errbar(ax, pos, s['passed_fix'], s['passed_fix_lo'], s['passed_fix_hi'])
    ax.scatter(pos, s['passed_raw'], **RAW_MARK)
    ax.scatter(pos, s['executed'], **EXEC_MARK)
    percent_axis(ax, f'{proc.capitalize()} processing\npassed tests', top=1.06)
    for i in range(1, len(MODEL_ORDER)):
        ax.axvline((pos[i * k - 1] + pos[i * k]) / 2, color=GRID, linewidth=0.7, linestyle='--', zorder=0)
    ax.set_xlim(pos[0] - 0.6, pos[-1] + 0.6)
for i, m in enumerate(MODEL_ORDER):
    axes[0].text(pos[i * k:(i + 1) * k].mean(), 1.1, LABEL[m], ha='center', va='bottom', fontsize=7,
                 linespacing=0.95)
axes[1].set_xticks(pos)
axes[1].set_xticklabels([str(SHOTS[p]) for _ in MODEL_ORDER for p in PROMPTING_ORDER])
axes[1].tick_params(axis='x', length=0, pad=2)
axes[1].set_xlabel('Examples in the prompt (0 = zero-shot, 1 = one-shot, 2 = few-shot)')
fig.legend(handles=[Patch(facecolor=fill(KIT['grey']), edgecolor=KIT['grey'], label='Passed with parent fix (95% CI)'),
                    H_RAW, H_EXEC, H_THINK], loc='outside lower center', ncol=2, frameon=False)
save(fig, 'fig1_effectiveness_per_configuration')
plt.show()

# %% [markdown]
# ### Figure 1b -- Same data as a heatmap table
#
# Cell = passed with parent fix; in brackets, passed without human fix. Rows = model variants,
# columns = S/B (single/batch) x 0/1/2 examples. A compact alternative to Figure 1 (no CIs).

# %%
cols_hm = [(p, q) for p in PROCESSING_ORDER for q in PROMPTING_ORDER]
H = summary.set_index(CONFIG)


def hm(col):
    return np.array([[H.loc[(m, p, q), col] if (m, p, q) in H.index else np.nan for p, q in cols_hm]
                     for m in MODEL_ORDER], dtype=float)


val, rawv = hm('passed_fix'), hm('passed_raw')
cmap = LinearSegmentedColormap.from_list('kitgreen', ['#FFFFFF', KIT['green']])
fig, ax = plt.subplots(figsize=(TEXT_W, 2.8), layout='constrained')
im = ax.imshow(val, cmap=cmap, vmin=0, vmax=1, aspect='auto')
for i in range(val.shape[0]):
    for j in range(val.shape[1]):
        if np.isfinite(val[i, j]):
            ax.text(j, i, f'{val[i, j]:.0%}\n({rawv[i, j]:.0%})', ha='center', va='center', fontsize=7,
                    linespacing=1.0, color='white' if val[i, j] > 0.62 else INK)
ax.set_xticks(range(len(cols_hm)))
ax.set_xticklabels([f"{'S' if p == 'single' else 'B'}{SHOTS[q]}" for p, q in cols_hm])
ax.set_yticks(range(len(MODEL_ORDER)))
ax.set_yticklabels([SHORT[m] for m in MODEL_ORDER])
ax.tick_params(length=0)
ax.xaxis.tick_top()
ax.axvline(len(PROMPTING_ORDER) - 0.5, color='white', linewidth=2)
for sp in ax.spines.values():
    sp.set_visible(False)
cb = fig.colorbar(im, ax=ax, fraction=0.04, pad=0.02, format=mtick.PercentFormatter(1.0, decimals=0))
cb.ax.tick_params(labelsize=7, length=2)
cb.outline.set_linewidth(0.4)
ax.set_xlabel('S = single, B = batch; 0/1/2 = examples in the prompt\n'
              'Cell: passed with parent fix (passed without human fix)', fontsize=7)
save(fig, 'fig1b_effectiveness_heatmap')
plt.show()

# %% [markdown]
# ### Figure 2 -- Configuration effects
#
# Each panel pools over the other dimensions. *Thinking* compares only the models that have both variants;
# *Model* pools each model with its thinking variant. Top: passed with parent fix and without human fix (95% CIs).
# Bottom: generation time per test case (median and IQR; batch = call time / test cases generated in the call).

# %%
BASE_ORDER = list(dict.fromkeys(m.removesuffix('-thinking') for m in MODEL_ORDER))
paired_models = [m for m in BASE_ORDER if {m, m + '-thinking'} <= set(data.model)]
think_data = data[data.base_model.isin(paired_models)]
TWO_LINE = {'llama3.3': 'llama\n3.3', 'qwen3-coder': 'qwen3-\ncoder', 'qwen3.8': 'qwen\n3.8',
            'muse-glimmer': 'muse-\nglimmer'}
dims = [('prompting', data, PROMPTING_ORDER, ['0', '1', '2'], 'Examples'),
        ('processing', data, PROCESSING_ORDER, ['Single', 'Batch'], 'Processing'),
        ('thinking', think_data, [False, True], ['Off', 'On'], 'Thinking'),
        ('base_model', data, BASE_ORDER, [TWO_LINE.get(m, m) for m in BASE_ORDER], 'Model')]
fig, axes = plt.subplots(2, len(dims), figsize=(TEXT_W, 3.0), sharey='row', layout='constrained',
                         gridspec_kw={'width_ratios': [len(v) + (1.2 if d == 'base_model' else 0.6) for d, _, v, _, _ in dims],
                                      'height_ratios': [1.7, 1]})
effects = []
for j, (dim, src, vals, ticks, title) in enumerate(dims):
    r = rate_summary(src, [dim]).set_index(dim).reindex(vals)
    t = median_summary(src, [dim], cols=('time_generation',)).set_index(dim).reindex(vals)
    effects.append(r.join(t).reset_index().rename(columns={dim: 'level'}).assign(dimension=dim))
    x = np.arange(len(vals))
    w = 0.38
    ax = axes[0, j]
    for off, mcol, color, label in [(-w / 2, 'passed_fix', KIT['green'], 'Passed with parent fix'),
                                    (w / 2, 'passed_raw', KIT['blue'], 'Passed without human fix')]:
        bar(ax, x + off, r[mcol], color, w, label=label)
        errbar(ax, x + off, r[mcol], r[mcol + '_lo'], r[mcol + '_hi'])
    percent_axis(ax, 'Passed tests' if j == 0 else None)
    ax.set_title(title)
    ax.set_xticks(x)
    ax.set_xticklabels([])
    ax.set_xlim(-0.6, len(vals) - 0.4)
    ax2 = axes[1, j]
    bar(ax2, x, t['time_generation_med'], KIT['grey'], 0.5)
    errbar(ax2, x, t['time_generation_med'], t['time_generation_q1'], t['time_generation_q3'])
    ygrid(ax2)
    ax2.set_xticks(x)
    ax2.set_xticklabels(ticks)
    ax2.set_xlim(-0.6, len(vals) - 0.4)
    if dim == 'base_model':
        ax2.tick_params(axis='x', labelsize=6.5)
axes[1, 0].set_ylabel('Time per test\ncase (s)')
fig.legend(*axes[0, 0].get_legend_handles_labels(), loc='outside upper center', ncol=2, frameon=False)
save(fig, 'fig2_configuration_effects')
pd.concat(effects).to_csv(OUT_DIR / 'configuration_effects.csv', index=False)
plt.show()

# %% [markdown]
# ### Figure 3 -- Thinking ablation
#
# Same model with reasoning off vs on, pooled over processing and prompting (paired by configuration and test case).
# (a) passed with parent fix (bar, 95% CI) and without human fix (circle); (b) generation time per test case and
# (c) response tokens per test case (thinking tokens included), median and IQR.

# %%
OFF_ON = [(False, 'Thinking off', KIT['blue'], None), (True, 'Thinking on', KIT['red'], HATCH_THINK)]
fig, axes = plt.subplots(1, 3, figsize=(TEXT_W, 1.9), layout='constrained')
x = np.arange(len(paired_models))
w = 0.38
r = rate_summary(think_data, ['base_model', 'thinking'])
t = median_summary(think_data, ['base_model', 'thinking'], cols=('time_generation', 'tokens_response'))
for th, label, color, hatch in OFF_ON:
    off = (w / 2) * (1 if th else -1)
    rr = r[r.thinking == th].set_index('base_model').reindex(paired_models)
    tt = t[t.thinking == th].set_index('base_model').reindex(paired_models)
    bar(axes[0], x + off, rr['passed_fix'], color, w, hatch, label=label)
    errbar(axes[0], x + off, rr['passed_fix'], rr['passed_fix_lo'], rr['passed_fix_hi'])
    axes[0].scatter(x + off, rr['passed_raw'], **RAW_MARK)
    for ax, c in [(axes[1], 'time_generation'), (axes[2], 'tokens_response')]:
        bar(ax, x + off, tt[c + '_med'], color, w, hatch)
        errbar(ax, x + off, tt[c + '_med'], tt[c + '_q1'], tt[c + '_q3'])
percent_axis(axes[0], 'Passed tests')
axes[0].set_title('(a) Effectiveness')
axes[1].set_ylabel('Seconds per test case')
axes[1].set_title('(b) Generation time')
axes[2].set_ylabel('Tokens per test case')
axes[2].set_title('(c) Response tokens')
kilo(axes[2])
for ax in axes:
    ax.set_xticks(x)
    ax.set_xticklabels([TWO_LINE.get(m, m) for m in paired_models])
    ax.tick_params(axis='x', length=0)
    ax.set_xlim(-0.6, len(x) - 0.4)
    ygrid(ax)
handles = [bar_patch(c, l, thinking=bool(h)) for _, l, c, h in OFF_ON] + [H_RAW]
fig.legend(handles=handles, loc='outside lower center', ncol=3, frameon=False)
save(fig, 'fig3_thinking_ablation')
plt.show()

# %% [markdown]
# ### Table -- Paired comparisons and statistical tests
#
# Paired comparisons along each configuration dimension (the tests of the two levels are paired by the other
# configuration dimensions and the test case). Difference of the shares in percentage points, with 95% percentile
# bootstrap intervals over test cases (same resamples as above, so they account for the clustering of the tests by
# test case); discordant pairs (+: only the first level passes / is correct, -: only the second) and exact McNemar test,
# with Holm's correction over the comparisons of each metric. Model comparisons use the variants without reasoning.
# (one group per dimension; all its comparisons have the same number of pairs.)
# Output: `plots/statistical_tests.csv` and the LaTeX tabular `plots/tab_statistical_tests.tex` (input by the paper).

# %%
NAME = {'llama3.3': 'Llama~3.3', 'qwen3-coder': 'Qwen3-Coder', 'qwen3.8': 'Qwen3.8', 'muse-glimmer': 'Muse Glimmer'}
TEST_METRICS = [('passed_fix', 'Passing tests'), ('correct', 'Correct tests')]
base_rates = data[~data.thinking].groupby('base_model')['passed_fix'].mean()
best_base = base_rates.idxmax()
comparisons = [(f'Model: {NAME.get(best_base, best_base)} $-$ other model', NAME.get(m, m), data.model == best_base,
                data.model == m, ['processing', 'prompting', 'test_case'])
               for m in base_rates.sort_values(ascending=False).index if m != best_base]
comparisons += [('Processing', 'Batch $-$ single', data.processing == 'batch', data.processing == 'single',
                 ['model', 'prompting', 'test_case'])]
comparisons += [('Prompting', f'{a.split("_")[0].capitalize()}-shot $-$ zero-shot', data.prompting == a,
                 data.prompting == 'zero_shot', ['model', 'processing', 'test_case']) for a in ('one_shot', 'few_shot')]
comparisons += [('Reasoning: on $-$ off', NAME.get(m, m), data.model == m + '-thinking', data.model == m,
                 ['processing', 'prompting', 'test_case']) for m in paired_models]


def holm(p):
    p = np.asarray(p, dtype=float)
    o = np.argsort(p)
    adj = np.empty_like(p)
    running = 0.0
    for r, i in enumerate(o):
        running = max(running, min(1.0, (len(p) - r) * p[i]))
        adj[i] = running
    return adj


rows = []
for dim, label, m1, m0, key in comparisons:
    g1, g0 = data[m1], data[m0]
    pair = g1.set_index(key).join(g0.set_index(key), lsuffix='_1', rsuffix='_0', how='inner')
    row = {'dimension': dim, 'comparison': label, 'pairs': len(pair)}
    for col, _ in TEST_METRICS:
        d, (lo, hi) = boot_diff(g1, g0, col)
        n10 = int((pair[col + '_1'] & ~pair[col + '_0']).sum())
        n01 = int((~pair[col + '_1'] & pair[col + '_0']).sum())
        row.update({f'{col}_1': g1[col].mean(), f'{col}_0': g0[col].mean(), f'{col}_diff': d, f'{col}_lo': lo,
                    f'{col}_hi': hi, f'{col}_plus': n10, f'{col}_minus': n01,
                    f'{col}_p': stats.binomtest(n10, n10 + n01, 0.5).pvalue if n10 + n01 else 1.0})
    rows.append(row)
tests = pd.DataFrame(rows)
for col, _ in TEST_METRICS:
    tests[col + '_p_holm'] = holm(tests[col + '_p'])
tests.to_csv(OUT_DIR / 'statistical_tests.csv', index=False)


def pp(v, sign=True):
    v = round(100 * v, 1)
    return (f'$+{v:.1f}$' if sign else f'{v:.1f}') if v > 0 else f'$-{-v:.1f}$' if v < 0 else '0.0'


def pfmt(p):
    return '$<0.001$' if p < 0.001 else f'{p:.3f}'


ncol = 1 + 3 * len(TEST_METRICS)
lines = [r'\begin{tabular}{l' + 'rrr' * len(TEST_METRICS) + '}', r'\toprule',
         ' & ' + ' & '.join(rf'\multicolumn{{3}}{{c}}{{{t}}}' for _, t in TEST_METRICS) + r' \\',
         ' '.join(rf'\cmidrule(lr){{{2 + 3 * i}-{4 + 3 * i}}}' for i in range(len(TEST_METRICS))),
         r'Comparison & ' + ' & '.join(
             [r'$\Delta$ (pp) [95\% CI] & $+$/$-$ & $p_\mathrm{Holm}$'] * len(TEST_METRICS)) + r' \\', r'\midrule']
prev = None
for i, r in tests.iterrows():
    if r.dimension != prev:
        if prev is not None:
            lines.append(r'\addlinespace')
        lines.append(rf'\multicolumn{{{ncol}}}{{l}}{{\emph{{{r.dimension}}} ({r.pairs} pairs)}} \\')
    cells = [r.comparison]
    for col, _ in TEST_METRICS:
        cells += [f"{pp(r[col + '_diff'])} [{pp(r[col + '_lo'], False)}, {pp(r[col + '_hi'], False)}]",
                  f"{r[col + '_plus']}/{r[col + '_minus']}", pfmt(r[col + '_p_holm'])]
    lines.append(' & '.join(cells) + r' \\')
    prev = r.dimension
lines += [r'\bottomrule', r'\end{tabular}']
(OUT_DIR / 'tab_statistical_tests.tex').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print('saved', OUT_DIR / 'tab_statistical_tests.tex')
show = tests[['dimension', 'comparison', 'pairs'] + [f'{c}_{s}' for c, _ in TEST_METRICS
                                                    for s in ('1', '0', 'diff', 'lo', 'hi', 'plus', 'minus', 'p', 'p_holm')]]
show.round(3)

# %% [markdown]
# ### Figure 4 -- Efficiency per model variant
#
# Per model variant and processing mode (pooled over prompting): (a) prompt tokens, (b) response tokens and
# (c) generation time per test case (median and IQR); (d) generation time per passing test (with parent fix;
# total time / passed tests, 95% CI, log scale). An energy row is added when the per-call energy columns
# (`energy_gpu_j`, `energy_cpu_j`) are present in the input.

# %%
has_energy = 'energy_j' in data and data['energy_j'].notna().any()
if not has_energy:
    print('NOTE: no energy columns (energy_gpu_j / energy_cpu_j) in the input -> energy panels skipped.')
eff_cols = ('tokens_prompt', 'tokens_response', 'time_generation') + (('energy_wh',) if has_energy else ())
eff = (median_summary(data, ['model', 'processing'], cols=eff_cols)
       .merge(per_pass(data, ['model', 'processing']), on=['model', 'processing']))
if has_energy:
    eff = eff.merge(per_pass(data, ['model', 'processing'], col='energy_wh'), on=['model', 'processing'])
eff = order(eff, ['model', 'processing'])
eff.to_csv(OUT_DIR / 'efficiency_per_model.csv', index=False)

PROC_COLOR = {'single': KIT['green'], 'batch': KIT['blue']}
panels = [('tokens_prompt', '(a) Prompt tokens per test case', True, False),
          ('tokens_response', '(b) Response tokens per test case', True, False),
          ('time_generation', '(c) Generation time per test (s)', False, False),
          ('time_generation_per_pass', '(d) Time per passing test (s)', False, True)]
if has_energy:
    panels += [('energy_wh', '(e) Energy per test case (Wh)', False, False),
               ('energy_wh_per_pass', '(f) Energy per passing test (Wh)', False, True)]
nrow = len(panels) // 2
fig, axes = plt.subplots(nrow, 2, figsize=(TEXT_W, 1.5 * nrow + 0.6), sharex=True, layout='constrained')
x = np.arange(len(MODEL_ORDER))
w = 0.38
for ax, (c, title, k_fmt, log) in zip(axes.flat, panels):
    for j, proc in enumerate(PROCESSING_ORDER):
        e = eff[eff.processing == proc].set_index('model').reindex(MODEL_ORDER)
        off = (j - 0.5) * w
        if c.endswith('_per_pass'):
            v, lo, hi = e[c], e[c + '_lo'], e[c + '_hi']
        else:
            v, lo, hi = e[c + '_med'], e[c + '_q1'], e[c + '_q3']
        for i, m in enumerate(MODEL_ORDER):
            if np.isfinite(v.iloc[i]):
                bar(ax, x[i] + off, v.iloc[i], PROC_COLOR[proc], w, model_hatch(m))
        errbar(ax, x + off, v, lo, hi, capsize=1.2)
    ax.set_title(title, loc='left')
    ygrid(ax)
    if k_fmt:
        kilo(ax)
    if log:
        ax.set_yscale('log')
        ax.yaxis.set_major_formatter(mtick.FuncFormatter(lambda v, _: f'{v:g}'))
        ax.yaxis.set_minor_formatter(mtick.NullFormatter())
for ax in axes[-1]:
    ax.set_xticks(x)
    ax.set_xticklabels([SHORT[m] for m in MODEL_ORDER], rotation=30, ha='right', rotation_mode='anchor')
    ax.tick_params(axis='x', length=0)
fig.legend(handles=[Patch(facecolor=fill(c), edgecolor=c, label=f'{p.capitalize()} processing')
                    for p, c in PROC_COLOR.items()] + [H_THINK],
           loc='outside lower center', ncol=3, frameon=False)
save(fig, 'fig4_efficiency')
plt.show()

# %% [markdown]
# ### Figure 5 -- Outcome per test case
#
# Share of the 36 configurations in which each test case passes (with parent fix / without human fix), and in
# which its generated test is a failing parent corrected by hand to unblock its children (folder `edited/`).
# Test cases that never pass are candidates for real defects or missing pieces of the portal.

# %%
per_tc = data.groupby('test_case', sort=False).agg(
    n=('outcome', 'size'), passed_fix=('passed_fix', 'mean'), passed_raw=('passed_raw', 'mean'),
    executed=('executed', 'mean'),
    parent_blocking=('fix_fill', lambda s: (s == 'parent_blocking').mean() if (s == 'parent_blocking').any() else np.nan),
    n_parent_blocking=('fix_fill', lambda s: (s == 'parent_blocking').sum()),
    n_child_fixed_pass=('fix_fill', lambda s: (s == 'child_fixed_pass').sum()),
    n_child_fixed_fail=('fix_fill', lambda s: (s == 'child_fixed_fail').sum())).reindex(TEST_CASES)
per_tc.to_csv(OUT_DIR / 'outcome_per_test_case.csv')
fig, ax = plt.subplots(figsize=(TEXT_W, 2.2), layout='constrained')
x = np.arange(len(per_tc))
w = 0.4
bar(ax, x - w / 2, per_tc['passed_fix'], KIT['green'], w, label='Passed with parent fix')
bar(ax, x + w / 2, per_tc['passed_raw'], KIT['blue'], w, label='Passed without human fix')
ax.scatter(x, per_tc['parent_blocking'], marker='v', s=14, facecolor=KIT['orange'], edgecolor=INK,
           linewidth=0.5, zorder=4, label='Failing parent blocking children')
percent_axis(ax, 'Share of configurations')
ax.set_xticks(x)
ax.set_xticklabels([tc.replace('_', ' ') for tc in per_tc.index], rotation=60, ha='right', rotation_mode='anchor',
                   fontsize=6.5)
ax.tick_params(axis='x', length=0)
ax.set_xlim(-0.6, len(x) - 0.4)
fig.legend(handles=[*ax.get_legend_handles_labels()[0][1:], ax.get_legend_handles_labels()[0][0]],
           loc='outside upper center', ncol=2, frameon=False)
save(fig, 'fig5_outcome_per_test_case')
plt.show()

# %% [markdown]
# ### Alignment with the baseline, and panels not yet available
#
# BLEU / CodeBLEU / cosine similarity against the baseline per configuration (mean, 95% bootstrap CI). The other
# panels run as soon as their columns appear in the input rows (`compiled` / `executed_ok`, `browser`).

# %%
def config_ticks(ax, pos):
    ax.set_xticks(pos)
    ax.set_xticklabels([str(SHOTS[p]) for _ in MODEL_ORDER for p in PROMPTING_ORDER])
    ax.tick_params(axis='x', length=0)
    for i in range(1, len(MODEL_ORDER)):
        ax.axvline((pos[i * k - 1] + pos[i * k]) / 2, color=GRID, linewidth=0.7, linestyle='--', zorder=0)


if {'compiled', 'executed_ok'} <= set(data.columns):
    rs = rate_summary(data, CONFIG, metrics=('compiled', 'executed_ok', 'passed_fix'))
    order(rs, CONFIG).to_csv(OUT_DIR / 'compilation_execution.csv', index=False)
    fig, axes = plt.subplots(2, 1, figsize=(TEXT_W, 3.2), sharex=True, layout='constrained')
    for ax, proc in zip(axes, PROCESSING_ORDER):
        a = rs[rs.processing == proc].set_index(['model', 'prompting']).reindex(
            pd.MultiIndex.from_product([MODEL_ORDER, PROMPTING_ORDER]))
        for off, mcol, color, label in [(-0.27, 'compiled', KIT['blue'], 'Compiled'),
                                        (0, 'executed_ok', KIT['green'], 'Executed without errors'),
                                        (0.27, 'passed_fix', KIT['red'], 'Passed')]:
            bar(ax, pos + off, a[mcol], color, 0.27, label=label)
            errbar(ax, pos + off, a[mcol], a[mcol + '_lo'], a[mcol + '_hi'], capsize=0.8)
        percent_axis(ax, f'{proc.capitalize()}\nshare of tests')
    config_ticks(axes[1], pos)
    fig.legend(*axes[0].get_legend_handles_labels(), loc='outside upper center', ncol=3, frameon=False)
    save(fig, 'fig6_compilation_execution')
    plt.show()
else:
    print('NOTE: compilation success / execution without errors per test not available '
          '(only executed vs not executable is known) -> panel skipped.')

sim = [c for c in ('bleu', 'codebleu', 'cosine') if c in data and data[c].notna().any()]
if sim:
    rows = []
    for key, g in data.groupby(CONFIG, sort=False):
        row = keyrow(CONFIG, key)
        for c in sim:
            est, boot = boot_ratio(g.dropna(subset=[c]), c)
            row[c] = est
            row[c + '_lo'], row[c + '_hi'] = ci(boot)
        rows.append(row)
    al = order(pd.DataFrame(rows), CONFIG)
    al.to_csv(OUT_DIR / 'alignment_baseline.csv', index=False)
    fig, axes = plt.subplots(len(sim), 1, figsize=(TEXT_W, 1.1 * len(sim) + 0.7), sharex=True,
                             layout='constrained', squeeze=False)
    for ax, c in zip(axes[:, 0], sim):
        for j, proc in enumerate(PROCESSING_ORDER):
            a = al[al.processing == proc].set_index(['model', 'prompting']).reindex(
                pd.MultiIndex.from_product([MODEL_ORDER, PROMPTING_ORDER]))
            off = (j - 0.5) * 0.4
            bar(ax, pos + off, a[c], PROC_COLOR[proc], 0.4, label=f'{proc.capitalize()} processing')
            errbar(ax, pos + off, a[c], a[c + '_lo'], a[c + '_hi'], capsize=0.8)
        ax.set_ylim(0, 1)
        ax.set_ylabel({'bleu': 'BLEU', 'codebleu': 'CodeBLEU', 'cosine': 'Cosine sim.'}[c])
        ygrid(ax)
    config_ticks(axes[-1, 0], pos)
    for i, m in enumerate(MODEL_ORDER):
        axes[0, 0].text(pos[i * k:(i + 1) * k].mean(), 1.02, LABEL[m], ha='center', va='bottom', fontsize=7)
    fig.legend(*axes[0, 0].get_legend_handles_labels(), loc='outside lower center', ncol=2, frameon=False)
    save(fig, 'fig7_alignment_baseline')
    plt.show()
else:
    print('NOTE: BLEU / CodeBLEU / cosine similarity against the baseline not available '
          '(the baseline is being rewritten) -> panel skipped.')

if 'browser' in data and data['browser'].nunique() > 1:
    rb = rate_summary(data, ['browser', 'model'])
    rb.to_csv(OUT_DIR / 'effectiveness_per_browser.csv', index=False)
    browsers = list(dict.fromkeys(rb.browser))
    fig, ax = plt.subplots(figsize=(TEXT_W, 1.9), layout='constrained')
    xs = np.arange(len(MODEL_ORDER))
    bw = 0.8 / len(browsers)
    for j, (bname, c) in enumerate(zip(browsers, [KIT['green'], KIT['blue'], KIT['red'], KIT['orange']])):
        e = rb[rb.browser == bname].set_index('model').reindex(MODEL_ORDER)
        xo = xs + (j - (len(browsers) - 1) / 2) * bw
        bar(ax, xo, e['passed_fix'], c, bw, label=bname)
        errbar(ax, xo, e['passed_fix'], e['passed_fix_lo'], e['passed_fix_hi'])
    percent_axis(ax, 'Passed tests')
    ax.set_xticks(xs)
    ax.set_xticklabels([SHORT[m] for m in MODEL_ORDER], rotation=30, ha='right', rotation_mode='anchor')
    fig.legend(loc='outside upper center', ncol=len(browsers), frameon=False)
    save(fig, 'fig8_browsers')
    plt.show()
else:
    print('NOTE: results only for Chromium (no `browser` column with more than one value) -> panel skipped.')

# %% [markdown]
# ## Generation calls: metric reports
#
# From the metric reports in `output/` (one row per LLM call: single = one call per test case, batch = one call per
# use case generating all its test cases, including those not kept for execution).

# %%
if len(reports):
    calls = reports.groupby(['model', 'processing']).agg(
        calls=('Test_Case', 'size'), formatting_errors=('formatting_error', 'sum'),
        formatting_error_rate=('formatting_error', 'mean'),
        prompt_tokens_med=('n_tokens_prompt', 'median'), prompt_tokens_min=('n_tokens_prompt', 'min'),
        prompt_tokens_max=('n_tokens_prompt', 'max'), response_tokens_med=('n_tokens_response', 'median'),
        context_used_med=('context_used', 'median'), num_ctx=('num_ctx', 'max'),
        time_generation_med=('time_generation', 'median'),
        gpu_cpu=('gpu_cpu', lambda s: ', '.join(f'{a} ({b})' for a, b in s.value_counts().items()))).reset_index()
    rep_models = MODEL_ORDER + sorted(set(calls.model) - set(MODEL_ORDER))
    calls = calls.iloc[np.lexsort((calls.processing.map({p: i for i, p in enumerate(PROCESSING_ORDER)}).values,
                                   calls.model.map({m: i for i, m in enumerate(rep_models)}).values))]
    calls = calls.reset_index(drop=True)
    calls.to_csv(OUT_DIR / 'generation_calls_per_model.csv', index=False)
    print(calls.round(3).to_string(index=False))
else:
    print('NOTE: no metric reports found under', DATA_DIR / 'output')

# %% [markdown]
# ## Numbers in the paper
#
# Every number of the evaluation of the Test Code Generation Module (Section 4.2: design, metrics, results) and of the
# Discussion and Conclusion that refer to it, in the order in which they appear, with the rounding of the paper.
# Figures 1-4 and 7 and the table of the statistical tests are generated by the cells above.

# %%
def pct(v, d=1):
    return f'{100 * v:.{d}f}%'


def ci_txt(lo, hi):
    return f'[{100 * lo:.1f}, {100 * hi:.1f}]'


def section(t):
    print(f'\n=== {t} ' + '=' * max(0, 100 - len(t)))


def med(df, col):
    return df[col].median()


def cfg_name(m, p, q):
    return f"{m} {'S' if p == 'single' else 'B'}{SHOTS[q]}"


tot = rate_summary(data.assign(all='all'), ['all']).iloc[0]
nd = data[~data.thinking]  # variants without reasoning
think_models = [m + '-thinking' for m in paired_models]

section('Design and metrics')
print(f'{len(data)} generated tests = {data.groupby(CONFIG).ngroups} configurations x {len(TEST_CASES)} test cases; '
      f'{len(MODEL_ORDER)} model variants')
print('Share of the model in GPU memory (Ollama):', data.groupby('model')['gpu_cpu'].agg(lambda s: s.mode()[0]).to_dict())
used = sorted({SIZES[u] for u in data.use_case.unique() if u in SIZES})
print(f'Test cases generated per batch invocation: {min(used)} to {max(used)}; context window (num_ctx): '
      f'{sorted(reports.num_ctx.unique().tolist())}')
r_think = {k: np.corrcoef(g.thinking_chars, g.n_tokens_response)[0, 1]
           for k, g in reports[reports.model.isin(think_models)].groupby(['processing', 'model'])}
print('Pearson r between reasoning length (chars) and response tokens per invocation:',
      {k: round(v, 3) for k, v in r_think.items()},
      f"-> single processing: min {min(v for k, v in r_think.items() if k[0] == 'single'):.3f}")

section('Results: overview')
print(f'{len(data)} generated tests ({data.groupby(CONFIG).ngroups} configurations x {len(TEST_CASES)} test cases)')

section('EQ6: feasibility')
print(f'Executable: {int(data.executed.sum())}/{len(data)} = {pct(data.executed.mean())}')
print('Not generated:', data.loc[data.outcome == 'Not generated', CONFIG + ['test_case']].values.tolist())
print('Not executable:', data.loc[data.outcome == 'Not executable', CONFIG + ['test_case']].values.tolist())
fe = reports.groupby('processing').agg(calls=('formatting_error', 'size'), errors=('formatting_error', 'sum'))
print('Invocations with formatting errors:', {p: f'{int(r.errors)}/{int(r.calls)}' for p, r in fe.iterrows()},
      '| by model (batch):', reports[reports.formatting_error].groupby('model').size().to_dict())
print(f'Correct (expert): {int(data.correct.sum())}/{len(data)} = {pct(tot.correct)} {ci_txt(tot.correct_lo, tot.correct_hi)}')
pn = data[data.passed_fix & ~data.correct]
fc = data[(data.outcome == 'Failed') & data.correct]
print(f'Passing tests: {int(data.passed_fix.sum())}; judged not correct: {len(pn)}, by note: {pn.note.value_counts().to_dict()}')
print(f'Failing tests judged correct: {len(fc)}; by test case: {fc.test_case.value_counts().to_dict()}')
for tc in fc.test_case.value_counts().index[:1]:
    g = data[data.test_case == tc]
    print(f'  {tc}: passes in {int(g.passed_fix.sum())}/{len(g)} configurations, correct in {int(g.correct.sum())}/{len(g)}')
nc = data[~data.correct]
print(f'Not correct: {len(nc)}; by note: {nc.note.value_counts().to_dict()}')
print(f"  missing or weak assertions (miss expect + assert debole): {int(nc.note.isin(['miss expect', 'assert debole']).sum())}")

section('EQ7: alignment')
print('Overall mean:', data[sim].mean().round(2).to_dict(), f'(n = {int(data[sim[0]].notna().sum())})')
al_cfg = data.groupby(CONFIG)[sim].mean()
print('Range of the configuration means:', {c: (round(al_cfg[c].min(), 2), round(al_cfg[c].max(), 2)) for c in sim})
print('By prompting (BLEU):', data.groupby('prompting')['bleu'].mean().round(2).to_dict())
print('By model:', data.groupby('model')[['bleu', 'codebleu']].mean().round(2).to_dict('index'))
top = al_cfg.sort_values('bleu', ascending=False).head(1)
print('Most similar configuration:', top.round(2).reset_index().to_dict('records'))
print('Mean BLEU of passing / failing tests:', data.groupby('passed_fix')['bleu'].mean().round(2).to_dict())
rho = {c: stats.spearmanr(data[c], data.passed_fix, nan_policy='omit')[0] for c in sim}
print('Spearman rho of each metric with the outcome:', {c: round(v, 3) for c, v in rho.items()},
      f'-> max {max(rho.values()):.2f}')
dc = data.groupby('correct')[sim].mean()
print('Correct vs not correct, mean difference:', (dc.loc[True] - dc.loc[False]).round(3).to_dict())

section('EQ8: effectiveness')
print(f'Passing (with parent fix): {pct(tot.passed_fix)} {ci_txt(tot.passed_fix_lo, tot.passed_fix_hi)}; '
      f'without human fix: {pct(tot.passed_raw)} {ci_txt(tot.passed_raw_lo, tot.passed_raw_hi)}')
rm = order(rate_summary(data, ['model']), ['model'])
for _, s in rm.iterrows():
    print(f'  {s.model:22s} with fix {pct(s.passed_fix)} {ci_txt(s.passed_fix_lo, s.passed_fix_hi)}  '
          f'without fix {pct(s.passed_raw)}  correct {pct(s.correct)}')
rb = order(rate_summary(data, ['base_model']), ['base_model'])
print('Ranking of the base models (pooled with reasoning): passing',
      rb.sort_values('passed_fix', ascending=False).base_model.tolist(), '| correct',
      rb.sort_values('correct', ascending=False).base_model.tolist())
best = summary.sort_values(['passed_fix', 'passed_raw'], ascending=False).iloc[0]
print(f'Best configuration: {cfg_name(best.model, best.processing, best.prompting)}: {best.n_passed_fix}/{best.n} = '
      f'{pct(best.passed_fix)} {ci_txt(best.passed_fix_lo, best.passed_fix_hi)}, without fix {best.n_passed_raw}, '
      f'correct {best.n_correct}')
mx = summary.n_passed_raw.max()
print(f'Best without human fix ({mx}/22 = {pct(mx / 22)}):',
      [cfg_name(s.model, s.processing, s.prompting) for _, s in summary[summary.n_passed_raw == mx].iterrows()])
for dim in ['processing', 'prompting']:
    r = order(rate_summary(data, [dim]), [dim])
    print(f'By {dim}:', {s[dim]: (pct(s.passed_fix), pct(s.passed_raw)) for _, s in r.iterrows()})
print('Single vs batch per model (with fix, without fix):')
for m in MODEL_ORDER:
    g = data[data.model == m].groupby('processing')[['passed_fix', 'passed_raw']].mean()
    print(f'  {m:22s} single {pct(g.loc["single", "passed_fix"])} / {pct(g.loc["single", "passed_raw"])}   '
          f'batch {pct(g.loc["batch", "passed_fix"])} / {pct(g.loc["batch", "passed_raw"])}')
blk = data[data.fix_fill == 'parent_blocking']
dep = data[data.fix_fill.isin(['child_fixed_pass', 'child_fixed_fail'])]
print(f'Corrected parents: {len(blk)} in {blk.groupby(CONFIG).ngroups} configurations; by parent (configurations): '
      f'{blk.test_case.value_counts().to_dict()}')
print(f'Tests depending on a corrected parent: {len(dep)}; passing: {int(dep.passed_fix.sum())}; '
      f'failing: {int((~dep.passed_fix).sum())}')
print('Corrected parents per model variant:',
      blk.model.value_counts().reindex(MODEL_ORDER, fill_value=0).to_dict())
print('Recovered passing tests per model variant:',
      data[data.fix_fill == 'child_fixed_pass'].model.value_counts().reindex(MODEL_ORDER, fill_value=0).to_dict())
print(f'Additional passing tests with the human corrections: {int(data.passed_fix.sum() - data.passed_raw.sum())}')
pt = data.groupby('test_case').agg(passed=('passed_fix', 'sum'), correct=('correct', 'sum'), n=('test_case', 'size'))
print('Test cases passing in every configuration:', pt[pt.passed == pt.n].index.tolist(),
      '| in no configuration:', pt[pt.passed == 0].index.tolist(), '(correct in',
      pt.loc[pt.passed == 0, 'correct'].to_dict(), 'configurations)')
print('Lowest numbers of passing configurations:', pt.sort_values('passed').head(5).passed.to_dict())
section('EQ8: reasoning ablation (paired differences and tests: table of the statistical tests)')
for m in paired_models:
    g0, g1 = data[data.model == m], data[data.model == m + '-thinking']
    print(f'  {m}: passing {pct(g0.passed_fix.mean())} -> {pct(g1.passed_fix.mean())}; without fix '
          f'{pct(g0.passed_raw.mean())} -> {pct(g1.passed_raw.mean())}; correct {pct(g0.correct.mean())} -> '
          f'{pct(g1.correct.mean())}; recovered by corrections {int((g0.fix_fill == "child_fixed_pass").sum())} -> '
          f'{int((g1.fix_fill == "child_fixed_pass").sum())}')
    print(f'  {m}: median time per test x{med(g1, "time_generation") / med(g0, "time_generation"):.1f}, '
          f'response tokens x{med(g1, "tokens_response") / med(g0, "tokens_response"):.1f}')
print(tests[['comparison'] + [f'{c}_{s}' for c, _ in TEST_METRICS for s in ('diff', 'lo', 'hi', 'plus', 'minus', 'p', 'p_holm')]]
      .round(3).to_string(index=False))

section('EQ9: efficiency')
print('Prompt tokens per invocation (median):', reports.groupby('processing').n_tokens_prompt.median().to_dict())
print('Prompt tokens per test case, batch (median per model):',
      data[data.processing == 'batch'].groupby('model').tokens_prompt.median().round(0).to_dict())
print('Response tokens per test case (median), variants without reasoning:',
      nd.groupby(['model', 'processing']).tokens_response.median().round(0).to_dict())
print('Generation time per test case (median, s), pooled:', data.groupby('model').time_generation.median().round(1).to_dict())
print('Generation time per test case (median, s), per processing:',
      data.groupby(['model', 'processing']).time_generation.median().round(1).to_dict())
print('Batch / single median time:', {m: round(med(data[(data.model == m) & (data.processing == 'batch')], 'time_generation')
                                           / med(data[(data.model == m) & (data.processing == 'single')], 'time_generation'), 2)
                                      for m in MODEL_ORDER})
en = data.groupby(['model', 'processing']).agg(
    wh=('energy_wh', 'median'), gpu=('energy_gpu_j', 'sum'), cpu=('energy_cpu_j', 'sum'),
    sum_wh=('energy_wh', 'sum'), sum_t=('time_generation', 'sum'), passed=('passed_fix', 'sum'))
en['cpu_share'] = en.cpu / (en.cpu + en.gpu)
en['wh_per_pass'] = en.sum_wh / en.passed
en['s_per_pass'] = en.sum_t / en.passed
print(order(en.reset_index(), ['model', 'processing'])[['model', 'processing', 'wh', 'cpu_share', 's_per_pass',
                                                         'wh_per_pass']].round(2).to_string(index=False))
print(f'Total energy of the {len(data)} evaluated tests: {data.energy_wh.sum() / 1000:.1f} kWh')

section('Discussion and Conclusion')
pp_ = en.groupby(level='model')[['wh_per_pass', 's_per_pass']].agg(['min', 'max'])
print('Per passing test (min-max over processing modes):', pp_.round(1).to_dict('index'))
best_m = best_base
for m in ['llama3.3', 'muse-glimmer-thinking']:
    print(f'{m} / {best_m} per passing test: energy x{en.loc[m, "wh_per_pass"].min() / en.loc[best_m, "wh_per_pass"].max():.0f}'
          f'-x{en.loc[m, "wh_per_pass"].max() / en.loc[best_m, "wh_per_pass"].min():.0f}, time '
          f'x{en.loc[m, "s_per_pass"].min() / en.loc[best_m, "s_per_pass"].max():.0f}'
          f'-x{en.loc[m, "s_per_pass"].max() / en.loc[best_m, "s_per_pass"].min():.0f}')
print('Reasoning on / off, median energy per test case (per processing):',
      {(m, p): round(med(data[(data.model == m + '-thinking') & (data.processing == p)], 'energy_wh')
                     / med(data[(data.model == m) & (data.processing == p)], 'energy_wh'), 1)
       for m in paired_models for p in PROCESSING_ORDER})
print('Reasoning on / off, median generation time per test case (per processing):',
      {(m, p): round(med(data[(data.model == m + '-thinking') & (data.processing == p)], 'time_generation')
                     / med(data[(data.model == m) & (data.processing == p)], 'time_generation'), 1)
       for m in paired_models for p in PROCESSING_ORDER})
