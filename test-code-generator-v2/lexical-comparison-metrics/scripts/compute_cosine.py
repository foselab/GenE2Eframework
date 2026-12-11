import hashlib
import json
import os
import sys
import time
from pathlib import Path

import numpy as np
from transformers import AutoTokenizer

from corpus import iter_generated, load_baseline
from embedding_backend import MODEL_PATH, Embedder
from preprocess import preprocess

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / "embedding-cache.npz"
OUTPUT = ROOT / "cosine-cache.jsonl"
STATE = ROOT / "cosine-progress.json"
CHUNK = 64


def text_id(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()[:24]


def save_state(done, total, phase, extra=None):
    payload = {"done": done, "total": total, "phase": phase, "updated": time.strftime("%H:%M:%S")}
    if extra:
        payload.update(extra)
    STATE.write_text(json.dumps(payload), encoding="utf-8")


def load_cache():
    if not CACHE.is_file():
        return {}, np.zeros((0, 0), dtype=np.float32)

    data = np.load(CACHE, allow_pickle=False)
    keys = [str(key) for key in data["keys"]]
    return dict(zip(keys, data["vectors"])), data["vectors"]


def main():
    baseline_texts = {key: preprocess(text) for key, text in load_baseline().items()}
    generated = []

    for model, processing, configuration, test_case, key, text in iter_generated():
        generated.append((model, processing, configuration, test_case, key, preprocess(text)))

    unique = {}
    for text in baseline_texts.values():
        unique[text_id(text)] = text
    for _, _, _, _, _, text in generated:
        unique[text_id(text)] = text

    total = len(unique)
    print(f"Unique texts: {total} (baseline {len(baseline_texts)}, generated cells {len(generated)})", flush=True)

    cached, _ = load_cache()
    missing = [key for key in unique if key not in cached]
    print(f"Already cached: {len(cached)} | to compute: {len(missing)}", flush=True)

    if missing:
        embedder = Embedder()
        print(f"Model loaded: {embedder.dtype}, dim {embedder.model.get_embedding_dimension()}", flush=True)

        for start in range(0, len(missing), CHUNK):
            chunk = missing[start:start + CHUNK]
            vectors = embedder.embed([unique[key] for key in chunk])

            for key, vector in zip(chunk, vectors):
                cached[key] = vector

            np.savez(
                CACHE,
                keys=np.array(list(cached.keys())),
                vectors=np.stack([cached[key] for key in cached]),
            )
            save_state(min(len(cached), total), total, "embedding")
            print(f"embedded {min(len(cached), total)}/{total}", flush=True)

    tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)
    tokens = {
        key: len(tokenizer(text, add_special_tokens=False)["input_ids"])
        for key, text in unique.items()
    }
    max_length = int(os.getenv("COSINE_MAX_LENGTH", "2048"))

    save_state(total, total, "scoring")
    records = []

    for model, processing, configuration, test_case, key, text in generated:
        baseline_key = f"baseline::{test_case}"

        if baseline_key not in baseline_texts:
            records.append({
                "model": model,
                "processing": processing,
                "configuration": configuration,
                "test_case": test_case,
                "status": "missing_baseline",
            })
            continue

        if text_id(baseline_texts[baseline_key]) not in cached or text_id(text) not in cached:
            records.append({
                "model": model,
                "processing": processing,
                "configuration": configuration,
                "test_case": test_case,
                "status": "missing_embedding",
            })
            continue

        baseline_vector = cached[text_id(baseline_texts[baseline_key])]
        generated_vector = cached[text_id(text)]
        cosine = float(np.dot(baseline_vector, generated_vector))
        generated_tokens = tokens.get(text_id(text), 0)

        records.append({
            "model": model,
            "processing": processing,
            "configuration": configuration,
            "test_case": test_case,
            "cosine": cosine,
            "embedding_model": "Qwen3-Embedding-4B",
            "dim": int(baseline_vector.shape[0]),
            "tokens": generated_tokens,
            "truncated": bool(max_length and generated_tokens > max_length),
            "status": "ok",
        })

    with OUTPUT.open("w", encoding="utf-8") as handle:
        for record in records:
            handle.write(json.dumps(record, ensure_ascii=False) + "\n")

    ok = sum(1 for record in records if record["status"] == "ok")
    truncated = sum(1 for record in records if record.get("truncated"))
    save_state(total, total, "done", {"records": len(records), "ok": ok})
    print(f"Wrote {len(records)} records: ok={ok} truncated={truncated}", flush=True)
    print(f"Cache: {OUTPUT}", flush=True)

    return 0 if ok == len(records) else 1


if __name__ == "__main__":
    sys.exit(main())
