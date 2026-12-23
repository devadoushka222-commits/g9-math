#!/usr/bin/env python3
"""Swap the teacher-dashboard HTML inside the g9-subs Worker script.

usage: patch-worker.py <worker-source.js> <new-admin.html> <out.js>

Finds the single inline HTML document (from <!doctype html to </html>) in the
Worker source and replaces it with the new page. Refuses when it finds zero or
more than one document, so a wrong source can never be half-patched.
"""
import re
import sys

src_path, page_path, out_path = sys.argv[1:4]
src = open(src_path, encoding='utf-8').read()
page = open(page_path, encoding='utf-8').read().strip()

starts = [m.start() for m in re.finditer(r'<!doctype html', src, re.I)]
ends = [m.end() for m in re.finditer(r'</html>', src, re.I)]
if len(starts) != 1 or len(ends) != 1:
    sys.exit(f'refusing: found {len(starts)} doctypes and {len(ends)} </html> in {src_path}')
if ends[0] < starts[0]:
    sys.exit('refusing: </html> before <!doctype html')
patched = src[:starts[0]] + page + src[ends[0]:]
open(out_path, 'w', encoding='utf-8').write(patched)
print(f'ok: {len(src)} -> {len(patched)} bytes ({len(page)} page bytes)')
