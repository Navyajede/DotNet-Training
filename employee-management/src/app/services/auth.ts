
import { Injectable } from '@angular/core';

export interface AuthUser {
  email: string;
  role: 'ADMIN' | 'EMPLOYEE';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Static credentials
  private users = [
    {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'ADMIN' as const
    },
    {
      email: 'employee@gmail.com',
      password: 'Employee@123',
      role: 'EMPLOYEE' as const
    }
  ];

  // Login method
  login(email: string, password: string): AuthUser | null {

    const user = this.users.find(
      u => u.email === email && u.password === password
    );

    if (user) {

      const loggedUser: AuthUser = {
        email: user.email,
        role: user.role
      };

      localStorage.setItem(
        'currentUser',
        JSON.stringify(loggedUser)
      );

      return loggedUser;
    }

    return null;
  }

  // Get logged-in user
  getCurrentUser(): AuthUser | null {

    const user = localStorage.getItem('currentUser');

    return user ? JSON.parse(user) as AuthUser : null;
  }

  // Check login status
  isLoggedIn(): boolean {

    return this.getCurrentUser() !== null;

  }

  // Get user role
  getRole(): string | null {

    return this.getCurrentUser()?.role ?? null;

  }

  // Logout method
  logout(): void {

    localStorage.removeItem('currentUser');

  }

}
