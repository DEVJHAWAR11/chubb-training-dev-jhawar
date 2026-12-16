import { HttpErrorResponse, HttpInterceptorFn, provideHttpClient, withInterceptors } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { retry, throwError, timer } from 'rxjs';
import { App } from './app';

const retryCatalog: HttpInterceptorFn = (request, next) => {
  if (request.method !== 'GET' || request.url !== 'policies.json') {
    return next(request);
  }
  return next(request).pipe(retry({
    count: 1,
    delay: (error: HttpErrorResponse) =>
      error.status >= 500 ? timer(250) : throwError(() => error),
  }));
};

bootstrapApplication(App, {
  providers: [provideHttpClient(withInterceptors([retryCatalog]))],
}).catch(console.error);
