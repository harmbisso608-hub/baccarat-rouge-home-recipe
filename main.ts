// Baccarat Rouge 540 home recipe, inspired-by blend from public notes.
// Writes the recipe text to /output/entry.txt for the make.fun judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const recipe = [
  "Inspired-by home blend (not the commercial formula).",
  "Materials from perfumery suppliers: perfumer's alcohol, ambroxan,",
  "ethyl maltol 10% in DPG, saffron accord, jasmine sambac absolute,",
  "amberwood accord, fir balsam, cedarwood, oakmoss absolute.",
  "In a 15 ml amber bottle add 10 ml alcohol, then 6 drops ambroxan",
  "solution, 4 drops ethyl maltol, 3 drops saffron accord, 2 drops",
  "jasmine, 3 drops amberwood, 2 drops fir balsam, 1 drop cedarwood,",
  "1 drop oakmoss. Swirl, seal, rest in the dark 14 days, shaking",
  "daily the first week. Top up to 15 ml with alcohol for roughly",
  "15% strength. Wear 1-2 sprays on skin, never on fabric;",
  "patch-test first, keep away from flame and eyes, store cool",
  "and dark.",
].join(" ");

const limit = 1000;
if (recipe.length < 1 || recipe.length > limit) {
  throw new Error(`recipe is ${recipe.length} chars, gate allows 1-${limit}`);
}
if (recipe.includes("\n")) {
  throw new Error("recipe must be one block of text without newlines");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");

const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== recipe) {
  throw new Error("read-back mismatch: entry.txt differs from the recipe");
}
console.log(`recipe verified: ${recipe.length}/${limit} chars in /output/entry.txt`);
