//2. Desconto na Loja (OR ||)
//Um cliente ganha desconto se for VIP ou se comprar mais de R$ 100.
const VIP = false;
const valorCompra = 180;
if (VIP || valorCompra > 100) {
    console.log("Desconto aplicado!")
} else {
    console.log("Desconto não aplicado.")
}