type MyFilterCallback<T> = (element: T, searchValue: T, array: T[]) => boolean;

function myFilter<T>(array: T[], searchValue: T, callback: MyFilterCallback<T>): T[] {
    const result: T[] = [];
    for (let i = 0; i < array.length; i++) {
        const element = array[i];
        if (element !== undefined && callback(element, searchValue, array)) {
            result.push(element);
        }
    }
    return result;
}

const numbers: number[] = [1, 2, 2, 3, 4, 5, 6];

const callback: MyFilterCallback<number> = (element, searchValue) => element === searchValue;

console.log(myFilter(numbers, 2, callback));
console.log(myFilter(numbers, 10, callback));
