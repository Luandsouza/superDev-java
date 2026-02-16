function exemploJogos() {
    let jogos = [];

    //for(let i = 0; i < 5; i = i + 1){
    for (let i = 0; i < 5; i = i + 1) {
        let nomeJogo = prompt("Digite o nome do jogo");

        jogos.push(nomeJogo)
    }

    //Apresentar os jogos
    let textoParaApresentar = "";
    for (let i = 0; i < 5; i = i + 1) {
        let nomeJogo = jogos[i];
        textoParaApresentar = textoParaApresentar + nomeJogo + "\n";
    }

    alert("Jogos: " + textoParaApresentar)

}


function calculadora() {
    let numeros = [];

    //Solicitar os números
    for (let i = 0; i < 4; i += 1) {
        let numero = parseInt(prompt("Digite o número"));

        //armazenar no valor
        numeros.push(numero);
    }

    //Somar os números
    //let somaManual = numeros[0] + numeros[1] + numeros[2] + numeros[3];
    //alert("Soma manual: " + somaManual);

    let soma = 0;
    for (let i = 0; i < 4; i += 1) {
        let numero = numeros[i];
        soma = soma + numero;
    }

    alert("Soma: " + soma);
}

function calcularFolhasPagamento() {
    let colaboradores = [];
    let horasTrabalhadas = [];
    let valoresPorHora = [];
    let descontos = [];
    let auxilios = [];

    let quantidadeColaboradores = parseInt(
        prompt("Digite aquantidade de colaborades que deseja gerar as folhas de pagamento"))

    for (let i = 0; i < quantidadeColaboradores; i += 1) {
        let nomeColaboradores = prompt("Digite o nome do colaborador");
        let quantidadeHorasTrabalhadas = parseInt(prompt("Digite a quantidade de horas trabalhadas"));
        let valorPagoPorHora = parseInt(prompt("Digite o valor pago por hora"));

        let temDescontos = confirm("Tem descontos?");
        let valorDescontos = 0;
        if (temDescontos === true) {
            valorDescontos = parseFloat(prompt("Digite o valor do desconto"));
        }

        let temAuxilios = confirm("Tem auxílios?");
        let valorauxilios = 0;
        if (temAuxilios === true) {
            valorauxilios = parseFloat(prompt("Digite o valor do auxílio"));
        }

        colaboradores.push(nomeColaboradores);
        horasTrabalhadas.push(quantidadeHorasTrabalhadas);
        valoresPorHora.push(valorPagoPorHora);
        descontos.push(valorDescontos);
        auxilios.push(valorauxilios);
    }

    for (let i = 0; i < quantidadeColaboradores; i += 1) {
        const quantidadeHorasTrabalhadas = horasTrabalhadas[i];
        const valorPagoPorHora = valoresPorHora[i];

        let salariBruto = quantidadeHorasTrabalhadas * valorPagoPorHora;
        salariBruto.push(salariBruto);
    }

    for (let i = 0; i < quantidadeColaboradores; i += 1) {

        let salarioLiquido = salariBruto[i] - descontos[i] + auxilios[i];
        salarioLiquido.push(salarioLiquido);
    }

    for (let i = 0; i < quantidadeColaboradores; i += 1) {
        const nome = colaboradores[i];
        const horas = horasTrabalhadas[i];
        const valorHora = valoresPorHora[i];
        const bruto = salariBruto[i];
        const desconto = descontos[i];
        const auxilio = auxilios[i];
        const liquido = salarioLiquido[i];
    }

    alert(
        "🧾 Folha de Pagamento\n" +
        "━━━━━━━━━━━━━━━━━━━━\n" +
        "👤 Colaborador: " + nome + "\n" +
        "⏱️ Horas trabalhadas: " + horas + "\n" +
        "💰 Valor por hora: R$ " + valorHora.toFixed(2) + "\n" +
        "🟢 Salário bruto: R$ " + bruto.toFixed(2) + "\n" +
        "🔻 Descontos: R$ " + desconto.toFixed(2) + "\n" +
        "🎁 Auxílios: R$ " + auxilio.toFixed(2) + "\n" +
        "━━━━━━━━━━━━━━━━━━━━\n" +
        "✅ Salário líquido: R$ " + liquido.toFixed(2) + " 💵"
    );
}


function exemploCotTintas() {
    let tintas = [];

    // Solicitando o nome de 5 tintas
    for (let i = 0; i < 5; i = i + 1) {
        // Solicitando o nome da tinta
        let nomeTinta = prompt("Digite o nome da tinta");
        // Adicionando (salvando) o nome da tinta no vetor
        tintas.push(nomeTinta);
    }

    let texto = "";
    for (let i = 0; i < 5; i = i + 1) {
        // texto = texto + tintas[i];
        texto += tintas[i] + "\n";
    }
    alert("Tintas:\n" + texto);
}


