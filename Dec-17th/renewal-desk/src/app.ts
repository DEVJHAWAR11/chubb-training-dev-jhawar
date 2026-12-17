import { Component, Directive, OnDestroy, OnInit, Pipe, PipeTransform, input, signal } from '@angular/core';

@Pipe({ name: 'urgency' })
class UrgencyPipe implements PipeTransform {
  transform(days: number) {
    if (days < 0) return 'Overdue';
    if (days <= 7) return 'Due this week';
    return 'Upcoming';
  }
}

@Directive({
  selector: '[appUrgent]',
  host: {
    '[style.backgroundColor]': "appUrgent() ? '#fff1cb' : 'transparent'",
    '[style.fontWeight]': "appUrgent() ? 'bold' : 'normal'",
  },
})
class UrgentDirective {
  readonly appUrgent = input.required<boolean>();
}

@Component({
  selector: 'app-review',
  template: `
    <section>
      <ng-content select="[review-heading]"></ng-content>
      <ng-content></ng-content>
      <p>Review open for {{ seconds() }} seconds.</p>
    </section>
  `,
})
class ReviewCard implements OnInit, OnDestroy {
  readonly seconds = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.timer = setInterval(() => this.seconds.update((seconds) => seconds + 1), 1000);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}

@Component({
  selector: 'app-root',
  imports: [ReviewCard, UrgencyPipe, UrgentDirective],
  template: `
    <h1>Renewal desk</h1>
    <ul>
      @for (renewal of renewals; track renewal.name) {
        <li><button (click)="selected.set(renewal)">{{ renewal.name }}</button>
          <span [appUrgent]="renewal.days <= 7">{{ renewal.days | urgency }}</span>
        </li>
      }
    </ul>
    @if (selected(); as renewal) {
      <app-review>
        <h2 review-heading>{{ renewal.name }}</h2>
        <p>Days until renewal deadline {{ renewal.days }}</p>
        <button (click)="selected.set(null)">Close review</button>
      </app-review>
    }
  `,
})
export class App {
  readonly renewals = [
    { name: 'Market stall', days: 4 },
    { name: 'Print studio', days: 18 },
    { name: 'Distribution depot', days: -2 },
  ];
  readonly selected = signal<{ name: string; days: number } | null>(null);
}
