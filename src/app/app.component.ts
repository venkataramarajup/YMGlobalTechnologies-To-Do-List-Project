import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Note, Todo, Task } from './model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  search = '';

  notes: Note[] = [
    { id: 1, title: 'Shopping List', content: 'Buy milk and bread' },
    { id: 2, title: 'Ideas', content: 'Start a blog about travel' },
  ];

  todos: Todo[] = [
    {
      id: 1,
      title: 'Work Tasks',
      tasks: [
        { id: 1, text: 'Finish report', done: false },
        { id: 2, text: 'Email client', done: true },
      ],
    },
  ];

  newNoteTitle = '';
  newNoteContent = '';

  newTodoTitle = '';
  newTodoTasksText = '';
  // newTaskText: { [key: number]: string } = {};
    // addTask(todo: Todo, taskText: string) {
  //   if (!taskText.trim()) return;
  //   const nextTaskId = todo.tasks.length
  //     ? Math.max(...todo.tasks.map((t) => t.id)) + 1
  //     : 1;

  //   const newTask: Task = {
  //     id: nextTaskId,
  //     text: taskText.trim(),
  //     done: false,
  //   };

  //   todo.tasks.push(newTask);
  //   // this.newTaskText[todo.id] = '';
  // }

  private nextNoteId = 3;
  private nextTodoId = 2;
  private nextTaskId = 3;


  constructor() {

  }

  ngOnInit() {

  }

  get filteredNotes() {
    const q = this.search.trim().toLowerCase();
    return !q
      ? this.notes
      : this.notes.filter((n) => n.title.toLowerCase().includes(q));
  }

  get filteredTodos() {
    const q = this.search.trim().toLowerCase();
    return !q
      ? this.todos
      : this.todos.filter((t) => t.title.toLowerCase().includes(q));
  }

  toggleTask(task: Task) {
    task.done = !task.done;
  }

  addNote() {
    const title = this.newNoteTitle.trim();
    if (!title) return;
    const note: Note = {
      id: this.nextNoteId++,
      title,
      content: this.newNoteContent.trim(),
    };
    this.notes = [note, ...this.notes];
    this.newNoteTitle = '';
    this.newNoteContent = '';
  }

  addTodo() {
    const title = this.newTodoTitle.trim();
    if (!title) return;

    const tasks: Task[] = this.newTodoTasksText
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s)
      .map((text) => ({ id: this.nextTaskId++, text, done: false }));

    const newTodo: Todo = { id: this.nextTodoId++, title, tasks };
    this.todos = [newTodo, ...this.todos];
    // this.todos.push(newTodo);
    this.newTodoTitle = '';
    this.newTodoTasksText = '';
  }

}
