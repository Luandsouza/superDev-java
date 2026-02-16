//49. Criar uma função exercicio49()
//- Cadastrar quantos alunos desejar
//- Para cada aluno solicitar:
  //  - Nome
    //- Idade
    //- Peso
    //- Altura
//- Calcular o IMC de cada aluno
//- Contar quantos alunos estão Abaixo do peso, Peso normal e Acima do peso
//- Descobrir qual aluno tem o maior IMC
//- Descobrir qual aluno tem o menor IMC
//- Calcular a média das idades
//- Apresentar um resumo geral dos alunos

function exercicio49() {
    let alunos = [];
    let continuar = true;

    let abaixoPeso = 0;
    let pesoNormal = 0;
    let acimaPeso = 0;

    let somaIdades = 0;

    let maiorIMC = null;
    let menorIMC = null;

    while (continuar) {
        let nome = prompt("Digite o nome do aluno:");
        let idade = Number(prompt("Digite a idade do aluno:"));
        let peso = Number(prompt("Digite o peso do aluno (kg):"));
        let altura = Number(prompt("Digite a altura do aluno (m):"));

        let imc = peso / (altura * altura);

        // Classificação do IMC
        let classificacao = "";
        if (imc < 18.5) {
            classificacao = "Abaixo do peso";
            abaixoPeso++;
        } else if (imc < 25) {
            classificacao = "Peso normal";
            pesoNormal++;
        } else {
            classificacao = "Acima do peso";
            acimaPeso++;
        }

        let aluno = {
            nome,
            idade,
            peso,
            altura,
            imc,
            classificacao
        };

        alunos.push(aluno);

        somaIdades += idade;

        // Maior IMC
        if (maiorIMC === null || imc > maiorIMC.imc) {
            maiorIMC = aluno;
        }

        // Menor IMC
        if (menorIMC === null || imc < menorIMC.imc) {
            menorIMC = aluno;
        }

        continuar = confirm("Deseja cadastrar outro aluno?");
    }

    let mediaIdades = somaIdades / alunos.length;

    // Resumo geral
    let resumo = "RESUMO GERAL DOS ALUNOS\n\n";

    alunos.forEach((a, index) => {
        resumo += `Aluno ${index + 1}\n`;
        resumo += `Nome: ${a.nome}\n`;
        resumo += `Idade: ${a.idade}\n`;
        resumo += `IMC: ${a.imc.toFixed(2)}\n`;
        resumo += `Classificação: ${a.classificacao}\n\n`;
    });

    resumo += "ESTATÍSTICAS\n";
    resumo += `Abaixo do peso: ${abaixoPeso}\n`;
    resumo += `Peso normal: ${pesoNormal}\n`;
    resumo += `Acima do peso: ${acimaPeso}\n\n`;

    resumo += `Aluno com MAIOR IMC: ${maiorIMC.nome} (${maiorIMC.imc.toFixed(2)})\n`;
    resumo += `Aluno com MENOR IMC: ${menorIMC.nome} (${menorIMC.imc.toFixed(2)})\n\n`;

    resumo += `Média das idades: ${mediaIdades.toFixed(1)} anos`;

    alert(resumo);
    console.log(resumo);
}


alert(
    "RESUMO GERAL\n\n" +
    "Abaixo do peso: " + abaixoPeso + "\n" +
    "Peso normal: " + pesoNormal + "\n" +
    "Acima do peso: " + acimaPeso + "\n\n" +
    "Maior IMC: " + maiorIMC.nome + " (" + maiorIMC.imc.toFixed(2) + ")\n" +
    "Menor IMC: " + menorIMC.nome + " (" + menorIMC.imc.toFixed(2) + ")\n\n" +
    "Média das idades: " + mediaIdades.toFixed(1) + " anos"
);
