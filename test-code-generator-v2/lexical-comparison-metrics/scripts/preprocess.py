import re

STRING_LITERAL = r'"(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\'|`(?:[^`\\]|\\.)*`'
COMMENT_OR_STRING = re.compile(
    f"({STRING_LITERAL}|//.*?$|/\\*.*?\\*/)",
    re.MULTILINE | re.DOTALL,
)

IMPORT_PATTERNS = [
    r'^\s*import\s+.*from\s+["\'].*["\'];?\s*$',
    r'^\s*import\s+["\'].*["\'];?\s*$',
    r'^\s*import\s*\{.*\}\s*from\s*["\'].*["\'];?\s*$',
    r'^\s*import\s+\*\s+as\s+\w+\s+from\s+["\'].*["\'];?\s*$',
    r'^\s*import\s+\w+\s*,\s*\{.*\}\s*from\s+["\'].*["\'];?\s*$',
    r'^\s*(const|let|var)\s+.*=\s*require\s*\(["\'].*["\']\);?\s*$',
    r'^\s*(const|let|var)\s+\{.*\}\s*=\s*require\s*\(["\'].*["\']\);?\s*$',
    r'^\s*require\s*\(["\'].*["\']\);?\s*$',
]


def _comment_replacer(match):
    token = match.group(0)

    if token.startswith("//"):
        return ""

    if token.startswith("/*"):
        return "\n" * token.count("\n")

    return token


def strip_comments(code):
    return COMMENT_OR_STRING.sub(_comment_replacer, code)


def strip_imports(code):
    kept = []
    for line in code.split("\n"):
        if any(re.match(pattern, line) for pattern in IMPORT_PATTERNS):
            continue
        kept.append(line)
    return "\n".join(kept)


def normalize(code):
    code = code.replace("\r\n", "\n").replace("\r", "\n")
    code = re.sub(r"\n\s*\n\s*\n+", "\n\n", code)
    code = re.sub(r"[ \t]+$", "", code, flags=re.MULTILINE)
    return code.strip()


def preprocess(code):
    return normalize(strip_imports(strip_comments(code)))
