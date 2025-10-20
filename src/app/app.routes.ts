import { Routes } from '@angular/router';
import {EmployeeComponent} from './employee/employee.component';
import {StudentComponent} from './student/student.component';

export const routes: Routes = [
  {
    path: '', redirectTo: 'employee', pathMatch: 'full',},
  {
    path: 'employee',
    component: EmployeeComponent
  },
  {
    path: 'student',
    component: StudentComponent
  },
];
