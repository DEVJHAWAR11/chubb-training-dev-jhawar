import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Policy, PolicyCard } from './policy-card';

@Component({
  imports: [FormsModule, CurrencyPipe, PolicyCard],
  selector: 'app-root',
  template: `
    <main>
      <h1>SecureLife Insurance</h1>
      <section>
        <h2>Premium quote</h2>
        <label>Customer name <input #nameInput (input)="customer = nameInput.value"></label>
        <label>Policy <select [(ngModel)]="selectedId" (ngModelChange)="quote = null">
          @for (policy of policies; track policy.id) {
            <option [value]="policy.id">{{ policy.name }}</option>
          }
        </select></label>
        <label><input type="checkbox" [(ngModel)]="payAnnually" (ngModelChange)="quote = null"> Pay annually (5% off)</label>
        <button [disabled]="!customer.trim()" (click)="calculate()">Calculate</button>
        @if (quote !== null && customer.trim()) {
          <p>{{ customer }}, your quote is {{ quote | currency }} {{ payAnnually ? 'per year' : 'per month' }}.</p>
        }
      </section>
      <section>
        <h2>Available policies</h2>
        @for (policy of policies; track policy.id) {
          <app-policy-card [policy]="policy" (selected)="choose($event)" />
        }
      </section>
    </main>
  `,
})
export class App {
  readonly policies: Policy[] = [
    { id: 'SL-101', name: 'Family Life', annualPremium: 420 },
    { id: 'SL-102', name: 'Starter Home', annualPremium: 550 },
    { id: 'SL-104', name: 'Everyday Auto', annualPremium: 780 },
  ];
  selectedId = this.policies[0].id;
  customer = '';
  payAnnually = false;
  quote: number | null = null;

  choose(id: string) {
    this.selectedId = id;
    this.quote = null;
  }

  calculate() {
    const policy = this.policies.find((item) => item.id === this.selectedId);
    if (policy) {
      this.quote = this.payAnnually ? policy.annualPremium * 0.95 : policy.annualPremium / 12;
    }
  }
}
