import { Component, Injectable, computed, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';
import { CanActivateFn, Router, RouterOutlet, provideRouter } from '@angular/router';

type Role = 'requester' | 'dispatcher';

interface Ticket {
  id: number;
  title: string;
  status: 'Open' | 'Resolved';
}

@Injectable({ providedIn: 'root' })
class HelpDesk {
  readonly role = signal<Role | null>(null);
  private readonly entries = signal<Ticket[]>([]);
  readonly tickets = this.entries.asReadonly();
  private nextId = 1;

  open(title: string) {
    if (this.role() === 'requester' && title.trim()) {
      const id = this.nextId++;
      this.entries.update((entries) => [...entries, { id, title: title.trim(), status: 'Open' }]);
      return id;
    }
    return null;
  }

  resolve(id: number) {
    if (this.role() === 'dispatcher') {
      this.entries.update((entries) => entries.map((ticket) =>
        ticket.id === id ? { ...ticket, status: 'Resolved' } : ticket,
      ));
    }
  }
}

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <h2>Request support</h2>
    <form (ngSubmit)="submit()">
      <label>Issue summary <input [formControl]="summary"></label>
      <button [disabled]="summary.invalid">Submit ticket</button>
    </form>
    <p role="status">{{ feedback() }}</p>
  `,
})
class RequestPage {
  private readonly desk = inject(HelpDesk);
  readonly summary = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/.*\S.*/), Validators.maxLength(120)] });
  readonly feedback = signal('');

  submit() {
    if (this.summary.valid) {
      const id = this.desk.open(this.summary.value);
      if (id !== null) {
        this.summary.reset();
        this.feedback.set('Ticket #' + id + ' submitted.');
      }
    }
  }
}

@Component({
  template: `
    <h2>Dispatcher queue</h2>
    <p>{{ openCount() }} open tickets</p>
    <ul>
      @for (ticket of desk.tickets(); track ticket.id) {
        <li>#{{ ticket.id }} {{ ticket.title }} · {{ ticket.status }}
          @if (ticket.status === 'Open') {
            <button (click)="desk.resolve(ticket.id)">Resolve</button>
          }
        </li>
      } @empty {
        <li>No tickets submitted.</li>
      }
    </ul>
  `,
})
class QueuePage {
  readonly desk = inject(HelpDesk);
  readonly openCount = computed(() => this.desk.tickets().filter((ticket) => ticket.status === 'Open').length);
}

@Component({ template: '<p>Select a role to start the exercise.</p>' })
class Landing {}

function requireRole(role: Role): CanActivateFn {
  return () => inject(HelpDesk).role() === role || inject(Router).parseUrl('/');
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <h1>IT support desk</h1>
    <nav aria-label="Demo session">
      <button (click)="switchRole('requester')">Requester</button>
      <button (click)="switchRole('dispatcher')">Dispatcher</button>
      @if (desk.role()) { <button (click)="switchRole(null)">End session</button> }
    </nav>
    <router-outlet />
  `,
})
class App {
  readonly desk = inject(HelpDesk);
  private readonly router = inject(Router);

  switchRole(role: Role | null) {
    this.desk.role.set(role);
    void this.router.navigateByUrl(role === 'requester' ? '/new' : role === 'dispatcher' ? '/queue' : '/');
  }
}

bootstrapApplication(App, {
  providers: [provideRouter([
    { path: '', component: Landing },
    { path: 'new', component: RequestPage, canActivate: [requireRole('requester')] },
    { path: 'queue', component: QueuePage, canActivate: [requireRole('dispatcher')] },
    { path: '**', redirectTo: '' },
  ])],
}).catch(console.error);
