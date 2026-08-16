import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../servises/user-service';
import { users } from '../../servises/user-data-type';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css',
})
export class AddUser {
  constructor( private userService:UserService, private router:Router){}
  name=new FormControl('');
  email=new FormControl('');
  age=new FormControl('');
  addUser(){
    let name=this.name.value;
    let age=this.age.value;
    let email= this.email.value;
    console.log(name,email,age)
    if(name && email && age){
      let data:users={
        name:name,
        age: Number(age),
        email:email
      }
      this.userService.saveUser(data).subscribe((resp)=>{
          if(resp){
            this.router.navigate(["/"])
          }
      })
    }
  }
}
