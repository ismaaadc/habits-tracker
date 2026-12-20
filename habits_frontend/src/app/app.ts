import { Component, inject, OnInit, signal } from '@angular/core';

import { RouterOutlet } from '@angular/router';
import { HabitService } from './services/habit-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />'
})
export class App implements OnInit{
  protected readonly title = signal('habits_frontend');

   private readonly service = inject(HabitService);

  ngOnInit(): void {
    this.service.load();
  }
}
