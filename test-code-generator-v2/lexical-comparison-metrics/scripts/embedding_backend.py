import os

import numpy as np
import torch
from sentence_transformers import SentenceTransformer

MODEL_PATH = os.getenv("COSINE_MODEL_PATH", r"C:\Models\Qwen3-Embedding-4B")
BATCH_SIZE = int(os.getenv("COSINE_BATCH", "8"))
MAX_LENGTH = int(os.getenv("COSINE_MAX_LENGTH", "2048"))


class Embedder:
    def __init__(self):
        try:
            self.model = SentenceTransformer(
                MODEL_PATH,
                device="cuda",
                model_kwargs={"torch_dtype": torch.bfloat16},
            )
            self.dtype = "bfloat16"
        except Exception:
            self.model = SentenceTransformer(MODEL_PATH, device="cuda")
            self.dtype = "float32"

        self.model.max_seq_length = MAX_LENGTH
        self.batch_size = BATCH_SIZE

    @property
    def tokenizer(self):
        return self.model.tokenizer

    def token_count(self, text):
        return len(self.tokenizer(text, add_special_tokens=False)["input_ids"])

    def embed(self, texts):
        batch = self.batch_size

        while True:
            try:
                vectors = self.model.encode(
                    texts,
                    batch_size=batch,
                    convert_to_numpy=True,
                    normalize_embeddings=True,
                    show_progress_bar=False,
                )
                vectors = np.asarray(vectors, dtype=np.float32)
                norms = np.linalg.norm(vectors, axis=1, keepdims=True)
                return vectors / np.maximum(norms, 1e-12)
            except Exception as error:
                if "out of memory" not in str(error).lower() or batch == 1:
                    raise
                batch = max(1, batch // 2)
                torch.cuda.empty_cache()
                print(f"OOM: batch reduced to {batch}", flush=True)
