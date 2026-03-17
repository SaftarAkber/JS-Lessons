//! 1----------İstifadəçi ad və soyad daxil etsin. Console-a “Salam, Ad Soyad” yazdırın.

// const prompt = require('prompt-sync')();
// let ad = prompt("Adınızı yazın: ")
// let soyad = prompt("Soyadinizi yazın: ")
// console.log(`Salam ${ad} ${soyad}`)

//! İstifadəçi bir ədəd daxil etsin. Ədəd 0-dırsa xüsusi mesaj çıxardın.

// const prompt = require('prompt-sync')();
// let eded = +prompt("Eded daxil edin: ")
// if(eded == 0){
//     console.log("Haminin axtardigi o eded")
// }
// else if(Number.isNaN(eded)){
//     console.log("Sadece reqem daxil edin")
// }
// else{
//     console.log("Reqem 0-dan ferqlidir")
// }

//! İstifadəçi 2 ədəd daxil etsin. Birincinin ikincinin neçə faizi olduğunu hesablayın.

// const prompt = require('prompt-sync')();
// let eded1 = +prompt("Birinci ededi daxil edin: ")
// let eded2 = +prompt("Ikinci ededi daxil edin: ")

// let faiz = (eded1 * 100) / eded2

// if(typeof(faiz) == Number.isNaN(faiz)){
// console.log(`Birinci edediniz yeni ${eded1} Ikinci ededinizin yeni ${eded2}-in/un ${faiz}%-i dir`)

// }
// else{
//     console.log("Duzgun Reqemler daxil edin.")
// }

//! İstifadəçi saniyə daxil etsin. Saat, dəqiqə və saniyə formatına çevirin.

// const prompt = require('prompt-sync')();
// let san = +prompt("Saniye daxil edin sizin ucun saata cevirek: ")
// let deqiqe = 0
// let saat = 0
// if(san>=60){
//     deqiqe = Math.floor(san / 60)
//     san = san - (deqiqe * 60)

//     if(deqiqe >= 60){
//         saat = Math.floor(deqiqe / 60)
//         deqiqe = deqiqe - (saat * 60)
//     }

//     console.log(`${String(saat).padStart(2, '0')}:${String(deqiqe).padStart(2, '0')}:${String(san).padStart(2, '0')}`)
// }

//! İstifadəçi məhsul qiyməti daxil etsin. 18% ƏDV əlavə edin.

// const prompt = require('prompt-sync')();
// let qiymet = +prompt("Mehsul qiymeti daxil edin: ")

// let edvli = 0

// edvli = edvli + (qiymet * 18 / 100)

// console.log(`${edvli} yeni qiymetiniz xeyirli ugurlu olsun`)

//! İstifadəçi radius daxil etsin. Dairənin uzunluğunu hesablayın. (2πr)

// const prompt = require('prompt-sync')();
// let radius = +prompt("Radius daxil edin: ")
// let p = 3.14
// let daireuzunluq = 1
// daireuzunluq = radius * 2 * p

// console.log(`Dairenin uzunlugu ${daireuzunluq}`)

//! İstifadəçi ədəd daxil etsin. Əgər 1 rəqəmlidirsə “Birrəqəmli” yazdırın.

// const prompt = require("prompt-sync")();

// let eded = +prompt("eded daxil edin: ");
// if (eded >= 10 || eded < 0) {
//   console.log("Eded birreqemli deyil");
// } else if (Number.isNaN(eded)) {
//   console.log("eded qeyd edin");
// } else {
//     console.log("eded birreqemlidir.")
// }




//! İstifadəçi iki tarix ili daxil etsin. Aralarındakı fərqi hesablayın.

// const prompt = require("prompt-sync")();

// let tarix1 = +prompt("1ci ili yazin: ")
// let tarix2 = +prompt("2ci ili yazin: ")

// let ferq = 0
// ferq 
// İstifadəçi ədəd daxil etsin. Son rəqəmini tapın.

// İstifadəçi 3 rəqəmli ədəd daxil etsin. Rəqəmlərin cəmini tapın.

// İstifadəçi boyu sm ilə daxil etsin. Metrlə göstərin.

// İstifadəçi pul məbləği daxil etsin. 50-dən böyükdürsə “Kifayətdir”.

// İstifadəçi iki ədəd daxil etsin. Qalıq (mod) tapın.



