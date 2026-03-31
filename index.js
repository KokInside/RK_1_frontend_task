'use strict';

const romanLimit = 3999;

function intToRoman(num) {
    if (num > romanLimit) {
        return null;
    }

    const values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    const symbols = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I'];
    let result = '';
    for (let i = 0; i < values.length; i++) {
        while (num >= values[i]) {
            result += symbols[i];
            num -= values[i];
        }
    }
    return result;
}

for (let i = 1; i <= romanLimit; i++) {
    const roman = intToRoman(i);
    
    if (Object.prototype.hasOwnProperty.call(Number.prototype, roman)) {
        continue;
    }

    Object.defineProperty(Number.prototype, roman, {
        get() {
            return Array.from({ length: i - this }, (_, idx) => this + idx);
        }
    });
}

console.log(0..V);          // [0, 1, 2, 3, 4]
console.log(2..V);          // [2, 3, 4]
console.log(0..VII);        // [0, 1, 2, 3, 4, 5, 6]
console.log(5..X);          // [5, 6, 7, 8, 9]
console.log(0..XIV);        // [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
console.log(0..MMXXIII);    // [0 .. 2022]