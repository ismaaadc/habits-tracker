import { Component, computed, input, linkedSignal, output, signal } from '@angular/core';
import { Habit, HabitRequest } from '../../models/habit';
import { COLORS, DEFAULT_COLOR, ICONS } from '../../models/habit-options';

@Component({
  selector: 'app-habit-dialog',
  imports: [],
  templateUrl: './habit-dialog.html',
  styleUrl: './habit-dialog.css',
})
export class HabitDialog {
  readonly habit = input<Habit | null>(null);
  readonly busy = input(false);
  readonly error = input<string | null>(null);

  readonly saved = output<HabitRequest>();
  readonly removed = output<void>();
  readonly dismissed = output<void>();

  protected readonly icons = ICONS;
  protected readonly colors = COLORS;

  // linkedSignal: toma el valor inicial del hábito y después se puede editar libremente.
  protected readonly name = linkedSignal(() => this.habit()?.name ?? '');
  protected readonly description = linkedSignal(() => this.habit()?.description ?? '');
  protected readonly icon = linkedSignal(() => this.habit()?.icon ?? ICONS[0]);
  protected readonly color = linkedSignal(() => this.habit()?.color ?? DEFAULT_COLOR);

  protected readonly confirmingDelete = signal(false);
  protected readonly isEdit = computed(() => this.habit() !== null);
  protected readonly canSave = computed(() => this.name().trim().length > 0 && !this.busy());

  protected submit(): void {
    if (!this.canSave()) return;
    this.saved.emit({
      name: this.name().trim(),
      description: this.description().trim() || null,
      icon: this.icon(),
      color: this.color(),
    });
  }

  protected askDelete(): void {
    if (this.confirmingDelete()) {
      this.removed.emit();
    } else {
      this.confirmingDelete.set(true);
    }
  }
}
