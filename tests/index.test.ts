import { icao } from 'icao';
import { describe, expect, it } from 'vitest';

describe('icao', () => {
  it('should be a plain object', () => {
    expect(Object.getPrototypeOf(icao)).toBe(Object.prototype);
  });
});
