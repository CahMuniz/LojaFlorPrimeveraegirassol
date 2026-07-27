// ===============================
// produtos.js
// Loja de Floricultura
// ===============================
// Lista de produtos
const produtos = [
    {
        id: 1,
        nome: "Buquê Primavera",
        categoria: "buques",
        preco: 149.90,
        imagem: "img/buques.jpg",
        avaliacao: 5,
        promocao: true
    },
    {
        id: 2,
        nome: "Rosas Vermelhas",
        categoria: "rosas",
        preco: 89.90,
        imagem: "img/rosas.jpg",
        avaliacao: 4,
        promocao: false
    },
    {
        id: 3,
        nome: "Orquídea Branca",
        categoria: "orquideas",
        preco: 179.90,
        imagem: "img/orquidea.jpg",
        avaliacao: 5,
        promocao: true
    },
    {
        id: 4,
        nome: "Girassol",
        categoria: "girassois",
        preco: 59.90,
        imagem: "img/girassol.jpg",
        avaliacao: 4,
        promocao: false
    },
    {
        id: 5,
        nome: "Tulipas Coloridas",
        categoria: "tulipas",
        preco: 129.90,
        imagem: "img/presente.jpg",
        avaliacao: 5,
        promocao: true
    },
    {
        id: 6,
        nome: "Cesta Romântica",
        categoria: "presentes",
        preco: 219.90,
        imagem: "img/romance.jpg",
        avaliacao: 5,
        promocao: false
    }
];
let listaAtual = [...produtos];
// ===============================
// Renderizar Produtos
// ===============================
function renderizarProdutos(lista = listaAtual) {
    const container = document.getElementById("listaProdutos");
    if (!container) return;
    container.innerHTML = "";
    lista.forEach(produto => {
        const estrelas =
            '<i class="bi bi-star-fill text-warning"></i>'.repeat(produto.avaliacao);
        container.innerHTML += `
        <div class="col-lg-3 col-md-6 col-sm-12 mb-4">
            <div class="card h-100 shadow border-0">
                ${produto.promocao
                ? `<span class="badge bg-danger position-absolute top-0 end-0 m-2">
                            Promoção
                       </span>`
                : ""}
                <img
                    src="${produto.imagem}"
                    class="card-img-top"
                    alt="${produto.nome}"
                    style="height:250px;object-fit:cover;"
                >
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${produto.nome}</h5>
                    <p class="text-warning mb-2">
                        ${estrelas}
                    </p>
                    <h4 class="text-success fw-bold">
                        R$ ${produto.preco.toFixed(2)}
                    </h4>
                    <div class="mt-auto d-grid gap-2">
                        <button
                            class="btn btn-success"
                            onclick="adicionarAoCarrinho(${JSON.stringify(produto).replace(/"/g, '&quot;')})"
                        >
                            <i class="bi bi-cart-plus"></i>
                            Comprar
                        </button>
                       <a
                        href="produto.html?id=${produto.id}"
                        class="btn btn-outline-primary"
                        >
                        <i class="bi bi-eye"></i>
                        Ver detalhes
                        </a>
                    </div>
                </div>
            </div>
        </div>
        `;
    });
}
// ===============================
// Pesquisa
// ===============================
function pesquisarProdutos() {
    const texto = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();
    listaAtual = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(texto)
    );
    renderizarProdutos(listaAtual);
}
// ===============================
// Filtrar Categoria
// ===============================
function filtrarCategoria(categoria) {
    if (categoria === "todos") {
        listaAtual = [...produtos];
    } else {
        listaAtual = produtos.filter(
            produto => produto.categoria === categoria
        );
    }
    renderizarProdutos(listaAtual);
}
// ===============================
// Ordenar Produtos
// ===============================
function ordenarProdutos(tipo) {
    switch (tipo) {
        case "menor":
            listaAtual.sort((a, b) => a.preco - b.preco);
            break;
        case "maior":
            listaAtual.sort((a, b) => b.preco - a.preco);
            break;
        case "nome":
            listaAtual.sort((a, b) =>
                a.nome.localeCompare(b.nome)
            );
            break;
    }
    renderizarProdutos(listaAtual);
}
// ===============================
// Modal Bootstrap
// ===============================
function abrirModalProduto(id) {
    const produto = produtos.find(p => p.id === id);
    document.getElementById("modalTitulo").innerText =
        produto.nome;
    document.getElementById("modalImagem").src =
        produto.imagem;
    document.getElementById("modalPreco").innerText =
        `R$ ${produto.preco.toFixed(2)}`;
    document.getElementById("modalDescricao").innerText =
        "Flores frescas, selecionadas cuidadosamente para tornar qualquer ocasião especial.";
    const modal = new bootstrap.Modal(
        document.getElementById("modalProduto")
    );
    modal.show();
}
// ===============================
// Produtos em Promoção
// ===============================
function mostrarPromocoes() {
    listaAtual = produtos.filter(
        produto => produto.promocao
    );
    renderizarProdutos(listaAtual);
}
// ===============================
// Inicialização
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    renderizarProdutos();
    const pesquisa = document.getElementById("pesquisa");
    if (pesquisa) {
        pesquisa.addEventListener("keyup", pesquisarProdutos);
    }
});