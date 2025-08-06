"use strict";
let firstName = "john";
let lastName = "doe";
let fullName = firstName.charAt(0).toLocaleUpperCase() + firstName.slice(1) +
    " " +
    lastName.charAt(0).toLocaleUpperCase() + lastName.slice(1);
console.log(fullName);
