
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check whether the user is logged in
  if (!authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  // Get the required role from route configuration
  const requiredRole = route.data['role'];

  // Check whether the logged-in user has the required role
  if (requiredRole && authService.getRole() !== requiredRole) {
    router.navigate(['/unauthorized']);
    return false;
  }

  return true;
};
