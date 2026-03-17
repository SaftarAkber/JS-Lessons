//! 1-ci tapşırıq

// const prompt = require('prompt-sync')();

// let en = +prompt("Eni daxil edin:")
// let uzunluq = +prompt("Uzunlugu daxil edin:")

// let sahe = en * uzunluq

// console.log(sahe)

// //? 2-ci tapşırıq
// const prompt = require('prompt-sync')();

// let bired = +prompt("Birinci ededi daxil edin: ")
// let ikied = +prompt("Ikinci ededi daxil edin: ")
// let uced = +prompt("Ucuncu ededi daxil edin: ")

// if(bired > ikied && bired > uced){
//     console.log("1ci eden en boyukdur")
// }
// else if(ikied > bired && ikied > uced){
//     console.log("Ikinci eded en boyukdur")
// }
// else if(uced > bired && uced > ikied){
//     console.log("Ucuncu eded en boyukdur")
// }
// **********************daha cox sertle deqiqlesdirmek lazim
// else{
//     console("Sadece reqem daxil edin.")
// }


//! 3cu tapsiriq
const prompt = require('prompt-sync')();

let telebebali = +prompt("Balinizi daxil edin: ")

if(telebebali > 90 && telebebali <= 100){
    console.log("A almisiniz")
}
else if(telebebali <= 90 && telebebali > 80){
    console.log("B almisiniz")
}
else if(telebebali <= 80 && telebebali > 70){
    console.log("C almisiniz")
}else if(telebebali <= 70 && telebebali > 60){
    console.log("D almisiniz")
}
else if(telebebali <= 60 && telebebali > 50){
    console.log("E almisiniz")
}
else if(telebebali > 100 || Number.isNaN(telebebali)){
 console.log("Duzgun teqem daxil edin")
}
else{
    console.log("TƏBRİKLƏR kəsildiz")
}