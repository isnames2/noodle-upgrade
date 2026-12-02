// One Pack, One Seriously Upgraded Bowl — a complete recipe upgrading a single
// pack of instant noodles. Writes the recipe to /output/entry.txt (974 chars).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `One Pack, One Seriously Upgraded Bowl

Boil 500 ml water with the seasoning sachet, 1 tbsp soy sauce, 1 tsp sesame oil, 1 tsp rice vinegar and 1/2 tsp chilli crisp. Simmer 2 minutes, then add 80 g sliced pork belly and 60 g sliced mushrooms; cook 2 minutes. Add the noodle block, cook 2 minutes 30 seconds, lifting the strands twice. Stir in 50 g baby spinach for the final 30 seconds. Crack 1 egg into the broth, cover, and poach 2 minutes off the heat. Serve in a warm bowl with 2 sliced spring onions, 1 tsp toasted sesame seeds and a lime wedge to squeeze over.

Variations: swap the pork for 100 g firm tofu, fried 3 minutes a side; or whisk 1 tbsp peanut butter and a pinch of sugar into the broth for a satay-style bowl.

Tips: 1) use 500 ml water, not the packet's full amount, for a richer broth. 2) cook the noodles 30 seconds short of the packet time so they finish in the hot broth without going soggy. 3) salt last — taste after the toppings, then adjust with soy sauce.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), recipe, 'utf8');
