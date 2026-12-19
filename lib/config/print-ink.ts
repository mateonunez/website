// Keep neutrals intact. The original prints use either vermilion or yellow for the accent.
export const printInk = {
  'amber-ink': [0.53, 0.47, 0],
  'amber-paper': [0.55, 0, 0.45],
} satisfies Record<string, [number, number, number]>;

export function inkForPrint(sheet: string, row?: number) {
  return sheet === 'atelier' || (sheet === 'projects-more' && row === 0) ? 'amber-paper' : 'amber-ink';
}
