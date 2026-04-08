// let firstname = "Shinebayr ";
// let lastname = "Boldbaatar";
// let ner = firstname + lastname;
// console.log(ner);

// let a = 17;
// let b = 20;
// let c = 22;
// let niilber = a + b;
// let niit3 = a + b + c;
// let urjwer = a * b;
// let noogdwor = c / b;

// console.log(niilber);
// console.log(niit3);
// console.log(urjwer);
// console.log(noogdwor);
// let a = 2;
// let b = 5;
// let c = -7;
// let x1 = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
// let x2 = (-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a);
// console.log(x1);
// console.log(x2);
// let a = 10;
// let b = 20;
// let p = 2 * (a + b);
// let s = a * b;
// console.log(p);
// console.log(s);

// let firstname = "Shinebayr";
// let lastname = "Boldbaatar";
// let gender = "er ";
// let age = "22";
// let phone = "85175119";
// let email = "shineebayraa79@gmail.com";
// let ner =
//   "Namaig " +
//   lastname +
//   "iin " +
//   firstname +
//   " gedeg " +
//   "bi " +
//   age +
//   " nastai";
// console.log(ner);
// console.log("Minii dugaar " + phone + " email hayg maani " + email);

// let a = 5;

// console.log(a * a + a);
// console.log(a / a - a);
// a = a * a + a;
// console.log(a);
// a = 5;
// a = a / a - a;
// console.log(a);
// let a = 10;
// let s = (Math.sqrt(3) * a * a) / 4;
// console.log(s);

// let a = 3;
// let b = 4;
// let c = Math.sqrt(a * a + b * b);
// console.log(c);

// let age = 19;
// if (age >= 18) {
//   console.log("nasand hursen");
// } else {
//   console.log("huuhed");
// }

// let score = 69;

// if (score >= 90) {
//   console.log("A");
// } else if (score >= 80) {
//   console.log("B");
// } else if (score >= 70) {
//   console.log("C");
// } else {
//   console.log("D");
// }
// let score = 61;
// if (score >= 60) {
//   console.log("C");
// } else {
//   console.log("F");
// }

// let dun = 49;
// if (dun >= 90) {
//   console.log("A");
// } else if (dun >= 80) {
//   console.log("B");
// } else if (dun >= 70) {
//   console.log("C");
// } else if (dun >= 60) {
//   console.log("D");
// } else if (dun >= 50) {
//   console.log("F");
// } else {
//   console.log("uur dun baihgui ");
// }

// let pass = "admin123";
// if (pass === "admin123") {
//   console.log("amjilttai nevterle");
// } else {
//   console.log("password buru bn");
// }

// let baar = 20;
// if (baar >= 21) {
//   console.log("baarand orj bolno");
// } else {
//   console.log("baarand orj bolohgui");
// }

// let nas = 17;
// if (nas <= 18) {
//   console.log("huuhed");
// } else if (nas <= 21) {
//   console.log("oyutan");
// } else if (nas <= 60) {
//   console.log("tom hun");
// } else {
//   console.log("undur nastan");
// }

// let a = 5;
// let b = 6;
// if (a < b) {
//   console.log(b);
// } else {
//   console.log(a);
// }

// let temp = 31;
// if (temp >= 30) {
//   console.log("haluun");
// } else if (temp >= 20 && temp < 30) {
//   console.log("dulaahan");
// } else {
//   console.log("huiten");
// }

// // let year = 2000;
// // if (year % 400 === 0) {
// //   console.log("undur jil");
// // } else if (year % 100 === 0) {
// //   console.log("undur jil bish");
// // } else if (year % 4 === 0) {
// //   console.log("undur jil");
// // } else {
// //   console.log("undur jil bish");
// // }

// let year = 1917;

// if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
//   console.log("undur jil");
// } else {
//   console.log("undur jil bish");
// }

// let operator = "*";
// let c = 1;
// let d = 5;
// if (operator == "+") {
//   console.log(c + d);
// } else if (operator == "-") {
//   console.log(c - d);
// } else if (operator == "*") {
//   console.log(c * d);
// } else if (operator == "/") {
//   console.log(c / d);
// } else {
//   console.log("ajillahgui");
// }

// let too = 17;
// if (too % 2 === 0) {
//   console.log("tegsh too ");
// } else {
//   console.log("sondgoi too");
// }

// let isWeatherGood = true;
// let haveFriends = true;
// if (isWeatherGood && haveFriends) {
//   console.log("hulbumbug toglono");
// } else if (isWeatherGood || haveFriends) {
//   console.log("gertee toglono");
// } else if (!isWeatherGood && !haveFriends) {
//   console.log("hicheelee hiine");
// }

// let age = 11;
// haveTicket = true;
// parentsAgreed = false;
// if (age >= 18 && haveTicket) {
//   console.log("toglolt uzne");
// } else if (age < 18 && parentsAgreed && haveTicket) {
//   console.log("uzne");
// } else {
//   console.log("uzehgui");
// }

let username = "S";
let password = "123";
let isblocked = true;

if (password === "123" && username === "S" && !isblocked) {
  console.log("nevterch bolno ");
} else if (password === "123" && username === "S" && isblocked) {
  console.log("blockoo garguul");
} else if (password === "123" || username === "S") {
  console.log("username or password wrong");
}
