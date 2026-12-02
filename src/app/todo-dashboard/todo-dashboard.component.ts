import { Component } from '@angular/core';
import { Itodo } from '../model/todo.model';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent {
  todoArr: Itodo[] = [
    {
      todoId: '1',
      todoItem: 'js',
      isCompleted: false,
    },
    {
      todoId: '2',
      todoItem: 'node',
      isCompleted: true,
    },
    {
      todoId: '3',
      todoItem: 'ts',
      isCompleted: true,
    },
  ]
}
