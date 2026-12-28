import { Component, computed, input, output } from '@angular/core';
import { Habit } from '../../models/habit';
import { buildGrid, toKey } from '../../utils/dates';

@Component({
  selector: 'app-habit-card',
  imports: [],
  templateUrl: './habit-card.html',
  styleUrl: './habit-card.css',
})
export class HabitCard {
  readonly habit = input.required<Habit>();
  readonly weeks = input(16);

  readonly toggle = output<string>();
  readonly edit = output<void>();

  protected readonly today = toKey(new Date());
  protected readonly done = computed(() => new Set(this.habit().completions));
  protected readonly cells = computed(() => buildGrid(this.weeks()));
  protected readonly doneToday = computed(() => this.done().has(this.today));
  protected readonly weekdays = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
}
