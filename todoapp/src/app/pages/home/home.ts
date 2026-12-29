import { Component, computed, signal } from '@angular/core';
import { Task } from './../../models/task.model';
import { CommonModule, JsonPipe  } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators  } from '@angular/forms';

@Component({
  imports: [ CommonModule, ReactiveFormsModule],
  standalone: true,
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})

export class Home {
  tasks = signal<Task[]>([
    {
      id: Date.now(),
      title: 'Create Project',
      completed: true,
    },
   {
      id: Date.now(),
      title: 'Create component',
      completed: false
    },
  ]);

  filter = signal<'all' | 'pending' | 'completed'>('all');
  tasksByFilter = computed(() =>{
    const filter = this.filter()
    const task = this.tasks()
    if(filter === 'pending'){
      return task.filter(task => !task.completed)
    }
    if(filter === 'completed'){
      return task.filter(task => task.completed)
    } 
    return this.tasks
  })

  newTaskCtrl = new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
    ]
  });

  changeHandler(){
    if(this.newTaskCtrl.valid){
      const value = this.newTaskCtrl.value.trim();
      if(value !== '' ){
        this.addTask(value);
        this.newTaskCtrl.setValue('');
      }
    }
  }

  addTask(title: string){
    const newTask:Task ={
      id: Date.now(),
      title, 
      completed: false,
    };
    this.tasks.update((tasks)=>[...tasks, newTask])
  }

  deleteTask(index: number){
    this.tasks.update((tasks)=> tasks.filter((task, position)=>position!== index))
  }

  updateTask(index: number) {
    this.tasks.update((tasks) => {
      return tasks.map((task, position) => {
        if (position === index) {
          return {
            ...task,
            completed: !task.completed
          }
        }
        return task;
      })
    })
  }

  changeFilter(filter: 'all' | 'pending' | 'completed'){
    this.filter.set(filter)
  }
}
