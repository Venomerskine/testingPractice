export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverseString(str){
  return str.split('').reverse().join('')
}

export const calculator = {
  add: (a, b) => a + b,
  
  subtract: (a, b) => a - b,

  multiply: (a, b) => a * b,

  divide: (a, b) => {
    if (b === 0) {
      return "Error: Cannot divide by zero";
    }
    return a / b;
  }
};

export function caesarCipher(str, shift) {
  shift = shift % 26;

  return str
    .split('')
    .map(char => {
      if (/[a-z]/.test(char)) {
        let code = char.charCodeAt(0);
        return String.fromCharCode(((code - 97 + shift + 26) % 26) + 97);
      }
      if (/[A-Z]/.test(char)) {
        let code = char.charCodeAt(0);
        return String.fromCharCode(((code - 65 + shift + 26) % 26) + 65);
      }
      return char; 
    })
    .join('');
}

export const analyzeArray = (arr) => {
  const length = arr.length;

  if (length === 0) {
    return {
      average: 0,
      min: undefined,
      max: undefined,
      length: 0
    };
  }

  const sum = arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const average = sum / length;

  return {
    average: average,
    min: min,
    max: max,
    length: length
  };
};

