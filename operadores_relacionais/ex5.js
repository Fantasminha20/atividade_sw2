//5. Verificação de Login
//Um sistema simples possui:
//let usuarioCorreto = "admin";
//let senhaCorreta = "1234";
//Crie duas variáveis:
//usuarioDigitado
//senhaDigitada
//O sistema deve:
//Mostrar "Login realizado com sucesso" se usuário e senha forem iguais aos corretos.
//Caso contrário, mostrar "Usuário ou senha incorretos".
//(Use apenas == e !=)

let usuarioCorreto = "admin";
let senhaCorreta = "1234";
let usuarioDigitado = "admin";
let senhaDigitada = "1234";
if (usuarioDigitado == usuarioCorreto && senhaDigitada == senhaCorreta) {
    console.log("Login realizado com sucesso");
} else {
    console.log("Usuário ou senha incorretos");
}
