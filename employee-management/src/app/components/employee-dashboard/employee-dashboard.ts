
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-employee-dashboard',
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  employeeEmail: string = '';

  department = 'Information Technology';

  tasks = [
    { id: 1, title: 'Complete Angular Assignment', status: 'Completed' },
    { id: 2, title: 'Learn Angular Route Guards', status: 'In Progress' },
    { id: 3, title: 'Build Employee Dashboard', status: 'Pending' }
  ];

  constructor(private authService: AuthService) {
    this.employeeEmail =
      this.authService.getCurrentUser()?.email ?? '';
  }

}
