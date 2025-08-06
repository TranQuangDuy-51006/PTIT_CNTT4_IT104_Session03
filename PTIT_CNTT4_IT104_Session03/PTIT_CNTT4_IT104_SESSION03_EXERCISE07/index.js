"use strict";
let str = "banana";
let strCheck = "";
for (let c of str) {
    if (!strCheck.includes(c)) {
        strCheck += c;
    }
}
console.log(strCheck);
