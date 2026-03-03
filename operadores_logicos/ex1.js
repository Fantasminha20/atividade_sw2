//1. Verificação de Idade (AND &&)
//Crie um programa que verifique se uma pessoa pode entrar em uma festa. 
// Ela precisa ter mais de 18 anos e possuir ingresso.

const idade = 16;
const ingresso = true;
if (idade > 18 && ingresso === true) {
    console.log("Bem-vindo à festa!")
} else {
    console.log("Desculpe, você não pode entrar na festa.")
}
