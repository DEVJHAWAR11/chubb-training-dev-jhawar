import { TestBed } from '@angular/core/testing';
import { provideState, provideStore } from '@ngrx/store';
import { describe, expect, it } from 'vitest';
import { App } from './app';
import { reviewAdded, reviewResolved, reviewsFeature, selectOpenCount } from './reviews';

describe('review reducer', () => {
  it('ignores a blank title and resolves the requested review only', () => {
    const reducer = reviewsFeature.reducer;
    let state = reducer(undefined, reviewAdded({ title: '  ' }));
    state = reducer(state, reviewAdded({ title: ' Confirm coverage ' }));
    state = reducer(state, reviewAdded({ title: 'Review limits' }));
    state = reducer(state, reviewResolved({ id: 2 }));
    expect(state.entries).toEqual([
      { id: 1, title: 'Confirm coverage', resolved: false },
      { id: 2, title: 'Review limits', resolved: true },
    ]);
    expect(selectOpenCount.projector(state.entries)).toBe(1);
  });
});

describe('review queue', () => {
  it('renders the open count after submitting and resolving a review', async () => {
    TestBed.configureTestingModule({ providers: [provideStore(), provideState(reviewsFeature)] });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    page.querySelector('input')!.value = 'Verify address';
    page.querySelector('form')!.requestSubmit();
    await fixture.whenStable();
    expect(page.querySelector('li')!.textContent).toContain('Verify address');
    expect(page.querySelector('[role=status]')!.textContent).toBe('Open reviews: 1');
    page.querySelector<HTMLButtonElement>('li button')!.click();
    await fixture.whenStable();
    expect(page.querySelector('li')!.textContent).toContain('Resolved');
    expect(page.querySelector('[role=status]')!.textContent).toBe('Open reviews: 0');
  });
});
