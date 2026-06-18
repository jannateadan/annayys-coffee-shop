// Minimal interactive behavior: load menu, filter, cart with localStorage
const menuUrl = './data/menu.json';

const state = {
  menu: [],
  cart: JSON.parse(localStorage.getItem('cart')) || []
};

const elements = {
  menuGrid: document.getElementById('menuGrid'),
  categoryFilter: document.getElementById('categoryFilter'),
  menuSearch: document.getElementById('menuSearch'),
  cartToggle: document.getElementById('cartToggle'),
  cart: document.getElementById('cart'),
  cartItems: document.getElementById('cartItems'),
  cartTotal: document.getElementById('cartTotal'),
  cartCount: document.getElementById('cartCount'),
  closeCart: document.getElementById('closeCart'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  itemModal: document.getElementById('itemModal'),
  modalBody: document.getElementById('modalBody'),
  modalClose: document.getElementById('modalClose'),
  reservationForm: document.getElementById('reservationForm'),
  reservationResult: document.getElementById('reservationResult')
};

async function loadMenu(){
  try{
    const res = await fetch(menuUrl);
    state.menu = await res.json();
    populateFilters();
    renderMenu();
  }catch(e){
    elements.menuGrid.innerHTML = '<p>Failed to load menu data.</p>';
  }
}

function populateFilters(){
  const cats = Array.from(new Set(state.menu.map(i=>i.category)));
  elements.categoryFilter.innerHTML = `<option value="all">All</option>` + cats.map(c=>`<option value="${c}">${c}</option>`).join('');
}

function renderMenu(){
  const q = elements.menuSearch.value.toLowerCase();
  const cat = elements.categoryFilter.value;
  const items = state.menu.filter(i=>{
    return (cat === 'all' || i.category === cat) &&
           (q === '' || (i.name + i.description).toLowerCase().includes(q));
  });
  elements.menuGrid.innerHTML = items.map(item=>`
    <article class="menu-card" data-id="${item.id}">
      <img src="${item.image || 'assets/placeholder.jpg'}" alt="${item.name}">
      <div>
        <h3>${item.name} <small class="item-meta">$${item.price.toFixed(2)}</small></h3>
        <p class="item-meta">${item.description}</p>
        <div style="margin-top:0.5rem">
          <button data-action="view" class="btn">View</button>
          <button data-action="add" class="btn" style="background:#444">Add</button>
        </div>
      </div>
    </article>`).join('');
}

function openModal(item){
  elements.modalBody.innerHTML = `
    <h3>${item.name} — $${item.price.toFixed(2)}</h3>
    <p>${item.description}</p>
    <p><strong>Category:</strong> ${item.category}</p>
    <button id="modalAdd" class="btn">Add to cart</button>
  `;
  elements.itemModal.setAttribute('aria-hidden','false');
  document.getElementById('modalAdd').addEventListener('click', ()=>{
    addToCart(item.id);
    closeModal();
  });
}

function closeModal(){
  elements.itemModal.setAttribute('aria-hidden','true');
  elements.modalBody.innerHTML = '';
}

function addToCart(id){
  const item = state.menu.find(i => i.id === id);
  if(!item) return;
  const existing = state.cart.find(c=>c.id===id);
  if(existing) existing.qty++;
  else state.cart.push({id:item.id,name:item.name,price:item.price,qty:1});
  saveCart();
  renderCart();
}

function saveCart(){
  localStorage.setItem('cart', JSON.stringify(state.cart));
}

function renderCart(){
  elements.cartItems.innerHTML = state.cart.map(ci=>`
    <li data-id="${ci.id}" style="display:flex;justify-content:space-between;padding:.4rem 0">
      <div>
        <strong>${ci.name}</strong>
        <div class="item-meta">Qty: ${ci.qty}</div>
      </div>
      <div>
        $${(ci.price*ci.qty).toFixed(2)}
      </div>
    </li>
  `).join('') || '<li class="item-meta">Cart is empty</li>';
  const total = state.cart.reduce((s,c)=>s+c.price*c.qty,0);
  elements.cartTotal.textContent = total.toFixed(2);
  elements.cartCount.textContent = state.cart.reduce((s,c)=>s+c.qty,0);
}

function toggleCart(open){
  const isOpen = open ?? elements.cart.getAttribute('aria-hidden') === 'true';
  elements.cart.setAttribute('aria-hidden', String(!isOpen));
  elements.cartToggle.setAttribute('aria-expanded', String(isOpen));
}

function checkoutDemo(){
  if(state.cart.length===0){ alert('Cart empty'); return; }
  // simple demo: clear cart and show message
  state.cart = [];
  saveCart();
  renderCart();
  alert('Checkout demo: order submitted (no backend).');
}

// Event delegation for menu actions
elements.menuGrid.addEventListener('click', (ev)=>{
  const btn = ev.target.closest('button');
  if(!btn) return;
  const card = ev.target.closest('.menu-card');
  const id = card?.dataset?.id;
  const item = state.menu.find(i=>i.id===id);
  if(btn.dataset.action === 'view' && item) openModal(item);
  if(btn.dataset.action === 'add' && item) addToCart(id);
});

elements.categoryFilter.addEventListener('change', renderMenu);
elements.menuSearch.addEventListener('input', renderMenu);
elements.cartToggle.addEventListener('click', ()=>toggleCart());
elements.closeCart.addEventListener('click', ()=>toggleCart(false));
elements.checkoutBtn.addEventListener('click', checkoutDemo);
elements.modalClose.addEventListener('click', closeModal);
elements.itemModal.addEventListener('click', (e)=>{ if(e.target === elements.itemModal) closeModal(); });

// reservation demo handling
elements.reservationForm?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const form = new FormData(e.target);
  const name = form.get('name')?.trim();
  const email = form.get('email')?.trim();
  if(!name || !email){ elements.reservationResult.textContent = 'Please provide name and email.'; return; }
  // simulate server delay
  elements.reservationResult.textContent = 'Submitting...';
  setTimeout(()=>{
    elements.reservationResult.textContent = `Reservation requested for ${name}. Confirmation sent to ${email} (demo).`;
    e.target.reset();
  },800);
});

// initialize
loadMenu().then(renderCart);