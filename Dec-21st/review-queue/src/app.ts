import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { reviewAdded, reviewResolved, reviewsFeature, selectOpenCount } from './reviews';

@Component({
  selector: 'app-root',
  template: `
    <h1>Review queue</h1>
    <form (submit)="add($event, title)">
      <label>Review title <input #title required></label>
      <button>Add review</button>
    </form>
    <p role="status">Open reviews: {{ openCount() }}</p>
    <ul>
      @for (review of entries(); track review.id) {
        <li>{{ review.title }}
          @if (review.resolved) {
            <span>Resolved</span>
          } @else {
            <button (click)="resolve(review.id)">Resolve</button>
          }
        </li>
      } @empty {
        <li>No reviews yet.</li>
      }
    </ul>
  `,
})
export class App {
  private readonly store = inject(Store);
  readonly entries = this.store.selectSignal(reviewsFeature.selectEntries);
  readonly openCount = this.store.selectSignal(selectOpenCount);

  add(event: SubmitEvent, input: HTMLInputElement) {
    event.preventDefault();
    this.store.dispatch(reviewAdded({ title: input.value }));
    input.value = '';
  }

  resolve(id: number) {
    this.store.dispatch(reviewResolved({ id }));
  }
}
