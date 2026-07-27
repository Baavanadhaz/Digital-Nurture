import { TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header';
import { RouterModule } from '@angular/router';

describe('HeaderComponent', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent, RouterModule.forRoot([])]
    }).compileComponents();
    const fixture = TestBed.createComponent(HeaderComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});