// =======================================
// script.js
// Loja de Floricultura
// Funções gerais do sistema
// =======================================
// ================================
// Inicialização Bootstrap
// ================================
document.addEventListener("DOMContentLoaded", () => {
    // Ativar Tooltips Bootstrap
    const tooltipTriggerList = document.querySelectorAll(
        '[data-bs-toggle="tooltip"]'
    );
    tooltipTriggerList.forEach(element => {
        new bootstrap.Tooltip(element);
    });
    // Atualizar ano do rodapé
    const ano = document.getElementById("anoAtual");
    if (ano) {
        ano.textContent = new Date().getFullYear();
    }
    // Carregar tema salvo
    carregarTema();
    // Atualizar favoritos
    atualizarFavoritos();
    // Iniciar animações
    iniciarAnimacoes();
});
// =======================================
// MENU MOBILE BOOTSTRAP
// =======================================
function fecharMenuMobile() {
    const menu = document.getElementById("menuMobile");
    if (menu) {
        const collapse = bootstrap.Collapse.getInstance(menu);
        if (collapse) {
            collapse.hide();
        }
    }
}
// =======================================
// SCROLL SUAVE
// =======================================
document.querySelectorAll('a[href^="#"]')
    .forEach(link => {
        link.addEventListener("click", function (e) {
            const destino = document.querySelector(
                this.getAttribute("href")
            );
            if (destino) {
                e.preventDefault();
                destino.scrollIntoView({
                    behavior: "smooth"
                });
                fecharMenuMobile();
            }
        });
    });
// =======================================
// BOTÃO VOLTAR AO TOPO
// =======================================
const btnTopo = document.getElementById("btnTopo");
window.addEventListener("scroll", () => {
    if (!btnTopo)
        return;
    if (window.scrollY > 400) {
        btnTopo.classList.remove("d-none");
    } else {
        btnTopo.classList.add("d-none");
    }
});
if (btnTopo) {
    btnTopo.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
// =======================================
// MODO ESCURO
// =======================================
function alterarTema() {
    const body = document.body;
    body.classList.toggle("dark-mode");
    const tema = body.classList.contains(
        "dark-mode"
    )
        ? "dark"
        : "light";
    localStorage.setItem(
        "temaFloricultura",
        tema
    );
}
function carregarTema() {
    const temaSalvo =
        localStorage.getItem(
            "temaFloricultura"
        );
    if (
        temaSalvo === "dark"
    ) {
        document.body.classList.add(
            "dark-mode"
        );
    }
}
// =======================================
// FAVORITOS
// =======================================
let favoritos =
    JSON.parse(
        localStorage.getItem(
            "favoritosFloricultura"
        )
    ) || [];
function adicionarFavorito(id) {
    if (
        favoritos.includes(id)
    ) {
        favoritos =
            favoritos.filter(
                item => item !== id
            );
    } else {
        favoritos.push(id);
        mostrarToast(
            "Produto adicionado aos favoritos ❤️"
        );
    }
    localStorage.setItem(
        "favoritosFloricultura",
        JSON.stringify(favoritos)
    );
    atualizarFavoritos();
}
function atualizarFavoritos() {
    const contador =
        document.getElementById(
            "contadorFavoritos"
        );
    if (contador) {
        contador.textContent =
            favoritos.length;
    }
}
// =======================================
// PESQUISA GERAL
// =======================================
function pesquisar() {
    const campo =
        document.getElementById(
            "pesquisa"
        );
    if (!campo)
        return;
    const texto =
        campo.value.toLowerCase();
    const produtos =
        document.querySelectorAll(
            ".produto"
        );
    produtos.forEach(produto => {
        const nome =
            produto.innerText.toLowerCase();
        if (nome.includes(texto)) {
            produto.style.display =
                "block";
        } else {
            produto.style.display =
                "none";
        }
    });
}
// =======================================
// NEWSLETTER
// =======================================
function cadastrarEmail() {
    const email =
        document.getElementById(
            "emailNewsletter"
        );
    if (!email.value) {
        mostrarToast(
            "Digite seu email 🌸"
        );
        return;
    }
    mostrarToast(
        "Cadastro realizado com sucesso!"
    );
    email.value = "";
}
// =======================================
// MÁSCARA TELEFONE
// =======================================
function mascaraTelefone(valor) {
    valor =
        valor.replace(/\D/g, "");
    valor =
        valor.replace(
            /^(\d{2})(\d)/,
            "($1) $2"
        );
    valor =
        valor.replace(
            /(\d)(\d{4})$/,
            "$1-$2"
        );
    return valor;
}
// =======================================
// ANIMAÇÕES AO SCROLL
// =======================================
function iniciarAnimacoes() {
    const elementos =
        document.querySelectorAll(
            ".animar"
        );
    const observer =
        new IntersectionObserver(
            entradas => {
                entradas.forEach(
                    entrada => {
                        if (
                            entrada.isIntersecting
                        ) {
                            entrada.target.classList.add(
                                "mostrar"
                            );
                        }
                    }
                );
            }
        );
    elementos.forEach(
        elemento => {
            observer.observe(elemento);
        }
    );
}
// =======================================
// TOAST BOOTSTRAP
// =======================================
function mostrarToast(mensagem) {
    const toast =
        document.getElementById(
            "toastMensagem"
        );
    if (!toast)
        return;
    document.getElementById(
        "textoToast"
    ).innerText = mensagem;
    const alerta =
        new bootstrap.Toast(
            toast
        );
    alerta.show();
}
// =======================================
// LOADING DA PÁGINA
// =======================================
window.addEventListener(
    "load",
    () => {
        const loading =
            document.getElementById(
                "loading"
            );
        if (loading) {
            loading.classList.add(
                "d-none"
            );
        }
    });