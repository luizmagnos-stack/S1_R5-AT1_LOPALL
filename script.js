let soma =0;
let quantidade =0;
let entrada
do {
entrada =  Number(prompt("Escreva um numero:"));
if(isNaN(entrada)) {
    alert("Número invalido")
} else if (entrada != 0) {
    soma = soma + entrada;
    quantidade += 1;
}} while (entrada!== 0);
let media = soma / quantidade;
alert(`resultado dos numeros digitados: ${soma}; soma dos numeros: ${quantidade}; media dos numeros: ${media}`);
