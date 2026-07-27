import { TestBed } from '@angular/core/testing';
import { CourseListComponent } from './course-list';
import { RouterModule } from '@angular/router';

describe('CourseListComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [CourseListComponent, RouterModule.forRoot([])]
    }).compileComponents();
    const fixture = TestBed.createComponent(CourseListComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});