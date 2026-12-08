import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  template: `
    <div class="item" [class.item--done]="task.done">
      <span class="item__text">{{ task.text }}</span>
      <div class="item__actions">
        <button class="btn btn--success" type="button" (click)="toggle.emit(task.id)">
          {{ task.done ? 'Вернуть' : 'Выполнено' }}
        </button>
        <button class="btn btn--danger" type="button" (click)="remove.emit(task.id)">Удалить</button>
      </div>
    </div>
  `,
  styles: [`
    .item {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 14px; border: 1px solid var(--line); border-left: 4px solid var(--accent);
      border-radius: 8px; background: #fff;
    }
    .item--done { border-left-color: var(--ok); background: var(--ok-bg); }
    .item--done .item__text { text-decoration: line-through; color: var(--muted); }
    .item__text { flex: 1; overflow-wrap: anywhere; }
    .item__actions { display: flex; gap: 8px; flex-shrink: 0; }
    @media (max-width: 520px) {
      .item { flex-direction: column; align-items: stretch; }
      .item__actions .btn { flex: 1; }
    }
  `],
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;
  @Output() toggle = new EventEmitter<number>();
  @Output() remove = new EventEmitter<number>();
}
