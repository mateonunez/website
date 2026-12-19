import Image from 'next/image';
import type { ReactNode } from 'react';
import { inkForPrint } from '@/lib/config/print-ink';

interface CoverProps {
  title: string;
  image: string;
  alt: string;
  intro: ReactNode;
  children?: ReactNode;
}

export function Cover({ title, image, alt, intro, children }: CoverProps) {
  return (
    <header className="folio-cover">
      <div>
        <h1>
          {title}
          <span aria-hidden="true">.</span>
        </h1>
        <p>{intro}</p>
        {children && <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">{children}</div>}
      </div>
      <Image
        src={`/images/home/${image}.webp`}
        width={1536}
        height={1024}
        alt={alt}
        style={{ filter: `url(#${inkForPrint(image)})` }}
        preload
        sizes="(max-width: 760px) 90vw, (max-width: 1280px) 44vw, 560px"
      />
    </header>
  );
}
