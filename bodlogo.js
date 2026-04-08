// for (let i = 0; i <= 20; i++) {
//   if (i % 2 === 0) console.log(i);
// }

// let sum = 0;

// // for (let i = 0; i <= 10; i++) {
// //   sum = sum + i;
// // }

// // console.log(sum);

// for (let i = 3; i <= 30; i++) {
//   if (i % 3 === 0) console.log(i);
// }

// for (let i = 1; i <= 5; i++) {
//   let row = "";

//   for (let j = 1; j <= i; j++) {
//     row += j + "";
//   }

//   console.log(row);
// }

// let n = 10;
// let sum = 0;

// for (let i = 2; i <= n; i += 2) {
//   sum += i;
// }

// console.log(sum);

// let orlogo = 0;
// for (let i = 1; i <= 7; i++) {
//   orlogo += 10000;
// }
// console.log(orlogo);

// let alim = 0;
// for (let i = 0; i <= 10; i++) {
//   alim = alim + i;
// }
// console.log(alim);

// let guilt = 0;
// for (let i = 1; i <= 5; i++) {
//   guilt += 2;
// }
// console.log(guilt);

// for (let i = 0; i <= 10; i++) {
//   console.log(i);
// }

// for (let i = 0; i <= 100; i++) {
//   console.log(i);
// }

// for (let i = 10; i >= 0; i--) {
//   console.log(i);
// }

// for (let i = 0; i <= 10; i += 3) {
//   console.log(i);
// }

// for (let i = 0; i <= 100; i++)
//   if (i % 2 === 0) {
//     console.log("tegsh too", i);
//   } else {
//     console.log("sondgoi too", i);
//   }

// let niilber = 0;
// for (let i = 0; i <= 100; i++) {
//   niilber += i;
// }
// console.log(niilber);

// let urjwer = 1;
// for (let i = 1; i <= 100; i += 2) {
//   urjwer *= i;
// }
// console.log(urjwer);

// for (let i = 1; i <= 10; i++) {
//   console.log(i + " - iin hurd");
//   for (let j = 0; j <= 10; j++) {
//     console.log(i + " *", j, "=", i * j);
//   }
// }

// let od = "";
// for (let i = 1; i <= 5; i++) {
//   for (let j = 5; j <= 5; j++) {
//     od += "*";
//   }
//   console.log(od);
// }

// let gatsuur = "";

// for (let i = 1; i <= 4; i++) {
//   let od = "";
//   for (let j = 1; j <= 4; j++) {
//     od += " ";
//   }
//   for (let a = 1; a <= i; a++) {
//     od += "*";
//   }
//   console.log(od);
// }

// let n = 4;
// for (let i = 1; i <= 4; i++) {
//   let a = "";
//   for (let j = 1; j <= 4; j++) {
//     a += " ";
//   }
//   if ((i === 2 || i === 3) && (j === 2 || j === 3)) {
//     a += " ";
//   } else {
//     a += "*";
//   }
//   console.log(n);
// }

// let sum = 0;
// for (let i = 1; i <= 100; i++) {
//   if (i % 4 === 0 && i % 16 != 0) {
//     sum++;
//   }
// }
// console.log(sum);

// let string = "hello world";
// console.log(string[1]);
// console.log(string[3]);
// console.log(string[5]);
// console.log(string.toUpperCase());
// console.log(string.toLowerCase());
// console.log(string.replace(string[3], "a"));

let n = 3;
for (let i = 1; i <= n; i++) {
  let od = "";
  for (let j = 1; j <= n - i; j++) {
    od += " ";
  }
  for (let k = 1; k <= i * 2 - 1; k++) {
    od += "*";
  }
  console.log(od);
}

for (let i = n - 1; i >= 1; i--) {
  let od = "";
  for (let j = 1; j <= n - i; j++) {
    od += " ";
  }
  for (let k = 1; k <= i * 2 - 1; k++) {
    od += "*";
  }
  console.log(od);
}
