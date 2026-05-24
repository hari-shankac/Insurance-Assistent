import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteShell } from './quote-shell';

describe('QuoteShell', () => {
  let component: QuoteShell;
  let fixture: ComponentFixture<QuoteShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuoteShell]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuoteShell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
