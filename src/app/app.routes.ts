import { Routes } from '@angular/router';
import { UserList } from './component/user-list/user-list';
import { AddUser } from './component/add-user/add-user';
import { EditUser } from './components/edit-user/edit-user';

export const routes: Routes = [
   {path:'',component:UserList},
   {path:'add',component:AddUser},
   {path:'edit/:id',component:EditUser}
];
