
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  adminEmail: string | undefined;

  employees = [
    { id: 1, name: 'Rahul', role: 'Developer' },
    { id: 2, name: 'Priya', role: 'Tester' },
    { id: 3, name: 'Kiran', role: 'Designer' },
    { id: 4, name: 'Ananya', role: 'Developer' },
    { id: 5, name: 'Arjun', role: 'Manager' }
  ];

  constructor(private authService: AuthService) {
    this.adminEmail = this.authService.getCurrentUser()?.email;
  }

  get totalEmployees() {
    return this.employees.length;
  }
}
