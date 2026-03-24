const category = document.getElementById('category');
const productCards = [...document.querySelectorAll('.product-card')];
const cartCount = document.getElementById('cartCount');
const buttons = [...document.querySelectorAll('.add-to-cart')];

let itemsInCart = 0;

category.addEventListener('change', () => {
  const selected = category.value;

  productCards.forEach((card) => {
    const visible = selected === 'all' || card.dataset.cat === selected;
    card.style.display = visible ? 'block' : 'none';
  });
});

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    itemsInCart += 1;
    cartCount.textContent = String(itemsInCart);

    button.textContent = 'Kosárba téve ✓';
    button.disabled = true;
  });
});
