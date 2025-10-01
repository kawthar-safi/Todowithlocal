import { Injectable } from '@angular/core';
import { task } from '../model/task';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private storageKey = 'tasks';

  private getTasksFromStorage(): task[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private saveTasksToStorage(tasks: task[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(tasks));
  }

  getTasks(): Observable<task[]> {
    return of(this.getTasksFromStorage());
  }

  addTask(task: task): Observable<task> {
    const tasks = this.getTasksFromStorage();
    task.id = Date.now();
    tasks.push(task);
    this.saveTasksToStorage(tasks);
    return of(task);
  }

  deleteTask(id: number): Observable<task[]> {
    let tasks = this.getTasksFromStorage();
    tasks = tasks.filter((t) => t.id !== id);
    this.saveTasksToStorage(tasks);
    return of(tasks);
  }

  completeTask(id: number): Observable<any> {
    const tasks = this.getTasksFromStorage();
    const task = tasks.find((t) => t.id === id);
    if (task) task.completed = true;
    this.saveTasksToStorage(tasks);
    return of(task);
  }
}
