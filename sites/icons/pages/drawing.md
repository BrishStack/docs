# How we draw

The rules behind the set. They keep icons drawn years apart in one family.

```tsx live=only height=460 from=../home/grid.tsx
```

## One crisp corner

Everything is round, except one corner at the lower right. Boxes and objects have it. A shape that has a point of its own, such as a heart or an arrow, is crisp there. Where it would make an icon harder to know or to read, as in `settings` or `plus`, we leave it out.

## The grid

- 24 by 24, with everything painted between 2 and 22.
- Lines are 1.75 wide, with round ends.
- At least 1.75 between two parts, and as much for a cut in a solid icon.
- Corners have a radius of 3 on large shapes, 2 on medium and 1 on small ones. Dots have a radius of 1.25.

## Equal to the eye

A square looks larger than a circle of the same size. So each kind of shape has a size of its own:

| Shape | Size |
| --- | --- |
| Circle | 18 |
| Square | 17 |
| Wide | 20 by 15 |
| Tall | 15 by 20 |

Tests measure this for every icon. They also measure the space between lines.

## Solid is a drawing too

Fill has the same outline, made solid, with the details cut out by hand. An icon with nothing to fill, such as a chevron, gets a thicker line.

## When two rules disagree

First: people know what it is. Then: it is readable at 16 pixels. Then: it fits with the others. Then: it is different from other sets.

Every icon is drawn from the object. We do not trace other sets. Before an icon goes in, a script lists the closest ones in six other sets, and we look at them.
