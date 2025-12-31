const products = [
  { id: 1, name: "Café", price: 4, desc: "Espresso + agua", stock: 20, category: "Bebida", upsell: 4 },
  { id: 2, name: "Cappuccino", price: 5, desc: "Espresso + leche", stock: 15, category: "Bebida", upsell: 5 },
  { id: 3, name: "Moka", price: 5, desc: "Espresso + chocolate + leche", stock: 5, category: "Bebida", upsell: 5 },
  {
    id: 4,
    name: "Chocolate a la taza",
    price: 5,
    desc: "Tradicional estilo español",
    stock: 8,
    category: "Postre",
    upsell: null
  },
  {
    id: 5,
    name: "Chocolate especial",
    price: 6,
    desc: "Crema batida + malvaviscos",
    stock: 0,
    category: "Postre",
    upsell: 1
  },
];

const customizations = {
  sugar: ["Sin azúcar", "Bajo", "Normal", "Alto", "Monkfruit", "Stevia"],
  milk: ["Normal", "Deslactosada", "Light"],
  strength: ["Suave", "Medio", "Fuerte"],
};
