let numUm;
let mensagem = "";
numUm = Number(prompt("Insira um numero que apresentarei a tabuada do 1 e do 10"));
for (let i = 1; i < 11;i++){
mensagem = `${mensagem} ${i} ${numUm} = ${i * numUm}`;

alert(mensagem);
}

