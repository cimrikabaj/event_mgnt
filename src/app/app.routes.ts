import { Routes } from '@angular/router';
import { LoginComponent } from '../app/component/login/login.component';
import { RegisterComponent } from '../app/component/register/register.component';
import { DashboardUserComponent } from '../app/component/dashboard-user/dashboard-user.component';
import { DashboardAdminComponent } from '../app/component/dashboard-admin/dashboard-admin.component';
import { EventDetailsComponent } from '../app/component/event-details/event-details.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { eventResolver } from './resolver/event.resolver';
import { userResolver } from './resolver/user.resolver';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'dash-user/:id',
    component: DashboardUserComponent,
    canActivate: [authGuard],
    data: { role: 'user' },
    resolve: {
      user: userResolver,
    },
  },
  {
    path: 'dash-admin',
    component: DashboardAdminComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'admin' },
  },
  {
    path: 'event-detail/:id',
    component: EventDetailsComponent,
    resolve: { event: eventResolver },
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
];
