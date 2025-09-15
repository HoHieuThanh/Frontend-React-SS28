
function delayedCallback(callback: () => void, delay: number): ReturnType<typeof setTimeout> {
    return setTimeout(() => {
        callback();
    }, delay);
}

delayedCallback(() => {
    console.log("Hàm callback đã được gọi sau 2 giây!");
}, 2000);
