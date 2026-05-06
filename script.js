let opção = 0
let produtos = []

while (op != 3) {

    op = prompt("1- Inserir\n2- Listar\n3- Sair")

    if (op == 1) {
        let p = prompt("Nome do produto:")
        produtos.push(p)
        alert("ok")
    }

    if (op == 2) {
        let txt = ""
        for (let i = 0; i < produtos.length; i++) {
            txt += produtos[i] + "\n"
        }

        if (txt == "") {
            alert("nada cadastrado")
        } else {
            alert(txt)
        }
    }

    if (op == 3) {
        alert("Sistema encerrado")
    }
}
