/* Objetivo

Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo: */

// Se XP for menor do que 1.000 = Ferro
// Se XP for entre 1.001 e 2.000 = Bronze
// Se XP for entre 2.001 e 5.000 = Prata
// Se XP for entre 5.001 e 7.000 = Ouro
// Se XP for entre 7.001 e 8.000 = Platina
// Se XP for entre 8.001 e 9.000 = Ascendente
// Se XP for entre 9.001 e 10.000= Imortal
// Se XP for maior ou igual a 10.001 = Radiante

/* Saída
Ao final deve se exibir uma mensagem: */

let nome = 'Joao';
let exp = [500, 999, 1999, 2000, 4999, 5000, 6999, 7000, 7999, 8000, 8999, 9000, 9999, 10000, 10001, 10999];
let nivel;

for (let i = 0; i < exp.length; i++) {
    if (exp[i] < 1000) {
        nivel = 'Ferro';
    } else if (exp[i] <= 2000 ) {
        nivel = 'Bronze';
    } else if (exp[i] <= 5000) {
        nivel = 'Prata';
    } else if (exp[i] <= 7000) {
        nivel = 'Ouro';
    } else if (exp[i] <= 8000) {
        nivel = 'Platina';
    } else if (exp[i] <= 9000) {
        nivel = 'Ascendente';
    } else if (exp[i] <= 10000) {
        nivel = 'Imortal';
    } else {
        nivel = 'Radiante';
    }

    console.log(`O Herói de nome ${nome} está no nível de ${nivel}`);
}

