let nome = prompt("Nome:");
let renda = Number(prompt("Renda mensal:"));
while (isNaN(renda)) {
    renda = Number(prompt("Erro!"));
}

let qtd = Number(prompt("Quantidade de despesas (1-5):"));
while (isNaN(qtd)) {
    qtd = Number(prompt("Erro!"));
}
if (qtd < 1) qtd = 1;
if (qtd > 5) qtd = 5;
let totalDespesas = 0;
for (let i = 1; i <= qtd; i++) {
    let valor = Number(prompt("Valor da despesa " + i + ":"));
    while (isNaN(valor)) {
        valor = Number(prompt("Erro!"));
    }
    totalDespesas += valor;
}
let sobra = renda - totalDespesas;
let msg = "";
if (totalDespesas > renda) {
    msg = "Atenção: você gastou mais do que ganhou.";
} else if (sobra >= renda * 0.3) {
    msg = "Ótimo: bom.";
} else {
    msg = "Ok: dá para melhorar.";
}
alert("Nome: " + nome + "\nRenda: " + renda.toFixed(2) + "\nTotal: " + totalDespesas.toFixed(2) + "\nSobra: " + sobra.toFixed(2) + "\nStatus: " + msg);

console.log("Nome: " + nome);
console.log("Renda: " + renda.toFixed(2));
console.log("Total: " + totalDespesas.toFixed(2));
console.log("Sobra: " + sobra.toFixed(2));
console.log("Status: " + msg);