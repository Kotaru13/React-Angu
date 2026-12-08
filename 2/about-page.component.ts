import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <h1>О приложении</h1>
      <p>
        Планировщик помогает вести список дел: добавляйте задачи, отмечайте
        выполненные и удаляйте ненужные. Счётчик показывает, сколько задач всего
        и сколько уже сделано.
      </p>
      <p>Приложение написано на Angular со standalone-компонентами и маршрутизацией.</p>
      <a class="btn btn--primary" routerLink="/tasks">Перейти к задачам</a>
    </section>
  `,
})
export class AboutPageComponent {}
