import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { MatIconModule } from '@angular/material/icon';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import {
  AbstractControl,
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Observable, Observer, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzTimePickerModule } from 'ng-zorro-antd/time-picker';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzTableModule } from 'ng-zorro-antd/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { DatePipe } from '../../pipe/date.pipe';
import { ajax } from 'rxjs/ajax';
import { map } from 'rxjs/operators';

type Gender = 'male' | 'female';
type types =
  | 'Conference'
  | 'Networking'
  | 'Exhibition'
  | 'Festival'
  | 'Workshop';
type category =
  | 'Technology'
  | 'Health'
  | 'Business'
  | 'Education'
  | 'Environment'
  | 'Entertainment'
  | 'Marketing'
  | 'Arts';

interface EventFormData {
  eventName: string;
  description: string;
  type: string;
  category: string;
  eventVenue: string;
  eventDate: Date;
}

@Component({
  selector: 'app-dashboard-admin',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatIconModule,
    MatDialogActions,
    MatDialogClose,
    MatDialogTitle,
    MatDialogContent,
    ReactiveFormsModule,
    NzButtonModule,
    NzFormModule,
    NzInputModule,
    NzDatePickerModule,
    NzTimePickerModule,
    NzSelectModule,
    NzTableModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FormsModule,
    DatePipe,
  ],
  templateUrl: './dashboard-admin.component.html',
  styleUrl: './dashboard-admin.component.scss',
})
export class DashboardAdminComponent implements OnInit, OnDestroy {
  title = 'dashboard';
  public popup: boolean = false;
  public fillForm: boolean = false;
  public selectedOption: string | undefined = 'one';
  public viewUser: boolean = false;
  public viewEvent: boolean = false;
  public subject_test = new Subject();
  public usersFromSubject: any[] = [];

  public onSelectionChange(event: any) {
    console.log('Selected value:', event.value);
    if (event.value === 'two') {
      this.viewUser = true;
      this.viewEvent = false;
    } else if (event.value === 'one') {
      this.viewEvent = true;
      this.viewUser = false;
    } else {
      this.viewUser = false;
      this.viewEvent = false;
    }
  }

  constructor(
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private route: ActivatedRoute
  ) {}

  public close() {
    this.fillForm = false;
  }

  public openForm() {
    this.fillForm = !this.fillForm;
  }

  public openDialog(): void {
    this.popup = true;
  }

  public closeDialog(): void {
    this.popup = false;
  }

  public onLogOut(): void {
    this.popup = false;
    this.authService.logout('authToken');
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 100);
  }

  private destroy$ = new Subject<void>();
  validateForm = this.fb.group({
    eventName: this.fb.control('', [Validators.required]),
    eventDate: this.fb.control('', [Validators.required]),
    eventVenue: this.fb.control('', [Validators.required]),
    type: this.fb.control('', [Validators.required]),
    category: this.fb.control('', [Validators.required]),
    description: this.fb.control('', [Validators.required]),
  });

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  submitForm(): void {
    console.log('submit', this.validateForm.value);
    const formValue = this.validateForm.value;
    const eventData: EventFormData = {
      eventName: formValue.eventName ?? '',
      description: formValue.description ?? '',
      type: formValue.type ?? '',
      category: formValue.category ?? '',
      eventVenue: formValue.eventVenue ?? '',
      eventDate: formValue.eventDate
        ? new Date(formValue.eventDate)
        : new Date(),
    };
    this.authService.createEvent(eventData);
    this.fillForm = false;
  }

  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.validateForm.reset();
  }

  public events: any[] = [];
  public user: any[] = [];

  ngOnInit(): void {
    this.viewEvent = true;
    this.viewUser = false;

    this.authService.getEvent().subscribe({
      next: (data: any[]) => {
        console.log('Got the data', data);
        this.events = data;
      },
      error: (error: any) => {
        console.error('Error fetching events', error);
      },
    });

    this.authService.getUser().subscribe({
      next: (data: any[]) => {
        // console.log('Got the user', data);
        this.user = data;
      },
      error: (error: any) => {
        console.error('Error fetching events', error);
      },
    });

    this.subject_test.subscribe({
      next: (v: any) => {
        console.log('Received data:', v);
        this.usersFromSubject = v;
      },
    });

    let final_val = ajax(
      'https://67875a18c4a42c9161065296.mockapi.io/user'
    ).pipe(map((e) => e.response));
    let subscriber = final_val.subscribe(this.subject_test);

    // console.log(this.usersFromSubject);
  }

  onEventButtonClick(event: any): void {
    console.log('Event clicked:', event);
    const eventId = event.id;
    this.router.navigate(['/event-detail', eventId]);
  }
}
