function converterParaMaiusculo() {
    let texto = "Abacate";
    let textoMaiusculo = texto.toUpperCase();

    alert(`Texto original: ${texto}\nTexto maiúsculo: ${textoMaiusculo}`);

}

function converterParaMinusculo() {
    let texto = "Abacate";
    let textoMinusculo = texto.toLowerCase();

    alert(`Texto original: ${texto}\nTexto minúsculo: ${textoMinusculo}`);

}

function removerEspacosComeco() {
    let texto = " um frase bem legal"
    let textoSemEspacoComeco = texto.trimStart();

    alert(`Texto original: '${texto}'
        Texto sem espaço no começo:'${textoSemEspacoComeco}'`);
}

function removerEspacosFinal() {
    let texto = " um frase bem legal"
    let textoSemEspacoFinal = texto.trimEnd();

    alert(`Texto original: '${texto}'
        Texto sem espaço no final:'${textoSemEspacoFinal}'`);
}

function removerEspacosComecoFinal() {
    let texto = " um frase bem legal"
    //let textoSemEspacoComecoFinal= texto.trimStart().trimeEnd();
    let textoSemEspacoComecoFinal = texto.trim();

    alert(`Texto original: '${texto}'
        Texto sem espaço no final:'${textoSemEspacoComecoFinal}'`);
}

function substituir() {
    let texto = "Lorezzo faltou";
    let novoTexto = texto.replace("Lorezzo", "Lorenzo");

    alert(`Texto original: '${texto}'
        Texto substituído: '${novoTexto}'`)
}

function substituirCaminho() {
    let valorString = "R$ 1.932.183,94";

    let valorStringNovo = valorString.replace("R$", "").replaceAll(".", "").replace(",", ".");

    let valor = parseFloat(valorStringNovo);

    alert("Valor convertido: " + valor + "\nValor dobrado: " + valor * 2)
}

function substring() {
    //31/01/2026
    //dia
    //mes
    //ano
    //          0123456789
    let data = "31/01/2026"
    let dia = data.substring(0, 2);
    let mes = data.substring(3, 5);
    let ano = data.substring(6, 10);
    //Apresentar assim
    //Blumenau, <dia> de <mês> de <ano>
    alert(`Blumenau, ${dia} de ${mes} de ${ano}`);
}

function substringHorario() {
    //                         01234567
    // let horarioAmericano = "08:30 pm";
    let horarioAmericano = prompt("Digite o horário no formato Americano");

    let hora = parseInt(horarioAmericano.substring(0, 2)); // 08
    let minuto = horarioAmericano.substring(3, 5); // 30
    let periodo = horarioAmericano.substring(6, 8); // pm

    let horaBrasil = 0;

    if (periodo === "am") {
        horaBrasil = hora;
    } else {
        //Pós almoço
        horaBrasil = hora + 12;

    }

    let horarioBrasil = `${horaBrasil}:${minuto}`
    alert(`Horário USA: ${horarioAmericano}
        Horário Brasil: ${horarioBrasil}`);
}

function exemploLength() {
    let texto = "Vingadores Guerra infinita";
    let quantidadeCaracteres = texto.length;

    alert(`Texto: ${texto}
        Quantidade de caracteres: ${quantidadeCaracteres}`);
}

function comecaCom() {
    let nomeEmpresa = "Blusoft";

    let empresaBlumenau = false;
    if (nomeEmpresa.toLowerCase().startsWith("blu") === true) {
        empresaBlumenau = true;
    }

    alert(`Empresa de Blumenau: ${empresaBlumenau}
        Nome da empresa:${nomeEmpresa}`);
}

function terminaCom() {
    let nomeCompleto = "Ana da Silva Souza";

    if (nomeCompleto.toUpperCase().endsWith("SILVA") || nomeCompleto.toUpperCase().endsWith("SOUZA")) {
        alert("Sobrenome comum")
    } else {
        alert("Não é um sobrenome comum")
    }
}

