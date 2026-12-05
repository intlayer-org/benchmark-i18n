#!/usr/bin/env python3
"""Renames French keys after the Intlayer compiler renamed colliding English keys.

When a fr dictionary has a key the en twin lost, and the en twin gained a key with
the same stem (`foo` -> `foo1`), the French value moves to the new key.
Usage: sync-fr-keys.py <apps/web> [--dry-run]
"""
import json, pathlib, re, sys

web = pathlib.Path(sys.argv[1])
dry = "--dry-run" in sys.argv
stem = lambda key: re.sub(r"\d+$", "", key)
moved = 0
for en_file in sorted((web / "locales/en").rglob("*.content.json")):
    fr_file = web / "locales/fr" / en_file.relative_to(web / "locales/en")
    if not fr_file.exists():
        continue
    en, fr = json.loads(en_file.read_text()), json.loads(fr_file.read_text())
    only_en = [k for k in en["content"] if k not in fr["content"]]
    only_fr = [k for k in fr["content"] if k not in en["content"]]
    changed = False
    for old in only_fr:
        candidates = [k for k in only_en if stem(k) == stem(old)]
        if len(candidates) == 1:
            fr["content"][candidates[0]] = fr["content"].pop(old)
            only_en.remove(candidates[0])
            moved += 1
            changed = True
            print(f"{fr_file.relative_to(web)}: {old} -> {candidates[0]}")
    if changed and not dry:
        fr_file.write_text(json.dumps(fr, ensure_ascii=False, indent=2) + "\n")
print(f"moved {moved} keys")
