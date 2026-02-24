import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./auth/login').then(m => m.Login)
  },
  {
    path: 'signup',
    loadComponent: () => import('./auth/signup').then(m => m.SignUp)
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./auth/forgot-password').then(m => m.ForgotPassword)
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./auth/reset-password').then(m => m.ResetPassword)
  },
  {
    path: 'reset-success',
    loadComponent: () => import('./auth/reset-success').then(m => m.ResetSuccess)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
