'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { SquareTerminal, X } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { TerminalSkeleton } from './terminal.skeleton';

const Terminal = dynamic(() => import('@/components/mate/terminal/terminal').then((mod) => mod.Terminal), {
  loading: () => <TerminalSkeleton />,
  ssr: false,
});

export default function TerminalWrapper() {
  const returnFocus = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function toggle(event: KeyboardEvent) {
      if (!open && document.querySelector('[role=dialog]')) return;
      if (event.ctrlKey && event.code === 'Backquote' && !event.repeat && !event.defaultPrevented) {
        event.preventDefault();
        if (!open && document.activeElement instanceof HTMLElement && document.activeElement !== document.body)
          returnFocus.current = document.activeElement;
        setOpen((value) => !value);
      }
    }
    window.addEventListener('keydown', toggle);
    return () => window.removeEventListener('keydown', toggle);
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Terminal"
        aria-keyshortcuts="Control+`"
        title="Terminal (Ctrl + `)"
        className="flex items-center gap-2 text-sm font-medium cursor-pointer hover:text-primary justify-center min-w-11 min-h-11"
      >
        <SquareTerminal size={18} />
        <span className="hidden lg:inline">Terminal</span>
        <kbd aria-hidden className="hidden lg:inline rounded border px-1.5 py-0.5 text-xs text-muted-foreground">
          ⌃`
        </kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[3px]" />
        <Dialog.Content
          onCloseAutoFocus={(event) => {
            const target = returnFocus.current;
            returnFocus.current = null;
            if (target?.isConnected) {
              event.preventDefault();
              target.focus({ preventScroll: true });
            }
          }}
          aria-describedby={undefined}
          className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-sm:top-[4dvh] max-sm:translate-y-0 max-sm:max-h-[48dvh] w-[min(42rem,94vw)] max-h-[min(76dvh,32rem)] flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#191914] text-stone-100 shadow-2xl font-mono text-sm"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 pl-5 pr-1 bg-white/5">
            <Dialog.Title className="flex items-center gap-2 font-semibold">
              <SquareTerminal className="text-[var(--amber-500)]" size={18} /> Terminal
            </Dialog.Title>
            <Dialog.Close
              className="inline-flex items-center gap-3 p-3 text-stone-300 hover:text-white cursor-pointer"
              aria-label="Close terminal"
            >
              <kbd className="hidden sm:inline text-xs">Esc</kbd>
              <X size={18} />
            </Dialog.Close>
          </div>
          <Terminal />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
