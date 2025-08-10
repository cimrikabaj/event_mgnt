import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  location: string;
}

export const eventResolver: ResolveFn<Event | undefined> = (route, state) => {
  const authService = inject(AuthService);
  const eventId = route.paramMap.get('id');

  if (!eventId) {
    console.error('No event ID found in route');
    return of(undefined);
  }

  return authService.getEventById(eventId).pipe(
    catchError((error) => {
      console.error('Error fetching event details via AuthService:', error);
      return of(undefined);
    })
  );
};
