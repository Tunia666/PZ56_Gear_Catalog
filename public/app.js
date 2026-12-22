const list = document.querySelector("#list");
const status = document.querySelector("#status");
const count = document.querySelector("#count");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");

const FALLBACK_DATA = {
  "items": [
    { "id": 1, "name": "USB-хаб", "category": "Аксессуары", "price": 1390, "rating": 4.7 },
    { "id": 2, "name": "Веб-камера", "category": "Периферия", "price": 4290, "rating": 4.5 },
    { "id": 3, "name": "Подставка для ноутбука", "category": "Аксессуары", "price": 2190, "rating": 4.8 },
    { "id": 4, "name": "Клавиатура", "category": "Периферия", "price": 3290, "rating": 4.6 },
    { "id": 5, "name": "Монитор 24″", "category": "Мониторы", "price": 13990, "rating": 4.7 },
    { "id": 6, "name": "Мышь", "category": "Периферия", "price": 1890, "rating": 4.4 },
    { "id": 7, "name": "Кабель USB-C", "category": "Аксессуары", "price": 790, "rating": 4.9 },
    { "id": 8, "name": "Монитор 27″", "category": "Мониторы", "price": 21990, "rating": 4.8 },
    { "id": 9, "name": "Настольная лампа", "category": "Аксессуары", "price": 2990, "rating": 4.3 },
    { "id": 10, "name": "Гарнитура", "category": "Периферия", "price": 5590, "rating": 4.6 },
    { "id": 11, "name": "Коврик для мыши", "category": "Аксессуары", "price": 690, "rating": 4.2 },
    { "id": 12, "name": "Монитор 22″", "category": "Мониторы", "price": 10990, "rating": 4.4 },
    { "id": 13, "name": "Микрофон", "category": "Периферия", "price": 6490, "rating": 4.7 },
    { "id": 14, "name": "Док-станция", "category": "Аксессуары", "price": 8790, "rating": 4.5 },
    { "id": 15, "name": "Графический планшет", "category": "Периферия", "price": 9990, "rating": 4.8 },
    { "id": 16, "name": "Монитор 32″", "category": "Мониторы", "price": 32990, "rating": 4.9 },
    { "id": 17, "name": "Подставка для телефона", "category": "Аксессуары", "price": 990, "rating": 4.3 },
    { "id": 18, "name": "Внешний SSD", "category": "Накопители", "price": 7490, "rating": 4.8 },
    { "id": 19, "name": "Флеш-накопитель", "category": "Накопители", "price": 1490, "rating": 4.4 },
    { "id": 20, "name": "Внешний HDD", "category": "Накопители", "price": 4990, "rating": 4.5 },
    { "id": 21, "name": "Кардридер", "category": "Аксессуары", "price": 1190, "rating": 4.2 },
    { "id": 22, "name": "Игровая мышь", "category": "Периферия", "price": 4490, "rating": 4.7 },
    { "id": 23, "name": "Монитор 29″", "category": "Мониторы", "price": 26990, "rating": 4.6 },
    { "id": 24, "name": "Портативный SSD", "category": "Накопители", "price": 11990, "rating": 4.9 }
  ]
};

let allProducts = [];

function renderProducts(items) {
  list.replaceChildren();
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "По вашему запросу ничего не найдено.";
    list.append(empty);
    return;
  }
  for (const item of items) {
    const card = document.createElement("article");
    card.className = "item";
    const badge = document.createElement("span");
    badge.className = "pill";
    badge.textContent = item.category;
    const title = document.createElement("h3");
    title.textContent = item.name;
    const price = document.createElement("div");
    price.className = "price";
    price.textContent = new Intl.NumberFormat("ru-RU").format(item.price) + " ₽";
    const rating = document.createElement("p");
    rating.textContent = "Рейтинг: " + item.rating.toFixed(1);
    card.append(badge, title, price, rating);
    list.append(card);
  }
}

function applyFilters() {
  const query = search.value.trim().toLowerCase();

  let filtered = allProducts.filter((item) =>
    item.name.toLowerCase().includes(query)
  );

  if (category.value && category.value !== "all") {
    filtered = filtered.filter(
      (item) => item.category.toLowerCase() === category.value.toLowerCase()
    );
  }

  if (sort.value === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort.value === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort.value === "name" || sort.value === "name-asc") {
    filtered.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  }

  renderProducts(filtered);
  count.textContent = filtered.length;
}

async function loadProducts() {
  try {
    const response = await fetch("/api/products");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    allProducts = data.items;
    status.textContent = "Каталог получен с сервера.";
  } catch (error) {
    allProducts = FALLBACK_DATA.items;
    status.textContent = "Каталог загружен (локальные данные).";
  }
  applyFilters();
}

search.addEventListener("input", applyFilters);
category.addEventListener("change", applyFilters);
sort.addEventListener("change", applyFilters);

loadProducts();
