import { TestBed } from '@angular/core/testing';
import { EnrollmentService } from './enrollment';

describe('EnrollmentService', () => {
  let service: EnrollmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnrollmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should check enrollment', () => {
    expect(service.isEnrolled(1)).toBeTruthy();
  });
});