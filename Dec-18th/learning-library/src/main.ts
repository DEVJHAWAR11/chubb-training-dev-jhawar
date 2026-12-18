import { Component, Injectable, inject, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterLink, RouterOutlet, Routes, provideRouter } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

const lessons = [
  { id: 'triage', title: 'Intake triage', topic: 'Operations', summary: 'Review claims for missing information before assignment.' },
  { id: 'handoff', title: 'Documenting a handoff', topic: 'Operations', summary: 'Record the owner, deadline, and customer contact history.' },
  { id: 'coverage', title: 'Reading policy limits', topic: 'Coverage', summary: 'Find the coverage limit and compare it with the incident estimate.' },
];

@Injectable({ providedIn: 'root' })
class DemoSession {
  readonly active = signal(false);
}

@Component({
  imports: [RouterLink],
  template: `
    <h2>Lesson catalog</h2>
    <a routerLink="." [queryParams]="{}">All topics</a>
    <a routerLink="." [queryParams]="{topic: 'Operations'}">Operations</a>
    <a routerLink="." [queryParams]="{topic: 'Coverage'}">Coverage</a>
    <ul>
      @for (lesson of matches(); track lesson.id) {
        <li><a [routerLink]="['/library', 'lesson', lesson.id]">{{ lesson.title }}</a></li>
      } @empty {
        <li>No lessons match this topic.</li>
      }
    </ul>
  `,
})
class Catalog {
  readonly matches = toSignal(inject(ActivatedRoute).queryParamMap.pipe(
    map((params) => lessons.filter((lesson) => !params.has('topic') || lesson.topic === params.get('topic'))),
  ), { initialValue: lessons });
}

@Component({ imports: [RouterOutlet], template: '<router-outlet />' })
class Library {}

@Component({ template: '<h2>Study notes</h2><p>Complete a lesson, then summarize one action you can apply at work.</p>' })
class StudyNotes {}

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'library' },
  {
    path: 'library', component: Library,
    children: [
      { path: '', component: Catalog },
      {
        path: 'lesson/:id',
        loadComponent: () => import('./lesson-page').then((module) => module.LessonPage),
        resolve: { lesson: (route: ActivatedRouteSnapshot) => lessons.find((item) => item.id === route.paramMap.get('id')) ?? null },
      },
    ],
  },
  {
    path: 'notes', component: StudyNotes,
    canActivate: [() => inject(DemoSession).active() || inject(Router).parseUrl('/library')],
  },
  { path: '**', redirectTo: 'library' },
];

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  template: `
    <h1>Learning library</h1>
    <nav><a routerLink="/library">Catalog</a><a routerLink="/notes">Study notes</a></nav>
    <label><input type="checkbox" [checked]="session.active()" (change)="session.active.set(!session.active())"> Enable demo session</label>
    <router-outlet />
  `,
})
class App {
  readonly session = inject(DemoSession);
}

bootstrapApplication(App, { providers: [provideRouter(routes)] }).catch(console.error);
