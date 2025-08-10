import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CanActivateFn } from '@angular/router';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const requiredRole = route.data['role'];
  const userRole = authService.getCurrentUserRole();
  console.log('1', requiredRole);
  console.log('2', userRole);

  if (userRole === requiredRole) {
    console.log('yes');
    return true;
  }

  router.navigate(['/login']);
  return false;
};
