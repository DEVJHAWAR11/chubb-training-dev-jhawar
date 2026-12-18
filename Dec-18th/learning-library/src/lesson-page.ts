import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

@Component({
  imports: [RouterLink],
  template: `
    @if (lesson(); as current) {
      <h2>{{ current.title }}</h2>
      <p>{{ current.summary }}</p>
    } @else {
      <p>Lesson not found.</p>
    }
    <a routerLink="/library">Back to the catalog</a>
  `,
})
export class LessonPage {
  readonly lesson = toSignal(inject(ActivatedRoute).data.pipe(map((data) =>
    data['lesson'] as { title: string; summary: string } | null,
  )));
}
