import { TestBed } from '@angular/core/testing';
import { CourseDetailComponent } from './course-detail';
import { RouterModule } from '@angular/router';

describe('CourseDetailComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [CourseDetailComponent, RouterModule.forRoot([])]
    }).compileComponents();
    const fixture = TestBed.createComponent(CourseDetailComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});