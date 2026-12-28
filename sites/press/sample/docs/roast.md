# A button that counts

Write `live` after the language, and the code runs above itself.

```tsx live
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';

export default () => {
  const [cups, setCups] = signal(2);

  return (
    <Button onClick={() => setCups(cups() + 1)}>
      {cups()} cups
    </Button>
  );
};
```
