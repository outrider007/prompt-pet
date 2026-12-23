# Prompt Pet

[English](README.md) · **Česky**

Pixelový mazlíček do [Claude Code](https://claude.com/claude-code): kočka, která sedí vedle promptu. Mrká, ťapká,
když Claude pracuje, raduje se, když skončí, a usne, když je klid. Klikni na ni a ukáže ti tlapku.

![Kočka mrká, pracuje, raduje se, ukáže tlapku a usne, pak se vystřídají ostatní](docs/demo.gif)

## Instalace

V terminálu přímo v Claude Code:

```
/plugin install prompt-pet --marketplace outrider007/prompt-pet
```

Nebo z příkazové řádky:

```
claude plugin install prompt-pet --marketplace outrider007/prompt-pet
```

Kočka se ukazuje v terminálu v celoobrazovkovém zobrazení a v desktopové aplikaci na kartě Code. Schová se, když
se tě Claude Code na něco ptá nebo když je okno moc úzké.

## Příkazy

| Příkaz | Co udělá |
| --- | --- |
| `/pet` | pohladí kočku (nebo na ni klikni) |
| `/pet model` | přepne na další kočku |
| `/pet model meowl` | vybere konkrétní: `snowmei`, `meimei`, `zrzka`, `mourek`, `cerna`, `siamka`, `trikolorka`, `meowl` |
| `/pet jmeno Líza` | přejmenuje tu, co tam sedí |
| `/pet schovej`, `/pet ukaz` | schová ji, vrátí ji zpátky |
| `/pet jazyk en` | přepne do angličtiny |
| `/pet pomoc` | ukáže tenhle přehled |

![Všechny kočky a co udělají po kliknutí](docs/cats.png)

Každý chat má svou kočku a pamatuje si ji. Nový chat začne s naposledy použitou.

Jazyk se řídí systémem: čeština pro češtinu a slovenštinu, jinak angličtina. `/kocka` a `/kitty` dělají totéž
co `/pet` a všechny tři rozumí oběma jazykům.

## Vlastní kočka

Řekni Claudovi, jakou chceš. Mod si nese návod s sebou, takže Claude ví, jak na to:

> Přidej mi černobílou kočku se zelenýma očima.

> Udělej mi kočku podle téhle fotky: ~/Obrázky/liza.jpg

> Najdi na internetu grumpy cat a nakresli mi ji.

Claude ji nakreslí, zkontroluje náhled a uloží do `~/.claude/prompt-pets/`. Tam tvoje kočky zůstanou i po
aktualizaci modu a tvoje fotka se nikam nekopíruje. Když chceš kočku někomu dát, pošli mu její soubor JSON.

Jestli chceš kreslit ručně, podívej se do [návodu](skills/design-pet/SKILL.md) (anglicky).

## Dobré vědět

- Mod běží u tebe v počítači, animace nestojí žádné tokeny a nic nikam neposílá.
- Jestli máš vlastní status line, nech vpravo asi 15 sloupců volných, jinak se její konec uřízne.

## Odkud kočky jsou

Snowmei a Meimei jsou nakreslené podle memu
[Snow Leopard Paws at You](https://knowyourmeme.com/memes/snow-leopard-paws-at-you), Meowl podle memu
[Meowl](https://knowyourmeme.com/memes/meowl). Pixelové kresby jsou původní.

Mod není spojený se společností Anthropic. [Licence MIT](LICENSE).
