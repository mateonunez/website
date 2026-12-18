import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

export function TerminalSkeleton() {
  return (
    <div className="flex items-center justify-between pl-4 sm:pl-6 pr-2 py-1 text-stone-300">
      <p role="status">Opening terminal…</p>
      <Dialog.Close
        className="grid size-11 place-items-center rounded-lg hover:bg-white/10"
        aria-label="Close terminal"
      >
        <X size={20} />
      </Dialog.Close>
    </div>
  );
}
