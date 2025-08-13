import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './theme/layout/admin/admin.component';
import { GuestComponent } from './theme/layout/guest/guest.component';
import { AuthGuard } from './services/guards/auth.guard';


const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    canActivate: [AuthGuard], // Protect all admin routes
    children: [
      {
        path: '',
        redirectTo: '/default',
        pathMatch: 'full'
      },
      {
        path: 'default',
        loadComponent: () => import('./components/dashboard/default/default.component').then((c) => c.DefaultComponent)
      },
        {
        path: 'category',
        loadComponent: () => import('./components/category/category').then((c) => c.Category)
      },
      // Add other protected routes here
    ]
  },
  {
    path: '',
    component: GuestComponent,
    children: [
      {
        path: 'login',
        loadComponent: () => import('./components/login/login.component').then((c) => c.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () => import('./components/register/register.component').then((c) => c.RegisterComponent)
      }
    ]
  },
  // Add a catch-all route for unauthorized access
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [AuthGuard] // Provide the AuthGuard
})
export class AppRoutingModule {}