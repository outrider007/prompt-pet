# prompt-pet

A Claude Code mod: a pixel pet beside the prompt. One codebase speaks Czech and English.

**Someone wants a pet of their own, or a change to one?** Follow `skills/design-pet/SKILL.md`. Such a pet is a
JSON file in `~/.claude/prompt-pets/`, so do not edit this code for it.

**Changing the mod itself:**

| File | What it does |
| --- | --- |
| `hooks/register.tsx` | the command, moods, clicks, and which chat has which pet |
| `hooks/pets/` | the built-in pets, one file per species; `index.ts` joins them |
| `hooks/pets/art.ts` | small steps that turn one drawing into all moods |
| `hooks/compose.ts` | a pet and a mood into pixels; checks a person's pet |
| `hooks/sprites.ts`, `hooks/pet.tsx` | pixels into characters; drawing and the pointer |
| `hooks/custom.ts` | reads the person's own pets |
| `hooks/texts.ts` | every text, in both languages |
| `types/index.d.ts` | types and the mod's state |

- Add every text to both `cs` and `en` in `hooks/texts.ts`, and keep `README.md` and `README.cs.md` alike.
- A new built-in pet goes into the file of its species in `hooks/pets/`. If its id is a Czech word, give it
  `english`. Add it to the table in both READMEs, then redraw the picture:
  `node skills/design-pet/scripts/preview.mjs --all docs/pets.png`.
- The preview script runs `hooks/pets/` and `hooks/compose.ts` in Node, so imports there end in `.ts` or bring
  types only.
- Pets are own drawings in a general style. Do not copy art or names from a game, a film or a brand.
- The engine follows `$` into another file only through a `function` declaration, not an arrow function.
- Before a commit: `claude plugin validate .` and `claude plugin test .`
- Raise `version` in `.claude-plugin/plugin.json` with each release.
- `.claude-plugin/types/` is written by Claude Code and lists the tools connected on that computer. Never
  commit it.
