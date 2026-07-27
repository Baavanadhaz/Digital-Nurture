import { TestBed } from '@angular/core/testing';
import { ReactiveEnrollmentFormComponent } from './reactive-enrollment-form';

describe('ReactiveEnrollmentFormComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveEnrollmentFormComponent]
    }).compileComponents();
    const fixture = TestBed.createComponent(ReactiveEnrollmentFormComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});