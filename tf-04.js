console.log("=== Uso básico de funções ===");
function saudacao(nome) {
    return `Olá, ${nome}!`;
}
console.log(saudacao("Maria"));

console.log("\n=== Função como valor em constante ===");
const soma = function(a, b) {
    return a + b;
};
console.log("Soma:", soma(2, 3));

console.log("\n=== Função em objeto como método ===");
const pessoa = {
    nome: "João",
    falar: function() {
        return `Meu nome é ${this.nome}`;
    }
};
console.log(pessoa.falar());

console.log("\n=== Exemplo de callback ===");
function executarOperacao(a, b, operacao) {
    return operacao(a, b);
}

const multiplicar = (x, y) => x * y;

console.log("Multiplicação:", executarOperacao(4, 5, multiplicar));