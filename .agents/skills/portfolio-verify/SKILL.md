---
name: portfolio-verify
description: "Run static verification checks on Phan Tue Anh's Digital Portfolio (links, assets, em-dashes, synchronous theme script, and attachments) before deploy."
---

# Portfolio Verify Playbook

Use this earned skill after editing any HTML/CSS/JS file in the portfolio to enforce Layer 2 (Static Analysis) constraints without relying on memory.

## Verification Command

Run from the repository root:

```bash
python3 -c "
import os, re

pages = ['index.html', 'projects.html', 'summary.html', 'bai-1.html', 'bai-2.html', 'bai-3.html', 'bai-4.html', 'bai-5.html', 'bai-6.html']
errors = []

for p in pages:
    if not os.path.exists(p):
        errors.append(f'Missing page: {p}')
        continue
    c = open(p, encoding='utf-8').read()
    if '—' in c:
        errors.append(f'{p}: contains forbidden em-dash (—)')
    if 'assets/main.js\" defer' in c:
        errors.append(f'{p}: main.js must not use defer (causes theme flash)')
    for link in re.findall(r'(?:href|src)=\"([^\"]+)\"', c):
        if link.startswith(('http://', 'https://', '#', 'mailto:', 'tel:')):
            continue
        clean = link.split('?')[0].split('#')[0]
        if clean and not os.path.exists(clean):
            errors.append(f'{p}: broken local link -> {link}')

if errors:
    print('VERIFICATION FAILED:')
    for e in errors:
        print(' -', e)
    raise SystemExit(1)
else:
    print(f'VERIFICATION PASSED: {len(pages)} pages clean (0 broken links, 0 em-dashes, 0 theme-flash bugs).')
"
```

## Pass Criteria
- Exit code `0` with `VERIFICATION PASSED`.
- If any check fails, fix the root cause and re-run until green.
