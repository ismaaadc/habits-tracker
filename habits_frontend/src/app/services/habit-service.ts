import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Habit, HabitRequest } from '../models/habit';
import {Response} from '../models/response';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HabitService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/habits';

  private readonly _habits = signal<Habit[]>([]);
  readonly habits = this._habits.asReadonly();

  load(): void {
    this.http.get<Response<Habit[]>>(this.url).subscribe((list) => this._habits.set(list.data));
  }
  create(request: HabitRequest) {
    return this.http
      .post<Response<Habit>>(this.url, request)
      .pipe(tap((habit) => this._habits.update((list) => [...list, habit.data])));
  }

  update(id: string, request: HabitRequest) {
    return this.http
      .put<Response<Habit>>(`${this.url}/${id}`, request)
      .pipe(
        tap((habit) =>
          this._habits.update((list) => list.map((h) => (h.id === habit.data.id ? habit.data : h))),
        ),
      );
  }

  remove(id: string) {
    return this.http
      .delete<void>(`${this.url}/${id}`)
      .pipe(tap(() => this._habits.update((list) => list.filter((h) => h.id !== id))));
  }

  // Actualización optimista: la interfaz cambia al instante y, si el servidor falla, se revierte.
  toggleDay(habit: Habit, day: string): void {
    const done = habit.completions.includes(day);
    const next = done
      ? habit.completions.filter((d) => d !== day)
      : [...habit.completions, day];
    this.setCompletions(habit.id, next);

    const url = `${this.url}/${habit.id}/completions/${day}`;
    const request$ = done ? this.http.delete<void>(url) : this.http.put<void>(url, null);
    request$.subscribe({
      error: () => this.setCompletions(habit.id, habit.completions),
    });
  }

  private setCompletions(id: string, completions: string[]): void {
    this._habits.update((list) => list.map((h) => (h.id === id ? { ...h, completions } : h)));
  }
}
