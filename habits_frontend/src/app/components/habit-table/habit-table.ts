import { Component, computed, input, output } from '@angular/core';
import { lastDays } from '../../utils/dates';
import { Habit } from '../../models/habit';

@Component({
  selector: 'app-habit-table',
  imports: [],
  templateUrl: './habit-table.html',
  styleUrl: './habit-table.css',
})
export class HabitTable {
  readonly habits = input.required<Habit[]>();
  readonly dayCount = input(5);

  readonly toggle = output<{ habit: Habit; day: string }>();
  readonly edit = output<Habit>();

  protected readonly days = computed(() => lastDays(this.dayCount()));
  protected readonly range = computed(() => {
    const fmt = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short' });
    const d = this.days();
    return `${fmt.format(d[0].date)} — ${fmt.format(d[d.length - 1].date)}`;
  });
}
