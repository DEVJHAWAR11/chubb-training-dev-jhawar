import { Component, computed, inject, input } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClaimService, ClaimStatus, claimStatuses } from './claim.service';

@Component({
  template: `
    <h2>Claims dashboard</h2>
    <p>Total claims: {{ service.claims().length }}</p>
    <ul>
      @for (entry of counts(); track entry.status) {
        <li>{{ entry.status }}: {{ entry.total }}</li>
      }
    </ul>
  `,
})
export class Dashboard {
  protected readonly service = inject(ClaimService);
  protected readonly counts = computed(() => claimStatuses.map((status) => ({
    status,
    total: this.service.claims().filter((claim) => claim.status === status).length,
  })));
}

@Component({
  imports: [RouterLink],
  template: `
    <h2>Claims</h2>
    <ul>
      @for (claim of service.claims(); track claim.id) {
        <li><a [routerLink]="['/claims', claim.id]">{{ claim.id }} — {{ claim.customer }}</a> ({{ claim.status }})</li>
      } @empty {
        <li>No claims yet.</li>
      }
    </ul>
  `,
})
export class ClaimsList {
  protected readonly service = inject(ClaimService);
}

@Component({
  imports: [FormsModule],
  template: `
    <h2>New claim</h2>
    <form #form="ngForm" (ngSubmit)="submit(form)">
      <label>Customer <input name="customer" [(ngModel)]="draft.customer" required></label>
      <label>Policy ID <input name="policyId" [(ngModel)]="draft.policyId" required></label>
      <label>Description <textarea name="description" [(ngModel)]="draft.description" required></textarea></label>
      @if (form.submitted && !isComplete()) {
        <p class="error">Fill in all three fields.</p>
      }
      <button>Add claim</button>
    </form>
  `,
})
export class NewClaim {
  private readonly service = inject(ClaimService);
  private readonly router = inject(Router);
  protected readonly draft = { customer: '', policyId: '', description: '' };

  protected isComplete() {
    return Object.values(this.draft).every((value) => value.trim().length > 0);
  }

  protected submit(form: NgForm) {
    if (!form.valid || !this.isComplete()) return;
    const id = this.service.addClaim({
      customer: this.draft.customer.trim(),
      policyId: this.draft.policyId.trim(),
      description: this.draft.description.trim(),
    });
    void this.router.navigate(['/claims', id]);
  }
}

@Component({
  imports: [FormsModule, RouterLink],
  template: `
    @if (claim(); as item) {
      <h2>Claim {{ item.id }}</h2>
      <p>{{ item.customer }} · Policy {{ item.policyId }}</p>
      <p>{{ item.description }}</p>
      <label>Status <select [ngModel]="item.status" (ngModelChange)="changeStatus($event)">
        @for (status of statuses; track status) {
          <option [value]="status">{{ status }}</option>
        }
      </select></label>
      <p aria-live="polite">Current status: {{ item.status }}</p>
    }
    <a routerLink="/claims">Back to Claims</a>
  `,
})
export class ClaimDetails {
  readonly id = input.required<string>();
  private readonly service = inject(ClaimService);
  protected readonly statuses = claimStatuses;
  protected readonly claim = computed(() => this.service.find(this.id()));

  protected changeStatus(status: ClaimStatus) {
    this.service.updateStatus(this.id(), status);
  }
}
