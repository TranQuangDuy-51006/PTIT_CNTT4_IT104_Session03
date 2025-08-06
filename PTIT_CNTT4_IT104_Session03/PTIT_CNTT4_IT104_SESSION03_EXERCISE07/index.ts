let str: string = "banana";
let strCheck: string = "";

for (let c of str) {
  if (!strCheck.includes(c)) {
    strCheck += c;
  }
}

console.log(strCheck);
