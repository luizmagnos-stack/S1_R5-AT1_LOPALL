let opcao
let listar
let sair
let produtoslistados

while(opcao !=3){

    opcao = Number (prompt("1-Inserir produto | 2-listar produto | 3- sair"));

if (opcao == 3){ 

    
    alert("Sistema encerrado");
}else {

    if(opcao==1){

       produtoslistados =  prompt("Insira o produto q voce deseja inserir");

    }else{
 listar=`${listar} ${produtoslistados}`;


    }

}

}