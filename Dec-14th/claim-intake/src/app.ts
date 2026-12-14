import { AsyncPipe, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, startWith } from 'rxjs';

function floodReportRequired(form: AbstractControl) {
  const flood = form.get('flood')?.value;
  const report = form.get('report')?.value as string | undefined;
  return flood && !report?.trim() ? { floodReportRequired: true } : null;
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, AsyncPipe, JsonPipe],
  template: `
    <h1>Claim intake</h1>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>Policy reference <input formControlName="policy" placeholder="PL-1234"></label>
      @if (form.controls.policy.touched && form.controls.policy.invalid) {
        <p>Use PL- followed by four digits.</p>
      }
      <label><input type="checkbox" formControlName="flood"> Flood claim</label>
      @if (form.controls.flood.value) {
        <label>Flood report number <input formControlName="report"></label>
        @if (form.hasError('floodReportRequired')) {
          <p>A flood report number is required.</p>
        }
      }
      <button [disabled]="form.invalid">Save draft</button>
    </form>
    <h2>Live preview</h2>
    <pre>{{ preview$ | async | json }}</pre>
    <p role="status">{{ saved }}</p>
  `,
})
export class App {
  readonly form = new FormGroup({
    policy: new FormControl('', { nonNullable: true, validators: [Validators.pattern(/^PL-\d{4}$/), Validators.required] }),
    flood: new FormControl(false, { nonNullable: true }),
    report: new FormControl('', { nonNullable: true }),
  }, floodReportRequired);
  readonly preview$ = this.form.valueChanges.pipe(debounceTime(250), startWith(this.form.getRawValue()));
  saved = '';

  submit() {
    if (this.form.valid) {
      this.saved = 'Draft recorded for ' + this.form.controls.policy.value;
    }
  }
}
