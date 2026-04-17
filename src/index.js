"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var index_module_scss_1 = require("./index.module.scss");
require("./index.scss");
console.log(index_module_scss_1.default); //использование объекта style важно для попадания стилей в css-бандл
var numbers = [2, 3, 5];
// Стрелочная функция. Не запнётся ли на ней Internet Explorer?
var doubledNumbers = numbers.map(function (number) { return number * 2; });
console.log(doubledNumbers); // 4, 6, 10
