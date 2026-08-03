"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log('Hello World');
let age = 20;
console.log(age);
var Test;
(function (Test) {
    Test[Test["Test01"] = 2] = "Test01";
    Test[Test["Test02"] = 3] = "Test02";
    Test[Test["Test03"] = 4] = "Test03";
})(Test || (Test = {}));
;
let test = Test.Test02;
console.log(test);
//# sourceMappingURL=lesson-1.js.map