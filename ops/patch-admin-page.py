#!/usr/bin/env python3
"""Swap the teacher-dashboard HTML inside the built g9-subs Worker bundle.

usage: patch-admin-page.py <worker.js> <new-admin.html> <out.js>

The bundle holds the admin page once as a cooked/raw template pair:
    var adminPage = String.raw(_a || (_a = __template([`...`], [`...`])));
This replaces that whole expression with a single JSON string literal holding
the new page, so the runtime value is the new document and nothing else moves.
Refuses if the marker appears more or less than once.
"""
import json
import sys

src_path, page_path, out_path = sys.argv[1:4]
src = open(src_path, encoding='utf-8').read()
page = open(page_path, encoding='utf-8').read().strip()

marker = 'String.raw(_a || (_a = __template([`'
if src.count(marker) != 1:
    sys.exit(f'refusing: marker appears {src.count(marker)} times')
start = src.index(marker)
tail = '`])));'
end = src.index(tail, start) + len(tail)

if page.count('`') or '${' in page:
    sys.exit('refusing: page contains a backtick or ${, which the bundle cannot hold as a literal')

replacement = 'String.raw(' + json.dumps(page, ensure_ascii=False) + ')'
patched = src[:start] + replacement + src[end:]
open(out_path, 'w', encoding='utf-8').write(patched)
print(f'ok: {len(src)} -> {len(patched)} bytes; old page {end - start} bytes, new page {len(page)} bytes')
