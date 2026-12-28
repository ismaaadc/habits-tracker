import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HabitDialog } from './habit-dialog';

describe('HabitDialog', () => {
  let component: HabitDialog;
  let fixture: ComponentFixture<HabitDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(HabitDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
