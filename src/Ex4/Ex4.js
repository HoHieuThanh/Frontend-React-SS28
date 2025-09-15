"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function displayNumbers(callback, delay) {
    let count = 1;
    setInterval(() => {
        callback(count);
        count++;
    }, delay);
}
displayNumbers((num) => {
    console.log(`Số: ${num}`);
}, 1000);
//# sourceMappingURL=Ex4.js.map