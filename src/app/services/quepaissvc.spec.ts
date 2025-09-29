import { TestBed } from '@angular/core/testing';

import { Quepaissvc } from './quepaissvc';

describe('Quepaissvc', () => {
  let service: Quepaissvc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Quepaissvc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
