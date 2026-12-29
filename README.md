# Geode Potentiometer

A cinematic, original 2D electrical puzzle game for the browser. Explore three crystalline chambers and restore nine circuits by dividing exactly 100 V between twin motors.

## Play

Choose **Begin descent** and complete the available circuits in order. Every successful circuit unlocks the next one. The chamber map retains your best scores and progression in browser storage.

- **Left / Right** or **A / D** move the selected rail one notch.
- **Up / Down** or **W / S** select one of the weighted rails.
- Click a rail notch to move one step toward it, or drag its crystal knob across multiple notches. Every crossed notch costs one move.
- **Space** or **Wait turn** advances the obstacles at the cost of one move.
- **R** or **Restart** restores the starting circuit. **Esc** opens the map.
- Use the interactive **Guide** for a practice voltage divider. On touchscreens, the rail buttons provide direct controls and blocked-notch readouts.

The 100 V supply remains constant. Motor A receives the sum of each rail's notch number multiplied by its voltage weight. Motor B receives the remainder. Match both target voltages exactly.

The move budget is strict. Each legal action costs one move. A marked exact-voltage checkpoint or the exact target refunds one move once per circuit. Collisions also cost a move while leaving the sliders in their original positions. Mechanical endpoint limits spend nothing. A shard or gate advances after every accepted action, including a collision or wait. Links activate when the source rail is moved directly, and all linked destinations must stay within their bounds.

## Chambers

| Chamber | Circuits | Mechanisms |
|---|---:|---|
| Blue Quartz | 3 | Single rail, reverse tuning, moving shard |
| Purple Amethyst | 3 | Weighted dual rails, counterweights, linked shard collision |
| Crimson Reactor | 3 | Three weighted rails, rotating gates, compound links |

## Score

A victory starts at 1,000 points. Remaining moves and one-time refunds increase that score, while actions and collisions reduce it. The best score for each completed circuit persists. A loss scores zero.

For a spoiler-filled walkthrough and the mathematical proof output, see [all nine verified solutions](docs/solutions.md).

## Run locally

```bash
npm ci
npm start
```

Open `http://127.0.0.1:4173`. The game uses HTML5 Canvas, JavaScript modules, local artwork, fonts, and Web Audio. There is no runtime framework or external service dependency.

Run `npm run build` to generate the production static site in `dist/`. The Vercel configuration uses this output directory and the optimized WebP artwork.

## Verification

```bash
npm test
npm run test:browser
```

The unit suite checks voltage conservation, state transitions, collision timing, linkage limits, refunds, victory/loss and persistent progress. The breadth-first solver enumerates legal actions and verifies every circuit with the real transition rules.

The browser suite plays through all nine circuits in Chromium with actual keyboard, mouse, and touch input, checks collisions and losses in each chamber, validates scores, restarts, audio and persistence, and captures screenshots in `test-results/`. Install Chromium with `npx playwright install chromium` if a compatible local Chrome/Edge browser is unavailable. To test a deployed copy, set `BASE_URL` to its URL.

Original environment and stator artwork is recorded in [assets/ART.md](assets/ART.md). Locally bundled Barlow typefaces include their license files.

Development follows 30 individually pushed implementation milestones, with phase 31 reserved for final deployment and verification. View the history with `git log --reverse --oneline`.
