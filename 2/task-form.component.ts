import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="form">
      <input
        class="input"
        type="text"
        placeholder="Что нужно сделать?"
        [(ngModel)]="text"
        (ngModelChange)="error = ''"
        (keydown.enter)="submit()"
        [class.input--error]="!!error"
        aria-label="Текст задачи" />
      <button class="btn btn--primary" type="button" (click)="submit()">Добавить</button>
    </div>
    @if (error) {
      <p class="error" role="alert">{{ error }}</p>
    }
  `,
  styles: [`
    .form { display: flex; gap: 12px; }
    .form .input { flex: 1; min-width: 0; }
    @media (max-width: 520px) { .form { flex-direction: column; } }
  `],
})
export class TaskFormComponent {
  @Output() add = new EventEmitter<string>();

  text = '';
  error = '';

  submit(): void {
    const value = this.text.trim();
    if (!value) {
      this.error = 'Введите текст задачи — пустую задачу добавить нельзя.';
      return;
    }
    this.add.emit(value);
    this.text = '';
    this.error = '';
  }
}
