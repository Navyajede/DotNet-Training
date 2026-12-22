
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  employees = [
    { id: 1, name: 'Rahul', email: 'rahul@gmail.com', role: 'Developer', department: 'IT' },
    { id: 2, name: 'Priya', email: 'priya@gmail.com', role: 'Tester', department: 'QA' },
    { id: 3, name: 'Kiran', email: 'kiran@gmail.com', role: 'Designer', department: 'UI/UX' },
    { id: 4, name: 'Ananya', email: 'ananya@gmail.com', role: 'Developer', department: 'IT' },
    { id: 5, name: 'Arjun', email: 'arjun@gmail.com', role: 'Manager', department: 'Management' }
  ];

}
