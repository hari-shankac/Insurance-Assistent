import { TestBed } from '@angular/core/testing';

import { AssistantContext } from './assistant-context';

describe('AssistantContext', () => {
  let service: AssistantContext;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssistantContext);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