function contem() {
    let refeicao = "Purê de feijão com frango";

    if (refeicao.toLowerCase().includes("feijão") || refeicao.toLowerCase().includes("feijão")) {

        alert("Tipicamente do Brasil");
    } else {
        alert("Outra comida");
    }

}
function indiceDoCaracter() {
    let hora = "23:49";
    // Retornar o indice do caracteres encontrado, caso não encontrar retornar -1
    let indiceDoisPontos = hora.indexOf("49");
    alert(`Hora: ${hora}`);
}


function quebrarString() {
    let data = "31/01/2026";
    let partes = data.split("/"); // => ["31", "01", "2026"]
    let dia = partes[0];
    let mes = partes[1];
    let ano = partes[2];
    // Apresentar assim
    // Blumenau, <dia> de <mês> de <ano>
    alert(`Blumenau, ${dia} de ${mes} de ${ano}`);
}


function quebrarStringDataHora() {
    let dataHora = "31/01/2026 23:49:10";
    let parteDataHora = dataHora.split(" "); // => ["31/01/2026", "23:49:10"]
    let partesData = parteDataHora[0].split("/"); // "31/10/2026" => ["31", "01", "2026"]
    let partesHora = parteDataHora[1].split(":"); // "23:49:10" => ["23", "49", "10"]
    let dia = partesData[0]; //31
    let mes = partesData[1]; //01
    let ano = partesData[2]; //2026

    let hora = partesHora[0]; //23
    let minuto = partesHora[1]; //49
    let segundo = partesHora[2]; //10
    // Apresentar assim
    // Blumenau, <dia> de <mês> de <ano>
    alert(`Blumenau, ${dia} de ${mes} de ${ano}
        Hora: ${hora} Minuto: ${minuto} Segundo: ${segundo}`);
}


function padStart() {
    //Apresentar sempre 15 caracteres
    let numeroCartao = "5230 9713 6338 5801";
    let ultimosNumeros = numeroCartao.substring(15, 19);
    alert (ultimosNumeros.padStart(16, "*"));
}

function padEnd() {
    // CSV Separando por caracteres
    // Matheus;25;5930.24
    //CSV Separando por largura fixa
    //Nome 30 caracteres Idade 3 Salario 10
    // Matheus                       25 5930.24
    //Ana ds Silva Souza             74 25419.37
    let nome = "Matheus";
    let idade = 25;
    let salario = 5930.24;

    let liha = nome.padEnd(30, " ") + idade.toString().padEnd(3, " ") + salario.toString().padEnd(10," ");
    alert(`Linha do CSV: '${linha}'`)
} 

function jogoPalavras() {
    let palavras = ["Roblox", "Free Fire", "Gta"];
    let nomeJogador = prompt("Digite o seu nome");
    let quantidadeTentativas = 10;
    if(nomeJogador.toLowerCase().includes("lorenzo")){
        quantidadeTentativas= 3;
    }
    while(quantidadeTentativas >= 0){
        let nomeJogo = prompt("Tente adivinhar o nome dos 3 jogos");
        //Verificar se o nome que o usuário digitou está dentro da lista
        if(palavras.includes(nomeJogo)){
            // Dar mais 3 tentativas a cada acerto
            quantidadeTentativas += 3;
            //Como descobrir a posição
            let indiceJogo = palavras.indexOf(nomeJogo);
            //Remover a lista o jogo queacertou
            palavras.splice(indiceJogo, 1);
            console.log(palavras);
            alert(`Acertou ${nomeJogo}`);
            if(palavras.length === 0){
                alert("Ganhou o Jogo");
                break;
            }
        }else{
            //Decrementar em 1
            quantidadeTentativas -= 1;
            alert(`Errou\nVocê tem ${quantidadeTentativas} tentativas restantes`);
        }
        console.log("Quantidade de tentativas: " + quantidadeTentativas + "\npalavras: " + palavras);
        if(quantidadeTentativas <= 0){
            alert("Perdeu o Jogo");
            break;
        }
    }
}
