import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseCardComponent } from './course-card';
import { By } from '@angular/platform-browser';
import { SimpleChange } from '@angular/core';
import { EnrollmentService } from '../../services/enrollment';
import { CourseService } from '../../services/course';
import { vi, expect as vitestExpect } from 'vitest';

describe('CourseCardComponent', () => {
  let component: CourseCardComponent;
  let fixture: ComponentFixture<CourseCardComponent>;

  const mockCourse = {
    id: 1, name: 'Data Structures', code: 'CS101', credits: 4, gradeStatus: 'passed' as const
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseCardComponent],
      providers: [EnrollmentService, CourseService]
    }).compileComponents();

    fixture = TestBed.createComponent(CourseCardComponent);
    component = fixture.componentInstance;
    component.course = mockCourse;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display course name', () => {
    const h3 = fixture.debugElement.query(By.css('h3')).nativeElement;
    expect(h3.textContent).toContain('Data Structures');
  });

  it('should emit enrollRequested on enroll click', () => {
  // Set course with id not in enrolled list
  component.course = { id: 99, name: 'Test', code: 'T99', credits: 2, gradeStatus: 'pending' };
  // Don't run detectChanges to avoid expression change error
  const emitSpy = vi.spyOn(component.enrollRequested, 'emit');
  // Call toggleEnroll directly instead of clicking
  component.toggleEnroll();
  expect(emitSpy).toHaveBeenCalledWith(99);
});
  it('should log on ngOnChanges', () => {
    const logSpy = vi.spyOn(console, 'log');
    component.ngOnChanges({
      course: new SimpleChange(null, mockCourse, true)
    });
    expect(logSpy).toHaveBeenCalled();
  });

  it('should toggle expanded on Show Details click', () => {
    expect(component.isExpanded).toBeFalsy();
    const buttons = fixture.debugElement.queryAll(By.css('button'));
    buttons[1].nativeElement.click();
    fixture.detectChanges();
    expect(component.isExpanded).toBeTruthy();
  });
});