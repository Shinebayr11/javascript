// let username = "Shinee";
// if (username.length < 3) {
//   console.log("username is short");
// } else {
//   console.log("correct");
// }
// let password = "Qwerty12@";
// if (password.length < 8) {
//   console.log("password is short");
// } else console.log("correct");

// let pass = "Qwerty1@";

// let tom = false;
// let jijig = false;
// let too = false;
// let temdegt = false;

// for (let i = 0; i < password.length; i++) {
//   let ch = pass[i];

//   if (ch >= "A" && ch <= "Z") tom = true;
//   else if (ch >= "a" && ch <= "z") jijig = true;
//   else if (ch >= "0" && ch <= "9") too = true;
//   else temdegt = true;
// }

// if (tom && jijig && too && temdegt && pass.length >= 8) {
//   console.log("Strong");
// } else {
//   console.log("1");
// }

// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }
// for (let i = 1; i <= 20; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// let n = 15;
// let sum = 0;
// for (let i = 1; i <= n; i++) {
//   sum += i;
// }
// console.log(sum);

// let too = 12345;
// count = 0;
// for (let i = too; i >= 1; i = i / 10) {
//   count++;
// }
// console.log(count);

// for (let i = 1; i <= 5; i++) {
//   console.log(i);
// }

// let n = 3;
// for (let i = 1; i <= n; i++) {
//   console.log(n);
// }

// for (let i = 5; i >= 1; i--) {
//   console.log(i);
// }

// for (let i = 1; i <= 10; i++) {
//   if (i != 5) {
//     console.log(i);
//   }
// }

// let number = 0;
// for (i = 1; i <= 10; i++) {
//   number++;
// }
// console.log(number);

// let n = 5;
// for (let i = 0; i <= 10; i++) {
//   console.log(i, "*", n, "=", i * n);
// }

// let a = "Hello";
// let q = "";
// for (let i = 0; i < a.length; i++) {
//   console.log(a[i]);
// }
// for (let i = a.length - 1; i >= 0; i--) {
//   console.log(a[i]);
// }
// for (let i = a.length - 1; i >= 0; i--) {
//   q = q + a[i];
// }
// console.log(q);

// let text = "Hello";
// let texta = "World";
// let hooson = "";
// // console.log(text + " ", texta);
// for (let i = text.length - 1; i >= 0; i--) {
//   hooson = hooson + text[i];
// }
// console.log(hooson);
// let q = "a,b,c,d,e";
// let f = q.split(",", 4);
// console.log(f);

// let hobbys = ["volleyball", "tennis", "darts", "coding", "aylah", "chess"];
// for (let i = 0; i < hobbys.length; i++) {
//   console.log(hobbys[i]);
// }
// console.log(hobbys[1]);
// console.log(hobbys[2], hobbys[4]);
// console.log(hobbys.length);

// let ages = [
//   28, 36, 30, 32, 23, 41, 38, 21, 36, 22, 23, 23, 22, 22, 21, 44, 25, 24,
// ];
// let sum = 0;
// let ih = ages[0];
// let baga = ages[0];
// for (let i = 0; i < ages.length; i++) {
//   sum += ages[i];
//   if (ih < ages[i]) {
//     ih = ages[i];
//   }
//   if (baga > ages[i]) {
//     baga = ages[i];
//   }
// }
// console.log(sum / ages.length);
// console.log(ih, baga);

// let ages = [
//   28, 36, 30, 32, 23, 41, 38, 21, 36, 22, 23, 23, 22, 22, 21, 44, 25, 24,
// ];
// let nas25 = 0;
// let nas20 = 0;
// let nas30 = 0;
// let nas40 = 0;
// let dundaj20 = 0;
// let dundaj30 = 0;
// for (let i = 0; i < ages.length; i++) {
//   if (ages[i] > 25) {
//     nas25++;
//   }
//   if (20 <= ages[i] && 30 > ages[i]) {
//     dundaj20 += ages[i];
//     nas20++;
//   }
//   if (30 <= ages[i] && 40 > ages[i]) {
//     dundaj30 += ages[i];
//     nas30++;
//   }
//   if (40 < ages[i]) {
//     nas40++;
//   }
// }
// console.log(nas25 + " hun " + " 25 aas deesh nastai ");
// console.log(nas20 + " hun " + " 20-29 nastai ");
// console.log(nas30 + " hun " + " 30-39 nastai ");
// console.log(nas40 + " hun " + " 40-oos deesh nastai ");
// console.log("20-29 nasnii dundaj nas " + (dundaj20 / nas20).toFixed(0));
// console.log("30-39 nasnii dundaj nas " + (dundaj30 / nas30).toFixed(0));

// 4/10

let a = [
  "Чингүн",
  "Lkhagvasuren",
  "Ууганбаяр",
  "Наргис",
  "Билэгүүдэй",
  "Шинэбаяр",
  "Золбаяр",
  "Жавхлан",
  "Балжинням",
  "Хатанбаатар",
  "Батбаяр",
  "Төгсбилэг",
  "Баярмаа",
  "Булганбат",
  "Мягмарсүрэн",
  "НандинЭрдэнэ",
  "Бямбасайхан",
  "Нандин-Эрдэнэ",
  "Цэнгүүн",
  "Отгонжаргал",
  "Оюунэрдэнэ",
  "Лхагвадорж",
  "мягмарсүрэн",
  "Өсөхбаяр",
];
let b = [];
for (let i = 0; i < a.length; i++) {
  if (i % 2 === 0) {
    b.push(a[i]);
  }
}
for (let i = 0; i < a.length; i++) {
  if (i % 2 === 0) {
    a[i] = a[i + 1];
  }
}
// console.log(b);
// console.log(a);

let towerone = ["Red", "Blue", "Red", "Green"];
let towertwo = ["Blue", "Green", "Blue", "Red"];
let towerthree = ["Green", "Blue", "Red", "Green"];

console.log(towerone);
console.log(towertwo);
console.log(towerthree);

let odd = [1, 3, 5, 7, 9];
let even = [2, 4, 6, 8, 10];
// hamgiin ihiig oloh
//2 array aa dund nii niiluuleh
//zuw daraalald oruulah
