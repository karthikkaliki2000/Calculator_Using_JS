const { calculate } = require('./script');

describe('calculate', () => {
  test('adds numbers', () => {
    expect(calculate('2+3')).toBe(5);
  });

  test('subtracts numbers', () => {
    expect(calculate('5-2')).toBe(3);
  });

  test('multiplies numbers', () => {
    expect(calculate('4*3')).toBe(12);
  });

  test('divides numbers', () => {
    expect(calculate('10/2')).toBe(5);
  });

  test('returns empty string for empty input', () => {
    expect(calculate('')).toBe('');
  });

  test('returns Error for invalid input', () => {
    expect(calculate('2++2')).toBe('Error');
  });
}); 