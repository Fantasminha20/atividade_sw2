//1. criar um programa JavaScript que armazena uma lista (vetor/array) de nomes de frutas 
//e permite ao usuário buscar se uma fruta específica existe na lista.
const frutas = ["maçã", "banana", "laranja", "uva", "abacaxi", "manga", "pera", "melancia", "kiwi", "morango"];
const prompt = require('prompt-sync')();
const frutaBuscada = prompt("Digite o nome da fruta que deseja buscar: ");
if (frutas.includes(frutaBuscada)) {
    console.log(`${frutaBuscada} está na lista de frutas.`);
} else {
    console.log(`${frutaBuscada} não está na lista de frutas.`);
}


