import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HabitTable } from './habit-table';

describe('HabitTable', () => {
  let component: HabitTable;
  let fixture: ComponentFixture<HabitTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitTable],
    }).compileComponents();

    fixture = TestBed.createComponent(HabitTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
