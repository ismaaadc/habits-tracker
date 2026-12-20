import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { HabitService } from './services/habit-service';
import { HabitCard } from './components/habit-card/habit-card';
import { Habit, HabitRequest } from './models/habit';
import { HabitMini } from './components/habit-mini/habit-mini';
import { HabitTable } from './components/habit-table/habit-table';
import { ViewMode, ViewSwitcher } from './components/view-switcher/view-switcher';
import { HabitDialog } from './components/habit-dialog/habit-dialog';

const VIEW_KEY = 'habits.view';

function loadView(): ViewMode {
  const saved = localStorage.getItem(VIEW_KEY);
  return saved === 'list' || saved === 'compact' ? saved : 'cards';
}

@Component({
  selector: 'app-root',
  imports: [HabitCard, HabitMini, HabitTable, ViewSwitcher, HabitDialog],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('habits_frontend');

  private readonly service = inject(HabitService);
  protected readonly habits = this.service.habits;
  protected readonly view = signal<ViewMode>(loadView());

  protected readonly dialog = signal<{ habit: Habit | null } | null>(null);
  protected readonly saving = signal(false);
  protected readonly dialogError = signal<string | null>(null);

  constructor() {
    effect(() => localStorage.setItem(VIEW_KEY, this.view()));
  }

  ngOnInit(): void {
    this.service.load();
  }

  protected toggle(habit: Habit, day: string): void {
    this.service.toggleDay(habit, day);
  }

  protected openNew(): void {
    this.dialogError.set(null);
    this.dialog.set({ habit: null });
  }

  protected openEdit(habit: Habit): void {
    this.dialogError.set(null);
    this.dialog.set({ habit });
  }

  protected closeDialog(): void {
    this.dialog.set(null);
  }

  protected save(request: HabitRequest): void {
    const current = this.dialog();
    if (!current) return;

    this.saving.set(true);
    const request$ = current.habit
      ? this.service.update(current.habit.id, request)
      : this.service.create(request);

    request$.subscribe({
      next: () => {
        this.saving.set(false);
        this.closeDialog();
      },
      error: () => {
        this.saving.set(false);
        this.dialogError.set('No se pudo guardar. Inténtalo de nuevo.');
      },
    });
  }

  protected remove(): void {
    const habit = this.dialog()?.habit;
    if (!habit) return;

    this.service.remove(habit.id).subscribe({
      next: () => this.closeDialog(),
      error: () => this.dialogError.set('No se pudo eliminar.'),
    });
    }
}
