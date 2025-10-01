import { Component, inject } from '@angular/core';
import { QouteService } from '../../service/qoute.service';
import { motivation } from '../../model/motivation';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { FormsModule } from '@angular/forms';
import { task } from '../../model/task';
import { TaskService } from '../../service/task.service';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    FormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  todayQuote: motivation | null = null;
  newTask: string = '';
  tasks: task[] = [];
  taskService = inject(TaskService);
  selectedDate: Date = new Date();
  private quoteService = inject(QouteService);

  ngOnInit(): void {
    this.getTodayQuote();
    this.loadTasks();
  }

  getTodayQuote() {
    this.quoteService.getmotivation().subscribe({
      next: (res: motivation[]) => {
        if (res.length > 0) {
          const today = new Date();
          const dayIndex = today.getDate();
          const index = dayIndex % res.length;

          this.todayQuote = res[index];
        }
      },
      error: (err) => {
        console.error('Error fetching motivations:', err);
      },
    });
  }
  addTask() {
    if (!this.newTask.trim()) return;
    const Tasks: task = {
      title: this.newTask,
      completed: false,
      date: new Date().toISOString(),
    };

    this.taskService.addTask(Tasks).subscribe(() => {
      this.newTask = '';
      this.loadTasks();
    });
  }
  loadTasks() {
    this.taskService.getTasks().subscribe((tasks) => {
      const today = new Date().toDateString();
      this.tasks = tasks.filter(
        (t) => new Date(t.date).toDateString() === today
      );
    });
  }

  completeTask(id: number) {
    const taskExists = this.tasks.find((t) => t.id === id);
    if (!taskExists) {
      console.error('Task not found', id);
      return;
    }
    this.taskService.completeTask(id).subscribe(() => this.loadTasks());
    confetti({
      particleCount: 500,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f77f00', '#fca311', '#fb5607'],
    });
  }
  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe((tasks) => {
      this.tasks = tasks;
    });
  }
}
