export interface DayCell {
  key: string;     // 'yyyy-MM-dd'
  day: number;
  future: boolean; // los días futuros se ocultan
  inYear?: boolean;
}

export interface DayInfo {
  key: string;      // 'yyyy-MM-dd'
  date: Date;
  weekday: string;  // 'lun', 'mar'...
  dayNumber: number;
  today: boolean;
}

export interface CalendarDay {
  key: string;
  day: number;
  inMonth: boolean;
  today: boolean;
  future: boolean;
}

export const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

export function toKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// Semanas de lunes a domingo; la última termina en la semana actual.
export function buildGrid(weeks: number, today = new Date()): DayCell[] {
  const dow = (today.getDay() + 6) % 7; // lunes = 0
  const start = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - dow - (weeks - 1) * 7,
  );
  const todayKey = toKey(today);

    return Array.from({ length: weeks * 7 }, (_, i) => {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const key = toKey(d);
    return { key, day: d.getDate(), future: key > todayKey };
    });
}

export function parseKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function currentStreak(done: Set<string>, today = new Date()): number {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!done.has(toKey(d))) d.setDate(d.getDate() - 1);

  let n = 0;
  while (done.has(toKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function bestStreak(keys: string[]): number {
  let best = 0;
  let run = 0;
  let prev: Date | null = null;

  for (const key of [...keys].sort()) {
    const d = parseKey(key);
    const consecutive = prev && Math.round((d.getTime() - prev.getTime()) / 86_400_000) === 1;
    run = consecutive ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

export function monthLabels(cells: DayCell[]): { col: number; text: string }[] {
  const labels: { col: number; text: string }[] = [];

  for (let col = 0; col < cells.length / 7; col++) {
    const first = cells.slice(col * 7, col * 7 + 7).find((c) => c.day === 1 && c.inYear !== false);
    if (first) {
      labels.push({ col, text: MONTHS[parseKey(first.key).getMonth()] });
    }
  }
  return labels;
}

export function lastDays(count: number, today = new Date()): DayInfo[] {
  const fmt = new Intl.DateTimeFormat('es-ES', { weekday: 'short' });
  const todayKey = toKey(today);

  return Array.from({ length: count }, (_, i) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (count - 1 - i));
    const key = toKey(date);
    return {
      key,
      date,
      weekday: fmt.format(date).replace('.', ''),
      dayNumber: date.getDate(),
      today: key === todayKey,
    };
  });
}

export interface MonthCell {
  key: string;
  today: boolean;
  future: boolean;
}

// Mes actual como calendario de 6 filas x 7 columnas (lunes primero).
// Los huecos de antes del día 1 y de después del último día son null.
export function monthGrid(today = new Date()): (MonthCell | null)[] {
  const y = today.getFullYear();
  const m = today.getMonth();
  const lead = (new Date(y, m, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const todayKey = toKey(today);

  const cells: (MonthCell | null)[] = Array.from({ length: lead }, () => null);
  for (let d = 1; d <= daysInMonth; d++) {
    const key = toKey(new Date(y, m, d));
    cells.push({ key, today: key === todayKey, future: key > todayKey });
  }
  while (cells.length < 42) {
    cells.push(null);
  }
  return cells;
}

export function calendarMonth(year: number, month: number, today = new Date()): CalendarDay[] {
  const lead = (new Date(year, month, 1).getDay() + 6) % 7;
  const todayKey = toKey(today);

  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(year, month, 1 - lead + i);
    const key = toKey(d);
    return {
      key,
      day: d.getDate(),
      inMonth: d.getMonth() === month,
      today: key === todayKey,
      future: key > todayKey,
    };
  });
}

// Un año natural completo, con semanas de lunes a domingo.
// Los huecos de la primera y la última semana llevan inYear = false.
export function yearGrid(year: number, today = new Date()): DayCell[] {
  const jan1 = new Date(year, 0, 1);
  const lead = (jan1.getDay() + 6) % 7;
  const daysInYear = Math.round((new Date(year + 1, 0, 1).getTime() - jan1.getTime()) / 86_400_000);
  const total = Math.ceil((lead + daysInYear) / 7) * 7;
  const todayKey = toKey(today);

  return Array.from({ length: total }, (_, i) => {
    const d = new Date(year, 0, 1 - lead + i);
    const key = toKey(d);
    return { key, day: d.getDate(), future: key > todayKey, inYear: d.getFullYear() === year };
  });
}

// Porcentaje de días cumplidos del año, desde que existe el hábito hasta hoy
// (o hasta el 31 de diciembre en años pasados).
export function yearRate(completions: string[], createdAt: string, year: number, today = new Date()): number {
  const yearStart = new Date(year, 0, 1);
  const yearEnd = new Date(year, 11, 31);
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const end = yearEnd < t ? yearEnd : t;

  const c = new Date(createdAt);
  let origin = new Date(c.getFullYear(), c.getMonth(), c.getDate());
  if (completions.length) {
    const first = parseKey([...completions].sort()[0]);
    if (first < origin) origin = first;
  }
  const start = origin > yearStart ? origin : yearStart;

  const days = Math.round((end.getTime() - start.getTime()) / 86_400_000) + 1;
  if (days <= 0) return 0;

  const done = completions.filter((k) => k.startsWith(`${year}-`)).length;
  return Math.min(100, Math.round((done / days) * 100));
}