#!/usr/bin/env python3
"""Assemble browser modules into the classic script used by Pages and file://."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
PARTS = [
    "src/domain/labels.js",
    "src/domain/bp-debate.js",
    "src/components/ranking-board.js",
    "src/core/notebook-model.js",
    "src/components/app-shell.js",
    "src/domain/call-results.js",
    "app.js",
]

chunks = ['"use strict";']
for relative in PARTS:
    source = (ROOT / relative).read_text()
    source = re.sub(r"^import .*;\s*$", "", source, flags=re.MULTILINE)
    source = re.sub(r"^export (?=(?:const|function|class)\b)", "", source, flags=re.MULTILINE)
    chunks.append(f"\n// --- {relative} ---\n{source.strip()}")

(ROOT / "app.bundle.js").write_text("\n".join(chunks) + "\n")
print("Built app.bundle.js from reusable source modules.")
