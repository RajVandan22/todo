import { Component, Inject, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Itodo } from '../model/todo.model';
import { UuidService } from '../service/uuid.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {
  // isEditMode: boolean = false;
  @ViewChild('todoForm') form!: NgForm;
  data!: Itodo;
  constructor(private _matDialogRef: MatDialogRef<TodoFormComponent>,
    private _uuid : UuidService,
    @Inject(MAT_DIALOG_DATA) data: Itodo
  ) {
    this.data = data;  
  }

  ngOnInit() {
    setTimeout(() => {
    this.form.form.patchValue({
      todoItem: this.data?.todoItem ?? "",
      isCompleted: this.data.isCompleted ? "yes" : "no"
    })
    },100)

  }

  ngOnChanges(changes: SimpleChanges): void {
    // let todo = changes['this.data'];
    // this.form.value.todoItem = todo.currentValue.todoItem ?? "";
    // this.form.value.isCompleted = todo.currentValue.isCompleted ?? false;
  }

  onClosePoppup() {
    this._matDialogRef.close();
  }

  onAddTodo(todoForm : NgForm){
    console.log(todoForm);
    if(todoForm.invalid){
      todoForm.control.markAllAsTouched();
      return;
    }
    let todo : Itodo = {
      todoId : this._uuid.getuuid(),
      todoItem : this.form.value.todoItem,
      isCompleted : this.form.value.isCompleted
    }
    this._matDialogRef.close({
      action : 'add',
      data : todo,

    });
    this.form.reset();
  }
  onUpdateTodo(){
    let updateTodo: Itodo ={
      todoItem : this.form.value.todoItem,
      isCompleted : this.form.value.isCompleted === 'yes' ? true : false,
      todoId : this.data.todoId
    }
    this._matDialogRef.close({
      action : 'update',
      data : updateTodo
    });
    this.form.reset();
  
  }
}
