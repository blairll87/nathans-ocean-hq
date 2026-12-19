# nathans-ocean-hq
## Story Quest (story-quest.html), current setup — read before changing
- **7 chapters in 4 worlds** (scaled down to one week, Dec 18): Ch 1–2 Hero HQ, Ch 3–4 Villain's Lair, Ch 5 Map Maker (plan + build in one chapter), Ch 6–7 Story Studio.
- **Unlocks Mon Jan 4, 2027.** The teaser shows from Dec 14. Dates live in `story-quest.html` (`UNLOCK`) and in `SQ_UNLOCK` in `index.html` + `galaxy-src/base.html`.
- Things that count chapters by number and must match if chapters change:
  - `SQ_WORLDS=[[1,2],[3,4],[5,5],[6,7]]` in `index.html` and `galaxy-src/base.html` (Mission Control signal meter).
  - Galaxy crew in `galaxy-src/gx-core.js`: hero after `done[1]`, sidekick and villain after `done[3]`, all characters built after `done[4]`.
- Notebooks and the map drawing are bonus questions (`opt:true`, +25 XP each).
- After editing galaxy-src, run `python3 galaxy-src/build.py`.
