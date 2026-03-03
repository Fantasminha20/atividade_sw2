//Sistema de Bloqueio de Usuário
//Uma plataforma possui um usuário bloqueado chamado "banido".
//Crie uma variável:
//let usuarioDigitado
//O sistema deve:
//Mostrar "Acesso permitido" se o usuário digitado for diferente de "banido"
//Mostrar "Usuário bloqueado" se for igual a "banido"

let usuarioDigitado = "admin";
if (usuarioDigitado != "banido") {
    console.log("Acesso permitido");
} else {
    console.log("Usuário bloqueado");
}