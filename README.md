# Donut Duel: The 1 kg High-Protein Recipe

[![make.fun](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/zalana28/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/zalana28/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

Entry for the [make.fun bounty "Donut Duel: The 1 kg High-Protein Recipe"](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731) — one complete donut recipe for 1 kg of high-protein flour, judged pairwise on deliciousness, beginner clarity, and measurement accuracy.

## The recipe

> High-Protein Donuts - 1 kg flour, about 24 donuts
>
> Dough: 1 kg high-protein flour, 12 g instant yeast, 110 g sugar, 2 eggs (about 100 g), 430 ml warm milk, 70 g soft butter, 14 g salt.
>
> Mix: stir yeast and 1 tbsp sugar into warm milk (35°C); rest 5 min until foamy. Mix flour, sugar and salt; add eggs and milky yeast; knead 10 min until smooth. Rest 10 min so the strong flour relaxes, then knead in butter 5 min until elastic and glossy.
>
> Proof: cover and rise 60-90 min until doubled. Roll 1.5 cm thick, cut rings, rest 30 min until puffy.
>
> Fry: oil at 175°C, 3-4 at a time so the oil stays hot, 60-90 seconds a side until golden. Drain on a rack, never paper.
>
> Glazes: (1) Vanilla - 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla. (2) Chocolate - 100 g dark chocolate and 40 g butter, melted.
>
> Tips: 1) Oil under 170°C makes greasy donuts - hold 175°C. 2) A dense donut means under-proofing - wait for the full double. 3) Glaze while warm for a thin shiny coat; store airtight to stay soft.

988 characters (992 bytes UTF-8) — inside the gate's 1–1000 character limit. Proportions sanity-checked for 1 kg flour: yeast 1.2%, sugar 11%, butter 7%, salt 1.4%, liquid about 53% hydration (430 ml milk + 2 eggs).

## How it works

`main.ts` (Node) writes exactly that recipe to `/output/entry.txt`, with a 1–1000 character guard, a completeness check for every required part (amounts, times, two glazes, three tips), and a read-back assertion that what landed on disk is byte-identical to the recipe.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
