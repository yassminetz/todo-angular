import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../model/task';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-task',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './edit-task.component.html',
  styleUrls: ['./edit-task.component.css']
})
export class EditTask {

  @Input() task!: Task;

  
  @Output() taskEdited = new EventEmitter<Task>();
  @Output() cancelEdit = new EventEmitter<void>();

  
  editedTask!: Task;

  ngOnInit() {
    
    this.editedTask = new Task(
      this.task.id,
      this.task.taskName,
      this.task.taskStatus
    );
  }

  saveChanges() {
    this.taskEdited.emit(this.editedTask);
  }

  cancel() {

    this.cancelEdit.emit();
  }
}
