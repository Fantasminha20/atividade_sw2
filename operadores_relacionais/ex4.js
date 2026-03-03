//4. Sistema de Notas Escolar
//Uma escola possui as seguintes regras:
//Nota maior ou igual a 7 → "Aprovado"
//Nota maior ou igual a 5 e menor que 7 → "Recuperação"
//Nota menor que 5 → "Reprovado"
//Crie uma variável nota e implemente esse sistema.

const nota = 6.5;
if (nota >= 7) {
    console.log("Aprovado");
} else if (nota >= 5 && nota < 7) {
    console.log("Recuperação");
} else {
    console.log("Reprovado");
}
