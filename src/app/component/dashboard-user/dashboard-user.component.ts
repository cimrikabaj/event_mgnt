import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DatePipe } from '../../pipe/date.pipe';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: number;
  username: string;
  gender: string;
}

@Component({
  selector: 'app-dashboard-user',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatIconModule,
    MatDialogActions,
    MatDialogClose,
    MatDialogTitle,
    MatDialogContent,
    MatProgressSpinnerModule,
    DatePipe,
  ],
  templateUrl: './dashboard-user.component.html',
  styleUrl: './dashboard-user.component.scss',
})
export class DashboardUserComponent {
  public popup: boolean = false;
  public user: User | undefined;

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) {}

  openDialog(): void {
    this.popup = true;
  }

  closeDialog(): void {
    this.popup = false;
  }

  public onLogOut(): void {
    this.popup = false;
    this.authService.logout('authToken');
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 100);
  }

  public events: any[] = [];
  ngOnInit(): void {
    this.user = this.route.snapshot.data['user'];
    console.log('Resolved User:', this.user);

    this.authService.getEvent().subscribe({
      next: (data: any[]) => {
        console.log('Got the data', data);
        this.events = data;
      },
      error: (error: any) => {
        console.error('Error fetching events', error);
      },
    });
  }

  onEventButtonClick(event: any): void {
    console.log('Event clicked:', event);
    const eventId = event.id;
    this.router.navigate(['/event-detail', eventId], {
      queryParams: { eventID: eventId },
      fragment: "{ userId: '1101', mobileNo: 931065465 }",
      state: { eventname: '1101', eventnaNo: 931065465 },
    });
  }
}
