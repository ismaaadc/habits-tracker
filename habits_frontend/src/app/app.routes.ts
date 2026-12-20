import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { HabitDetail } from './pages/habit-detail/habit-detail';
import { Stats } from './pages/stats/stats';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'habits/:id', component: HabitDetail },
  { path: 'stats', component: Stats },
  { path: '**', redirectTo: '' },
];
