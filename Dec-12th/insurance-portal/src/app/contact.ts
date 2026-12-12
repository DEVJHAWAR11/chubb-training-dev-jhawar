import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  template: `
    <h2>Contact</h2>
    <form #form="ngForm" (ngSubmit)="submit(form)">
      <label>Name <input name="name" [(ngModel)]="draft.name" required #name="ngModel"></label>
      @if ((name.touched || form.submitted) && name.invalid) {
        <p class="error">Enter your name.</p>
      }
      <label>Email <input name="email" type="email" [(ngModel)]="draft.email" required email #email="ngModel"></label>
      @if ((email.touched || form.submitted) && email.invalid) {
        <p class="error">{{ email.hasError('required') ? 'Enter your email.' : 'Enter a valid email address.' }}</p>
      }
      <label>Message <textarea name="message" [(ngModel)]="draft.message" required minlength="10" #message="ngModel"></textarea></label>
      @if ((message.touched || form.submitted) && message.invalid) {
        <p class="error">{{ message.hasError('required') ? 'Enter a message.' : 'Use at least 10 characters.' }}</p>
      }
      <button>Submit</button>
    </form>
    @if (summary; as entry) {
      <section aria-label="Submitted summary" aria-live="polite">
        <h3>Submitted summary</h3>
        <p>{{ entry.name }} ({{ entry.email }})</p>
        <p>{{ entry.message }}</p>
        <p>Practice only — no message was sent.</p>
      </section>
    }
  `,
})
export class Contact {
  draft = { name: '', email: '', message: '' };
  summary: typeof this.draft | null = null;

  submit(form: NgForm) {
    this.summary = form.valid ? { ...this.draft } : null;
  }
}
