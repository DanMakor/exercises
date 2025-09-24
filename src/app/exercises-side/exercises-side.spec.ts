import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExercisesSide } from './exercises-side';

describe('ExercisesSide', () => {
  let component: ExercisesSide;
  let fixture: ComponentFixture<ExercisesSide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExercisesSide]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExercisesSide);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
