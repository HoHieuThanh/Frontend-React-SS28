
function processArray(arr: number[], callback: (num: number) => void): void {
    arr.forEach((num, index) => {
        setTimeout(() => {
            callback(num);
        }, index * 1000); 
    });
}

const numbers: number[] = [1, 2, 3, 4, 5];

processArray(numbers, (num) => {
    console.log(`Phần tử: ${num}`);
});
