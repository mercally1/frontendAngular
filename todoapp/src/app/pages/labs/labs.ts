import { Component, signal } from '@angular/core';
import { CommonModule,  } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ CommonModule, ReactiveFormsModule ],
  selector: 'app-labs',
  styleUrl: './labs.css',
  templateUrl: './labs.html',
})

export class Labs {
  title = 'Hello World! This is my first project.';
  
  name = 'jorge';
  edad = 38;
  disabled = true;
  img = 'https://www.tiktok.com/@raptorbehavior/video/7270333557195754758';
  img2 ='https://especiesamenazadas.org/img/Harpia_harpyja_imagen_02.jpg';

  person = {
    name1: signal('juam'),
    age : 30,
    avatar : 'https://www.shutterstock.com/image-illustration/avatas-kawaii-avata-color-life-260nw-2318473711.jpg',
  };

  clickHandle(){
    alert('Hola')
  }
  
  changeHandler(event:Event){
    console.log(event)
  }
  
  keydownHandler(event:KeyboardEvent){
    const input = event.target as HTMLInputElement;
    console.log(input.value);
  }
  
  nameSignal = signal('jorge');
  
  tasks = signal([
    'Configuracion del CLI',
    'Instalar Angular',
    'Configurcion de Angular',
    'componentes de angular',
  ]);
  
  changeAge(event:Event){
    const input = event.target as HTMLInputElement;
    const newValue =input.value;
    this.user.update(prevState => {
      return {
        ...prevState,
        age: parseInt(newValue, 10)
      }
    })
  }
  
  changeName(event:Event){
    const input = event.target as HTMLInputElement;
    const newValue =input.value;
    this.user.update(prevState => {
      return {
        ...prevState,
        name: newValue,
      }
    })
  }

  //object of test 
  user = signal({
    name: 'nicolas',
    edad : 30,
  })

  colorCtrl = new FormControl()
  widthCtrl = new FormControl({
    nonNullable: true,
  })

  constructor() {
    this.colorCtrl.valueChanges.subscribe(value => {
      console.log(value)
    })
  }

   nameCtrl = new FormControl(50,{
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(5)
    ]
  })

}
