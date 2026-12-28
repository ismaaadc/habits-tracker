import { Component, computed, input, output } from '@angular/core';
import { monthGrid } from '../../utils/dates';
import { Habit } from '../../models/habit';

@Component({
  selector: 'app-habit-mini',
  imports: [],
  templateUrl: './habit-mini.html',
  styleUrl: './habit-mini.css',
})
export class HabitMini {
  protected readonly weekdays = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  
  readonly habit = input.required<Habit>();

  readonly toggle = output<string>();
  readonly edit = output<void>();

  protected readonly cells = monthGrid();
  protected readonly month = new Intl.DateTimeFormat('es-ES', {
    month: 'short',
    year: 'numeric',
  }).format(new Date());
  protected readonly done = computed(() => new Set(this.habit().completions));
}
