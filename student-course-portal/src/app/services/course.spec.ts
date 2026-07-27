import { TestBed } from '@angular/core/testing';
import { CourseService } from './course';

describe('CourseService', () => {
  let service: CourseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return 5 courses', () => {
    expect(service.getCourses().length).toBe(5);
  });

  it('should find course by id', () => {
    const course = service.getCourseById(1);
    expect(course?.name).toBe('Data Structures');
  });
});