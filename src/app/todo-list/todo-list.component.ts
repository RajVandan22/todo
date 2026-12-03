import { Component, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Itodo } from '../model/todo.model';
import { TodoFormComponent } from '../todo-form/todo-form.component';
import { snackBarService } from '../service/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent {
  @Input() todoArr! : Itodo[];

  constructor(private matDialog: MatDialog,
    private _snackBar : snackBarService
  ) {

  }
  onChange(todo : Itodo){
    console.log(todo.isCompleted);
    todo.isCompleted = !todo.isCompleted;
  }

  onOpenPopup(todo?: Itodo) {
    this.matDialog.open(TodoFormComponent, {
      height : '300px',
      width : '400px',
      data: todo,
      disableClose: true
    })?.afterClosed()?.subscribe(res => {
      if(!res) return
      if (res.action === 'add') {
      this.todoArr.unshift(res.data);
      this._snackBar.snackBarMsg('Todo Item Added Successfully!!')
      }
      if(res.action === 'update'){
        let getIndex = this.todoArr.findIndex(todo => todo.todoId === res.data.todoId);
        this.todoArr[getIndex] = res.data;
        this._snackBar.snackBarMsg('Todo Item Updated Successfully!!');
      }
    })
    
  }
  onTodoDelte(todoId : string){
    let conform = confirm('Are you sure you want delete todoItem?');
    if(conform){
      let getIndex = this.todoArr.findIndex(todo => todo.todoId === todoId);
      console.log(getIndex);
      this.todoArr.splice(getIndex,1);
      this._snackBar.snackBarMsg('TodoItem deleted successfully!!');
    }else{
      this._snackBar.snackBarMsg('TodoItem is not found!!');
    }
  }
}
