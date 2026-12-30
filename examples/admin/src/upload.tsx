import { CloseIcon, CloudUploadIcon } from '@brishstack/icons/jsx';
import { For, onCleanup, signal } from '@brishstack/js';
import { Progress } from '@brishstack/primitives/progress';
import { round } from './look.tsx';
import { upload } from './server.ts';
import { failed, toaster } from './toaster.ts';
import { t } from './words.ts';

interface Going {
  id: number;
  name: string;
  part: () => number;
  stop: () => void;
}
let last = 0;

/**
 * Files on their way to the server. Each shows how far it is, and can be stopped.
 * A real file input lies over the place, so a press, a drop and the keyboard work as the browser has them.
 */
export function Upload(props: {
  label: string;
  hint: string;
  accept: string;
  megabytes: number;
  multiple?: boolean;
  onDone: (file: File, address: string) => void;
  onBusy: (busy: boolean) => void;
}) {
  const [going, setGoing] = signal<Going[]>([]);
  const all = (change: (list: Going[]) => Going[]) => {
    setGoing(change(going()));
    props.onBusy(going().length > 0);
  };
  onCleanup(() => {
    for (const { stop } of going()) stop();
  });

  const send = async (file: File) => {
    // The browser asks for the kind in its own window, but not for a dropped file.
    if (!props.accept.split(',').includes(file.type)) return void toaster.add({ title: t().wrongKind(file.name), urgent: true });
    if (file.size > props.megabytes * 1024 * 1024) return void toaster.add({ title: t().tooLarge(file.name), urgent: true });
    const [part, setPart] = signal(0);
    const control = new AbortController();
    const id = ++last;
    all((list) => [...list, { id, name: file.name, part, stop: () => control.abort() }]);
    try {
      const address = await upload(file, setPart, control.signal);
      props.onDone(file, address);
    } catch (error) {
      if (!control.signal.aborted) failed(error);
    } finally {
      all((list) => list.filter((other) => other.id !== id));
    }
  };

  return (
    <div class="grid min-w-0 gap-3">
      <div class="relative grid justify-items-center gap-1 rounded-field border-2 border-dashed border-edge p-4 text-center has-disabled:opacity-60 has-focus-visible:border-solid has-focus-visible:border-ring has-[input:enabled]:hover:bg-soft">
        <CloudUploadIcon class="size-6 text-primary-text" />
        <span class="font-medium">{props.label}</span>
        <span class="text-sm text-quiet">{props.hint}</span>
        <input
          type="file"
          aria-label={props.label}
          accept={props.accept}
          multiple={props.multiple}
          class="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          onChange={(event) => {
            const files = [...(event.currentTarget.files ?? [])];
            // Empty, it also reports the same file when it is chosen again.
            event.currentTarget.value = '';
            for (const file of files) void send(file);
          }}
        />
      </div>
      <For each={going()}>
        {(file) => (
          <div class="flex items-center gap-3">
            <div class="grid min-w-0 flex-1 gap-1.5">
              <bdi class="truncate text-sm">{file.name}</bdi>
              <Progress.Root value={Math.round(file.part() * 100)} aria-label={file.name} class="h-2 overflow-hidden rounded-full bg-soft">
                <Progress.Indicator class="h-full rounded-full bg-primary" style={{ width: `${file.part() * 100}%` }} />
              </Progress.Root>
            </div>
            <button type="button" class={round} aria-label={t().stopUpload(file.name)} onClick={file.stop}>
              <CloseIcon />
            </button>
          </div>
        )}
      </For>
    </div>
  );
}
