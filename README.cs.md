# Prompt Pet

[English](README.md) · **Česky**

Pixelový mazlíček do [Claude Code](https://claude.com/claude-code): kočka, pes nebo jiné zvíře vedle
promptu. Mrká, hýbe se, když Claude pracuje, raduje se, když skončí, a usne, když je klid. Klikni na něj: kočka
ukáže tlapku, corgi se otočí a zavrtí zadkem, čtverzubec se nafoukne.

![Kočka mrká, pracuje, raduje se, ukáže tlapku a usne, pak další zvířata předvedou, co umí](docs/demo.gif)

## Instalace

V terminálu přímo v Claude Code:

```
/plugin install prompt-pet --marketplace outrider007/prompt-pet
```

Nebo z příkazové řádky:

```
claude plugin install prompt-pet --marketplace outrider007/prompt-pet
```

Mazlíček se ukazuje v terminálu v celoobrazovkovém zobrazení a v desktopové aplikaci na kartě Code. Schová se, když
se tě Claude Code na něco ptá nebo když je okno moc úzké.

## Příkazy

| Příkaz | Co udělá |
| --- | --- |
| `/pet` | pohladí ho (nebo na něj klikni) |
| `/pet model` | přepne na další stejného druhu |
| `/pet model pes` | přepne na jiný druh |
| `/pet model shiba` | vybere konkrétní zvíře; funguje i `/pet model pes shiba` |
| `/pet jmeno Líza` | přejmenuje toho, kdo tam sedí |
| `/pet schovej`, `/pet ukaz` | schová ho, vrátí ho zpátky |
| `/pet jazyk en` | přepne do angličtiny |
| `/pet pomoc` | ukáže tenhle přehled; `/pet pomoc pes` popíše jeden druh |

## Zvířata

| Druh | Zvířata |
| --- | --- |
| `kocka` | `snowmei`, `meimei`, `zrzka`, `mourek`, `cerna`, `siamka`, `trikolorka`, `meowl`, `kostkokocka`, `kostkokote` |
| `pes` | `barzoj`, `shiba`, `husky`, `jezevcik`, `corgi`, `mops`, `kostkopes`, `kostkostene` |
| `zelva` | `suchozemska`, `morska`, `vodni` |
| `ptak` | `ara`, `ara-modry`, `andulka`, `korela`, `tucnak`, `tucnacek` |
| `ryba` | `zlata-rybka`, `akvarium`, `klaun`, `sasanka`, `ctverzubec`, `bojovnice`, `zralok` |
| `ostatni` | `kapybara`, `axolotl`, `zaba`, `krecek`, `kralik`, `beranek`, `jezek` |

![Všechna zvířata po druzích, pod každým to, co udělá po kliknutí](docs/pets.png)

Každý chat má svého mazlíčka a pamatuje si ho. Nový chat začne s naposledy použitým.

Jazyk se řídí systémem: čeština pro češtinu a slovenštinu, jinak angličtina. `/kocka` a `/kitty` dělají totéž
co `/pet` a všechny tři rozumí oběma jazykům.

## Vlastní mazlíček

Řekni Claudovi, jakého chceš. Mod si nese návod s sebou, takže Claude ví, jak na to:

> Přidej mi černobílou kočku se zelenýma očima.

> Udělej mi kočku podle téhle fotky: ~/Obrázky/liza.jpg

> Nakresli mi mého papouška, je zelený a má červený zobák.

Claude ho nakreslí, zkontroluje náhled a uloží do `~/.claude/prompt-pets/`. Tam tvoji mazlíčci zůstanou i po
aktualizaci modu a tvoje fotka se nikam nekopíruje. Když chceš mazlíčka někomu dát, pošli mu jeho soubor JSON.

Jestli chceš kreslit ručně, podívej se do [návodu](skills/design-pet/SKILL.md) (anglicky).

## Dobré vědět

- Mod běží u tebe v počítači, animace nestojí žádné tokeny a nic nikam neposílá.
- Jestli máš vlastní status line, nech vpravo asi 15 sloupců volných, jinak se její konec uřízne.

## Odkud zvířata jsou

Snowmei a Meimei jsou nakreslené podle memu
[Snow Leopard Paws at You](https://knowyourmeme.com/memes/snow-leopard-paws-at-you), Meowl podle memu
[Meowl](https://knowyourmeme.com/memes/meowl). Pixelové kresby jsou původní.

Mod není spojený se společností Anthropic. [Licence MIT](LICENSE).
