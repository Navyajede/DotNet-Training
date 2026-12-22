
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = '';
  password: string = '';

  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {

  }

  login() {

    const user = this.authService.login(
      this.email,
      this.password
    );

    if (user) {

      this.errorMessage = '';

      if (user.role === 'ADMIN') {

        this.router.navigate(['/admin/dashboard']);

      }
      else if (user.role === 'EMPLOYEE') {

        this.router.navigate(['/employee/dashboard']);

      }

    }
    else {

      this.errorMessage = 'Invalid email or password!';

    }

  }

}
