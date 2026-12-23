---
name: design-pet
description: Draws a new pixel pet (a cat, dog, bird, fish or any other animal) for the prompt-pet mod, the pet beside the prompt that /pet controls (also /kocka and /kitty), or changes one that is there. Use when the person describes a pet they want there, gives a photo of their own animal, names an animal or a meme from the internet, or wants other colors, eyes, ears, paws or moods. Also in Czech, such as "přidej mi kočku", "udělej psa podle fotky", "chci tam svoji kočku", "změň jí barvu".
---

# Design a pet

A pet is one JSON file in the person's own folder:

`~/.claude/prompt-pets/<id>.json` (under `$CLAUDE_CONFIG_DIR` instead of `~/.claude` where that is set)

The mod reads the folder by itself: no code to change, nothing to reload, and an update of the mod never
touches it. `<id>` is what the person types in `/pet model <id>`: lowercase `a-z`, `0-9`, `-`, `_`, no
accents. A file named like a built-in pet (`meimei.json`) replaces that pet, which is how to restyle one.

Answer in the person's language. Do not ask them about pixels or JSON.

## Steps

1. **Get the look.**
   - Described in words: go ahead, and choose what they left out.
   - Their photo: open the image file and look at it. If they only mention a photo, ask for its path.
   - From the internet: search, open the page and look at the picture. Draw your own pixel art after it. Do
     not download the picture or copy someone else's pixel art.
2. **Write down what makes this animal itself** before drawing: fur color and where it changes, markings on the
   forehead, eye color, ear shape, muzzle, paw color. Three or four features carry the likeness.
3. **Start from the nearest built-in pet**, not from nothing. `scripts` is in this skill's folder:
   `node <skill folder>/scripts/preview.mjs --dump meimei > <temporary file>.json`
   Cats: `snowmei` (spots), `meimei` (plain, light chest), `zrzka` (stripes), `mourek` (tabby), `cerna` (one
   color), `siamka` (dark mask and ears), `trikolorka` (patches), `meowl` (half owl).
   Dogs: `husky` and `shiba` (pointed ears, face), `mops` (flat face), `corgi` (big ears), `barzoj` (long nose,
   side), `jezevcik` (whole body, side). Birds: `ara` (parrot, side), `andulka` (parrot, front), `tucnak`.
   Others: `suchozemska` (turtle), `zlata-rybka` (fish), `kralik`, `krecek`, `zaba`, `jezek`.
   A wrong name lists them all. To see one: `preview.mjs husky <out.png>`.
   The dump leaves out `english` and `aliases`: they are the built-in pet's own names, so do not add them back.
4. **Edit, preview, look.** `node <skill folder>/scripts/preview.mjs <file>.json <out>.png` names every mistake
   in the file, or draws all moods. Open the PNG and compare it with the photo. Expect two or three rounds.
5. **Save it** to the folder above once it looks right. If a file with that name is there, ask first.
6. **Tell the person** the command: `/pet model <id>`.

Without Node 22.18 or newer there is no preview: write the file with care, save it, and have the person run
`/pet help`, which names what is wrong with a file.

## The file

```json
{
  "species": "cat",
  "name": "Mikeš",
  "about": { "cs": "černobílý, zelené oči", "en": "black and white, green eyes" },
  "palette": { "g": "#3a3a46", "w": "#f7f7f3", "s": "#1f1f28", "b": "#e09a9a", "k": "#17171c", "h": "#ffffff", "p": "#c98b86" },
  "body": ["12 rows of 13 characters"],
  "shut": ["the eye rows with the eyes closed"]
}
```

- **`species`** is where `/pet model` keeps it: `cat`, `dog`, `turtle`, `bird`, `fish` or `other`. Without it
  the pet counts as a cat.
- **One character is one pixel**, `.` is transparent, every other character needs a `#rrggbb` in `palette`.
  Any letters work. The built-in cats use: `g` fur, `d` markings, `o` second color, `l` muzzle, `p` nose and
  ears, `k` eyes, `e` iris, `h` glint.
- **`palette` needs `w`, `s` and `b`** wherever there is a `body`: the paw's fur, the shadow around it and its pads. The mod draws
  the paw over the body, by itself, and makes it bigger after a click.
- **`body`** is the whole cat without the paw. It suits a cat seen from the front, nothing else. Rows 0 to 2
  are ears and forehead, 3 to 5 the eyes and nose, 6 and 7 the muzzle, 8 to 11 the chest. The paw covers the
  middle of rows 7 to 11, so markings there are only seen while the cat sleeps.
- **`shut`** replaces the rows that end at row 5. Two rows replace 4 and 5, three rows replace 3 to 5. Give
  them the same outline as the body.
- **`name`** (up to 13 characters) and **`about`** are a text, or one per language.

### Another shape

Every pet but a cat with a paw uses `frames` in place of `body`: two whole drawings of 12 rows for each mood. A
dump of any dog, bird or fish shows one.

`idle` is required. `blink`, `work`, `happy`, `love` (after a click) and `sleep` are optional: without them the
mod uses `idle`, with `shut` for the closed eyes. The two drawings take turns, so a pixel or two of difference
makes the movement. Give `love` a movement of its own, or a click shows nothing but a heart: something this
animal really does, such as wagging, spreading its wings or hiding in its shell.

- **From the side, let it look left**, towards the prompt.
- **A nose or beak at the edge** must not be black, or it vanishes on a dark terminal. Use a lighter brown.
- **A fish has no eyelids**: leave out `blink`, and let it sink to the bottom row for `sleep`.
- **Leave two free pixels in the top two rows** at column 6, 12 or 0: the heart and the `z` stand there.

## What makes it look right

- **Likeness before cuteness.** Follow the proportions in the photo. Do not add puffed cheeks, huge glints or a
  smile it does not have.
- **Keep the head 11 pixels wide**, columns 1 to 11, with the ears inside that width. A wider head with round
  dark ears at the sides reads as a koala.
- **Ears**: pointed for a cat, one pixel at the tip. Rounded with a dark rim and light inside for a leopard.
- **Eyes** are what one sees first. Two by two pixels: `hk` over `kk` for dark eyes, `hk` over `ek` for a
  colored iris. Keep them level, with the same glint in both.
- **Contrast**: the paw has to stand out from the chest, so make `s` clearly darker than both. On a black cat,
  lighten `w` and use pink pads.
- **Few colors.** Six to nine. Neighbors closer than about 20 % in brightness melt together at this size.
- **Own drawing only.** Do not copy a character or a texture from a game, a film or a brand.
- **Do not draw a detailed paw.** At this size an arc of toes reads as teeth.
- It shows on dark and light terminals: avoid an outline in pure black or white.
- The size is fixed at 13 × 12 pixels, because a taller cat is cut off at the ears.

## Privacy

The person's photo stays where it is: do not copy it into the mod, the repository or the pet's file.
