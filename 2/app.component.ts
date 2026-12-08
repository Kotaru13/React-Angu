import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <div class="topbar__inner">
        <span class="brand">Планировщик</span>
        <nav class="nav">
          <a routerLink="/tasks" routerLinkActive="active">Задачи</a>
          <a routerLink="/about" routerLinkActive="active">О приложении</a>
        </nav>
      </div>
    </header>
    <main class="container">
      <router-outlet />
    </main>
  `,
})
export class AppComponent {}
