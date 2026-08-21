const INSTAGRAM = 'https://www.instagram.com/shinnybox?igsh=bDBndDBocmFiaWZ2&igsi=bDBndDBocmFiaWZ2';

const boxes = [
  { id: 'grande', name: 'Caja grande', price: 1000 },
  { id: 'mediana', name: 'Caja mediana', price: 500 },
  { id: 'chica', name: 'Caja chica', price: 400 },
  { id: 'bolsita', name: 'Bolsita', price: 200 }
];

// Cada producto y cada imagen corresponden al material entregado por SHINNY Box.
const products = [
  { id:'parches-mely', name:'Parches para ojos Mely', price:2400, category:'skincare', image:'assets/parches-ojos-mely.jpeg' },
  { id:'blender', name:'Beauty blender', price:1500, category:'accesorios', image:'assets/beauty-blender.jpeg' },
  { id:'sky-high', name:'Máscara de pestañas Sky High', price:3000, category:'maquillaje', image:'assets/mascara-sky-high.jpeg' },
  { id:'iluminador-tei', name:'Iluminador en crema TEI', price:3000, category:'maquillaje', image:'assets/iluminador-crema-tei.jpeg' },
  { id:'rubor-mely', name:'Rubor cajita Mely', price:3000, category:'maquillaje', image:'assets/rubor-cajita-mely.jpeg' },
  { id:'mascarilla', name:'Mascarilla para puntos negros', price:500, category:'skincare', image:'assets/mascarilla-puntos-negros.jpeg' },
  { id:'roll-on', name:'Iluminador roll on Glow Pink 21', price:2000, category:'maquillaje', image:'assets/iluminador-rollon-glow-pink21.jpeg' },
  { id:'polvo-mely', name:'Polvo compacto con espejo Mely', price:5500, category:'maquillaje', image:'assets/polvo-compacto-mely.jpeg' },
  { id:'rubor-crema', name:'Rubor en crema Mely', price:3800, category:'maquillaje', image:'assets/rubor-crema-mely.jpeg' },
  { id:'corrector', name:'Corrector en barra TEI', price:4500, category:'maquillaje', image:'assets/corrector-barra-tei.jpeg' },
  { id:'serum-watermelon', name:'Serum facial TEI · Watermelon', price:2500, category:'skincare', image:'assets/serum-watermelon-tei.jpeg' },
  { id:'serum-vitamina-c', name:'Serum facial TEI · Vitamina C', price:2500, category:'skincare', image:'assets/serum-vitaminac-tei.jpeg' },
  { id:'serum-apple', name:'Serum facial TEI · Apple', price:2500, category:'skincare', image:'assets/serum-apple-tei.jpeg' },
  { id:'serum-strawberry', name:'Serum facial TEI · Strawberry', price:2500, category:'skincare', image:'assets/serum-strawberry-tei.jpeg' },
  { id:'perfilador', name:'Perfiladores animalitos', price:2500, category:'accesorios', image:'assets/perfiladores-animalitos.jpeg' },
  { id:'delineador-labios', name:'Delineador de labios True Lips', price:1000, category:'maquillaje', image:'assets/delineador-labios-truelips.jpeg' },
  { id:'delineador-ojos', name:'Delineador de ojos Mely', price:2800, category:'maquillaje', image:'assets/delineador-ojos-mely.jpeg' },
  { id:'labial-exfoliante', name:'Labial exfoliante Lip Care Pink 21', price:2300, category:'skincare', image:'assets/labial-exfoliante-lipcare-pink21.jpeg' },
  { id:'lapiz-ojos', name:'Lápiz delineador de ojos TEI', price:1500, category:'maquillaje', image:'assets/lapiz-delineador-ojos-tei.jpeg' },
  { id:'gloss-frutal', name:'Gloss roll on frutal Pink 21', price:1500, category:'maquillaje', image:'assets/gloss-rollon-frutal-pink21.jpeg' },
  { id:'mascara-transparente', name:'Máscara de pestañas transparente TEI', price:2500, category:'maquillaje', image:'assets/mascara-transparente-tei.jpeg' },
  { id:'cepillo-pestanas', name:'Cepillos de pestañas', price:500, category:'accesorios', image:'assets/cepillos-pestanas.jpeg' },
  { id:'exfoliante-corporal', name:'Exfoliante corporal y facial Yara', price:6500, category:'skincare', image:'assets/exfoliante-corporal-yara.jpeg' },
  { id:'balsamo-labial', name:'Bálsamo Labial Pink21 Magic Lip Balm', price:2500, category:'maquillaje', image:'assets/balsamo-labial-pink21.jpeg' }
];

let selectedBox = null;
let selectedFilter = 'todos';
const cart = new Map();

const money = value => `$${value.toLocaleString('es-AR')}`;
const boxOptions = document.querySelector('#box-options');
const productGrid = document.querySelector('#product-grid');
const catalogStatus = document.querySelector('#catalog-status');
const cartContent = document.querySelector('#cart-content');
const cartTotal = document.querySelector('#cart-total');
const cartCounts = document.querySelectorAll('#cart-count, #cart-count-secondary');
const copyStatus = document.querySelector('#copy-status');
const selectedBoxName = document.querySelector('#selected-box-name');
const selectedBoxDescription = document.querySelector('#selected-box-description');
const selectedBoxPrice = document.querySelector('#selected-box-price');
const boxArt = document.querySelector('#box-art');

