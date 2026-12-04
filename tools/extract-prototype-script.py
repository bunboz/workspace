#!/usr/bin/env python3
"""Tách script nội tuyến của prototype/index.html ra prototype/_index-script.js để Graphify đọc (AST, không tốn token).
Chạy lại mỗi khi prototype đổi, rồi `graphify update`."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / 'prototype'
html = (root / 'index.html').read_text(encoding='utf-8')
parts = [m for m in re.findall(r'<script>(.*?)</script>', html, flags=re.S) if len(m) > 2000]
(root / '_index-script.js').write_text('// SINH TỰ ĐỘNG từ index.html (tools/extract-prototype-script.py). Không sửa tay.\n' + '\n;\n'.join(parts), encoding='utf-8')
print('ok', sum(len(p) for p in parts), 'ký tự')
