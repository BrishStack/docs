# How many spoons

One function, in a file of its own.

```ts src/spoons.ts mark=2
export const spoons = (cups: number) =>
  Math.max(1, Math.round(cups * 0.9));
```

```sh tab=npm
npm install tea
```

```sh tab=pnpm
pnpm add tea
```
