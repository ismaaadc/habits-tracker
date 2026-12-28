import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HabitMini } from './habit-mini';

describe('HabitMini', () => {
  let component: HabitMini;
  let fixture: ComponentFixture<HabitMini>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitMini],
    }).compileComponents();

    fixture = TestBed.createComponent(HabitMini);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
