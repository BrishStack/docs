import { For, Show } from '@brishstack/js';
import { Link } from '@brishstack/router';
import { Badge } from '@brishstack/ui/badge';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { Heading } from '@brishstack/ui/heading';
import { List } from '@brishstack/ui/list';
import { Stat } from '@brishstack/ui/stat';
import { Chart } from '../chart.tsx';
import { live } from '../live.ts';
import { colour, money, timeOf } from '../words.ts';

export const Overview = () => (
  <>
    <Heading level={1}>Overview</Heading>
    <Show when={live.now}>
      {(now) => (
        <>
          <div class="grid gap-4 sm:grid-cols-3">
            <Card.Root>
              <Stat label="Sales today" value={money(now().today)} />
            </Card.Root>
            <Card.Root>
              <Stat label="Open orders" value={now().open} change={now().late ? `${now().late} are late` : 'None is late'} />
            </Card.Root>
            <Card.Root>
              <Stat label="Refunds today" value={now().refunds} />
            </Card.Root>
          </div>
          <Card.Root>
            <Card.Title as="h2">Sales</Card.Title>
            <Chart days={now().days} />
          </Card.Root>
          <Card.Root>
            <div class="flex items-center justify-between gap-3">
              <Card.Title as="h2">Newest orders</Card.Title>
              <Button as={Link} to="/orders" size="sm">
                All orders
              </Button>
            </div>
            <List.Root aria-label="Newest orders">
              <For each={now().newest}>
                {(order) => (
                  <List.Item>
                    <List.Content
                      title={
                        <Link to="/orders/:id" params={{ id: order.id }} class="underline-offset-4 hover:underline">
                          {order.name}
                        </Link>
                      }
                      description={`Order ${order.id}, ${timeOf(order.at)}`}
                    />
                    <Badge variant={colour[order.state]}>{order.state}</Badge>
                    <span class="min-w-16 text-end tabular-nums">{money(order.total)}</span>
                  </List.Item>
                )}
              </For>
            </List.Root>
          </Card.Root>
        </>
      )}
    </Show>
  </>
);
