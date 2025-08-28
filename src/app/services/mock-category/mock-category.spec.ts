import { TestBed } from '@angular/core/testing';

import { MockCategory } from './mock-category';

describe('MockCategory', () => {
  let service: MockCategory;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MockCategory);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
