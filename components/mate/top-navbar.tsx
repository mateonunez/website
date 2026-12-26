'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CatMark } from '@/components/mate/cat-mark';
import { ModeToggle } from '@/components/mate/nav-mode-toggle';
import TerminalWrapper from '@/components/mate/terminal/terminal.wrapper';
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { analytics } from '@/lib/analytics';
import personal from '@/lib/config/personal';
import styles from './home-mark.module.css';

const sections = [
  ['/open-source', 'Open source'],
  ['/blog', 'Writing'],
  ['/spotify', 'Music'],
  ['/about', 'About'],
];

export function TopNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function toggle(event: KeyboardEvent) {
      if (!open && window.matchMedia('(min-width: 48rem)').matches) return;
      if (event.target instanceof HTMLElement && event.target.closest('input,textarea,[contenteditable=true]')) return;
      if (!open && document.querySelector('[role=dialog]')) return;
      if ((event.ctrlKey || event.metaKey) && event.key === 'b' && !event.repeat && !event.defaultPrevented) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    window.addEventListener('keydown', toggle);
    return () => window.removeEventListener('keydown', toggle);
  }, [open]);

  return (
    <header className="masthead">
      <div className="folio flex items-center gap-1 min-[430px]:gap-3">
        <Link
          href="/"
          className={`${styles.home} mr-auto grid size-11 shrink-0 place-items-center`}
          onPointerMove={({ currentTarget: link, clientX, clientY, pointerType }) => {
            if (pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const { left, top, width, height } = link.getBoundingClientRect();
            link.style.setProperty('--look-x', `${Math.round(((clientX - left) / width) * 2 - 1)}px`);
            link.style.setProperty('--look-y', `${Math.round(((clientY - top) / height) * 2 - 1)}px`);
          }}
          onPointerLeave={({ currentTarget: link }) => {
            link.style.removeProperty('--look-x');
            link.style.removeProperty('--look-y');
          }}
          onClick={({ currentTarget: link }) => {
            analytics.track({ category: 'navigation', action: 'home_mark_clicked', label: 'cat' });
            if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) link.dataset.tap = '';
          }}
          onAnimationEnd={({ currentTarget: link, target }) => {
            if (target instanceof Element && target.hasAttribute('data-peek')) delete link.dataset.tap;
          }}
          aria-label={`${personal.displayName} home`}
        >
          <CatMark />
        </Link>
        <nav className="hidden items-center gap-7 md:flex mr-5 text-[0.94rem] font-medium" aria-label="Main">
          {sections.map(([path, label]) => (
            <Link
              key={path}
              href={path}
              aria-current={pathname === path ? 'page' : pathname.startsWith(`${path}/`) ? 'location' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <TerminalWrapper />
        <ModeToggle />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="grid size-11 place-items-center cursor-pointer md:hidden"
            aria-label="Menu"
            aria-keyshortcuts="Control+B Meta+B"
          >
            <Menu size={21} />
          </SheetTrigger>
          <SheetContent
            aria-describedby={undefined}
            className="min-w-[min(100%,16rem)] px-6 py-10 overflow-y-auto [overflow-wrap:anywhere]"
          >
            <SheetTitle className="folio-label">{personal.displayName}</SheetTitle>
            <nav aria-label="Sections" className="grid gap-1">
              {[
                ['/', 'Home'],
                ...sections,
                ['/open-source/projects', 'Repositories'],
                ['/blog/opentimeline/story', 'Would you ship it?'],
              ].map(([path, label]) => (
                <SheetClose key={path} asChild>
                  <Link
                    className="border-b py-3 text-xl font-medium tracking-tight"
                    href={path}
                    aria-current={pathname === path ? 'page' : undefined}
                  >
                    {label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <a className="folio-link mt-5" href={`mailto:${personal.email}`}>
              {personal.email}
            </a>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
