"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function myFilter(array, searchValue, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        const element = array[i];
        if (element !== undefined && callback(element, searchValue, array)) {
            result.push(element);
        }
    }
    return result;
}
const numbers = [1, 2, 2, 3, 4, 5, 6];
const callback = (element, searchValue) => element === searchValue;
console.log(myFilter(numbers, 2, callback));
console.log(myFilter(numbers, 10, callback));
//# sourceMappingURL=Ex8.js.map