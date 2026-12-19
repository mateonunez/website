import { inkForPrint } from '@/lib/config/print-ink';

const prints = {
  opentimeline: ['projects', 1],
  pitwall: ['projects', 0],
  skills: ['projects-more', 2],
  ait: ['projects', 2],
  qwentum: ['projects-more', 0],
  still: ['projects-more', 1],
} as const;

export function ProjectPrint({ art }: { art: keyof typeof prints }) {
  const [sheet, row] = prints[art];
  return (
    <div
      aria-hidden="true"
      className="folio-print"
      style={{
        backgroundImage: `url(/images/home/${sheet}.webp)`,
        backgroundPosition: ['top', 'center', 'bottom'][row],
        filter: `url(#${inkForPrint(sheet, row)})`,
      }}
    />
  );
}
