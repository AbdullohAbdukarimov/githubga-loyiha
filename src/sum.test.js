import { describe, it, expect } from 'vitest';
import { sum } from './sum';

describe('sum', () => {
  it('sum adds two numbers', () => {
    expect(sum(2, 2)).toBe(5);
  });
});
