import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzFormModule, NzFormTooltipIcon } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

type Gender = 'male' | 'female';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NzButtonModule,
    NzCheckboxModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    FormsModule,
    CommonModule,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  public submitted = false;
  public api_url = 'https://67875a18c4a42c9161065296.mockapi.io/user';

  public validateForm = this.fb.group({
    email: ['', [Validators.email, Validators.required]],
    password: ['', [Validators.required]],
    username: ['', [Validators.required]],
    phoneNumberPrefix: ['+977'],
    phoneNumber: ['', [Validators.required]],
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    role: ['user'],
    gender: this.fb.control('', [Validators.required]),
  });

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  public ngOnInit(): void {}

  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public submitForm(): void {
    this.submitted = true;

    if (this.validateForm.valid) {
      console.log('Form Submitted', this.validateForm.value);

      const formData = this.validateForm.value;

      this.http.post(this.api_url, formData).subscribe({
        next: (response) => {
          console.log('Data successfully submitted', response);
          this.validateForm.reset();
          this.submitted = false;
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 100);
        },
        error: (error) => {
          console.error('There was an error!', error);
        },
      });
    } else {
      console.log('Form has errors');
    }
  }
}
