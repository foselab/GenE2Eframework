from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASELINE = ROOT / "baseline"
OUTPUT = ROOT / "output"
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

        baseline[f"baseline::{key}"] = content

    return baseline


def iter_generated():
    for processing in PROCESSING:
        base = OUTPUT / processing

        if not base.is_dir():
            continue

        for configuration in sorted(p for p in base.iterdir() if p.is_dir()):
            for model in sorted(p for p in configuration.iterdir() if p.is_dir()):
                folders = {test_key(path): path.parent for path in model.rglob("*.spec.js")}

                for key in sorted(folders):
                    content = read_pair(folders[key], key)

                    if content is None:
                        continue

                    yield (
                        model.name,
                        processing,
                        configuration.name,
                        key,
                        f"{model.name}|{processing}|{configuration.name}|{key}",
                        content,
                    )
