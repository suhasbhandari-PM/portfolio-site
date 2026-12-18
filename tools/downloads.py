#!/usr/bin/env python3
"""downloads.py - build the public resume downloads from the private AI Builder resume.

  python tools/downloads.py

Reads Port/tools/job-search-pipeline/resume/pm-cv-ai-builder.md (private), applies the public-site limits
(no phone number; rupee values are allowed except subscription and ePaper revenue), and writes:
  public/suhas-bhandari-ai-builder-pm.pdf   one-page PDF, built with that repo's resume/tools/build.py
  public/resume.md                         the same resume as plain Markdown, for AI agents and quick reading
Fails if a phone number or a monthly subscription revenue figure is in the text.
"""
from __future__ import annotations

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
RESUME_DIR = SITE.parent / "tools" / "job-search-pipeline" / "resume"
SOURCE = RESUME_DIR / "pm-cv-ai-builder.md"
BUILD = RESUME_DIR / "tools" / "build.py"
PDF_OUT = SITE / "public" / "suhas-bhandari-ai-builder-pm.pdf"
MD_OUT = SITE / "public" / "resume.md"

# Each public edit: (pattern, replacement). Patterns must match, so a changed resume is noticed.
EDITS = [
    (r" \| \(\+91\) [\d ]+", ""),                           # phone number in the contact line
]


def public_text(text: str) -> str:
    for pattern, repl in EDITS:
        text, n = re.subn(pattern, repl, text)
        if n == 0:
            sys.exit(f"downloads.py: pattern not found, check the resume: {pattern}")
    if re.search(r"\+91|\b\d{5} \d{5}\b", text) or re.search(r"lakh a month", text):
        sys.exit("downloads.py: a phone number or a monthly subscription revenue figure is in the text")
    return text


def main() -> None:
    text = public_text(SOURCE.read_text(encoding="utf-8"))

    with tempfile.TemporaryDirectory() as tmp:
        md = Path(tmp) / "Suhas_Bhandari_AI_Builder_PM.md"
        md.write_text(text, encoding="utf-8")
        subprocess.run([sys.executable, str(BUILD), str(md)], check=True)
        shutil.copyfile(md.with_suffix(".pdf"), PDF_OUT)

    body = re.sub(r"\A---\n.*?\n---\n", "", text, flags=re.S).strip()
    note = ("<!-- Resume of Suhas V Bhandari, AI Builder PM. Plain Markdown for people and AI agents. "
            "Every project here has a case study on the portfolio site; the PDF is suhas-bhandari-ai-builder-pm.pdf. -->\n\n")
    MD_OUT.write_text(note + body + "\n", encoding="utf-8")
    print(f"wrote {PDF_OUT.name} and {MD_OUT.name}")


if __name__ == "__main__":
    main()
