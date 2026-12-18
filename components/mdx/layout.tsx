import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MDXLayoutProps {
  children: ReactNode;
  className?: string;
}

export function MDXLayout({ children, className }: MDXLayoutProps) {
  return (
    <div
      className={cn(
        'prose dark:prose-invert w-full max-w-none text-foreground prose-headings:text-foreground prose-strong:text-foreground',
        // Responsive typography
        'text-lg sm:text-xl [overflow-wrap:anywhere] prose-p:leading-[1.7] prose-p:text-pretty prose-li:leading-[1.7]',
        'prose-headings:font-display prose-headings:font-bold prose-headings:text-balance prose-headings:scroll-mt-24',
        'prose-h1:text-3xl sm:prose-h1:text-4xl prose-h1:mb-4',
        'prose-h2:text-2xl sm:prose-h2:text-3xl',
        'prose-h3:text-xl sm:prose-h3:text-2xl',
        'prose-h4:text-lg sm:prose-h4:text-xl',
        // Lead
        'prose-lead:text-muted-foreground prose-lead:text-base sm:prose-lead:text-lg',
        // Links
        'prose-a:font-medium prose-a:text-primary',
        'hover:prose-a:text-foreground',
        'prose-a:underline prose-a:decoration-primary/60',
        'prose-a:underline-offset-4',
        // Code blocks
        'prose-pre:bg-[#1b1b19] prose-pre:text-white',
        'prose-pre:rounded-md prose-pre:p-4 prose-pre:overflow-x-auto',
        'prose-pre:max-w-full prose-pre:leading-relaxed',
        // Inline code
        'prose-code:rounded prose-code:bg-muted prose-code:px-1 prose-code:py-0.5',
        'prose-code:text-foreground dark:prose-code:text-foreground',
        'prose-code:before:content-none prose-code:after:content-none',
        // HR
        'prose-hr:border-border prose-hr:my-8',
        // Lists
        'prose-ul:my-6 prose-ul:list-disc prose-ul:pl-6 marker:text-muted-foreground',
        'prose-ol:my-6 prose-ol:list-decimal prose-ol:pl-6 marker:text-muted-foreground',
        'prose-li:my-2',
        // Blockquotes
        'prose-blockquote:border-l-4 prose-blockquote:border-primary',
        'prose-blockquote:pl-4 prose-blockquote:not-italic prose-blockquote:text-muted-foreground',
        // Images
        'prose-figcaption:font-sans prose-figcaption:text-sm',
        'prose-img:w-full prose-img:max-w-full',
        // Tables
        'prose-table:w-full prose-table:border-collapse',
        'prose-thead:bg-muted prose-thead:text-muted-foreground',
        'prose-th:px-4 prose-th:py-2 prose-th:border prose-th:border-border',
        'prose-td:px-4 prose-td:py-2 prose-td:border prose-td:border-border',
        // Custom spacing
        '[&>*:first-child]:!mt-0 [&>*:last-child]:!mb-0',
        className,
      )}
    >
      {children}
    </div>
  );
}
