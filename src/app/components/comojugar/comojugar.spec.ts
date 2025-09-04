import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Comojugar } from './comojugar';

describe('Comojugar', () => {
  let component: Comojugar;
  let fixture: ComponentFixture<Comojugar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Comojugar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Comojugar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
