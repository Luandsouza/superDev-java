function solicitarString(){
    let nome = prompt("Digite o seu nome");
    let sobrenome = prompt("Digite o seu sobrenome");

    let nomeSobrenome = nome + " " + sobrenome;
    alert("Nome Completo: " + nomeSobrenome);

}

function solicitarint(){
    let numeroCartao = parseInt(prompt("Digite o número do cartão"));
    let codigoSegurança = parseInt(prompt("Digite o código de segurança"));

    alert("Número: " + numeroCartao + "\nCVV: " + codigoSegurança);

}

function solicitarFloat(){
    debugger
    let saldoBancario = parseFloat(prompt("Digite o saldo Bancário"));
    const saque = parseFloat(prompt("Digite o valor do saque"));

    saldoBancario = saldoBancario - saque;

    alert("Saque realziado: " + saque + "\nSaldo atual: " + saldoBancario);

}

function solicitarBoolean(){
    let vencido = confirm("Produto vencido?");

    alert("Produto vencido: " + vencido)

}

function paciente(){
    let nome = prompt("Digite nome do paciente");
    const idade = parseInt(prompt("Digite a idade"));
    const peso = parseFloat(prompt("Digite o peso"));
    const possuiPlanoSaude = confirm("Possuí plano de saúde?");
    const cpf = prompt("Digite o CPF");

    let planoSaude = "";
    // de possuiPlanoSaude for igual a verdadeiro
    if (possuiPlanoSaude === true) {
        planoSaude = prompt("Digite o nome domplano de saúde");
    }

    const tipoSanguineo = prompt("Digite o tipo Sanguineo");
    const altura = parseFloat(prompt("Digite a altura"));

    const urgencia = prompt("Escolha o nivel de Urgência [Migué, Atestado, Dorzinha, Dengue, Dor Extrema]");

     let tempoEspera = 0;
     if (urgencia === "Migué") {
        tempoEspera = 180;
     } else if (urgencia === "Atestado") {
        tempoEspera = 150;
    } else if (urgencia === "Dorzinha") {
        tempoEspera = 120;
    } else if (urgencia === "Dengue") {
        tempoEspera = 60;
    } else if (urgencia === "Dor Extrema") {
        tempoEspera = 30;
    } else{
        alert("Nivel de Urgência inexistente");
        return;
    }

    alert(
        " Dados do Paciente\n\n" + 
        "Nome: " + nome + "\n" + 
        "Idade: " + idade + " anos\n" + 
        "Peso: " + peso + " kg\n" + 
        "CPF: " + cpf + "\n" + 
        "Possui plano de Saúde: " + (possuiPlanoSaude ? "Sim" : "Não") + "\n" + 
        (possuiPlanoSaude ? "Plano de Saúde: " + planoSaude + "\n" : "") + 
        "Tipo sanguíneo: " + tipoSanguineo + "\n" + 
        "Altura: " + altura + "\n" + 
        "Nível de urgência: " + urgencia + "\n" +
        "Tempo de espera: " + tempoEspera + "minutos"
    );
        

}



