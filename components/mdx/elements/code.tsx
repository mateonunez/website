import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/utils';

export function CodeBlock({ className, ...props }: ComponentPropsWithoutRef<'pre'>) {
  return (
    <pre
      className={cn(
        'min-w-0 max-w-full overflow-x-auto whitespace-pre-wrap [overflow-wrap:anywhere]',
        '[&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit',
        className,
      )}
      {...props}
    />
  );
}

export function Code({ className, ...props }: ComponentPropsWithoutRef<'code'>) {
  return <code className={cn('relative font-mono text-sm', className)} {...props} />;
}
