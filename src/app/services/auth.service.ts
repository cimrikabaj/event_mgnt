import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

interface EventFormData {
  eventName: string;
  description: string;
  type: string;
  category: string;
  eventVenue: string;
  eventDate: Date;
}

export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  location: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: number;
  username: string;
  gender: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private TOKEN_KEY = 'authToken';
  public event_URL = 'https://67875a18c4a42c9161065296.mockapi.io/event';
  public user_URL = 'https://67875a18c4a42c9161065296.mockapi.io/user';

  constructor(private http: HttpClient) {}

  private generateToken(email: string, id: number): string {
    const mockToken = btoa(`${email}:${id}`);
    return mockToken;
  }

  public login(email: string, id: number) {
    const gToken = this.generateToken(email, id);
    localStorage.setItem('authToken', gToken);
  }

  public logout(token: string) {
    localStorage.removeItem(token);
  }

  public isAuthenticated(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    return token !== null && this.isTokenValid(token);
  }

  private isTokenValid(token: string): boolean {
    try {
      const decoded = atob(token);
      const [email, id] = decoded.split(':');
      return !!email && !!id;
    } catch {
      return false;
    }
  }

  public getCurrentUserRole(): string | null {
    return localStorage.getItem('role');
  }

  public createEvent(formData: EventFormData): void {
    this.http.post(this.event_URL, formData).subscribe({
      next: (response) => {
        console.log('Event created successfully', response);
      },
      error: (error) => {
        console.error('Error creating event', error);
      },
    });
  }

  public getEvent(): Observable<any[]> {
    return this.http.get<any[]>(this.event_URL);
  }

  public getUser(): Observable<any[]> {
    return this.http.get<any[]>(this.user_URL);
  }

  getUserOnId(userId: number): Observable<User> {
    return this.http.get<User>(`${this.user_URL}/${userId}`);
  }

  getUsersByUsernames(usernames: string[]): Observable<any[]> {
    return this.http
      .get<any[]>(this.user_URL)
      .pipe(
        map((users) =>
          users.filter((user) => usernames.includes(user.username))
        )
      );
  }

  getUserOnEmail(email: string) {
    return this.http
      .get<any[]>(this.user_URL)
      .pipe(map((users) => users.find((user) => user.email === email)));
  }

  getEventById(id: string): Observable<Event> {
    return this.http.get<Event>(`${this.event_URL}/${id}`);
  }
}
