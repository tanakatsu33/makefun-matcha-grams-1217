import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Keep the preparation steps readable; join with exactly one space.
const recipe = [
  'Iced Matcha Latte (233g total): Sift 3g ceremonial matcha.',
  'Whisk with 30g water at 75°C in quick M strokes for 20 seconds until frothy.',
  'Add 80g ice and 110g cold milk to a glass, stir in 10g honey, then pour the matcha slowly over the milk so it layers.',
  'Tip: 75°C water protects the sweetness — boiling water makes matcha bitter.',
].join(' ');

// Reject Unicode line separators as well as conventional line breaks.
if (recipe.length === 0 || /[\r\n\u0085\u2028\u2029]/u.test(recipe) || [...recipe].length > 500) {
  throw new Error('Recipe must be nonempty, single-line, and at most 500 characters.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'entry.txt'), recipe, 'utf8');
