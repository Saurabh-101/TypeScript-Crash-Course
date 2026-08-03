"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// console.log('Hello World');
let age = 20;
// console.log(age);
var Test;
(function (Test) {
    Test[Test["Test01"] = 2] = "Test01";
    Test[Test["Test02"] = 3] = "Test02";
    Test[Test["Test03"] = 4] = "Test03";
})(Test || (Test = {}));
;
let test = Test.Test02;
// console.log(test);
function calculateTax(income, taxYear) {
    let x = 10;
    if (income > 10_000)
        return income * 1.5;
    return income * 2;
}
// console.log(calculateTax(11_000));
let objTest = {
    id: 1,
    name: 'Saurabh',
    retire: (date) => {
        return date;
    }
};
console.log(objTest);
console.log(objTest.retire(new Date("2026/02/12")));
//# sourceMappingURL=lesson-1.js.map