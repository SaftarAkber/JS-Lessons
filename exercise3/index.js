//! 1ci
// let hasil = 1;

// for (let i = 0; i < 100; i++) {
//     if(i % 2 != 0){
//         hasil = hasil * i
//     }
// }
// console.log(hasil)

//! 2ci
// for(let i = 100; i<1000; i++){
//     if(i % 10 == 0){
//         console.log(i)
//     }
// }

//! 3cu
// const prompt = require("prompt-sync")();

// let birincieded = +prompt("Eded daxil edin: ")
// let ikincieded = +prompt("Eded daxil edin: ")

// if(birincieded < ikincieded){
//     for(let i = birincieded; i <= ikincieded; i++){
//         console.log(i)
//     }
// }
// else{
//     console.log("birinci eded ikinciden boyuk olmasin")
// }

//! 4cu

// const prompt = require("prompt-sync")();
// let eded = Math.floor(Math.random() * 100) + 1;
// let texminededi
// let count = 1
// while (texminededi !== eded) {
//   texminededi = +prompt("Reqem daxil edin: ");

//   if (texminededi > eded) {
//     console.log("Asagi reqem texmin edin");
//   } else if (texminededi < eded) {
//     console.log("Yuxari reqem texmin edin");
//     count++
//   } else if (texminededi == eded) {
//     console.log(`${count} Reqemi tapdiniz reqem ${eded}`);
//     count++
//     break;
//   } else {
//     console.log("Reqem daxil edin");
//   }
// }


// //! 5ci

// const prompt = require("prompt-sync")();

// let reqem = +prompt("Say daxil edin: ")

// for (let i = 2; i <= reqem; i++) {
//     let sadereqemler = true;
//     for (let j = 2; j < i; j++) {
//         if (i % j === 0) {
//             sadereqemler = false;
//             break;
//         }
//     }
//     if (sadereqemler) {
//         console.log(i);
//     }
// }




//! 6ci
