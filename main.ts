// Donut Duel: The 1 kg High-Protein Recipe — make.fun entry program.
//
// This program takes no input and performs no network or file reads beyond
// its own constants. It writes exactly one text, the recipe below, to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt when the harness sets it),
// then reads the file back and asserts byte equality before exiting.
//
// The recipe was written for this bounty in this session: 1 kg of
// high-protein flour, exact weights for every ingredient, timed kneading,
// proofing and frying steps, two glazes, and three fail-proof tips.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = `High-Protein Donuts - 1 kg flour, about 24 donuts

Dough: 1 kg high-protein flour, 12 g instant yeast, 110 g sugar, 2 eggs (about 100 g), 430 ml warm milk, 70 g soft butter, 14 g salt.
Mix: stir yeast and 1 tbsp sugar into warm milk (35°C); rest 5 min until foamy. Mix flour, sugar and salt; add eggs and milky yeast; knead 10 min until smooth. Rest 10 min so the strong flour relaxes, then knead in butter 5 min until elastic and glossy.
Proof: cover and rise 60-90 min until doubled. Roll 1.5 cm thick, cut rings, rest 30 min until puffy.
Fry: oil at 175°C, 3-4 at a time so the oil stays hot, 60-90 seconds a side until golden. Drain on a rack, never paper.
Glazes: (1) Vanilla - 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla. (2) Chocolate - 100 g dark chocolate and 40 g butter, melted.
Tips: 1) Oil under 170°C makes greasy donuts - hold 175°C. 2) A dense donut means under-proofing - wait for the full double. 3) Glaze while warm for a thin shiny coat; store airtight to stay soft.`;

// The sealed gate accepts UTF-8 text of 1 to 1000 characters, not only
// whitespace. Enforce the same bounds here so a bad edit fails loudly
// instead of shipping an invalid entry.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;
if (RECIPE.length < MIN_CHARS || RECIPE.length > MAX_CHARS) {
  throw new Error(
    `recipe must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${RECIPE.length}`,
  );
}
if (RECIPE.trim().length === 0) {
  throw new Error("recipe must not be only whitespace");
}

// Completeness self-check: the brief requires exact amounts, timed steps,
// two topping/glaze variations, and three fail-proof tips. Fail loudly if
// any required part was edited out by accident.
const requiredParts = [
  "1 kg high-protein flour",
  "instant yeast",
  "175°C",
  "Glazes: (1)",
  "Glazes: (1) Vanilla",
  "(2) Chocolate",
  "Tips: 1)",
  "Tips: 1) Oil under 170°C",
  "2) A dense donut",
  "3) Glaze while warm",
];
for (const part of requiredParts) {
  if (!RECIPE.includes(part)) {
    throw new Error(`recipe is missing required part: ${part}`);
  }
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = `${outputDir}/entry.txt`;
writeFileSync(entryPath, RECIPE, "utf8");

// Read-back check: the bytes on disk must equal the recipe exactly.
const onDisk = readFileSync(entryPath, "utf8");
if (onDisk !== RECIPE) {
  throw new Error("entry.txt on disk does not match the recipe");
}
console.log(`wrote ${RECIPE.length} characters to ${entryPath}`);
