'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { themeCookie } from '@/lib/utils/cookies/theme.cookie';

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    const saved = themeCookie.get();
    if (saved) setTheme(saved.theme);
  }, [setTheme]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Theme" className="grid size-11 place-items-center cursor-pointer">
        <Moon size={18} className="dark:hidden" />
        <Sun size={20} className="hidden dark:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          value={theme}
          onValueChange={(mode) => {
            if (mode === 'light' || mode === 'dark' || mode === 'system') {
              setTheme(mode);
              themeCookie.set(mode);
            }
          }}
        >
          {['light', 'dark', 'system'].map((mode) => (
            <DropdownMenuRadioItem key={mode} value={mode} className="capitalize">
              {mode}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
