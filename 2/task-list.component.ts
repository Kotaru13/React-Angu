import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../task.model';
import { TaskItemComponent } from '../task-item/task-item.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskItemComponent],
  template: `
    @if (tasks.length) {
      <ul class="list">
        @for (task of tasks; track task.id) {
          <li>
            <app-task-item
              [task]="task"
              (toggle)="toggle.emit($event)"
              (remove)="remove.emit($event)" />
          </li>
        }
      </ul>
    } @else {
      <p class="empty">Задач пока нет. Добавьте первую выше.</p>
    }
  `,
  styles: [`
    .list { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
    .empty { margin: 0; color: var(--muted); text-align: center; padding: 16px 0; }
  `],
})
export class TaskListComponent {
  @Input({ required: true }) tasks: Task[] = [];
  @Output() toggle = new EventEmitter<number>();
  @Output() remove = new EventEmitter<number>();
}
