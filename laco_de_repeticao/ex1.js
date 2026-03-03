//1. Crie um programa que calcule a soma de números pares entre 1 e 20.
let soma = 0;
let numero = 1;
while (numero <= 20) {
    if (numero % 2 === 0) {
        soma += numero;
    }

    numero++;
}
    console.log("A soma dos numeros pares entre 1 e 20 é: " + soma);


    