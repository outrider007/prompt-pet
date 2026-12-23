# prompt-pet

A Claude Code mod: a pixel cat beside the prompt. One codebase speaks Czech and English.

**Someone wants a cat of their own, or a change to one?** Follow `skills/design-pet/SKILL.md`. Such a cat is a
JSON file in `~/.claude/prompt-pets/`, so do not edit this code for it.

**Changing the mod itself:**

| File | What it does |
| --- | --- |
| `hooks/register.tsx` | the command, moods, clicks, and which chat has which cat |
| `hooks/cats.ts` | the built-in cats |
| `hooks/compose.ts` | a cat and a mood into pixels; checks a person's cat |
| `hooks/sprites.ts`, `hooks/pet.tsx` | pixels into characters; drawing and the pointer |
| `hooks/custom.ts` | reads the person's own cats |
| `hooks/texts.ts` | every text, in both languages |
| `types/index.d.ts` | types and the mod's state |

- Add every text to both `cs` and `en` in `hooks/texts.ts`, and keep `README.md` and `README.cs.md` alike.
- A new built-in cat goes into `CATS` in `hooks/cats.ts`. If its id is a Czech word, give it `english`. Then
  redraw the picture: `node skills/design-pet/scripts/preview.mjs --all docs/cats.png`.
- `hooks/cats.ts` and `hooks/compose.ts` import types only: the preview script runs them in Node.
- The engine follows `$` into another file only through a `function` declaration, not an arrow function.
- Before a commit: `claude plugin validate .` and `claude plugin test .`
- Raise `version` in `.claude-plugin/plugin.json` with each release.
- `.claude-plugin/types/` is written by Claude Code and lists the tools connected on that computer. Never
  commit it.
