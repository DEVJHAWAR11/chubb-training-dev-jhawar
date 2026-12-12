import { Routes } from '@angular/router';
import { About, Home, NotFound, Policies, PolicyDetails } from './pages';
import { Contact } from './contact';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home },
  { path: 'policies', component: Policies },
  { path: 'policies/:id', component: PolicyDetails },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: '**', component: NotFound },
];
