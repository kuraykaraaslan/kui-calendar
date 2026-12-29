import type { EventColor } from './calendar.types.js';

// Green and amber are light colours in both themes, so their text is dark in both; `success-fg` is meant for `success-subtle`.
export const EVENT_COLOR_CLASSES: Record<EventColor, {
  pill: string;
  bar: string;
  fg: string;
  dot: string;
}> = {
  primary:   { pill: 'bg-primary text-primary-fg',          bar: 'bg-primary text-primary-fg',          fg: 'text-primary',        dot: 'bg-primary' },
  success:   { pill: 'bg-success text-neutral-950',          bar: 'bg-success text-neutral-950',          fg: 'text-success',        dot: 'bg-success' },
  warning:   { pill: 'bg-warning text-neutral-950',        bar: 'bg-warning text-neutral-950',        fg: 'text-warning',        dot: 'bg-warning' },
  error:     { pill: 'bg-error text-primary-fg',            bar: 'bg-error text-primary-fg',            fg: 'text-error',          dot: 'bg-error' },
  info:      { pill: 'bg-info text-primary-fg',             bar: 'bg-info text-primary-fg',             fg: 'text-info',           dot: 'bg-info' },
  secondary: { pill: 'bg-secondary text-primary-fg',        bar: 'bg-secondary text-primary-fg',        fg: 'text-secondary',      dot: 'bg-secondary' },
  neutral:   { pill: 'bg-surface-overlay text-text-primary border border-border', bar: 'bg-surface-overlay text-text-primary border border-border', fg: 'text-text-secondary', dot: 'bg-text-secondary' },
};

export function resolveColor(c?: EventColor): EventColor {
  return c ?? 'primary';
}

export function effectiveColor(
  event: { color?: EventColor; calendarId?: string },
  calendars?: { id: string; color: EventColor }[],
): EventColor {
  if (event.color) return event.color;
  if (event.calendarId && calendars) {
    const cal = calendars.find((c) => c.id === event.calendarId);
    if (cal) return cal.color;
  }
  return 'primary';
}
