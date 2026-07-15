var a = 10;
const pi = 3.1416;
var a = 20;
console.log(a);

function printValue() {
    console.log(a);


    if (true) {
        var b = 30;
       console.log(a);
       // let b=300;

    }

    console.log("value of B is " + b);
}
printValue();

let num1=80;
let num2=80;
if(num2>num1){
    console.log("Num2 is greter then num1");
}
else{
    console.log("Num1 is greter then num2");
}

console.log((num1<num2)? 'num1 is less then num2':(num1==num2)? "num1 and num2 are equal": 'num2 is less then num1');


for (let i = 0; i < 5; i++) {
    console.log("bangladeshii");
}

let arr = [1, "meow", 2.7, []];
console.log(arr);
console.log(typeof arr);
console.log(arr.length);
arr.push(87);
console.log(arr.length);
arr.pop(87);
console.log(arr.length);
console.log(arr);
for (element in arr) {
    console.log(arr[element])
}

let val1 = 10;
let val2 = 20.5;
let val3 = -1;
console.log(typeof val1)
console.log(typeof val2)
console.log(typeof val3)

console.log(typeof "meow");
console.log(typeof 'm');

let testVal;
console.log(typeof testVal);

let nullTest = null;
console.log(typeof nullTest);
let boolTest = true;
console.log(typeof boolTest)

let n1 = 10;
let n2 = 20;
let n3 = "30";


console.log(n1 + n2);
console.log(n1 - n2);
console.log(n1 + n3);
console.log(n1 - n3);

console.log(10 == "10");
console.log(10 === "10");
