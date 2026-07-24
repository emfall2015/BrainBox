import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Connaissance } from './connaissance';

describe('Connaissance', () => {
  let component: Connaissance;
  let fixture: ComponentFixture<Connaissance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Connaissance],
    }).compileComponents();

    fixture = TestBed.createComponent(Connaissance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
