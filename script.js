// document.writeln("A7a");
// let temp = 90;

// if (temp >= 100) {
//     document.writeln("Boiling");
// } else if (temp <= 90 && temp >= 60) {
//     document.writeln("High");
// }
// else {
//     document.writeln("Go To Sleep");
// }

// let day = 60;

// switch (day) {
//     case 1: document.writeln("Sunday");
//         break;

//     case 2: document.writeln("Monday");
//         break;

//     case 3: document.writeln("Tuesday");
//         break;

//     case 4: document.writeln("Thurday");
//         break;

//     case 5: document.writeln("Wednesday");
//         break;

//     case 6: document.writeln("Friday");
//         break;

//     default:
//         document.writeln("Out Of Range");
// }


// for (let i = 0; i < 5; i++) {
//     document.writeln(i);
// }


// function sum(num1 = 4, num2 = 5) {
//     var resulte = num1 + num2;
//     console.log(resulte);

// }

// sum();

// // ------------------------------------------------------------

// function ret(num1, num2) {
//     var num = num1 * num2;
//     // return num;
//     console.log(num);
// }
// console.log(ret(4, 6));

// ret(50, 6);

// // ------------------------------------------------------------

// var fun = function () {
//     console.log("This Is An Anonymmse Function")
// }

// fun();

// // ------------------------------------------------------------

// function callFunction(anotherFn) {
//     console.log("This Is The Function That Call Another Function : ");
//     anotherFn();
// }


// callFunction(fun);

var arr = [100, 200, 300, 400, 500];
console.log(arr[0]);

arr[3] = 450;
console.log(arr);
console.log(arr.length);

arr.pop();
console.log(arr);

arr.push(700, 800);
console.log(arr);

arr.splice(2, 2);
console.log(arr);

arr.splice(2, 0, "name");
console.log(arr);

arr.shift();
console.log(arr);

arr.unshift(800);
console.log(arr);
