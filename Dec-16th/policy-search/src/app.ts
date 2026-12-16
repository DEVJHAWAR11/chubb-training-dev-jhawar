import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';

interface Policy {
  id: string;
  name: string;
}

@Component({
  selector: 'app-root',
  imports: [AsyncPipe, ReactiveFormsModule],
  template: `
    <h1>Policy catalog</h1>
    <label>Find by name or reference <input [formControl]="query"></label>
    @if (results$ | async; as results) {
      @if (results.error) {
        <p role="alert">{{ results.error }}</p>
      } @else {
        <ul>
          @for (policy of results.items; track policy.id) {
            <li>{{ policy.id }} · {{ policy.name }}</li>
          } @empty {
            <li>No matching policies</li>
          }
        </ul>
      }
    } @else {
      <p>Loading catalog…</p>
    }
  `,
})
export class App {
  private readonly http = inject(HttpClient);
  readonly query = new FormControl('', { nonNullable: true });
  readonly results$ = this.query.valueChanges.pipe(
    map((value) => value.trim().toLowerCase()),
    debounceTime(300),
    startWith(''),
    distinctUntilChanged(),
    switchMap((query) => this.http.get<Policy[]>('policies.json').pipe(
      map((policies) => ({
        items: policies.filter((policy) => (policy.id + ' ' + policy.name).toLowerCase().includes(query)),
        error: '',
      })),
      catchError(() => of({ items: [], error: 'Catalog unavailable. Change the search to retry.' })),
    )),
  );
}
