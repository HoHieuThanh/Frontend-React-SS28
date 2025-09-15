"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function delayedCallback(callback, delay) {
    return setTimeout(() => {
        callback();
    }, delay);
}
delayedCallback(() => {
    console.log("Hàm callback đã được gọi sau 2 giây!");
}, 2000);
//# sourceMappingURL=Ex2.js.map