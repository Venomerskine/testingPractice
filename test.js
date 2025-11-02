import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from './functions.js';

describe('capitalize', () => {
  test('capitalizes the first character of a lowercase word', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('does not change an already capitalized word', () => {
    expect(capitalize('World')).toBe('World');
  });

  test('handles empty strings', () => {
    expect(capitalize('')).toBe('');
  });

  test('handles single-character strings', () => {
    expect(capitalize('a')).toBe('A');
  });
});

describe('reverseString', () => {
    test('returns the string reversed', ()=>{
        expect(reverseString('hello')).toBe('olleh')
    })
})

describe('calculator', () => {

  // Test suite for the addition method
  describe('add', () => {
    test('should correctly add two positive numbers', () => {
      expect(calculator.add(5, 3)).toBe(8);
    });

    test('should correctly add a positive and a negative number', () => {
      expect(calculator.add(-5, 10)).toBe(5);
    });

    test('should handle adding zero', () => {
      expect(calculator.add(100, 0)).toBe(100);
    });
  });

  // Test suite for the subtraction method
  describe('subtract', () => {
    test('should correctly subtract a smaller number from a larger one', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    test('should correctly handle negative results', () => {
      expect(calculator.subtract(5, 12)).toBe(-7);
    });
  });

  // Test suite for the multiplication method
  describe('multiply', () => {
    test('should correctly multiply two positive numbers', () => {
      expect(calculator.multiply(6, 7)).toBe(42);
    });

    test('should correctly multiply a positive and a negative number', () => {
      expect(calculator.multiply(5, -2)).toBe(-10);
    });
    
    test('should handle multiplication by zero', () => {
      expect(calculator.multiply(50, 0)).toBe(0);
    });
  });

  // Test suite for the division method
  describe('divide', () => {
    test('should correctly divide two positive numbers', () => {
      expect(calculator.divide(20, 5)).toBe(4);
    });

    test('should return a decimal result', () => {
      // Use toBeCloseTo for floating point comparisons
      expect(calculator.divide(10, 3)).toBeCloseTo(3.333); 
    });

    test('should return an error message when dividing by zero', () => {
      expect(calculator.divide(10, 0)).toBe("Error: Cannot divide by zero");
    });
  });
});


describe('caesarCipher', () => {
    test('', ()=>{
        expect(caesarCipher('hello', 2)).toBe('jgnnq')
    })
    test('wrapping', ()=>{
        expect(caesarCipher('xyz', 3)).toBe('abc')
    })
    test('case preservation', ()=>{
        expect(caesarCipher('HeLLo', 3)).toBe('KhOOr')
    })
    test('test punctuation', ()=>{
        expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
    })

})

describe('analyzeArray', () => {

  test('should correctly analyze the primary example array [1,8,3,4,2,6]', () => {
    const array = [1, 8, 3, 4, 2, 6];
    const result = analyzeArray(array);

    expect(result).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  //  Array with negative numbers
  test('should handle arrays containing negative numbers', () => {
    const array = [-10, 5, -5, 20];
    const result = analyzeArray(array);
    
    expect(result).toEqual({
      average: 2.5,
      min: -10,
      max: 20,
      length: 4,
    });
  });

  //  Empty array (Edge Case)
  test('should return default values for an empty array', () => {
    const array = [];
    const result = analyzeArray(array);
    
    expect(result).toEqual({
      average: 0,
      min: undefined,
      max: undefined, 
      length: 0,
    });
  });

  // Array with floating-point results
  test('should calculate average accurately with floating-point numbers', () => {
    const array = [1, 1, 1, 2]; 
    const result = analyzeArray(array);

    expect(result.average).toBeCloseTo(1.25);
    expect(result.min).toBe(1);
    expect(result.max).toBe(2);
    expect(result.length).toBe(4);
  });
});