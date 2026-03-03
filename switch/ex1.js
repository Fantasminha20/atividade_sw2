//Escreva um código que retorne a quantidade de pontos que seu time fez de acordo com o resultado
//  do jogo. Isto é, se o seu time venceu ele recebe 3 pontos, se ele empatou ele recebe 1 ponto 
// e se ele perdeu não recebe nada.

const resultado = "derrota";
switch (resultado) {
    case "vitória":
        console.log("Seu time fez 3 pontos");
        break;
    case "empate":
        console.log("Seu time fez 1 ponto");
        break;
    case "derrota":
        console.log("Seu time fez 0 pontos");
        break;
    default:
        console.log("Resultado inválido");
}