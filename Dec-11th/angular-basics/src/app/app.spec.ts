import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('SecureLife Insurance');
  });

  it('quotes the selected policy with the annual discount', () => {
    const app = TestBed.createComponent(App).componentInstance;
    app.choose('SL-104');
    app.payAnnually = true;
    app.calculate();
    expect(app.quote).toBe(741);
  });
});
