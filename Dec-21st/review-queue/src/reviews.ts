import { createAction, createFeature, createReducer, createSelector, on, props } from '@ngrx/store';

export interface Review {
  id: number;
  title: string;
  resolved: boolean;
}

export const reviewAdded = createAction('[Review Queue] Added', props<{ title: string }>());
export const reviewResolved = createAction('[Review Queue] Resolved', props<{ id: number }>());

export const reviewsFeature = createFeature({
  name: 'reviews',
  reducer: createReducer(
    { entries: [] as Review[], nextId: 1 },
    on(reviewAdded, (state, { title }) => {
      const text = title.trim();
      return text ? {
        entries: [...state.entries, { id: state.nextId, title: text, resolved: false }],
        nextId: state.nextId + 1,
      } : state;
    }),
    on(reviewResolved, (state, { id }) => ({
      ...state,
      entries: state.entries.map((entry) => entry.id === id ? { ...entry, resolved: true } : entry),
    })),
  ),
});

export const selectOpenCount = createSelector(reviewsFeature.selectEntries,
  (entries) => entries.filter((entry) => !entry.resolved).length,
);
