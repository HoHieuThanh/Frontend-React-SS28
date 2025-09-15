"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cacullate = (a, b, callback) => {
    const sum = a + b;
    callback(sum);
};
const callbackfnc = (number) => {
    console.log(number);
};
cacullate(3, 4, callbackfnc);
//# sourceMappingURL=Ex1.js.map