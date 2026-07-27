import { TestBed } from '@angular/core/testing';
import { EnrollmentFormComponent } from './enrollment-form';

describe('EnrollmentFormComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [EnrollmentFormComponent]
    }).compileComponents();
    const fixture = TestBed.createComponent(EnrollmentFormComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});