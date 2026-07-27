// ===============================
// carrinho.js
// Loja de Floricultura
// ===============================
// Chave utilizada no LocalStorage
const STORAGE_KEY = "carrinhoFloricultura";
// ===============================
// Carregar carrinho
// ===============================
let carrinho = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
// ===============================
// Salvar Carrinho
// ===============================
function salvarCarrinho() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrinho));
    atualizarContador();
}
// ===============================
// Adicionar Produto
// ===============================
function adicionarAoCarrinho(produto) {
    const existente = carrinho.find(item => item.id === produto.id);
    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }
    salvarCarrinho();
    mostrarToast(`${produto.nome} adicionado ao carrinho!`);
}
// ===============================
// Remover Produto
// ===============================
function removerProduto(id) {
    carrinho = carrinho.filter(produto => produto.id !== id);
    salvarCarrinho();
    renderizarCarrinho();
}
// ===============================
// Alterar Quantidade
// ===============================
function alterarQuantidade(id, operacao) {
    const produto = carrinho.find(item => item.id === id);
    if (!produto) return;
    if (operacao === "mais") {
        produto.quantidade++;
    } else {
        produto.quantidade--;
        if (produto.quantidade <= 0) {
            removerProduto(id);
            return;
        }
    }
    salvarCarrinho();
    renderizarCarrinho();
}
// ===============================
// Esvaziar Carrinho
// ===============================
function limparCarrinho() {
    if (!confirm("Deseja realmente limpar o carrinho?"))
        return;
    carrinho = [];
    salvarCarrinho();
    renderizarCarrinho();
}
// ===============================
// Calcular Subtotal
// ===============================
function calcularSubtotal() {
    return carrinho.reduce((total, produto) => {
        return total + (produto.preco * produto.quantidade);
    }, 0);
}
// ===============================
// Calcular Frete
// ===============================
function calcularFrete(subtotal) {
    if (subtotal >= 250)
        return 0;
    return 20;
}
// ===============================
// Atualizar Contador
// ===============================
function atualizarContador() {
    const contador = document.getElementById("contadorCarrinho");
    if (!contador)
        return;
    const quantidade = carrinho.reduce((total, item) => {
        return total + item.quantidade;
    }, 0);
    contador.textContent = quantidade;
}
// ===============================
// Renderizar Carrinho
// ===============================
function renderizarCarrinho() {
    const container = document.getElementById("listaCarrinho");
    if (!container)
        return;
    container.innerHTML = "";
    if (carrinho.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <h4>Carrinho vazio 🌸</h4>
                <p>Adicione flores incríveis ao seu carrinho.</p>
            </div>
        `;
        atualizarResumo();
        return;
    }
    carrinho.forEach(produto => {
        container.innerHTML += `
        <div class="card mb-3 shadow-sm">
            <div class="row g-0">
                <div class="col-md-3">
                    <img
                        src="${produto.imagem}"
                        class="img-fluid rounded-start"
                        alt="${produto.nome}"
                    >
                </div>
                <div class="col-md-9">
                    <div class="card-body">
                        <h5>${produto.nome}</h5>
                        <p class="text-success fw-bold">
                            R$ ${produto.preco.toFixed(2)}
                        </p>
                        <div class="d-flex align-items-center gap-2">
                            <button
                                class="btn btn-outline-danger"
                                onclick="alterarQuantidade(${produto.id},'menos')"
                            >
                            -
                            </button>
                            <span>${produto.quantidade}</span>
                            <button
                                class="btn btn-outline-success"
                                onclick="alterarQuantidade(${produto.id},'mais')"
                            >
                            +
                            </button>
                            <button
                                class="btn btn-danger ms-auto"
                                onclick="removerProduto(${produto.id})"
                            >
                            Remover
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;
    });
    atualizarResumo();
}
// ===============================
// Atualizar Resumo
// ===============================
function atualizarResumo() {
    const subtotal = calcularSubtotal();
    const frete = calcularFrete(subtotal);
    const total = subtotal + frete;
    document.getElementById("subtotal").textContent =
        `R$ ${subtotal.toFixed(2)}`;
    document.getElementById("frete").textContent =
        frete === 0
            ? "Grátis"
            : `R$ ${frete.toFixed(2)}`;
    document.getElementById("total").textContent =
        `R$ ${total.toFixed(2)}`;
}
// ===============================
// Finalizar Compra
// ===============================
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio.");
        return;
    }
    alert("Compra realizada com sucesso! 🌸");
    carrinho = [];
    salvarCarrinho();
    renderizarCarrinho();
}
// ===============================
// Toast Bootstrap
// ===============================
function mostrarToast(mensagem) {
    const toast = document.getElementById("toastMensagem");
    if (!toast)
        return;
    document.getElementById("textoToast").innerText = mensagem;
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
}
// ===============================
// Inicialização
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    atualizarContador();
    renderizarCarrinho();
});