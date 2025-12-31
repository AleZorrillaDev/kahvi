const STORAGE_KEY = "kahvi_sales";
const POINTS_KEY = "kahvi_points";

function saveSale(sale) {
  const sales = getSales();
  sales.push(sale);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sales));
}

function getSales() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function getDailySummary() {
  const sales = getSales();
  const today = new Date().toLocaleDateString();
  
  const todaySales = sales.filter(s => {
    return s.date.includes(today) || new Date(s.id).toLocaleDateString() === today;
  });

  const total = todaySales.reduce((sum, sale) => sum + sale.total, 0);
  const count = todaySales.length;
  
  const byMethod = todaySales.reduce((acc, sale) => {
    acc[sale.paymentMethod] = (acc[sale.paymentMethod] || 0) + sale.total;
    return acc;
  }, {});

  return { total, count, byMethod, sales: todaySales };
}

// Points System removed - Smart Ops Pivot
