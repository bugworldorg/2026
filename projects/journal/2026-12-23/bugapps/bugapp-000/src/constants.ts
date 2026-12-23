export const APP_NAME = 'BUGAPP-000';
export const EXACT_MOTTO = 'Bugs are free !!!';
export const BUG_BALL_HEX = '#0080FF';
export const SERIES_TOTAL = 1000;
export const RELEASED_COUNT = 1;
export const REMAINING_COUNT = SERIES_TOTAL - RELEASED_COUNT;
export const COMPLETION_PERCENT = (RELEASED_COUNT / SERIES_TOTAL) * 100;
export const SERIES_RANGE = '000-999';

export function formatBugNumber(index: number): string {
  return String(index).padStart(3, '0');
}

export function formatBugId(index: number): string {
  return `BUGAPP-${formatBugNumber(index)}`;
}
