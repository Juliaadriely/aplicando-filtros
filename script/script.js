const produtos = [
    {id: 1, nome:"Teclado Gamer", categoria: "periféricos", preco:120.90},
    {id: 2, nome:"Mouse sem fio", categoria: "periféricos", preco:89.90},
    {id: 3, nome:"Monitor 24 polegadas", categoria: "Monitores", preco:799.90},
    {id: 4, nome:" Headset USB", categoria: "Áudio", preco:149.90},
    {id: 5, nome:"Notebook", categoria: "Computadores", preco:3299.90},
    {id: 6, nome:"Webcam HD", categoria: "Acessórios", preco:199.90},
    
];

const campoBusca = document.getElementById("campoBusca");
const ordenacao = document.getElementById("ordenacao");
const listaprodutos = document.getElementById("lista-produtos");


function mostrarProdutos () {
    let textoBusca = campoBusca.value.toLowerCase();

    let produtosFiltrados = produtos.filter(produto => produto.nome.toLowerCase().includes(textoBusca));


    if(ordenacao.value === "nome-az"){
        produtosFiltrados.sort((a, b) => {

            return a.nome.localeCompare(b.nome);

        })
    }

    if(ordenacao.value === "nome-za"){
        produtosFiltrados.sort((a, b) => {
            return b.nome.localeCompare(a.nome);
        })
    }

    if(ordenacao.value === "preco-menor") {
        produtosFiltrados.sort((a, b) => {
            return a.preco - b.preco;
        })
    }

    if(ordenacao.value === "preco-maior") {
        produtosFiltrados.sort((a, b) => {
            return b.preco - a.preco;
        } )
    }

    listaprodutos.innerHTML = "";

    if(produtosFiltrados.length === 0 ){
        listaprodutos.innerHTML = "<p class 'mensagem'> Nenhum produto encontrado. </p>"
        return;
    }

    for(let i = 0; i < produtosFiltrados.length; i++){
        let produto = produtosFiltrados[i];

        listaprodutos.innerHTML +=
            "<div class= 'card'>" +
                "<h2>" + produto.nome + "</h2>" + 
                "<p> Categoria: " + produto.categoria + "</p>" +
                "<p class= 'preco'>R$ " + produto.preco.toFixed(2).replace(".", ",") + "</p>"
            "</div>"; 
    }
}

campoBusca.addEventListener("input", () => {
    mostrarProdutos();
})

ordenacao.addEventListener("change", () => {
    mostrarProdutos();
})
mostrarProdutos();
