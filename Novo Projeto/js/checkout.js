// =================================
// CHECKOUT
// =================================
let frete = 10;
function carregarResumo() {
    let carrinho = JSON.parse(
        localStorage.getItem("carrinho")
    ) || [];
    let resumo =
        document.getElementById("resumoPedido");
    let total =
        0;
    resumo.innerHTML = "";
    carrinho.forEach(produto => {
        let subtotal =
            produto.preco * produto.quantidade;
        total += subtotal;
        resumo.innerHTML += `
<p>
${produto.nome}
<br>
Quantidade:
${produto.quantidade}
<br>
R$ ${subtotal.toFixed(2)}
</p>
<hr>
`;
    });
    document.getElementById("totalCompra").innerText =
        "R$ " + (total + frete).toFixed(2);
}
function calcularFrete(valor) {
    frete = valor;
    carregarResumo();
}
document
    .getElementById("formCheckout")
    .addEventListener("submit", function (e) {
        e.preventDefault();
        alert(
            "Pedido realizado com sucesso! 🌸"
        );
        localStorage.removeItem("carrinho");
        window.location.href = "index.html";
    });
document.addEventListener(
    "DOMContentLoaded",
    carregarResumo
);