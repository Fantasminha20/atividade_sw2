//5. executa uma função de callback para cada elemento de um array
const frutas = ["maçã", "banana", "laranja", "uva", "abacaxi", "manga", "pera", "melancia", "kiwi", "morango"];
frutas.forEach(function(fruta, index) {
    console.log(`${index + 1}: ${fruta} é uma fruta deliciosa`);
});

