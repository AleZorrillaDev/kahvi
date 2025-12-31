const productsContainer = document.getElementById("products");
const orderList = document.getElementById("orderList");
const totalEl = document.getElementById("total");
const modal = document.getElementById("modal");

let order = [];
let currentSelection = {};

// Render Products
// Initial Render
// Render Products
// Render Products
products.forEach(p => {
  const div = document.createElement("div");
  // Basic Card without Stock
  div.className = "product-card";
  div.innerHTML = `
    <h3>${p.name}</h3>
    <p class="desc">${p.desc}</p>
    <div class="price">S/ ${p.price.toFixed(2)}</div>
  `;
  
  div.onclick = () => {
    vibrate();
    openModal(p);
  };
  
  productsContainer.appendChild(div);
});

// Modal Logic
function openModal(product) {
  // Reset selection
  currentSelection = {
    ...product,
    sugar: "Normal",
    milk: "Normal",
    strength: "Medio"
  };

  modal.innerHTML = `
    <div class="modal-content animate-pop">
      <div class="modal-header">
        <h2>Personalizar ${product.name}</h2>
        <button class="close-btn" onclick="closeModal()">&times;</button>
      </div>

      <div class="options-group">
        <label>Azúcar</label>
        <div class="chips" id="sugar-options">
          ${renderChips('sugar', customizations.sugar, currentSelection.sugar)}
        </div>
      </div>

      <div class="options-group">
        <label>Leche</label>
        <div class="chips" id="milk-options">
          ${renderChips('milk', customizations.milk, currentSelection.milk)}
        </div>
      </div>

      <div class="options-group">
        <label>Intensidad</label>
        <div class="chips" id="strength-options">
          ${renderChips('strength', customizations.strength, currentSelection.strength)}
        </div>
      </div>

      <div class="modal-actions">
        <button class="btn secondary" onclick="closeModal()">Cancelar</button>
        <button class="btn primary" onclick="confirmAdd()">Agregar al Pedido - S/ ${product.price.toFixed(2)}</button>
      </div>
    </div>
  `;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function renderChips(category, options, selected) {
  return options.map(opt => `
    <button class="chip ${opt === selected ? 'active' : ''}" 
      onclick="selectOption('${category}', '${opt}')">
      ${opt}
    </button>
  `).join('');
}

function selectOption(category, value) {
  vibrate();
  currentSelection[category] = value;
  // Re-render chips for that category
  const container = document.getElementById(`${category}-options`);
  container.innerHTML = renderChips(category, customizations[category], value);
}

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function confirmAdd() {
  vibrate(true); 
  
  order.push(currentSelection);
  closeModal();
  renderOrder();
  

}

function renderProducts() {
  productsContainer.innerHTML = "";
  // Re-render kept simple if needed, effectively static now without stock updates
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <div class="price">S/ ${p.price.toFixed(2)}</div>
    `;
    div.onclick = () => {
      vibrate();
      openModal(p);
    };
    productsContainer.appendChild(div);
  });
}



// Order Logic
function renderOrder() {
  orderList.innerHTML = "";
  let total = 0;
  
  order.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.className = "order-item";
    div.dataset.index = index;
    
    // Swipe Logic Variables
    let startX = 0;
    let currentX = 0;
    const threshold = -100;

    div.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      div.style.transition = 'none';
    }, {passive: true});

    div.addEventListener("touchmove", (e) => {
      currentX = e.touches[0].clientX - startX;
      if (currentX < 0) { // Only swipe left
        div.style.transform = `translateX(${currentX}px)`;
        if(currentX < -50) div.classList.add("swiping");
        else div.classList.remove("swiping");
      }
    }, {passive: true});

    div.addEventListener("touchend", (e) => {
      div.style.transition = 'transform 0.2s ease-out';
      if (currentX < threshold) {
        // Swipe complete - delete
        div.style.transform = `translateX(-100%)`;
        setTimeout(() => removeItem(index), 200);
      } else {
        // Reset
        div.style.transform = `translateX(0)`;
        div.classList.remove("swiping");
      }
    });

    div.innerHTML = `
      <div class="item-info">
        <strong>${item.name}</strong>
        <span class="details">${item.sugar} • ${item.milk} • ${item.strength}</span>
      </div>
      <div class="item-actions">
        <span>S/ ${item.price.toFixed(2)}</span>
        <button class="delete-btn" onclick="removeItem(${index})" title="Eliminar">&times;</button>
      </div>
      <div style="position:absolute; right:10px; top:35%; color:white; font-size:1.5rem; display:none;" class="swipe-icon">🗑️</div>
    `;
    orderList.appendChild(div);
  });
  
  const totalString = total.toFixed(2);
  totalEl.textContent = totalString;
  
  // Update Mobile Cart Bar
  document.getElementById("cartCount").textContent = `${order.length} items`;
  document.getElementById("cartTotal").textContent = totalString;
}

function removeItem(index) {
  vibrate();
  order.splice(index, 1);
  renderOrder();
}

function checkout() {
  // Deprecated, use startCheckout logic
}

function startCheckout() {
  vibrate();
  if (!order.length) return showToast("El pedido está vacío 🛒");

  modal.innerHTML = `
    <div class="modal-content animate-pop">
      <div class="modal-header">
        <h2>Seleccionar Método de Pago</h2>
        <button class="close-btn" onclick="closeModal()">&times;</button>
      </div>
      
      <div class="payment-grid">
        <button class="payment-btn" onclick="processPayment('Efectivo')">
          <i>💵</i>
          <span>Efectivo</span>
        </button>
        <button class="payment-btn" onclick="processPayment('Yape/Plin')">
          <i>📱</i>
          <span>Yape / Plin</span>
        </button>
      </div>

      <div class="modal-actions">
         <button class="btn secondary" onclick="closeModal()">Cancelar</button>
      </div>
    </div>
  `;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function processPayment(method) {
  const sale = {
    id: Date.now(),
    date: new Date().toLocaleString(),
    items: order,
    total: parseFloat(totalEl.textContent),
    paymentMethod: method
  };
  
  saveSale(sale);
  

  
  // WhatsApp Link Generation
  const waText = encodeURIComponent(`Hola, mi pedido en KAHVI es de S/ ${sale.total.toFixed(2)} pagado con ${method}.`);
  const waLink = `https://wa.me/?text=${waText}`;

  closeModal();
  order = [];
  renderOrder();
  toggleCart();
  
  // Success Feedback -> Digital Receipt
  const itemsHtml = sale.items.map(item => `
    <div class="receipt-item">
      <div>
        <span>${item.name}</span>
        <small>${item.sugar} • ${item.milk}</small>
      </div>
      <span>${item.price.toFixed(2)}</span>
    </div>
  `).join('');

  modal.innerHTML = `
    <div class="modal-content" style="background:transparent; border:none; box-shadow:none; padding:0;">
       <div class="receipt-paper">
         <div class="receipt-header">
           <h2>KAHVI</h2>
           <div style="font-size:0.8rem">Cafetería Móvil</div>
           <small>${sale.date}</small>
           <small>Ticket #${sale.id.toString().slice(-4)}</small>
         </div>
         
         <div class="receipt-body">
           ${itemsHtml}
         </div>
         
         <div class="receipt-total">
           <span>TOTAL</span>
           <span>S/ ${sale.total.toFixed(2)}</span>
         </div>
         
         <div style="margin-top:10px; text-align:right; font-size:0.9rem;">
            Pago: ${method}
         </div>

         <div class="receipt-footer">
           <p>¡Gracias por tu compra!</p>
           
           <button class="receipt-btn" onclick="window.print()">
             🖨️ Imprimir Ticket
           </button>

           <a href="${waLink}" target="_blank" class="receipt-btn">
             📱 Enviar a WhatsApp
           </a>
           
           <button class="receipt-btn" style="border:none; text-decoration:underline; font-size:0.9rem;" onclick="closeModal()">
             Cerrar
           </button>
         </div>
       </div>
    </div>
  `;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  vibrate(true);
}

// Dashboard Custom Logic
function showDailyReport() {
  const summary = getDailySummary();
  const lowStockItems = products.filter(p => p.stock <= 5);
  
  // Chart Logic
  const maxVal = Math.max(...Object.values(summary.byMethod), 1);
  const chartBars = Object.entries(summary.byMethod).map(([method, val]) => {
    const pct = (val / maxVal) * 100;
    return `
      <div class="chart-row">
        <span>${method}</span>
        <div class="bar-container">
           <div class="bar" style="width: ${pct}%"></div>
           <span class="bar-val">S/ ${val.toFixed(2)}</span>
        </div>
      </div>
    `;
  }).join('');

  // Alerts Logic
  const alertsHtml = lowStockItems.length > 0 
    ? lowStockItems.map(p => `
        <li class="alert-item">
          <span>${p.name}</span>
          <span class="bad">Stock: ${p.stock}</span>
        </li>
      `).join('')
    : '<li class="alert-item">Todo en orden ✅</li>';

  modal.innerHTML = `
    <div class="modal-content animate-pop dashboard-modal">
      <div class="modal-header">
        <h2>Panel de Control 📊</h2>
        <button class="close-btn" onclick="closeModal()">&times;</button>
      </div>
      
      <div class="dashboard-grid">
        <!-- KPI Cards -->
        <div class="kpi-card">
          <label>Ventas Hoy</label>
          <div class="value">S/ ${summary.total.toFixed(2)}</div>
        </div>
        <div class="kpi-card">
          <label>Pedidos</label>
          <div class="value">${summary.count}</div>
        </div>

        <!-- Sales Chart -->
        <div class="chart-section" style="grid-column: span 2;">
          <h3>Ventas por Método</h3>
          ${chartBars || '<p>Sin ventas aún</p>'}
        </div>
      </div>

      <div class="modal-actions">
        <button class="btn primary" onclick="closeModal()">Cerrar</button>
      </div>
    </div>
  `;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// Mobile specific / Utilities
function toggleCart() {
  vibrate();
  const panel = document.getElementById("orderPanel");
  panel.classList.toggle("open");
}

function vibrate(long = false) {
  if (navigator.vibrate) {
    navigator.vibrate(long ? 100 : 40);
  }
}
