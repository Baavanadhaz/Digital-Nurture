import { TestBed } from '@angular/core/testing';
import { HomeComponent } from './home';
import { RouterModule } from '@angular/router';

describe('HomeComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent, RouterModule.forRoot([])]
    }).compileComponents();
    const fixture = TestBed.createComponent(HomeComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});