function renderBoxes() {
  boxOptions.innerHTML = boxes.map(box => `
    <button class="box-option ${selectedBox === box.id ? 'selected' : ''}" type="button" data-box="${box.id}">
      <small>PRESENTACIÓN</small><strong>${box.name}</strong><span>${money(box.price)}</span>
    </button>`).join('');
}

function renderBoxPreview() {
  const box = boxes.find(item => item.id === selectedBox);
  if (!box) {
    selectedBoxName.innerHTML = 'Tu próxima <span class="script">SHINNY Box</span>';
    selectedBoxDescription.textContent = 'Seleccioná una presentación para empezar a armar un regalo único.';
    selectedBoxPrice.textContent = 'Desde $200';
    boxArt.dataset.size = 'default';
    return;
  }
  selectedBoxName.textContent = box.name;
  selectedBoxDescription.textContent = `Elegiste ${box.name.toLowerCase()}. Ahora agregá tus productos favoritos al pedido.`;
  selectedBoxPrice.textContent = `${money(box.price)} la presentación`;
  boxArt.dataset.size = box.id;
}

function renderProducts() {
  const filtered = selectedFilter === 'todos' ? products : products.filter(product => product.category === selectedFilter);
  catalogStatus.textContent = `${filtered.length} productos disponibles`;
  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      ${product.image ? `<img src="${product.image}" alt="${product.name}" loading="lazy" />` : `<div class="product-art" role="img" aria-label="${product.name}"><strong>${product.name}</strong></div>`}
      <div class="product-content"><p class="product-category">${product.category}</p><h3>${product.name}</h3>
        <div class="card-bottom"><span class="price">${money(product.price)}</span><button class="add-button" type="button" data-product="${product.id}" aria-label="Agregar ${product.name}">+</button></div>
      </div>
    </article>`).join('');
}

function getTotal() {
  const box = boxes.find(item => item.id === selectedBox);
  return (box?.price ?? 0) + [...cart.values()].reduce((total, product) => total + product.price * product.quantity, 0);
}

function renderCart() {
  const items = [...cart.values()];
  const box = boxes.find(item => item.id === selectedBox);
  const count = items.reduce((total, product) => total + product.quantity, 0);
  cartCounts.forEach(element => element.textContent = count);
  cartTotal.textContent = money(getTotal());
  const boxLine = box ? `<div class="cart-item"><div class="box-cart-icon">🎀</div><div><h3>${box.name}</h3><p>Presentación elegida</p></div><strong>${money(box.price)}</strong></div>` : '';
  const productLines = items.map(product => `<div class="cart-item">${product.image ? `<img src="${product.image}" alt="" />` : '<div class="cart-art">✦</div>'}<div><h3>${product.name}</h3><p>${money(product.price)} × ${product.quantity}</p></div><button class="remove-item" type="button" data-remove="${product.id}" aria-label="Quitar ${product.name}">−</button></div>`).join('');
  cartContent.innerHTML = boxLine || productLines ? `${boxLine}${productLines}` : '<p class="empty-cart">Todavía no elegiste nada.<br />Empezá seleccionando una presentación.</p>';
}

function addProduct(id) {
  const product = products.find(item => item.id === id);
  const current = cart.get(id) || { ...product, quantity: 0 };
  current.quantity += 1;
  cart.set(id, current);
  renderCart();
}

function openCart() { document.body.classList.add('cart-open'); document.querySelector('#cart-panel').setAttribute('aria-hidden', 'false'); }
function closeCart() { document.body.classList.remove('cart-open'); document.querySelector('#cart-panel').setAttribute('aria-hidden', 'true'); }

boxOptions.addEventListener('click', event => {
  const button = event.target.closest('[data-box]');
  if (!button) return;
  selectedBox = button.dataset.box;
  renderBoxes(); renderBoxPreview(); renderCart();
});

productGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-product]');
  if (button) addProduct(button.dataset.product);
});

document.querySelector('.filters').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  selectedFilter = button.dataset.filter;
  document.querySelectorAll('.filter').forEach(filter => filter.classList.toggle('active', filter === button));
  renderProducts();
});

cartContent.addEventListener('click', event => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  const item = cart.get(button.dataset.remove);
  if (item.quantity === 1) cart.delete(item.id); else item.quantity -= 1;
  renderCart();
});

document.querySelectorAll('#open-cart, #open-cart-secondary').forEach(button => button.addEventListener('click', openCart));
document.querySelector('#close-cart').addEventListener('click', closeCart);
document.querySelector('#backdrop').addEventListener('click', closeCart);

document.querySelector('#copy-order').addEventListener('click', async () => {
  const box = boxes.find(item => item.id === selectedBox);
  const items = [...cart.values()];
  if (!box && !items.length) { copyStatus.textContent = 'Elegí una presentación o algún producto antes de copiar el pedido.'; return; }
  const summary = ['Hola, quiero pedir una SHINNY Box 💗', box ? `Presentación: ${box.name} (${money(box.price)})` : 'Presentación: a definir', 'Productos:', ...items.map(item => `• ${item.name} × ${item.quantity} — ${money(item.price * item.quantity)}`), `Total: ${money(getTotal())}`].join('\n');
  try { await navigator.clipboard.writeText(summary); copyStatus.textContent = 'Resumen copiado. Abrí Instagram y pegalo en un mensaje a @shinnybox.'; }
  catch { copyStatus.textContent = 'No se pudo copiar automáticamente. Seleccioná el resumen de tu pedido desde este navegador.'; }
});

renderBoxes(); renderBoxPreview(); renderProducts(); renderCart();
