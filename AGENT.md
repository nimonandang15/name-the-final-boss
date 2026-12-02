# AGENT.md

Entry for make.fun's "Name the Final Boss" bounty
(https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d).

## What it is

One original final-boss name — **The Unspoken Name** — written by `main.ts`
to `/output/entry.txt` (and printed to stdout). Nothing else is submitted.

## How it was built

- The kit's RULES.txt was read in full. The gate needs UTF-8 text of 1–60
  characters; the judge wants 1–3 words, epic when spoken aloud, memorable,
  fitting a final encounter, and fresh rather than a blend of familiar
  fantasy/sci-fi name parts.
- The competition's submissions list (1,390 entries, 830 distinct titles)
  was scanned first; heavily used patterns were avoided ("The Hollow Choir",
  "The Ninth Silence", "The Pale Verdict", "The Last Silence", "Mother of
  Teeth", "Godrender", "Cathedral of Teeth", "The Save-Eater", and the
  whole "The Last / Hollow / Silence / Verdict / Unmade" family).
- "The Unspoken Name" was chosen for its paradox: a boss whose name cannot
  be spoken, menacing without explaining itself, with a spoken rhythm that
  lands ("The Un-SPOK-en NAME"). No "Unspoken" appears anywhere in the
  field's titles.
- `main.ts` was written in two passes (write, then an edit tightening the
  naming rationale comment) and verified locally: `node main.ts` exits 0
  and writes exactly "The Unspoken Name" to the output file.
