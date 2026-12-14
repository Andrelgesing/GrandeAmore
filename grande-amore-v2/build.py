#!/usr/bin/env python3
"""Build only the public PWA assets; development tools and notes stay private."""
from pathlib import Path
import shutil
ROOT = Path(__file__).resolve().parent
DIST = ROOT / 'dist'
if DIST.exists():
    shutil.rmtree(DIST)
DIST.mkdir()

def copy_asset(source, destination):
    # Buffered copies avoid macOS fast-copy stalls on cloud-backed workspace files.
    Path(destination).write_bytes(Path(source).read_bytes())
    return destination

FILES = ['legendary-policy.js','duel-policy.js','index.html','app.css','app.js','account.js','profile.js','upcoming.js','team-assignments.js','club.js','weekly-mvp.js','weekly-mvp.css','config.js','seed.js','players.js','goals.js','matches.js','season.js','fight.js','match-archive.css','manifest.webmanifest','player-placeholder.svg','service-worker.js','_headers','robots.txt']
for name in FILES:
    copy_asset(ROOT / name, DIST / name)
for name in ['templates','icons','players','arenas','assets','fantasy']:
    shutil.copytree(ROOT / name, DIST / name, copy_function=copy_asset)
print(f'Built {sum(p.is_file() for p in DIST.rglob("*"))} public assets in {DIST}')

# Main release can be indexed; preview remains excluded from search engines.
import sys
if '--production' in sys.argv:
    page=DIST/'index.html'
    page.write_text(page.read_text().replace('V2 · Test app','Grande Amore').replace('On this device','Live club data').replace('Try a matchup. Preview votes affect this device only.','Choose your winner. Your vote updates the club’s shared Elo ratings.').replace('Grande Amore V2 · Development preview','Grande Amore · Club app').replace('Test feedback is saved','Feedback is saved'))
    p=DIST/'_headers'
    p.write_text(p.read_text().replace('  X-Robots-Tag: noindex, nofollow\n',''))
    (DIST/'robots.txt').write_text('User-agent: *\nAllow: /\n')
