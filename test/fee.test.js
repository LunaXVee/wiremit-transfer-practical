/*
  Template to test for calculateFee, using the cases from the brief:
  test('<what im checking>', () => {
    expect(calculateFee(<amount in cents>)).toBe(<expected fee in cents>);
  });
*/

const { calculateFee } = require('../src/fixed_fee');

test('$10.00 gives the $2.00 minimum fee', () => {
  expect(calculateFee(1000)).toBe(200);
});

test('$50.00 gives the $2.00 minimum fee', () => {
  expect(calculateFee(5000)).toBe(200);
});

test('$66.67 rounds to a $2.00 fee', () => {
  expect(calculateFee(6667)).toBe(200);
});

test('$100.00 gives fee of $3.00', () => {
  expect(calculateFee(10000)).toBe(300);
});

test('$1000 gives fee of $30.00', () => {
  expect(calculateFee(100000)).toBe(3000);
});

//Check if rejections work
test('rejects amounts outside the range of $10 - $1000', () => {
  expect(() => calculateFee(999)).toThrow();
  expect(() => calculateFee(100001)).toThrow();
});