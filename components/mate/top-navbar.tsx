'use client';

import { BookText, Code, Code2, Home, Menu, Music, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import TerminalWrapper from '@/components/mate/terminal/terminal.wrapper';
import { Button } from '@/components/ui/button';
import { useSidebar } from '@/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import personal from '@/lib/config/personal';
import { cn } from '@/lib/utils';

const navItems = [
  {
    title: 'Home',
    url: '/',
    icon: Home,
  },
  {
    title: 'Blog',
    url: '/blog',
    icon: BookText,
  },
  {
    title: 'Open Source',
    url: '/open-source',
    icon: Code2,
  },
  {
    title: 'Spotify',
    url: '/spotify',
    icon: Music,
  },
];

export function TopNavbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const { toggleSidebar, open: isSidebarOpen, openMobile, isMobile } = useSidebar();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (url: string) => {
    if (url === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(url);
  };

  if (pathname === '/') {
    return (
      <header className="sticky top-0 z-50 border-b bg-[#faf9f6] dark:bg-[#161714]">
        <div className="mx-auto flex h-18 w-[90%] max-w-[1200px] items-center gap-6 lg:w-[88%]">
          <Link href="/" aria-label={personal.name} className="mr-auto text-3xl font-black italic tracking-tighter">
            MN<span className="text-[#ff471c]">.</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 text-sm font-medium md:flex">
            <Link href="#work">Work</Link>
            <Link href="/blog">Writing</Link>
            <Link href="/spotify">Music</Link>
          </nav>
          <TerminalWrapper />
          <button
            type="button"
            className="cursor-pointer p-2"
            aria-label="Toggle sidebar"
            aria-expanded={isMobile ? openMobile : isSidebarOpen}
            onClick={toggleSidebar}
          >
            <Menu size={20} />
          </button>
        </div>
      </header>
    );
  }

  return (
    <header
      className={cn(
        'w-full sticky top-0 z-50 transition-all duration-200 bg-background',
        'shadow-sm border-b',
        isScrolled && 'border-b-primary/20',
      )}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/" className="font-bold text-xl flex items-center">
            <Code className="h-5 w-5 mr-2 text-primary" />
            <span className="font-prompt">{pathname === '/' ? 'Home' : personal.social.github}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.title}
                href={item.url}
                className={cn(
                  'flex items-center text-sm font-medium transition-colors gap-1.5 px-2.5 py-2 rounded-md relative',
                  isActive(item.url)
                    ? 'text-primary bg-accent/50 font-medium'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                )}
              >
                <item.icon className="h-4 w-4 flex-shrink-0" />
                <span>{item.title}</span>
                {isActive(item.url) && (
                  <span className="absolute -bottom-[1px] left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <TerminalWrapper />
          {/* Desktop Sidebar Toggle */}
          <TooltipProvider delayDuration={300}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant={isSidebarOpen ? 'default' : 'outline'}
                  size="sm"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleSidebar();
                  }}
                  className={cn('hidden sm:flex items-center gap-1.5 h-9 relative z-50')}
                  aria-label="Toggle sidebar"
                  aria-expanded={isSidebarOpen}
                >
                  {isSidebarOpen ? <X className="h-4 w-4 flex-shrink-0" /> : <Menu className="h-4 w-4 flex-shrink-0" />}
                  <span className="text-xs">{isSidebarOpen ? 'Close' : 'Menu'}</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom" align="end">
                <p>{isSidebarOpen ? 'Close sidebar' : 'Open sidebar for more options'}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/* Mobile Sidebar Toggle */}
          <Button
            type="button"
            variant={openMobile ? 'default' : 'ghost'}
            size="icon"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleSidebar();
            }}
            className="md:hidden flex items-center justify-center h-9 w-9 rounded-md relative z-50"
            aria-label="Toggle sidebar"
            aria-expanded={openMobile}
          >
            {openMobile ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </header>
  );
}
