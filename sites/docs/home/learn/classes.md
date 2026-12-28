# 1. A list with classes

An order has a name, a tea and a price. First we draw three of them, with nothing but HTML and classes.

```tsx src/app.tsx live height=360
export default () => (
  <section class="card w-full max-w-xl">
    <h2 class="px-5 py-4 text-xl font-semibold">Orders</h2>
    <ul>
      <li class="flex items-center gap-4 border-t border-line px-5 py-3">
        <div class="flex-1">
          <p class="font-semibold">Nadia Rahman</p>
          <p class="text-quiet">Darjeeling</p>
        </div>
        <span class="tabular-nums">€36</span>
      </li>
      <li class="flex items-center gap-4 border-t border-line px-5 py-3">
        <div class="flex-1">
          <p class="font-semibold">Jonas Weber</p>
          <p class="text-quiet">Assam</p>
        </div>
        <span class="tabular-nums">€14</span>
      </li>
      <li class="flex items-center gap-4 border-t border-line px-5 py-3">
        <div class="flex-1">
          <p class="font-semibold">Mei Tanaka</p>
          <p class="text-quiet">Sylhet green</p>
        </div>
        <span class="tabular-nums">€64</span>
      </li>
    </ul>
  </section>
);
```

## What the classes say

Each class does one thing, and its name says which. Read the first row aloud: a `flex` row, `items-center` in height, with a `gap-4` between its parts and a line on top.

- **Distances** count in steps of a quarter `rem`. `px-5` is 1.25rem on the left and the right.
- **`flex-1`** gives the names all the room that is left, so the prices stand at the end.
- **`border-line` and `text-quiet`** are colours with a job. They change by themselves when the page turns dark. Try the button for light and dark at the top of this page.
- **`card`** is one of the finished parts. It brings the ground, the line around it and the corners.
- **`tabular-nums`** makes all digits equally wide, so that prices line up.

There is no list to learn by heart. The [page of all classes](https://css.brishstack.com/docs/classes) finds them by what they do.

## Try this

Make the row turn grey under the pointer: add `hover:bg-soft` to the first `<li>`. What stands before the colon says when a class counts.

## What is not good yet

The same row stands there three times, and the prices are only text: nobody worked them out. Both change in the next step.
