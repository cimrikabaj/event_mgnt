import { ResolveFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: number;
  username: string;
  gender: string;
}

export const userResolver: ResolveFn<User> = (route, state) => {
  const authService = inject(AuthService);
  const userId = route.paramMap.get('id');
  console.log('userid', userId);

  if (userId) {
    const userIdNumber = Number(userId);

    if (isNaN(userIdNumber)) {
      throw new Error('Invalid userId');
    }

    return authService.getUserOnId(userIdNumber);
  } else {
    throw new Error('User ID is missing');
  }
};
