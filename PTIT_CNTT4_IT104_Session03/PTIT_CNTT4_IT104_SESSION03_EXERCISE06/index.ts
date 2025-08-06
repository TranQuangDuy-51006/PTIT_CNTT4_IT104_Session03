let num1: number = 10;
let num2: number = 5;
let num3: number;
let num4: string = "100";
let num5: boolean = true;

num3 = num1 + num2;
console.log("Cộng:", num3);

num3 = num1 - num2;
console.log("Trừ:", num3);

num3 = num1 * num2;
console.log("Nhân:", num3);

num3 = num1 / num2;
console.log("Chia: ", num3);
console.log(num4 + num5);
//khi thực hiện "100" + true, js sẽ ép true thành chuỗi "true" và nối lại -> 100true