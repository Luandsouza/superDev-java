function exemploVariaveisTexto() {
    const produto1 = "Xbox";
    const produto2 = "Gameplay Color";


    // Concatenando a variavel produto1 com espaço e depois com produto2
    const produtos = produto1 + " " + produto2;

    alert("Produto: " + produtos);
}

function exemploVariaveisInteiro() {
    const numero1 = 18;
    const numero2 = 147;

    // const soma = 18 + 147; => 165
    // + da linha abaixo ele está fazendo uma soma
    const soma = numero1 + numero2;

    // + da linha abaixo ele está fazendo uma concatenação
    alert("Soma: " + soma);
}

function exemploVariaveisFloat() {
    const quantidadeHoras = 10;
    const valorHora = 2.31;

    const salarioBruto = quantidadeHoras * valorHora;

    alert("Salário bruto: " + salarioBruto);
}

function exemploVariaveisBoolean() {

    // let: permite reatribuir o valor da variável depois de criada.
    // const: não permite reatribuir o valor, apenas a leitura (o vínculo é constante).
    let lorenzoFechouAba = false;

    lorenzoFechouAba = true;

    alert("Lorenzo fechou a aba: " + lorenzoFechouAba)
}

function exemploVariaveis() {
    const destino = "Maceió";
    const quantidadeDias = 20;
    const precoDiaria = 1300.1;
    let finalizadaCompra = false;

    let valorTotal = quantidadeDias * precoDiaria;

    //Usuário finalizou a compra
    finalizadaCompra = true;

    alert(
        "Destino: " + destino +
        "\nQuantidade de dias: " + quantidadeDias +
        "\nPreço Diária: " + precoDiaria +
        "\nFinalizar compra: " + finalizadaCompra +
        "\nValor total: R$ " + valorTotal
    );
}

function exemploPokemon() {
    const nomePokemon = "Charmander";
    const numeroPokemon = 4;
    const descricaoPokemon = "The flame on its tail shows the strength of its life-force. If Charmander is weak, the flame also burns weakly.";
    const alturaPokemom = 0.6;
    const pesoPokemon = 8.5;
    const categoriapokemon = "Lizard";
    const habilidadesPokemon = "Blaze";

    let imcPokemon = pesoPokemon / alturaPokemom * alturaPokemom;

    alert(
        "Nome: " + nomePokemon +
        "\nNumero: " + numeroPokemon +
        "\nDescrição: " + descricaoPokemon +
        "\nAltura: " + alturaPokemom +
        "\nPeso: " + pesoPokemon +
        "\nCategoria: " + categoriapokemon +
        "\nHabilidade: " + habilidadesPokemon +
        "\n IMC: " + imcPokemon 
    );

}

function exemploPokemon1() {
    const nomePokemon = "Squirtle";
    const numeroPokemon = 7;
    const descricaoPokemon = "After birth, its back swells and hardens into a shell. It sprays a potent foam from its mouth.";
    const alturaPokemom = 0.5;
    const pesoPokemon = 9.0;
    const categoriapokemon = "Tiny Turtle";
    const habilidadesPokemon = "Torrent";

    let imcPokemon = pesoPokemon / alturaPokemom * alturaPokemom;

    alert(
        "Nome: " + nomePokemon +
        "\nNumero: " + numeroPokemon +
        "\nDescrição: " + descricaoPokemon +
        "\nAltura: " + alturaPokemom +
        "\nPeso: " + pesoPokemon +
        "\nCategoria: " + categoriapokemon +
        "\nHabilidade: " + habilidadesPokemon +
        "\n IMC: " + imcPokemon 
    );

}