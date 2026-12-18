export const layouts = {
  Colemak: ['qwfpgjluy;', 'arstdhneio', 'zxcvbkm'],
  QWERTY: ['qwertyuiop', 'asdfghjkl;', 'zxcvbnm'],
};

// Physical positions stay the same even when the OS is already using Colemak.
const codes = [...layouts.QWERTY.join('')].map((key) => (key === ';' ? 'Semicolon' : `Key${key.toUpperCase()}`));

export function keyAt(layout: keyof typeof layouts, code: string, shift: boolean, capsLock: boolean) {
  const key = layouts[layout].join('')[codes.indexOf(code)];
  if (key === ';') return shift ? ':' : ';';
  return shift !== capsLock ? key?.toUpperCase() : key;
}
