type callback = (number: number) => void
const cacullate = (a: number, b: number, callback: callback) => {
    const sum = a + b;
    callback(sum)
}
const callbackfnc = (number: number) => {
    console.log(number);
    
}
cacullate(3,4,callbackfnc);