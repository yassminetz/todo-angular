import { Component, OnInit } from '@angular/core';
import { TaskService } from '../services/task';
import { Task } from '../model/task';
import { TasksAdd } from "../tasks-add/tasks-add";
import { EditTask } from "../edit-task/edit-task.component";


@Component({
  selector: 'app-tasks-list',
  imports: [TasksAdd, EditTask],
  templateUrl: './tasks-list.html',
  styleUrls: ['./tasks-list.css']
})
export class TasksList implements OnInit {
  tasks: Task[] = [];
  action = "";
  selectedTask?: Task;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();
    this.taskService.tasksUpdated.subscribe(
      tasks => this.tasks = tasks
    );
  }

  setAction(action: string) {
    this.action = action;
  }

  onEdit(task: Task): void {
    this.selectedTask = task;
    this.action = 'edit';
  }

  onTaskEdited(updatedTask: Task): void {
    this.taskService.editTask(updatedTask);
    this.action = '';
    this.selectedTask = undefined;
  }

  onCancelEdit(): void {
    this.action = '';
    this.selectedTask = undefined;
  }

  onDelete(id: number): void {
    this.taskService.deleteTask(id);
  }
}
