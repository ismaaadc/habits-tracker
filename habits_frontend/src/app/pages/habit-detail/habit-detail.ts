import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HabitService } from '../../services/habit-service';
import { HabitDialog } from '../../components/habit-dialog/habit-dialog';
import { HabitRequest } from '../../models/habit';
import { bestStreak, buildGrid, CalendarDay, calendarMonth, currentStreak, monthLabels } from '../../utils/dates';

@Component({
  selector: 'app-habit-detail',
  imports: [RouterLink, HabitDialog],
  templateUrl: './habit-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HabitDetail {
  private readonly service = inject(HabitService);
  private readonly router = inject(Router);

  readonly id = input.required<string>()

  protected readonly year = buildGrid(53);
  protected readonly yearLabels = monthLabels(this.year);
  // Una etiqueta por fila; las vacías reservan su hueco para que la cuadrícula no se desordene.
  protected readonly yearWeekdays = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

  protected readonly loaded = this.service.loaded;
  protected readonly habit = computed(() => this.service.habits().find((h) => h.id === this.id()));
  protected readonly done = computed(() => new Set(this.habit()?.completions ?? []));

  protected readonly streak = computed(() => currentStreak(this.done()));
  protected readonly best = computed(() => bestStreak(this.habit()?.completions ?? []));
  protected readonly total = computed(() => this.habit()?.completions.length ?? 0);


  // Calendario
  protected readonly weekdays = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  protected readonly offset = signal(0); // meses respecto al actual
  private readonly monthDate = computed(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + this.offset(), 1);
  });
  protected readonly days = computed(() =>
    calendarMonth(this.monthDate().getFullYear(), this.monthDate().getMonth()),
  );
  protected readonly monthLabel = computed(() =>
    new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' }).format(this.monthDate()),
  );
  protected readonly monthCount = computed(
    () => this.days().filter((d) => d.inMonth && this.done().has(d.key)).length,
  );

  // Diálogo de edición
  protected readonly editing = signal(false);
  protected readonly saving = signal(false);
  protected readonly dialogError = signal<string | null>(null);

  protected toggle(day: string): void {
    const habit = this.habit();
    if (habit) this.service.toggleDay(habit, day);
  }

  protected cellClass(d: CalendarDay): string {
    if (!d.inMonth) return 'text-zinc-700';
    if (d.future) return 'text-zinc-600';
    const base = this.done().has(d.key)
      ? 'bg-[color-mix(in_srgb,var(--habit)_25%,transparent)] font-semibold text-white'
      : 'text-zinc-300 hover:bg-white/5';
    return d.today ? `${base} ring-2 ring-(--habit)` : base;
  }

  protected openEdit(): void {
    this.dialogError.set(null);
    this.editing.set(true);
  }

  protected save(request: HabitRequest): void {
    const habit = this.habit();
    if (!habit) return;

    this.saving.set(true);
    this.service.update(habit.id, request).subscribe({
      next: () => {
        this.saving.set(false);
        this.editing.set(false);
      },
      error: () => {
        this.saving.set(false);
        this.dialogError.set('No se pudo guardar. Inténtalo de nuevo.');
      },
    });
  }

  protected remove(): void {
    const habit = this.habit();
    if (!habit) return;

    this.service.remove(habit.id).subscribe({
      next: () => {
        this.editing.set(false);
        this.router.navigate(['/']);
      },
      error: () => this.dialogError.set('No se pudo eliminar.'),
    });
  }
}
