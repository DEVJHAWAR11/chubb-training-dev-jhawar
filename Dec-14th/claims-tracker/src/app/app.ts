import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  template: `
    <header>
      <h1>SecureLife Insurance</h1>
      <nav aria-label="Claims navigation">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Dashboard</a>
        <a routerLink="/claims" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Claims</a>
        <a routerLink="/claims/new" routerLinkActive="active">New claim</a>
      </nav>
    </header>
    <main><router-outlet /></main>
  `,
})
export class App {}
