import { TestBed } from '@angular/core/testing';

import { Mayormenor } from './mayormenor';

describe('Mayormenor', () => {
  let service: Mayormenor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mayormenor);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
