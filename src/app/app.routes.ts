import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Shows } from './components/shows/shows';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'shows', component: Shows }
];
