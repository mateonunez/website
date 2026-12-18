'use client';
import { SquareTerminal } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { TerminalSkeleton } from './terminal.skeleton';

const Terminal = dynamic(() => import('@/components/mate/terminal/terminal').then((mod) => mod.Terminal), {
  loading: () => <TerminalSkeleton />,
  ssr: false,
});

export default function TerminalWrapper() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function toggle(event: KeyboardEvent) {
      if (!open && document.querySelector('[role=dialog]')) return;
      if (event.ctrlKey && event.code === 'Backquote' && !event.repeat && !event.defaultPrevented) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    window.addEventListener('keydown', toggle);
    return () => window.removeEventListener('keydown', toggle);
  }, [open]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Terminal"
        aria-keyshortcuts="Control+`"
        title="Terminal (Ctrl + `)"
        className="flex items-center gap-2 text-sm font-medium cursor-pointer justify-center min-w-11 min-h-11"
      >
        <SquareTerminal size={18} />
        <span className="hidden lg:inline">Terminal</span>
      </SheetTrigger>
      <SheetContent
        side="bottom"
        className="mx-auto w-full max-w-3xl max-h-[85dvh] overflow-auto p-4 pt-11"
        aria-describedby={undefined}
      >
        <SheetTitle className="sr-only">Interactive terminal</SheetTitle>
        <Terminal />
      </SheetContent>
    </Sheet>
  );
}
