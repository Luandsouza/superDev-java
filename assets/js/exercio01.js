/*
1. Criar uma função exercicio01
- Solicitar o nome do personagem
- Solicitar a idade do personagem
- Solicitar cidade
- Solicitar se ele tem poderes
- Se ele tiver
 - Solicitar o nome do poder
- Solicitar a quantidade de atuações mensais
- Apresentar os dados

*/

function exercicio01(){
    let nome = prompt("Digite o nome do personagem");
    const idade = parseInt(prompt("Digite a idade"));
    let cidade = prompt("Digite a cidade");
    const possuiPoder = confirm("Possuí Poder?");


    let qualPoder = "";
    if(possuiPoder === true) {
        qualPoder = prompt("Digite o poder");
    }

    const atuacoe = parseInt(prompt("Digite a quantidade de atuações"));

    alert(
        "Dados do Personagem \n\n" +
        "Nome: " + nome + "\n" + 
        "idade: " + idade + "\n" + 
        "Cidade: " + cidade + "\n" + 
        "Possui Poder: " + (possuiPoder ? "Sim" : "Não") + "\n" +
        (possuiPoder ? "Qual Poder: " + qualPoder + "\n" : "") + 
        "Atuações :" + atuacoe
    );

}

/*2. Criar uma função exercicio02
- Solicitar o lado base (numero) do quadrado
- Solicitar o lado altura (numero) do quadrado
- Apresentar a área do quadrado
*/


function exercicio02(){
    let base = parseFloat(prompt("Digite a base"));
    let altura = parseFloat(prompt("Digite a altura"));

    area = base * altura;

    alert("Área total: " + area);
}