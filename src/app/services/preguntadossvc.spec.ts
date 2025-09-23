import { TestBed } from '@angular/core/testing';

import { Preguntadossvc } from './preguntadossvc';

describe('Preguntadossvc', () => {
  let service: Preguntadossvc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Preguntadossvc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
