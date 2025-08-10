import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { eventResolver } from './event.resolver';

export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  location: string;
}

describe('eventResolver', () => {
  const executeResolver: ResolveFn<Event | undefined> = (
    ...resolverParameters
  ) =>
    TestBed.runInInjectionContext(() => eventResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
