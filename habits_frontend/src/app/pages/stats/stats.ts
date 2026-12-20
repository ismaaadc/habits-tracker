import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HabitService } from '../../services/habit-service';
import { smoothPath } from '../../utils/chart';
import { bestStreak, currentStreak, monthLabels, MONTHS, yearGrid, yearRate } from '../../utils/dates';


const LEFT = 10;
const RIGHT = 310;
const TOP = 12;
const BASE = 110;

@Component({
  selector: 'app-stats',
  imports: [RouterLink],
  templateUrl: './stats.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Stats {
  private readonly service = inject(HabitService);

  protected readonly habits = this.service.habits;
  protected readonly loaded = this.service.loaded;
  protected readonly months = MONTHS;
  protected readonly nowYear = new Date().getFullYear();

  protected readonly year = signal(this.nowYear);
  private readonly selectedId = signal<string | null>(null);

  protected readonly habit = computed(() => {
    const list = this.habits();
    return list.find((h) => h.id === this.selectedId()) ?? list[0];
  });
  protected readonly completions = computed(() => this.habit()?.completions ?? []);
  protected readonly done = computed(() => new Set(this.completions()));

  // Primer año con datos, para no navegar a años vacíos.
  protected readonly minYear = computed(() => {
    const h = this.habit();
    if (!h) return this.nowYear;
    const first = [...this.completions()].sort()[0];
    const fromCompletions = first ? Number(first.slice(0, 4)) : this.nowYear;
    return Math.min(fromCompletions, new Date(h.createdAt).getFullYear());
  });

  // Mapa de calor
  protected readonly cells = computed(() => yearGrid(this.year()));
  protected readonly cols = computed(() => this.cells().length / 7);
  protected readonly labels = computed(() => monthLabels(this.cells()));

  // Tarjetas
  protected readonly count = computed(
    () => this.completions().filter((k) => k.startsWith(`${this.year()}-`)).length,
  );
  protected readonly rate = computed(() => {
    const h = this.habit();
    return h ? yearRate(this.completions(), h.createdAt, this.year()) : 0;
  });
  protected readonly streak = computed(() => currentStreak(this.done()));
  protected readonly best = computed(() => bestStreak(this.completions()));

  // Gráfico mensual
  protected readonly monthly = computed(() => {
    const counts: number[] = Array(12).fill(0);
    for (const key of this.completions()) {
      if (key.startsWith(`${this.year()}-`)) counts[Number(key.slice(5, 7)) - 1]++;
    }
    return counts;
  });

  protected readonly chart = computed(() => {
    const counts = this.monthly();
    // En el año en curso, la línea termina en el mes actual.
    const last = this.year() === this.nowYear ? new Date().getMonth() : 11;
    const max = Math.max(...counts, 1);
    const x = (i: number) => LEFT + (i * (RIGHT - LEFT)) / 11;

    const pts = counts
      .slice(0, last + 1)
      .map((c, i) => ({ x: x(i), y: BASE - (c / max) * (BASE - TOP) }));
    const line = smoothPath(pts, TOP, BASE);
    const area =
      pts.length > 1 ? `${line} L${pts[pts.length - 1].x},${BASE} L${pts[0].x},${BASE} Z` : '';

    return { pts, line, area, xs: counts.map((_, i) => x(i)), left: LEFT, right: RIGHT, base: BASE };
  });

  protected select(id: string): void {
    this.selectedId.set(id);
  }

  protected shiftYear(delta: number): void {
    this.year.update((y) => y + delta);
  }
}
