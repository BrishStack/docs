// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { Pagination } from '@brishstack/primitives/pagination';

const button =
  'btn btn-sm btn-ghost data-disabled:opacity-50 data-[state=active]:bg-soft';

export default () => {
  const [page, setPage] = signal(1);

  return (
    <div class="grid justify-items-center gap-3">
      <Pagination.Root
        count={9}
        page={page()}
        onPageChange={setPage}
        aria-label="Results"
        class="flex flex-wrap justify-center gap-1"
      >
        <Pagination.Previous class={button}>Previous</Pagination.Previous>
        <Pagination.Items>
          {(number) => (
            <Pagination.Item
              page={number}
              aria-label={`Page ${number}`}
              class={button}
            >
              {number}
            </Pagination.Item>
          )}
        </Pagination.Items>
        <Pagination.Next class={button}>Next</Pagination.Next>
      </Pagination.Root>
      <p role="status">Page {page()} of 9</p>
    </div>
  );
};
