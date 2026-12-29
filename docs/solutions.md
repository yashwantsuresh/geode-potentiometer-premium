# How to finish all nine circuits

These routes are deliberately spoiler-filled. Start each circuit from its initial state. Select the named rail and move one notch for each **+** or **−**. A repeated action can be executed by repeated arrow presses or a measured drag. **WAIT** is Space or the Wait turn button.

Each route was produced by breadth-first search using the same collision, linkage, budget and exact-refund rules as the playable game. The initial budget plus one-time refunds covers all actions along each route. The final exact-target step restores its own move.

| Chamber / circuit | Target A / B | Start budget | Verified actions | Left at win | Route |
|---|---:|---:|---:|---:|---|
| Blue Quartz · First light | 60 / 40 V | 3 | 4 | 1 | A+ A+ A+ A+ |
| Blue Quartz · Reverse polarity | 30 / 70 V | 4 | 5 | 2 | A− A− A− A− A− |
| Blue Quartz · Shard passage | 60 / 40 V | 4 | 5 | 1 | WAIT A+ A+ A+ A+ |
| Purple Amethyst · Dual resonance | 58 / 42 V | 4 | 5 | 1 | A+ A+ A+ A+ B+ |
| Purple Amethyst · Counterweight | 49 / 51 V | 4 | 6 | 1 | A+ A+ A+ A+ B+ A+ |
| Purple Amethyst · Violet drift | 70 / 30 V | 4 | 6 | 1 | A+ B+ B+ B+ B+ B+ |
| Crimson Reactor · Triad ignition | 61 / 39 V | 6 | 6 | 1 | B+ A+ A+ A+ A+ A+ |
| Crimson Reactor · Cascade circuit | 67 / 33 V | 5 | 6 | 2 | A− B+ B+ B+ B+ B+ |
| Crimson Reactor · Heart of the geode | 71 / 29 V | 7 | 9 | 1 | A+ B+ B+ B+ B+ B+ B+ A+ C+ |

## Last circuit, step by step

The start is 30 V on A and 70 V on B. A+ moves rail A forward while moving rail B backward; this adds a net 1 V to Motor A. B+ moves B and C forward, adding a net 6 V.

1. A+ → 31 V
2. B+ → 37 V
3. B+ → 43 V (exact refund)
4. B+ → 49 V
5. B+ → 55 V (exact refund)
6. B+ → 61 V
7. B+ → 67 V
8. A+ → 68 V
9. C+ → 71 V (exact target and refund)

The solver avoids both the rotating barrier and moving shard; do not insert extra waits into this specific route. On victory, choose **Finish campaign** to return to the map. All nine circuits remain replayable.
