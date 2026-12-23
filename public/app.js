const list = document.querySelector("#list");
const status = document.querySelector("#status");
const count = document.querySelector("#count");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");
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
    price.textContent =
      new Intl.NumberFormat("ru-RU").format(item.price) + " ₽";
    const rating = document.createElement("p");
    rating.textContent = "Рейтинг: " + item.rating.toFixed(1);
    card.append(badge, title, price, rating);
    list.append(card);
  }
}

function applyFilters() {
  const query = search.value.trim().toLowerCase();
  const selectedCategory = category.value;
  const sortMode = sort.value;

  let filtered = allProducts.filter((item) =>
    item.name.toLowerCase().includes(query)
  );

  if (selectedCategory !== "all") {
    filtered = filtered.filter((item) => item.category === selectedCategory);
  }

  filtered.sort((a, b) => {
    if (sortMode === "price-asc") return a.price - b.price;
    if (sortMode === "price-desc") return b.price - a.price;
    if (sortMode === "name-asc" || sortMode === "name") {
      return a.name.localeCompare(b.name, "ru");
    }
    if (sortMode === "name-desc") {
      return b.name.localeCompare(a.name, "ru");
    }
    if (sortMode === "rating-desc") return b.rating - a.rating;
    return 0;
  });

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
    applyFilters();
  } catch (error) {
    status.textContent = "Не удалось загрузить каталог: " + error.message;
    status.classList.add("error");
  }
}

search.addEventListener("input", applyFilters);
category.addEventListener("change", applyFilters);
sort.addEventListener("change", applyFilters);

loadProducts();
