document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'motorVendasProdutos';

  function carregarProdutos() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function salvarProdutos(produtos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(produtos));
  }

  function atualizarPainel() {
    const produtos = carregarProdutos();

    const contador = document.getElementById('products');
    if (contador) contador.textContent = produtos.length;

    const lista = document.getElementById('productList');
    if (lista) {
      lista.innerHTML = produtos.map(p => `
        <div class="product">
          <span>${p.name}</span>
          <strong>R$ ${Number(p.price || 0).toFixed(2).replace('.', ',')}</strong>
        </div>
      `).join('');
    }
  }

  const nome = document.querySelector('input[placeholder="Nome do produto"]');
  const sku = document.querySelector('input[placeholder="SKU"]');
  const preco = document.querySelector('input[placeholder="Preço"]');
  const custo = document.querySelector('input[placeholder="Custo"]');

  const formulario =
    nome?.closest('form') ||
    document.getElementById('productForm');

  if (formulario) {
    formulario.addEventListener('submit', e => {
      e.preventDefault();

      if (!nome || !nome.value.trim()) {
        alert('Digite o nome do produto.');
        return;
      }

      const produtos = carregarProdutos();

      produtos.push({
        id: Date.now(),
        name: nome.value.trim(),
        sku: sku ? sku.value.trim() : '',
        price: preco ? Number(preco.value.replace(',', '.')) || 0 : 0,
        cost: custo ? Number(custo.value.replace(',', '.')) || 0 : 0
      });

      salvarProdutos(produtos);
      formulario.reset();
      atualizarPainel();

      alert('Produto adicionado com sucesso!');
    });
  }

  atualizarPainel();
});
