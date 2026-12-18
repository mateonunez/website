'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { SquareTerminal } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import styles from './terminal.module.css';
import { TerminalSkeleton } from './terminal.skeleton';

const Terminal = dynamic(() => import('@/components/mate/terminal/terminal').then((mod) => mod.Terminal), {
  loading: () => <TerminalSkeleton />,
  ssr: false,
});

export default function TerminalWrapper() {
  const returnFocus = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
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

  // Mobile keyboards resize the visual viewport without changing the layout viewport.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!open || !viewport) return;
    const sync = () => {
      if (viewport.scale !== 1) return;
      dialog.current?.style.setProperty('--terminal-height', `${viewport.height}px`);
      dialog.current?.style.setProperty('--terminal-top', `${viewport.offsetTop}px`);
    };
    sync();
    viewport.addEventListener('resize', sync);
    viewport.addEventListener('scroll', sync);
    return () => {
      viewport.removeEventListener('resize', sync);
      viewport.removeEventListener('scroll', sync);
    };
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
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm" />
        <Dialog.Content
          ref={dialog}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            const input =
              !window.matchMedia('(pointer: coarse)').matches &&
              dialog.current?.querySelector<HTMLInputElement>('[name=terminal-command]');
            (input || dialog.current)?.focus({ preventScroll: true });
          }}
          onCloseAutoFocus={(event) => {
            const target = returnFocus.current;
            returnFocus.current = null;
            if (target?.isConnected) {
              event.preventDefault();
              target.focus({ preventScroll: true });
            }
          }}
          aria-describedby={undefined}
          className={styles.window}
        >
          <Dialog.Title className="sr-only">Terminal</Dialog.Title>
          <Terminal close={() => setOpen(false)} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
