//2. Comparação de Produtos
//Uma loja quer saber qual produto é mais caro.
//Crie duas variáveis:
//precoProduto1
//precoProduto2
//Mostre no console:
//"Produto 1 é mais caro"
//"Produto 2 é mais caro"
//Os dois produtos têm o mesmo preço"

const precoProduto1 = 1500;
const precoProduto2 = 2000;
if (precoProduto1 < precoProduto2) {
    console.log("Produto 1 é mais caro");
} else if (precoProduto2 > precoProduto1) {
    console.log("Produto 2 é mais caro");
} else {
    console.log("Os dois produtos têm o mesmo preço");
}
