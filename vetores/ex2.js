//2. Crie uma função que receba um array de números e retorne a soma total deles.
const numeros = [150, 250, 350, 450, 550, 650, 750, 850, 950];
function soma(array) {
    let soma = 0;
    for (let i = 0; i < array.length; i++) {
        soma += array[i];
    }
    return soma;
}
console.log("A soma total dos numeros é: " + soma(numeros));