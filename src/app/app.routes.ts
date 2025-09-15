import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';
import { PageNotFound } from './components/page-not-found/page-not-found';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: Login,
    pathMatch: 'full'
  },
  {
    path: 'signup',
    component: Signup,
    pathMatch: 'full'
  },
  { path: '**', component: PageNotFound }
];