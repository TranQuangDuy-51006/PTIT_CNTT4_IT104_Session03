let cong = (a: number | string, b: number | string): number | string => {
  let aNum = typeof a === "number" ? a : Number(a);
  let bNum = typeof b === "number" ? b : Number(b);

  if (isNaN(aNum) || isNaN(bNum)) {
    return "Tham số không hợp lệ";
  }

  return aNum + bNum;
};

let tru= (a: number | string, b: number | string): number | string => {
  let aNum = typeof a === "number" ? a : Number(a);
  let bNum = typeof b === "number" ? b : Number(b);

  if (isNaN(aNum) || isNaN(bNum)) {
    return "Tham số không hợp lệ";
  }

  return aNum - bNum;
};

let nhan= (a: number | string, b: number | string): number | string => {
  let aNum = typeof a === "number" ? a : Number(a);
  let bNum = typeof b === "number" ? b : Number(b);

  if (isNaN(aNum) || isNaN(bNum)) {
    return "Tham số không hợp lệ";
  }

  return aNum * bNum;
};

let chia= (a: number | string, b: number | string): number | string => {
  let aNum = typeof a === "number" ? a : Number(a);
  let bNum = typeof b === "number" ? b : Number(b);

  if (isNaN(aNum) || isNaN(bNum)) {
    return "Tham số không hợp lệ";
  }else if(bNum == 0){
    return "Số thứ hai bằng 0 (không thể chia)";
  }

  return aNum / bNum;
};

console.log(cong("4", 1));
console.log(tru(6, 4));
console.log(nhan(6, "b"));
console.log(chia(7, "0"));
