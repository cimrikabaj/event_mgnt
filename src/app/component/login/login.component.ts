import { Component } from '@angular/core';
import {
  FormGroup,
  ReactiveFormsModule,
  FormBuilder,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { MatIconModule } from '@angular/material/icon';
import { RegisterComponent } from '../register/register.component';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    NzButtonModule,
    NzCheckboxModule,
    NzFormModule,
    NzInputModule,
    NzIconModule,
    MatIconModule,
    RegisterComponent,
    RouterModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  public submitted = false;
  public api_url = 'https://67875a18c4a42c9161065296.mockapi.io/user';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private authService: AuthService
  ) {}

  public validateForm = this.fb.group({
    email: this.fb.control('', [Validators.required, Validators.email]),
    password: this.fb.control('', [Validators.required]),
  });

  public submitForm(): void {
    this.submitted = true;

    if (this.validateForm.valid) {
      const { email, password } = this.validateForm.value;
      console.log(email);
      console.log(password);

      this.http.get<any[]>(this.api_url).subscribe({
        next: (users) => {
          console.log(users);
          const user = users.find(
            (u) => u.email === email && u.password === password
          );

          if (user) {
            console.log('done');
            this.authService.login(user.email, user.id);
            console.log(user.role);
            // console.log('users data', user);
            // localStorage.setItem('userData', user.username);
            localStorage.setItem('role', user.role);
            if (user.role === 'admin') {
              this.router.navigate(['/dash-admin']);
            } else if (user.role === 'user') {
              this.authService.getUserOnEmail(user.email).subscribe({
                next: (userData) => {
                  if (userData) {
                    this.router.navigate([`/dash-user/${userData.id}`]);
                  } else {
                    alert('User data not found');
                    this.router.navigate(['/login']);
                  }
                },
                error: (err) => {
                  console.error('Error fetching user data:', err);
                  alert('An error occurred while fetching user data.');
                  this.router.navigate(['/login']);
                },
              });
            } else {
              this.router.navigate(['/login']);
            }
          } else {
            alert('Invalid email or password!');
            // window.location.reload();
            this.router.navigate(['/login']);
          }
        },
        error: (err) => {
          console.error('Error fetching users', err);
          alert('An error occurred while trying to log in.');
        },
      });
    } else {
      Object.values(this.validateForm.controls).forEach((control) => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}
