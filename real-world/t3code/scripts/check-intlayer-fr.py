#!/usr/bin/env python3
"""Checks that every Intlayer dictionary of a t3code web checkout has French.

Source side: each locales/en/**.content.json has a locales/fr twin with the same
key paths. Build side (if dist/ exists): a sample of French strings is in dist.
Usage: check-intlayer-fr.py <apps/web>
"""
import json, pathlib, random, sys

web = pathlib.Path(sys.argv[1])
en_root, fr_root = web / "locales/en", web / "locales/fr"

def leaves(node, prefix=""):
    if isinstance(node, dict):
        for k, v in node.items():
            yield from leaves(v, f"{prefix}.{k}" if prefix else k)
    elif isinstance(node, list):
        for i, v in enumerate(node):
            yield from leaves(v, f"{prefix}[{i}]")
    else:
        yield prefix, node

missing_files, key_mismatch, french, untranslated = [], [], [], 0
for en_file in sorted(en_root.rglob("*.content.json")):
    fr_file = fr_root / en_file.relative_to(en_root)
    if not fr_file.exists():
        missing_files.append(str(en_file.relative_to(en_root)))
        continue
    en = dict(leaves(json.loads(en_file.read_text())["content"]))
    fr = dict(leaves(json.loads(fr_file.read_text())["content"]))
    if set(fr) - set(en):  # a renamed key: French no longer reaches the component
        key_mismatch.append((str(en_file.relative_to(en_root)), sorted(set(en) - set(fr)), sorted(set(fr) - set(en))))
    untranslated += len(set(en) - set(fr))
    french += [v for k, v in fr.items() if isinstance(v, str) and k in en and v != en[k] and len(v) > 12]

print(f"dictionaries: {len(list(en_root.rglob('*.content.json')))}, missing fr: {len(missing_files)}, renamed keys: {len(key_mismatch)}, en-only leaves (render English): {untranslated}")
for name, only_en, only_fr in key_mismatch[:20]:
    print(f"  {name}: only en {only_en[:5]} only fr {only_fr[:5]}")

dist = web / "dist"
if dist.exists():
    bundle = "".join(p.read_text(errors="ignore") for p in dist.rglob("*.js"))
    random.seed(0)
    sample = random.sample(french, min(300, len(french)))
    # Minifiers may re-escape quotes; compare on a quote-free fragment.
    found = sum(1 for s in sample if s.replace('"', "").replace("'", "")[:40] in bundle.replace('\\"', '"'))
    print(f"french strings found in dist: {found}/{len(sample)}")
    if found < len(sample) * 0.95:
        sys.exit(1)
sys.exit(1 if missing_files or key_mismatch else 0)
