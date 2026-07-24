import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConnaissanceForm } from './connaissance-form';

describe('ConnaissanceForm', () => {
  let component: ConnaissanceForm;
  let fixture: ComponentFixture<ConnaissanceForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConnaissanceForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ConnaissanceForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
