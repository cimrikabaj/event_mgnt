import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from './component/login/login.component';
import { RegisterComponent } from '../app/component/register/register.component';
import { DatePipe } from './pipe/date.pipe';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    DatePipe,
    RouterOutlet,
    LoginComponent,
    RegisterComponent,
    RouterModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'eventMgnt';
}
