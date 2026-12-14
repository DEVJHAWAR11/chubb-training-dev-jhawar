import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PolicyService } from './policy.service';

@Component({
  imports: [RouterLink],
  template: `<h2>Welcome</h2><p>Explore coverage for your family, home, or car.</p><a routerLink="/policies">Browse policies</a>`,
})
export class Home {}

@Component({
  template: `<h2>About</h2><p>SecureLife Insurance helps customers compare straightforward coverage options.</p>`,
})
export class About {}

@Component({
  imports: [RouterLink],
  template: `<h2>Page not found</h2><p>That address does not match a portal page.</p><a routerLink="/">Back to Home</a>`,
})
export class NotFound {}

@Component({
  imports: [RouterLink, CurrencyPipe],
  template: `
    <h2>Policies</h2>
    <ul>
      @for (policy of policies; track policy.id) {
        <li><a [routerLink]="['/policies', policy.id]">{{ policy.name }}</a> — {{ policy.premium | currency }}/year</li>
      }
    </ul>
  `,
})
export class Policies {
  protected readonly policies = inject(PolicyService).policies;
}

@Component({
  imports: [RouterLink, CurrencyPipe],
  template: `
    @if (policy(); as item) {
      <h2>{{ item.name }}</h2>
      <p>{{ item.id }} · {{ item.type }} · {{ item.premium | currency }}/year</p>
      <p>{{ item.description }}</p>
    } @else {
      <h2>Policy not found</h2>
    }
    <a routerLink="/policies">Back to Policies</a>
  `,
})
export class PolicyDetails {
  readonly id = input.required<string>();
  private readonly service = inject(PolicyService);
  protected readonly policy = computed(() => this.service.find(this.id()));
}
