import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { ClaimService } from './claim.service';
import { ClaimDetails, ClaimsList, Dashboard, NewClaim } from './pages';

const claimExists: CanActivateFn = (route) => {
  const service = inject(ClaimService);
  const router = inject(Router);
  return service.find(route.paramMap.get('id') ?? '') ? true : router.createUrlTree(['/claims']);
};

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Dashboard },
  { path: 'claims', component: ClaimsList },
  { path: 'claims/new', component: NewClaim },
  { path: 'claims/:id', component: ClaimDetails, canActivate: [claimExists] },
  { path: '**', redirectTo: '' },
];
