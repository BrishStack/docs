/** Made by make.mjs from the guides of the sample. */
export const pages = [
  {
    "name": "Text and lists",
    "file": "index.md",
    "address": "/sample/",
    "text": "# Your first cup\n\nGood tea needs three things: fresh water, the right heat, and a little patience.\n\n1. Boil the [water](water.md).\n2. Take one spoon for each cup.\n3. Wait three minutes.\n\n> [!TIP]\n> Green tea likes [cooler water](water.md#for-green-tea).\n"
  },
  {
    "name": "Tables",
    "file": "water.md",
    "address": "/sample/water/",
    "text": "# Water\n\nHow hot, and for how long.\n\n## For black tea\n\nPour it while it boils.\n\n| Tea | Heat | Minutes |\n| --- | --: | --: |\n| Assam | 100 °C | 4 |\n| Darjeeling | 90 °C | 3 |\n\n## For green tea\n\nLet it stand for five minutes first.[^1]\n\n[^1]: It is then near 80 °C.\n"
  },
  {
    "name": "Code",
    "file": "cups.md",
    "address": "/sample/cups/",
    "text": "# How many spoons\n\nOne function, in a file of its own.\n\n```ts src/spoons.ts mark=2\nexport const spoons = (cups: number) =>\n  Math.max(1, Math.round(cups * 0.9));\n```\n\n```sh tab=npm\nnpm install tea\n```\n\n```sh tab=pnpm\npnpm add tea\n```\n"
  },
  {
    "name": "Live example",
    "file": "roast.md",
    "address": "/sample/roast/",
    "text": "# A button that counts\n\nWrite `live` after the language, and the code runs above itself.\n\n```tsx live\nimport { signal } from '@brishstack/js';\nimport { Button } from '@brishstack/ui/button';\n\nexport default () => {\n  const [cups, setCups] = signal(2);\n\n  return (\n    <Button onClick={() => setCups(cups() + 1)}>\n      {cups()} cups\n    </Button>\n  );\n};\n```\n"
  }
];
