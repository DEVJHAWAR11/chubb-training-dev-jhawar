import { bootstrapApplication } from '@angular/platform-browser';
import { provideState, provideStore } from '@ngrx/store';
import { App } from './app';
import { reviewsFeature } from './reviews';

bootstrapApplication(App, { providers: [provideStore(), provideState(reviewsFeature)] }).catch(console.error);
