let firstName: string = "john";
let lastName: string = "doe";
let fullName: string =
  firstName.charAt(0).toLocaleUpperCase() + firstName.slice(1) +
  " " +
  lastName.charAt(0).toLocaleUpperCase() + lastName.slice(1);
console.log(fullName);
