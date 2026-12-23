# Prompt Pet

**English** · [Česky](README.cs.md)

A pixel pet for [Claude Code](https://claude.com/claude-code): a cat that sits beside your prompt. It blinks, paws
along while Claude works, is glad when the work is done, and falls asleep when it is quiet. Click it and it shows
you its paw.

![The cat blinks, works, is glad, shows its paw and falls asleep, then the other cats take turns](docs/demo.gif)

## Install

At the prompt of a terminal session:

```
/plugin install prompt-pet --marketplace outrider007/prompt-pet
```

Or from a shell:

```
claude plugin install prompt-pet --marketplace outrider007/prompt-pet
```

The cat shows in the terminal's fullscreen layout and in the desktop app's Code tab. It hides while Claude Code
asks you something, or when the window is too narrow.

## Commands

| Command | What it does |
| --- | --- |
| `/pet` | pets the cat (or click it) |
| `/pet model` | switches to the next cat |
| `/pet model meowl` | picks one: `snowmei`, `meimei`, `ginger`, `tabby`, `black`, `siamese`, `calico`, `meowl` |
| `/pet name Lisa` | renames the cat that sits there |
| `/pet hide`, `/pet show` | hides it, brings it back |
| `/pet lang cs` | switches to Czech |
| `/pet help` | shows all of this |

![All the cats, and what they do after a click](docs/cats.png)

Each chat keeps its own cat. A new chat starts with the last one you used.

The language follows your system: Czech for Czech and Slovak, English for the rest. `/kitty` and
`/kocka` do the same as `/pet`, and all three understand both languages.

## Your own cat

Tell Claude what you want. The mod brings a guide with it, so Claude knows how:

> Add a black and white cat with green eyes.

> Make me a cat from this photo: ~/Pictures/lisa.jpg

> Find a picture of the grumpy cat meme and draw it for me.

Claude draws it, checks the preview and saves it to `~/.claude/prompt-pets/`. Your cats stay there when the mod
is updated, and your photo is not copied anywhere. To share a cat, send its JSON file.

To draw one by hand, see the [guide](skills/design-pet/SKILL.md).

## Good to know

- The mod runs on your computer, uses no tokens for the animation and sends nothing anywhere.
- If you have your own status line, leave about 15 columns free on the right, or its end is cut off.

## Credits

Snowmei and Meimei are drawn after the meme
[Snow Leopard Paws at You](https://knowyourmeme.com/memes/snow-leopard-paws-at-you), Meowl after
[Meowl](https://knowyourmeme.com/memes/meowl). The pixel art here is original.

Not affiliated with Anthropic. [MIT license](LICENSE).
