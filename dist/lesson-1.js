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
; //pascal case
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
let testObj01 = {
    id: 10,
    name: "Saurabh",
    taxesApplied: true,
    func: (petName) => {
        return petName;
    }
};
// console.log(testObj01);
function kgToGrams(weight) {
    if (typeof weight === 'number') {
        return weight * 1000;
    }
    return parseFloat(weight) * 1000;
}
let textBox = {
    drag: () => { },
    resize: () => { }
};
let distUnit = 'km'; //valur other than specified in the Metric type will throw error;
function printText(text) {
    if (text)
        console.log(text);
    else
        console.log('Hello World!!');
}
function getEmp(id) {
    return id === 0 ? null : { date_of_birth: new Date() };
}
let emp = getEmp(1);
// if(emp !== null && emp !== undefined)
//     console.log(emp.date_of_birth);
console.log(emp?.date_of_birth?.getFullYear()); //Optional Chaining
//# sourceMappingURL=lesson-1.js.map