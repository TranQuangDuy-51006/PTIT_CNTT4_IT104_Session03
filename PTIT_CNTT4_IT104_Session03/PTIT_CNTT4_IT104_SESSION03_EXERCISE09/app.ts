const inputBtn1 = document.getElementById("input1") as HTMLInputElement;
const inputBtn2 = document.getElementById("input2") as HTMLInputElement;

let cong = (a: number | string, b: number | string): number | string => {
  let aNum = typeof a === "number" ? a : Number(a);
  let bNum = typeof b === "number" ? b : Number(b);

  if (isNaN(aNum) || isNaN(bNum)) {
    return "Tham số không hợp lệ";
  }

  return aNum + bNum;
};

let tru = (a: number | string, b: number | string): number | string => {
  let aNum = typeof a === "number" ? a : Number(a);
  let bNum = typeof b === "number" ? b : Number(b);

  if (isNaN(aNum) || isNaN(bNum)) {
    return "Tham số không hợp lệ";
  }

  return aNum - bNum;
};

let nhan = (a: number | string, b: number | string): number | string => {
  let aNum = typeof a === "number" ? a : Number(a);
  let bNum = typeof b === "number" ? b : Number(b);

  if (isNaN(aNum) || isNaN(bNum)) {
    return "Tham số không hợp lệ";
  }

  return aNum * bNum;
};

let chia = (a: number | string, b: number | string): number | string => {
  let aNum = typeof a === "number" ? a : Number(a);
  let bNum = typeof b === "number" ? b : Number(b);

  if (isNaN(aNum) || isNaN(bNum)) {
    return "Tham số không hợp lệ";
  } else if (bNum == 0) {
    return "Số thứ hai bằng 0 (không thể chia)";
  }

  return aNum / bNum;
};

let luyThua = (a: number | string, b: number | string): number | string => {
  let aNum = typeof a === "number" ? a : Number(a);
  let bNum = typeof b === "number" ? b : Number(b);

  if (isNaN(aNum) || isNaN(bNum)) {
    return "Tham số không hợp lệ";
  }

  return aNum ** bNum;
};

let canBac = (a: number | string, b: number | string) => {
  let aNum = typeof a === "number" ? a : Number(a);
  let bNum = typeof b === "number" ? b : Number(b);

  if (isNaN(aNum) || isNaN(bNum)) {
    return "Tham số không hợp lệ";
  }

  if (bNum === 0) {
    return "Không thể lấy căn bậc 0";
  }

  if (aNum < 0 && bNum % 2 === 0) {
    return "Không thể lấy căn bậc chẵn của số âm";
  }

  return Math.pow(aNum, 1 / bNum);
};

let giaiThua = (n: number | string) => {
  let num = typeof n === "number" ? n : Number(n);

  if (isNaN(num) || !Number.isInteger(num)) {
    return "Tham số không hợp lệ";
  }

  if (num < 0) {
    return "Không thể tính giai thừa của số âm";
  }

  let result = 1;
  for (let i = 2; i <= num; i++) {
    result *= i;
  }

  return result;
};

function clickCong() {
  alert(cong(inputBtn1.value, inputBtn2.value));
}

function clickTru() {
  alert(tru(inputBtn1.value, inputBtn2.value));
}
function clickNhan() {
  alert(nhan(inputBtn1.value, inputBtn2.value));
}
function clickChia() {
  alert(chia(inputBtn1.value, inputBtn2.value));
}
function clickLuyThua() {
  alert(luyThua(inputBtn1.value, inputBtn2.value));
}
function clickCanBac() {
  alert(canBac(inputBtn1.value, inputBtn2.value));
}
function clickGiaiThua() {
  alert(giaiThua(inputBtn1.value));
}
