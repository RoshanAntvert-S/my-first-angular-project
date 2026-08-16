import { Component,  } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { MatCardModule } from '@angular/material/card';
import { RouterLink, RouterOutlet } from '@angular/router';
import { EditUser } from './components/edit-user/edit-user';
import { AddUser } from './component/add-user/add-user';
import { UserList } from './component/user-list/user-list';
@Component({
  selector: 'app-root',
  imports: [MatButtonModule, MatBadgeModule,
   RouterLink, AddUser, MatCardModule, RouterOutlet,EditUser, UserList], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  
  }