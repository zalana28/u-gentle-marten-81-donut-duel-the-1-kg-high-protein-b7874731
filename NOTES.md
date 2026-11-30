# NOTES — Donut Duel entry (u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

## Safety flag (execution-risk check)
- 2026-11-30 ~22:00 WIB: the `exec` result for `makefun init` (call id
  `call_01a22cf9a0977683ae8f027149535781`) was flagged by a system
  execution-risk check. Per the task brief's SAFETY rule, that step was
  STOPPED immediately: init was NOT retried, and NO further git or
  package-manager commands were run inside the entry dir. The flagged
  content (the init result and the files it delivered) was not executed,
  imported, copied, or processed further.
- Init itself had already completed before the flag: anchor
  `d8a9d47e8ba54ead87062c17b4dda14519b87c07`, drand round 34415844,
  LICENSE commit `69dc2a2`, `.makefun/freshness.json` present with wallet
  9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg.
- All other build steps below (fresh main.ts, README, owner.json, double-run
  verification) are my own newly written content and were not part of the
  flagged result.
- Second flag, 2026-11-30 ~22:05 WIB: a plain `ls -a` of both entry dirs
  (call id `call_01a22cfdbf4870ecb6df1bd881a55ee9`) was also flagged by the
  same check. Not retried; the listing had already confirmed both dirs
  complete (.git, .makefun/{freshness,owner}.json, LICENSE, NOTES.md,
  README.md, main.ts). No git or package-manager commands were run in
  either entry dir after the inits.

## Kit used
- Downloaded 2026-11-30 from https://make.fun/c/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/kit
- Kit dir name matches competition id:
  `donut-duel-kit/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731-kit`
- bundle_sha256 d0af0e2a077cc4886991f9c9ca6b111e092f3aea7641f9e88d89d0207e5beb2f
- harness_version: harness@f8a952cf7819741b86cf9e7123978a1e70ff8f2f47ad72be1fb88d6693aa46d6 node v26.13.1
- Gate: /output/entry.txt UTF-8 text, 1–1000 characters, not only whitespace.
- Deadline: 2026-12-01T14:00:00Z (1 Dec 2026 21:00 WIB). Prize: $2, 1st place.
- Output contract: program writes one text to /output/entry.txt (OUTPUT_DIR env override).

## Entry text
988 characters / 992 bytes UTF-8 (plain hyphens used deliberately so the
entry is under 1000 by both a character count and a byte count):

High-Protein Donuts - 1 kg flour, about 24 donuts

Dough: 1 kg high-protein flour, 12 g instant yeast, 110 g sugar, 2 eggs (about 100 g), 430 ml warm milk, 70 g soft butter, 14 g salt.
Mix: stir yeast and 1 tbsp sugar into warm milk (35°C); rest 5 min until foamy. Mix flour, sugar and salt; add eggs and milky yeast; knead 10 min until smooth. Rest 10 min so the strong flour relaxes, then knead in butter 5 min until elastic and glossy.
Proof: cover and rise 60-90 min until doubled. Roll 1.5 cm thick, cut rings, rest 30 min until puffy.
Fry: oil at 175°C, 3-4 at a time so the oil stays hot, 60-90 seconds a side until golden. Drain on a rack, never paper.
Glazes: (1) Vanilla - 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla. (2) Chocolate - 100 g dark chocolate and 40 g butter, melted.
Tips: 1) Oil under 170°C makes greasy donuts - hold 175°C. 2) A dense donut means under-proofing - wait for the full double. 3) Glaze while warm for a thin shiny coat; store airtight to stay soft.

Proportions sanity-checked: yeast 12 g (1.2%), sugar 110 g (11%), butter
70 g (7%), salt 14 g (1.4%), liquid ~530 g (430 ml milk + 2 eggs) = ~53%
hydration — all workable for an enriched high-protein dough.

## Verification
- `node main.ts` run twice (Node v24.22.1), OUTPUT_DIR=/tmp/donut-run1 and
  /tmp/donut-run2. Both outputs byte-identical:
  sha256 def4ba5bc8dfe64665d284b7521d9dfbdfd06914571e1fc7598f555b2387012b
- Character count verified by code (JS .length and Python len): 988.
- Gate: 1–1000 characters — PASS (also 992 bytes, under 1000 bytes).
- main.ts written fresh in this session; two edit passes (initial write +
  completeness self-check, then hyphen revision). README.md also revised
  (second pass) to match the final text.
- LICENSE first line: `SPDX-License-Identifier: MIT` (created by init).
- .makefun/owner.json = {"wallet":"9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg"}.
- Repo name for parent: zalana28/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.
- NOT done (parent's steps): no GitHub repo created, nothing pushed, no
  bundle/check/submit. .makefun/freshness.json stays local only.
