#!/usr/bin/env python3
"""Reject broken URL schemes in source Markdown links."""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1] / "content" / "pages"
BROKEN_SCHEME = re.compile(r"https?:\s+//|https?\s*:\s+//", re.IGNORECASE)
errors = []
for path in ROOT.rglob("*.md"):
    for number, line in enumerate(path.read_text().splitlines(), 1):
        if BROKEN_SCHEME.search(line):
            errors.append(f"{path.relative_to(ROOT)}:{number}: malformed URL scheme")
if errors:
    print("\n".join(errors))
    sys.exit(1)
print("No space-corrupted HTTP links in content pages.")
