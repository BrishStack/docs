// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { Dialog } from '@brishstack/primitives/dialog';

export default () => {
  const [name, setName] = signal('Nadia Rahman');

  return (
    <Dialog.Root>
      <p>{name()}</p>
      <Dialog.Trigger class="btn">Edit profile</Dialog.Trigger>
      <Dialog.Overlay class="fixed inset-0 z-10 bg-black/50" />
      <Dialog.Content class="card card-body fixed inset-0 z-10 m-auto h-fit w-80">
        <Dialog.Title class="card-title">Edit profile</Dialog.Title>
        <Dialog.Description>
          Changes show on your public page.
        </Dialog.Description>
        <input
          aria-label="Name"
          class="input"
          value={name()}
          onInput={(event) => setName(event.currentTarget.value)}
        />
        <Dialog.Close class="btn btn-primary">Done</Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>
  );
};
