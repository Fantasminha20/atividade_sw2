//3. Classificação de Temperatura
//Um sistema monitora a temperatura de uma máquina.
//Crie uma variável temperatura e classifique:
//"Temperatura baixa" se for menor que 15
//"Temperatura normal" se estiver entre 15 e 30
//"Temperatura alta" se for maior que 30

const temperatura = 28;
if (temperatura < 15) {
    console.log("Temperatura baixa");
} else if (temperatura >= 15 && temperatura <= 30) {
    console.log("Temperatura normal");
} else {
    console.log("Temperatura alta");
}
