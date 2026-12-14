# Kids clue editorial review
Generation stopped at the pinned staging revision in scope.json. Main and staging were not changed. This branch contains review evidence and proposed dispositions, not runtime changes.
Run `node question-review/inventory.cjs --summary` or capture its full JSON to /tmp. Use a full clone with both pinned commits and origin/main. IDs are immutable as long as scope.json is unchanged. If live changes, reconcile against the additional release separately, not by renumbering this inventory.
Review each unseen (answer, tier, exact clue) editorially. An identical triple staged and live can share a decision if the IDs are cross-referenced; same clue in a different tier is not interchangeable. Reuse the prior live Easy review only for the unchanged exact triples it covered. Inspect Medium and Hard live first, then staged Easy, Medium and Hard. Use separate range ledgers, TSV pipe-delimited columns (ID|disposition|optional rationale, alias, or proposed clue); verify IDs against inventory. Never infer age suitability from a structural lint result.
Easy ages 5–7: familiar and spellable, short plain clue (15 words is a guideline), one reasonable answer given the gameplay cues. Medium ages 8–10: familiar or classroom knowledge with enough context. Hard ages 11+: accessible specialist knowledge with enough context. Keep the answer, clarify, propose an alias, move up/down, or hold/remove. Flag facts you cannot verify and don't clear them until resolved. Do not add new questions. Keep production, DEV, and the original staging branch untouched. At completion validate the proposed result against whole-game A–Z, answer length, collisions and saved-game compatibility before recommending release. Do not publish without fresh approval.

## Staged Easy fixes (review candidate only)

Run `node question-review/build-staged-easy.cjs --verify` to reproduce and validate
`staged-easy-candidate.json`. Its `rows` are ready for a local Kids Easy test
index, not wired into the shipped game. It reuses 506 exact live clues rather
than adding another copy, excludes 477 duplicate or unsuitable clues, and
places 163 clues in `mediumReview` for Medium wording checks before use there.
One additional explicit shortening requested by the Easy ledger is logged in
`easy-integration-adjustments.tsv`. No generation, production changes, or change
to the frozen staging source. `node question-review/test-staged-easy.cjs` checks
the real app's Kids clue index, puzzle selection, and answer handling against
the pinned base without modifying app assets.
