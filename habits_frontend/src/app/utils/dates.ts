export interface DayCell {
  key: string;     // 'yyyy-MM-dd'
  future: boolean; // los días futuros se ocultan
}

export interface DayInfo {
  key: string;      // 'yyyy-MM-dd'
  date: Date;
  weekday: string;  // 'lun', 'mar'...
  dayNumber: number;
  today: boolean;
}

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
    return { key, future: key > todayKey };
  });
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