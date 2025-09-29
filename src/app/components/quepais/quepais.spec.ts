import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Quepais } from './quepais';

describe('Quepais', () => {
  let component: Quepais;
  let fixture: ComponentFixture<Quepais>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Quepais]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Quepais);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
