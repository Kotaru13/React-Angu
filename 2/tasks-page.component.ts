import { Component, computed, signal } from '@angular/core';
import { Task } from '../task.model';
import { MOCK_TASKS } from '../tasks.mock';
import { TaskFormComponent } from '../task-form/task-form.component';
import { TaskListComponent } from '../task-list/task-list.component';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [TaskFormComponent, TaskListComponent],
  template: `
    <section class="card">
      <h1>Мои задачи</h1>
      <app-task-form (add)="addTask($event)" />
    </section>

    <section class="card">
      <div class="counter" aria-live="polite">
        <span>Всего: <strong>{{ total() }}</strong></span>
        <span>Выполнено: <strong>{{ doneCount() }}</strong></span>
      </div>
      <app-task-list
        [tasks]="tasks()"
        (toggle)="toggleTask($event)"
        (remove)="removeTask($event)" />
    </section>
  `,
})
export class TasksPageComponent {
  tasks = signal<Task[]>([...MOCK_TASKS]);
  total = computed(() => this.tasks().length);
  doneCount = computed(() => this.tasks().filter(t => t.done).length);

  private nextId = Math.max(0, ...MOCK_TASKS.map(t => t.id)) + 1;

  addTask(text: string): void {
    this.tasks.update(list => [...list, { id: this.nextId++, text, done: false }]);
  }

  toggleTask(id: number): void {
    this.tasks.update(list => list.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  removeTask(id: number): void {
    this.tasks.update(list => list.filter(t => t.id !== id));
  }
}
