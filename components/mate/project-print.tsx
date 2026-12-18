const prints = {
  opentimeline: ['projects', 'center'],
  pitwall: ['projects', 'top'],
  skills: ['projects-more', 'bottom'],
  ait: ['projects', 'bottom'],
  qwentum: ['projects-more', 'top'],
  still: ['projects-more', 'center'],
} as const;

export function ProjectPrint({ art }: { art: keyof typeof prints }) {
  const [sheet, position] = prints[art];
  return (
    <div
      aria-hidden="true"
      className="folio-print"
      style={{ backgroundImage: `url(/images/home/${sheet}.webp)`, backgroundPosition: position }}
    />
  );
}
