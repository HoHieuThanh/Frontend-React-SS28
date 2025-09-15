"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function processArray(arr, callback) {
    arr.forEach((num, index) => {
        setTimeout(() => {
            callback(num);
        }, index * 1000);
    });
}
const numbers = [1, 2, 3, 4, 5];
processArray(numbers, (num) => {
    console.log(`Phần tử: ${num}`);
});
//# sourceMappingURL=Ex3.js.map