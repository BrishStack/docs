import { For, Show, signal } from '@brishstack/js';
import { Link, useRouter, type ViewProps } from '@brishstack/router';
import { Badge } from '@brishstack/ui/badge';
import { Breadcrumb } from '@brishstack/ui/breadcrumb';
import { Button } from '@brishstack/ui/button';
import { DescriptionList } from '@brishstack/ui/description-list';
import { FormField } from '@brishstack/ui/form-field';
import { Heading } from '@brishstack/ui/heading';
import { NumberInput } from '@brishstack/ui/number-input';
import { RadioGroup } from '@brishstack/ui/radio-group';
import { add } from '../basket.ts';
import { MOST, money, priceOf, sizes } from '../order.ts';
import type { Tea as TeaData } from '../teas.ts';
import { toaster } from '../toaster.ts';
import { cards, TeaCard } from './card.tsx';
import { Cup } from './cup.tsx';

export function Tea(props: ViewProps<'/teas/:id', { tea: TeaData; more: TeaData[] }>) {
  const router = useRouter();
  const tea = () => props.data.tea;
  const [grams, setGrams] = signal('100');
  const [packs, setPacks] = signal<number | null>(1);

  const buy = (event: Event) => {
    event.preventDefault();
    add({ id: tea().id, grams: Number(grams()), packs: packs() ?? 1 });
    toaster.add({
      title: `${tea().name} is in your basket`,
      variant: 'success',
      action: { label: 'See it', onClick: () => router.go('/basket') },
    });
  };

  return (
    <>
      <Breadcrumb.Root>
        <Breadcrumb.Link as={Link} to="/teas">
          Teas
        </Breadcrumb.Link>
        <Breadcrumb.Page>{tea().name}</Breadcrumb.Page>
      </Breadcrumb.Root>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="grid place-items-center rounded-panel bg-soft p-8">
          <Cup colour={tea().cup} class="w-full max-w-64" />
        </div>
        <form class="grid gap-5" onSubmit={buy}>
          <Heading level={1}>{tea().name}</Heading>
          <p class="text-lg text-quiet">{tea().about}</p>
          <Show when={!tea().sold} fallback={<Badge class="w-fit">Sold out until spring</Badge>}>
            <RadioGroup.Root aria-label="Size" orientation="horizontal" name="grams" value={grams()} onValueChange={setGrams} class="grid grid-cols-3 gap-2">
              <For each={sizes}>
                {(size) => (
                  <RadioGroup.Item value={String(size)} description={money(priceOf(tea().id, size))}>
                    {size} g
                  </RadioGroup.Item>
                )}
              </For>
            </RadioGroup.Root>
            <div class="flex flex-wrap items-end gap-3">
              <FormField as={NumberInput} label="Packs" name="packs" class="w-36" min={1} max={MOST} value={packs()} onValueChange={setPacks} />
              <Button type="submit" variant="primary" class="flex-1">
                Add for {money(priceOf(tea().id, Number(grams())) * (packs() ?? 1))}
              </Button>
            </div>
          </Show>
          <DescriptionList.Root>
            <DescriptionList.Term>Kind</DescriptionList.Term>
            <DescriptionList.Details>{tea().kind}</DescriptionList.Details>
            <DescriptionList.Term>Water</DescriptionList.Term>
            <DescriptionList.Details>{tea().degrees} °C</DescriptionList.Details>
            <DescriptionList.Term>Time</DescriptionList.Term>
            <DescriptionList.Details>{tea().minutes} minutes</DescriptionList.Details>
          </DescriptionList.Root>
        </form>
      </div>
      <Show when={props.data.more.length}>
        <section class="grid gap-4">
          <Heading level={2}>Also {tea().kind.toLowerCase()}</Heading>
          <ul class={cards}>
            <For each={props.data.more}>{(one) => <TeaCard tea={one} />}</For>
          </ul>
        </section>
      </Show>
    </>
  );
}
