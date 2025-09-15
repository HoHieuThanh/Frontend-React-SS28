
function displayNumbers(callback: (num: number) => void, delay: number): void {
    let count: number = 1;

    setInterval(() => {
        callback(count);
        count++;
    }, delay);
}

displayNumbers((num: number) => {
    console.log(`Số: ${num}`);
}, 1000);
