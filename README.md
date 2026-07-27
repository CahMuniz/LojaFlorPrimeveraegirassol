# 🌸 Primavera com Girassóis - Sistema Web de Floricultura

![Status](https://img.shields.io/badge/status-concluído-success)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-purple)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![HTML5](https://img.shields.io/badge/HTML5-Web-orange)
![CSS3](https://img.shields.io/badge/CSS3-Style-blue)

---

# 📌 Sobre o Projeto

O **Primavera com Girassóis** é uma aplicação Web desenvolvida para representar uma plataforma de vendas online de uma floricultura.

O projeto tem como objetivo aplicar conceitos de desenvolvimento Front-end utilizando **HTML5, CSS3, JavaScript e Bootstrap 5**, criando uma interface moderna, responsiva e organizada.

A aplicação permite a visualização de produtos, pesquisa de flores, filtragem por categorias, ordenação por preços, visualização de detalhes e gerenciamento de produtos no carrinho.

O foco principal do projeto foi desenvolver uma experiência semelhante a um sistema real de comércio eletrônico, aplicando boas práticas de estruturação de código e organização de arquivos.

---

# 🎯 Objetivos do Projeto

O desenvolvimento teve como objetivos:

- Criar uma interface profissional para uma floricultura virtual;
- Aplicar um framework Front-end moderno;
- Desenvolver um layout totalmente responsivo;
- Utilizar componentes reutilizáveis do Bootstrap;
- Manipular elementos HTML através do JavaScript;
- Criar uma estrutura organizada semelhante a projetos profissionais;
- Trabalhar conceitos de e-commerce como catálogo e carrinho.

---

# 🏗️ Arquitetura do Projeto

O projeto foi desenvolvido utilizando uma arquitetura Front-end separando responsabilidades entre:


📁 Primavera-com-Girassois

│
├── 📄 index.html
├── 📄 produtos.html
├── 📄 produto.html
├── 📄 carrinho.html
├── 📄 contato.html
├── 📄 login.html
│
├── 📁 css
│ └── style.css
│
├── 📁 js
│ ├── produtos.js
│ ├── script.js
│ └── carrinho.js
│
├── 📁 img
│ ├── rosas.jpg
│ ├── girassol.jpg
│ ├── orquidea.jpg
│ └── produtos adicionais
│
└── 📄 README.md


---

# 🛠️ Tecnologias Utilizadas

## HTML5

Responsável pela criação da estrutura semântica das páginas.

Foi utilizado para:

- Criar a estrutura principal do site;
- Organizar seções;
- Criar menus de navegação;
- Montar cards de produtos;
- Criar formulários;
- Estruturar modais;
- Desenvolver rodapé e componentes visuais.

Principais páginas:

### Home

Apresenta:

- Banner principal;
- Destaques;
- Benefícios;
- Chamada para compra.

---

### Produtos

Responsável pelo catálogo:

- Lista dinâmica de flores;
- Pesquisa;
- Filtros;
- Ordenação.

---

### Produto

Página responsável pelos detalhes individuais:

- Nome;
- Imagem;
- Preço;
- Descrição;
- Ações de compra.

---

### Carrinho

Responsável pelo gerenciamento:

- Produtos adicionados;
- Quantidades;
- Valores;
- Total da compra.

---

# 🎨 Bootstrap 5

O Bootstrap foi utilizado como principal framework CSS do projeto.

Ele permite criar interfaces modernas utilizando componentes prontos, reduzindo a necessidade de escrever CSS do zero.

Biblioteca utilizada:


Bootstrap 5.3.3


Importação:

```html
<link 
href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
rel="stylesheet">
📐 Sistema de Grid Bootstrap

O layout foi desenvolvido utilizando o sistema de grid de 12 colunas.

Exemplo:

<div class="row">

    <div class="col-lg-3 col-md-6 col-sm-12">

        Produto

    </div>

</div>

Funcionamento:

Desktop
12 colunas

Produto | Produto | Produto | Produto

Classe:

col-lg-3

Cada produto ocupa 3 colunas.

Tablet
Produto | Produto

Classe:

col-md-6
Smartphone
Produto
Produto
Produto

Classe:

col-sm-12
🧩 Componentes Bootstrap Utilizados
Navbar

Criada utilizando o componente de navegação:

<nav class="navbar navbar-expand-lg">

Recursos utilizados:

Menu responsivo;
Links de páginas;
Botão mobile;
Ícones;
Área do carrinho.
🛒 Cards de Produtos

Os produtos foram construídos utilizando o componente Card.

Exemplo:

<div class="card shadow-sm">

<img 
src="img/rosas.jpg"
class="card-img-top">

<div class="card-body">

<h5>
Rosas Vermelhas
</h5>

</div>

</div>

Classes utilizadas:

Classe	Função
card	Criação do cartão
shadow-sm	Adiciona sombra
card-img-top	Posiciona imagem
card-body	Área interna
btn-success	Botão verde
🖼️ Gerenciamento das Imagens

As imagens foram organizadas separadamente:

img/

├── rosas.jpg
├── orquidea.jpg
├── girassol.jpg
├── buques.jpg

Cada produto possui sua própria referência:

{
nome:"Rosas Vermelhas",

imagem:"img/rosas.jpg"
}

O JavaScript utiliza essa informação para carregar dinamicamente a imagem correta.

💻 JavaScript

O JavaScript é responsável pela interação e comportamento do sistema.

📦 Cadastro de Produtos

Os produtos são armazenados em uma estrutura de array:

const produtos = [

{
id:1,

nome:"Rosas Vermelhas",

categoria:"rosas",

preco:89.90,

imagem:"img/rosas.jpg"

}

];

Cada produto possui:

Identificador;
Nome;
Categoria;
Preço;
Imagem;
Avaliação;
Promoção.
🔄 Renderização Dinâmica

Os produtos não são escritos manualmente no HTML.

O JavaScript cria os cards automaticamente:

Processo:

Array de produtos

        ↓

JavaScript

        ↓

Criação do HTML

        ↓

Exibição na tela

Isso facilita adicionar novos produtos sem alterar a estrutura da página.

🔎 Sistema de Pesquisa

O usuário pode pesquisar produtos.

Funcionamento:

Usuário digita

↓

JavaScript captura texto

↓

Filtra array produtos

↓

Atualiza catálogo
🏷️ Filtro por Categoria

Categorias disponíveis:

Rosas;
Buquês;
Orquídeas;
Girassóis;
Presentes.

O sistema utiliza:

filter()

para retornar somente produtos selecionados.

💰 Ordenação de Produtos

Implementado utilizando:

sort()

Possibilitando:

Menor preço;
Maior preço;
Ordem alfabética.
🛍️ Carrinho de Compras

O carrinho utiliza JavaScript para:

Adicionar produtos;
Armazenar informações;
Atualizar quantidade;
Calcular valores.

Fluxo:

Produto

↓

Adicionar ao carrinho

↓

Salvar dados

↓

Exibir compra
🎨 CSS Personalizado

Além do Bootstrap, foi criado CSS próprio para personalização:

Utilizado para:

Identidade visual;
Cores;
Ajuste das imagens;
Banner;
Espaçamentos;
Melhor experiência visual.

Exemplo:

.card-img-top{

height:250px;

object-fit:cover;

}

O:

object-fit:cover

mantém a proporção da imagem sem deformação.

📱 Responsividade

O site foi desenvolvido seguindo o conceito:

Mobile First

A interface adapta automaticamente para:

Smartphones;
Tablets;
Notebooks;
Monitores.

Utilizando:

container
row
col-lg
col-md
col-sm
🚀 Como Executar o Projeto
Baixe o projeto:
git clone endereço-do-repositorio
Abra no Visual Studio Code.
Instale a extensão:
Live Server
Clique no arquivo:
index.html
Execute:
Open with Live Server
📚 Conhecimentos Aplicados

Durante o desenvolvimento foram aplicados:

✔ HTML5 semântico
✔ CSS3
✔ Bootstrap 5
✔ Grid System
✔ Componentes Web
✔ JavaScript ES6
✔ Manipulação DOM
✔ Arrays e objetos
✔ Eventos JavaScript
✔ Organização de projetos Front-end
✔ Responsividade
✔ Conceitos de comércio eletrônico

👩‍💻 Desenvolvedora

Ana Carolina Muniz

Projeto desenvolvido para estudos e construção de portfólio na área de Desenvolvimento Web.

Tecnologias principais:

Front-end;
JavaScript;
Bootstrap;
Interfaces responsivas.

