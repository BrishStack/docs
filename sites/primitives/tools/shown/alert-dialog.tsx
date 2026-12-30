// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { AlertDialog } from '@brishstack/primitives/alert-dialog';

export default () => {
  const [files, setFiles] = signal(14);

  return (
    <AlertDialog.Root>
      <p role="status">{files()} files</p>
      <AlertDialog.Trigger class="btn">Delete project</AlertDialog.Trigger>
      <AlertDialog.Overlay class="fixed inset-0 z-10 bg-black/50" />
      <AlertDialog.Content class="card card-body fixed inset-0 z-10 m-auto h-fit w-80">
        <AlertDialog.Title class="card-title">
          Delete this project?
        </AlertDialog.Title>
        <AlertDialog.Description>
          All its files are removed. This cannot be undone.
        </AlertDialog.Description>
        <AlertDialog.Cancel class="btn">Keep project</AlertDialog.Cancel>
        <AlertDialog.Action class="btn btn-danger" onClick={() => setFiles(0)}>
          Delete project
        </AlertDialog.Action>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
};