function alunos() {
    let alunos = [];

    for (let i = 0; i < 13; i = i + 1) {
        let nomeAluno = prompt("Digite o nome do aluno");
        // if(nomeAluno === "Lorenzo"){
        // continue;
        //}

        alunos.push(nomeAluno);
    }

    alert("Qtd de Alunos: " + alunos.length);

    let resultado = "";

    for (let i = 0; i < 13; i = + 1) {
        resultado += alunos[i] + "\n";
    }
    alert(resultado);

    //let menorNome = alunos[0];
    let menorNomeAluno = "vfgsfvfgdsfdsfgsdfgdsfgdsfgdsfgsdfg";
    //Percorrer a lista
    for (let i = 0; i < 13; i = + 1) {
        //Pegar o nome do Aluno
        let nomeAlunoPercorrido = alunos[i];
        // Verificar se o tamanho do nome do aluno é menor que o tamanho do menor nome de aluno
        if (nomeAlunoPercorrido.length < menorNomeAluno.length) {
            // Caso sim: Atualizar o menorNomeAluno com o nome do aluno
            menorNomeAluno = nomeAlunoPercorrido;
        }
    }

    alert("Aluno com menor nome de aluno: " + menorNomeAluno);
}




function exercicio01() {
    let smartphone = [];
    let quantidadeEstoque = [];
    let statusEstoque = [];
    let preco = [];
    for (let i = 0; i < 2; i = i + 1) {
        let nomeSmartphone = prompt("Digite o nome do Smartphone" + " " + (i + 1));
        let estoque = prompt("Digite quantidade" + " " + nomeSmartphone)
        let precoUnitario = parseInt(prompt("Digite o valor unitario" + " " + nomeSmartphone + " " + estoque))
        smartphone.push(nomeSmartphone);
        quantidadeEstoque.push(estoque);
        preco.push(precoUnitario);

        let status = "";
        if (estoque <= 1) {
            status = "Urgente";
        } else if (estoque <= 4) {
            status = "Preocupante";
        } else if (estoque <= 7) {
            status = "Estável";
        } else {
            status = "Elevado";
        }

        statusEstoque.push(status)


    }

    let resultado = "";

    for (let i = 0; i < 2; i = i + 1) {
        resultado += "Smartphone: " + smartphone[i] + "\n" +
            "Quantidade em estoque: " + quantidadeEstoque[i] + " " + statusEstoque[i] + "\n" +
            "Preço: " + preco[i] + "\n" + "\n";
    }

    alert(resultado)

    let menorEstoque = "dfgdgdfgdfgdg";
    for (let i = 0; i < 2; i = i + 1) {
        let quantideMenor = quantidadeEstoque[i];
        if (quantideMenor.length < menorEstoque.length) {
            menorEstoque = quantideMenor;
        }
    }

    alert("Menor quantidade de estoque: " + menorEstoque)


    let maiorEstoque = ""

    for (let i = 0; i < 2; i = i + 1) {
        let quantidadeMAior = smartphone[i];
        if (quantidadeMAior.length > maiorEstoque.length) {
            maiorEstoque = quantidadeMAior;
        }



    }
    alert("Smartphone com maior estoque: " + maiorEstoque);


}


function exercicio02() {
    let produtos = [];
    let resultado = "";
    let categoria = [];
    let preco = [];
    for (let i = 0; i < 5; i = i + 1) {
        let nomeProduto = prompt("Digite o nome do produto" + " " + (i + 1) + ":");
        let nomeCategoria = prompt("Digite a categoria do produto" + " " + nomeProduto)
        let valorProduto = parseInt(prompt("Digite o valor do produto" + " " + nomeProduto + " " + nomeCategoria))
        produtos.push(nomeProduto);
        categoria.push(nomeCategoria)
        preco.push(valorProduto)


        resultado += "Produto: " + nomeProduto + " " + "|" + " " + "Categoria: " + nomecategoria + "\n";



    }

    alert(resultado)


    let classificacao = [];
    for (let i = 0; i < 5; i = i + 1){
        if (valorProduto <= 20) {
            

        }
    }

}


//  let smartphone = [];
//     let quantidadeEstoque = [];
//     let statusEstoque = [];
//     let preco = [];
//     for (let i = 0; i < 2; i = i + 1) {
//         let nomeSmartphone = prompt("Digite o nome do Smartphone" + " " + (i + 1));
//         let estoque = prompt("Digite quantidade" + " " + nomeSmartphone)
//         let precoUnitario = parseInt(prompt( "Digite o valor unitario" + " " + nomeSmartphone + " " + estoque))
//         smartphone.push(nomeSmartphone);
//         quantidadeEstoque.push(estoque);
//         preco.push(precoUnitario);

//         let status = "";
//         if (estoque <= 1) {
//             status = "Urgente";
//         } else if (estoque <= 4) {
//             status = "Preocupante";
//         } else if (estoque <= 7) {
//             status = "Estável";
//         } else {
//             status = "Elevado";
//         }

//         statusEstoque.push(status)


//     }

//     let resultado = "";

//     for (let i = 0; i < 2; i = i + 1) {
//         resultado += "Smartphone: " + smartphone[i] + "\n" +
//         "Quantidade em estoque: " + quantidadeEstoque[i] + " " + statusEstoque[i] + "\n" +
//         "Preço: " + preco [i] + "\n" + "\n";
//     }

//     alert(resultado)