import { Routes } from '@angular/router';
import { TasksPageComponent } from './tasks-page/tasks-page.component';
import { AboutPageComponent } from './about-page/about-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  { path: 'tasks', component: TasksPageComponent },
  { path: 'about', component: AboutPageComponent },
  { path: '**', redirectTo: 'tasks' },
];
