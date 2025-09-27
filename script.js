// Usuários simulados
const usuarios = [
  { usuario: "admin", senha: "123" },
  { usuario: "cliente", senha: "abc" }
];

// Produtos disponíveis
const produtos = [
  { codigo: 1, nome: "Notebook", preco: 3500 },
  { codigo: 2, nome: "Mouse", preco: 100 },
  { codigo: 3, nome: "Teclado", preco: 200 },
  { codigo: 4, nome: "Monitor", preco: 900 },
  { codigo: 5, nome: "Fone de Ouvido", preco: 150 }
];

let carrinho = [];

// Login
function fazerLogin() {
  const usuario = document.getElementById('usuario').value;
  const senha = document.getElementById('senha').value;
  const mensagem = document.getElementById('mensagem-login');

  const encontrado = usuarios.find(u => u.usuario === usuario && u.senha === senha);

  if (encontrado) {
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('carrinho-section').style.display = 'block';
    mostrarProdutos(produtos);
    document.getElementById('busca').addEventListener('input', filtrarProdutos);
  } else {
    mensagem.textContent = "Usuário ou senha inválidos.";
  }
}

// Exibir produtos
function mostrarProdutos(lista) {
  const resultado = document.getElementById('resultado-busca');
  resultado.innerHTML = '';

  if (lista.length === 0) {
    resultado.textContent = "Nenhum produto encontrado.";
    return;
  }

  lista.forEach(produto => {
    const div = document.createElement('div');
    div.innerHTML = `
      ${produto.nome} - R$ ${produto.preco.toFixed(2)}
      <button onclick="adicionarAoCarrinho(${produto.codigo})">Adicionar</button>
    `;
    resultado.appendChild(div);
  });
}

// Filtro de busca
function filtrarProdutos() {
  const termo = document.getElementById('busca').value.toLowerCase();
  const filtrados = produtos.filter(p => p.nome.toLowerCase().includes(termo));
  mostrarProdutos(filtrados);
}

// Adicionar ao carrinho
function adicionarAoCarrinho(codigo) {
  const produto = produtos.find(p => p.codigo === codigo);
  const existente = carrinho.find(item => item.codigo === codigo);

  if (existente) {
    existente.quantidade++;
  } else {
    carrinho.push({ ...produto, quantidade: 1 });
  }

  listarCarrinho();
}

// Remover item
function removerDoCarrinho(codigo) {
  carrinho = carrinho.filter(item => item.codigo !== codigo);
  listarCarrinho();
}

// Exibir carrinho
function listarCarrinho() {
  const lista = document.getElementById('lista-carrinho');
  lista.innerHTML = '';

  if (carrinho.length === 0) {
    lista.textContent = "Carrinho vazio.";
    return;
  }

  carrinho.forEach(item => {
    const div = document.createElement('div');
    div.innerHTML = `
      ${item.nome} - Quantidade: ${item.quantidade} - Total: R$ ${(item.preco * item.quantidade).toFixed(2)}
      <button onclick="removerDoCarrinho(${item.codigo})">Remover</button>
    `;
    lista.appendChild(div);
  });
}

// Finalizar compra
function finalizarCompra() {
  const resumo = document.getElementById('resumo-compra');

  if (carrinho.length === 0) {
    resumo.textContent = "O carrinho está vazio.";
    return;
  }

  let total = 0;
  let texto = "Resumo do Pedido:\n";

  carrinho.forEach(item => {
    const subtotal = item.preco * item.quantidade;
    total += subtotal;
    texto += `${item.nome} - ${item.quantidade} x R$ ${item.preco.toFixed(2)} = R$ ${subtotal.toFixed(2)}\n`;
  });

  texto += `\nTotal: R$ ${total.toFixed(2)}`;
  resumo.textContent = texto;

  carrinho = [];
  listarCarrinho();
}
