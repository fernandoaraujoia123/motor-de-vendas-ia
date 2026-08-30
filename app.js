async function api(url, options={}) {
  const res = await fetch(url, {
    headers: {'Content-Type':'application/json'},
    ...options
  });
  return res.json();
}

function money(v) {
  return Number(v || 0).toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
}

async function refresh() {
  const dash = await api('/api/dashboard');
  products.textContent = dash.products;
  leads.textContent = dash.leads;
  campaigns.textContent = dash.campaigns;
  sales.textContent = dash.sales;
  revenue.textContent = money(dash.revenue);
  modeBadge.textContent = dash.mode;

  const items = await api('/api/products');
  productList.innerHTML = items.map(p =>
    `<div class="product"><span>${p.name}</span><strong>${money(p.price)}</strong></div>`
  ).join('');
}

productForm.addEventListener('submit', async e => {
  e.preventDefault();
  await api('/api/products', {
    method:'POST',
    body:JSON.stringify({
      name:productName.value,
      price:productPrice.value
    })
  });
  productForm.reset();
  refresh();
});

leadForm.addEventListener('submit', async e => {
  e.preventDefault();
  await api('/api/leads', {
    method:'POST',
    body:JSON.stringify({
      name:leadName.value,
      contact:leadContact.value
    })
  });
  leadForm.reset();
  refresh();
});

campaignForm.addEventListener('submit', async e => {
  e.preventDefault();
  await api('/api/campaigns', {
    method:'POST',
    body:JSON.stringify({
      name:campaignName.value,
      channel:campaignChannel.value,
      budget:campaignBudget.value
    })
  });
  campaignForm.reset();
  refresh();
});

refresh();
