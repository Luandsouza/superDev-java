// var => Varivel global, ou seja, existe em todos os arquivos (inseguro)
// let => Variavel que possui escopo, ou seja, existe dentro do if, while, function......
// const => Variavel que não permite alteração, ou seja, uma vez que foi definido o valor não é possível. Tem a mesma característica dolet em relação aoescopo, existe dentro do if, while, function, fora deixa de existir (ela morre).

function exemplo01() {
    alert("Abre o console filhão");
    // let nome1 = "Maçã";
    // let nome2 = "Pera";
    // let nome3 = "Tomate";

    //Criar um vetor
    let frutas = [];
    // Adicionado os itens no vetor
    frutas.push("Macã");
    frutas.push("Pera");
    frutas.push("Totamte");
    frutas.push("Rúcula");

    //Alterando valor no vetor
    frutas[2] = "Tomate";

    //Remover'Rúcula' da lista de frutas, pq n é fruta
    frutas.splice(3, 1); // 3 é a posição da Rúcula

    console.log("Tamanho do vetor: " + frutas.length);

    // Acessando uma posição específica do vetor, ou seja,acessando o valor armazenado naquela posição
    console.log("Fruta 1: " + frutas[0]);
    console.log("Fruta 2: " + frutas[1]);
    console.log("Fruta 3: " + frutas[2]);


}

function exercicio01Jogos() {
    let jogos = [];
    jogos.push("Tíbia");
    console.log("Tamanho da lista: " + jogos.length);

    jogos.push("Battlefield 4");
    jogos.forEach((elemento) => {
        console.log(elemento)
    });    

    jogos.push("League os Legends");
    jogos.push("Metal of Honor");
    jogos.push("GTA 6");

    jogos.splice(2, 1);
    console.log("Tamanho da lista: " + jogos.length)
     jogos.forEach((elemento) => {
        console.log(elemento)
    }); 


    jogos[3] = "GTA IV";
    console.log("Tamanho da lista: " + jogos.length)
    jogos.forEach((elemento) => {
        console.log(elemento)
    });


}

function exercicio02Pratos(){
    let pratos = [];
    pratos.push("Strogonoff");
    pratos.push("Panqueca");
    pratos.push("Salada");
    pratos.forEach((elemento) =>{
        console.log(elemento)
    });

    pratos.splice(2, 1);
    console.log("Tamanho da lista: " + pratos.length)

    pratos.push("Risoto");
    pratos.push("Sopa");
    pratos.forEach((elemento) =>{
        console.log(elemento)
    });

    pratos[1] = "Panqueca de Carne"
    console.log("Tamanho da lista: " + pratos.length)
    pratos.forEach((elemento) =>{
        console.log(elemento)
    });








}