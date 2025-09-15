"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function myForEach(array, callback) {
    for (let i = 0; i < array.length; i++) {
        const element = array[i];
        if (element !== undefined) {
            callback(element, i, array);
        }
    }
}
const numbers = [1, 2, 3, 4, 5, 6];
myForEach(numbers, (element, index, arr) => {
    console.log(`Vị trí: ${index} | Phần tử: ${element} | Mảng:`, arr);
});
//# sourceMappingURL=Ex7.js.map