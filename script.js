'use strict';

let temRegistroGeral = false;
let pessoaCadastrada = true;

if (pessoaCadastrada) temRegistroGeral = true;
if (temRegistroGeral) console.log('Usuário cadastrado');

// funções
function mensagem() {
    console.log('Meu nome é Yan');
}

// calling / running / invoking sem retornar nenhum valor
mensagem();
mensagem();
mensagem();

function processadorFruta(laranjas, uvas) {
    const suco = `Suco com ${laranjas} laranjas e ${uvas} uvas.`;
    return suco;
}

const sucoLaranja = processadorFruta(5, 0);// registra e armazena
console.log(sucoLaranja);// processa com armazenamento
console.log(processadorFruta(5, 0));// registra sem armazenar
// processa sem armazeamento ^^^^^^^^
// 'console.log' é uma built-in function (função pré-definida)
// '(5, 0)' são os argumentos passados aos parâmetros da função

const num = Number('23');