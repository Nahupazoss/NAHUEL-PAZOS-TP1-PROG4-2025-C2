import { TestBed } from '@angular/core/testing';

import { Buscaminassvc } from './buscaminassvc';

describe('Buscaminassvc', () => {
  let service: Buscaminassvc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Buscaminassvc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
