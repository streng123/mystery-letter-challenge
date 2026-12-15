# Reviewed Kids expansion: unpublished release candidate
Tested against main `19154d9fdf7f7391f006db428748f22bb019c951` (v1.8.11, including mystery-word facts). Candidate v1.8.12 only adds reviewed Kids clues and their clue-specific accepted answers; existing live clues, Adult content, and facts are preserved. The distinct live-bank age-fit overlay is not included.

- 10,408 staged entries accounted for: 1,705 already-live exact matches; 751 held or excluded; 7,952 new Kids clues (3,084 Easy, 3,332 Medium, 1,536 Hard).
- 228 final destination decisions after the separate Easy-to-Medium review. Minimum whole-game distinct answers for any letter: 12 Easy, 18 Medium, 23 Hard.
- Mobile-width Chromium passed upgrade, saved answer, all letters, typed alias, two swaps then skip, offline launch, and unchanged Adult bank. Editorial age fit was not live-tested with children; a physical iPhone was not tested.

From the review checkout, recreate the same candidate in temporary directories:
```sh
base=$(mktemp -d)
candidate=$(mktemp -d)
git archive 19154d9fdf7f7391f006db428748f22bb019c951 | tar -x -C "$base"
cp -a "$base/." "$candidate/"
node question-review/build-reviewed-kids.cjs "$candidate"
python question-review/test-reviewed-kids-browser.py "$base" "$candidate"
```

The browser test uses Python Playwright and Chromium (set CHROMIUM_BIN if needed). Expansion asset SHA-256: `5ee6ea314b6faf24cb530abff8ef26f43d258630f7ce8d2baebb5aa8f184c3b5`. The only release files are app.js, index.html, sw.js, and reviewed-kids-expansion.js. Before a separate production authorization, fetch main and rebuild/retest on it if it advanced. No branch was promoted by this review.
