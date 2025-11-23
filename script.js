let cardCointainer = document.querySelector(".card-container");
let dados = [];
let campoBusca = document.querySelector(".search-container input");
let botaoBusca = document.getElementById("botao-busca");

// Chama a função de inicialização assim que o script é carregado
document.addEventListener('DOMContentLoaded', iniciar);

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados); 

    // Adiciona um evento para buscar ao digitar
    campoBusca.addEventListener("input", () => {
        realizarBusca(campoBusca.value);
    });

    // Adiciona um evento para buscar ao clicar no botão
    botaoBusca.addEventListener("click", (event) => {
        event.preventDefault(); // Impede o comportamento padrão do formulário
        realizarBusca(campoBusca.value);
    });
}

async function iniciar() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados); // Mostra todos os cards inicialmente
    configurarBusca(); // Configura os eventos de busca
}

function realizarBusca(termo) {
    const termoBusca = termo.toLowerCase();
    const resultados = dados.filter(dado => 
        (dado.nome && dado.nome.toLowerCase().includes(termoBusca)) ||
        (dado.descricao && dado.descricao.toLowerCase().includes(termoBusca)) ||
        (dado.tags && dado.tags.some(tag => tag.toLowerCase().includes(termoBusca)))
    );
    renderizarCards(resultados);
}

function configurarBusca() {
    // Adiciona um evento para buscar ao digitar
    campoBusca.addEventListener("input", () => {
        realizarBusca(campoBusca.value);
    });

    // Adiciona um evento para buscar ao clicar no botão
    botaoBusca.addEventListener("click", (event) => {
        event.preventDefault(); // Impede o comportamento padrão do formulário
        realizarBusca(campoBusca.value);
    });
}

function renderizarCards(dados) {
    cardCointainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar os novos
    for (let dado of dados) {
        let article =document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome || 'Nome não disponível'}</h2>
        <p>${dado.descricao || 'Descrição não disponível.'}</p>
        ${dado.ano ? `<p><strong>Ano:</strong> ${dado.ano}</p>` : ''}
        ${dado.link ? `<a href="${dado.link}" target="_blank">Saiba Mais</a>` : ''}
        `
        cardCointainer.appendChild(article);
    }
}    