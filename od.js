// let od = "";
// for (let i = 1; i <= 5; i++) {
//   od = "";
//   for (let j = 1; j <= 5; j++) {
//     od += " * ";
//   }
//   console.log(od);
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//   od = "";
//   for (let j = 1; j <= n; j++) {
//     if (j == 3) {
//       od += " - ";
//     } else {
//       od += " * ";
//     }
//   }
//   console.log(od);
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//   od = "";
//   for (let j = 1; j <= n; j++) {
//     if (j == 2 || j == 4) {
//       od += " + ";
//     } else if (j == 3) {
//       od += " - ";
//     } else {
//       od += " * ";
//     }
//   }
//   console.log(od);
// }
let text = "Javascript";
console.log(text.length);
let texta = "Hello";
console.log(texta[0], texta[texta.length - 1]);
let textb = "hello world";
console.log(textb.toUpperCase(textb));
let textq = "banana";
console.log(textq.includes("a"));
let textw = "Hello";
let q = "";
for (let i = textw.length - 1; i >= 0; i--) {
  q += textw[i];
}
console.log(q);
let ner = "shine";
let result = ner[0].toUpperCase() + ner.slice(1).toLowerCase();
console.log(result);
let a = "hELLO";
let b = a[0].toUpperCase() + a.slice(1).toLowerCase();
console.log(b);
