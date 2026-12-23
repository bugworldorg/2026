export interface BugAppSeriesItem {
  index: number;
  code: string;
  padded: string;
  status: 'released' | 'prologue' | 'open';
  title: string;
  authorNote: string;
}

export const TOTAL_EDITIONS = 1000;
export const CURRENT_EDITION_INDEX = 1;

export const DASH_CADENCES = [
  {
    id: 'steady',
    label: 'Steady March',
    dashArray: '10 7',
    strokeWidth: 3.5,
    description: 'Balanced studio rhythm — the signature gait of BUGAPP-001.',
    note: '10px dash · 7px gap',
  },
  {
    id: 'glide',
    label: 'Long Glide',
    dashArray: '18 9',
    strokeWidth: 3.2,
    description: 'Stretched low-friction strides for quiet afternoons across dot paper.',
    note: '18px dash · 9px gap',
  },
  {
    id: 'dotted',
    label: 'Tiny Dotted',
    dashArray: '3 7',
    strokeWidth: 4,
    description: 'Light staccato steps leaving a tidy trail of rounded breadcrumbs.',
    note: '3px dash · 7px gap',
  },
] as const;

export const SLUG_PALETTE = [
  { name: 'Drafting Ink', hex: '#111315' },
  { name: 'Bug Blue', hex: '#0080FF' },
  { name: 'Garden Moss', hex: '#2B7A57' },
  { name: 'Clay Red', hex: '#C84B31' },
  { name: 'Dusk Plum', hex: '#6B3FA0' },
] as const;

export function formatBugAppCode(index: number): string {
  const clamped = Math.max(0, Math.min(999, Math.floor(index)));
  return String(clamped).padStart(3, '0');
}

export function getSeriesItem(index: number): BugAppSeriesItem {
  const clamped = Math.max(0, Math.min(999, Math.floor(index)));
  const padded = formatBugAppCode(clamped);
  const code = `BUGAPP-${padded}`;

  if (clamped === 1) {
    return {
      index: 1,
      code,
      padded,
      status: 'released',
      title: "The dashed slug (Mia's bugapp-001)",
      authorNote:
        "Edition 001 in the series of one thousand BUGAPPs (000–999). Built to celebrate dashed lines, quiet curiosity, a smooth matte #0080FF Bug Ball, and the simple promise: Bugs are free !!!",
    };
  }

  if (clamped === 0) {
    return {
      index: 0,
      code,
      padded,
      status: 'prologue',
      title: 'Index zero (opening slot)',
      authorNote:
        'The zero slot preceding BUGAPP-001 at the very start of the 000–999 numbering line.',
    };
  }

  return {
    index: clamped,
    code,
    padded,
    status: 'open',
    title: 'Open slot in the 000–999 series',
    authorNote: `Slot ${padded} is reserved for a future entry in the 1,000-release BUGAPP sequence. No sign-ups, waitlists, or payments required.`,
  };
}
