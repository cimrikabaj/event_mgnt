import { DatePipe } from './date.pipe';

describe('DatePipe', () => {
  it('create an instance', () => {
    const datePipe = new DatePipe();
    expect(datePipe).toBeTruthy();
  });

  it('these output should be generated', () => {
    const datePipe = new DatePipe();
    expect(datePipe.transform('2025-01-20T09:00:00.000Z')).toBe('1/20/2025');
  });
});
