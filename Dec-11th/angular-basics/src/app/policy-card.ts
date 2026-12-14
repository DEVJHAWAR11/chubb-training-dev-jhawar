import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface Policy {
  id: string;
  name: string;
  annualPremium: number;
}

@Component({
  selector: 'app-policy-card',
  imports: [CurrencyPipe],
  template: `
    <article>
      <h3>{{ policy.name }}</h3>
      <p>{{ policy.annualPremium | currency }} per year before discounts</p>
      <button (click)="selected.emit(policy.id)">Select {{ policy.name }}</button>
    </article>
  `,
})
export class PolicyCard {
  @Input({ required: true }) policy!: Policy;
  @Output() selected = new EventEmitter<string>();
}
