const list = document.querySelector("#list");
const status = document.querySelector("#status");
const count = document.querySelector("#count");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");
const rating = document.querySelector("#rating");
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
  const query = search.value.trim().toLocaleLowerCase("ru-RU");
  let visible = allProducts.filter((item) => item.name.toLocaleLowerCase("ru-RU").includes(query));
  if (category.value !== "all") visible = visible.filter((item) => item.category === category.value);
  if (rating.checked) visible = visible.filter((item) => item.rating >= 4.7);
  if (sort.value === "price-asc") visible.sort((a, b) => a.price - b.price);
  if (sort.value === "price-desc") visible.sort((a, b) => b.price - a.price);
  if (sort.value === "name") visible.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  renderProducts(visible);
  count.textContent = "Найдено: " + visible.length;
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
rating.addEventListener("change", applyFilters);
loadProducts();
