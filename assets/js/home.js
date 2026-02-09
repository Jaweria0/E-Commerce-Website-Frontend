// assets/js/home.js

const categoryItems = document.querySelectorAll('.category-item');
const products = document.querySelectorAll('.product-item');

categoryItems.forEach(item => {
  item.addEventListener('click', () => {
    categoryItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    const category = item.getAttribute('data-category');
    products.forEach(prod => {
      if(category === 'all' || prod.getAttribute('data-category') === category){
        prod.style.display = 'block';
      } else {
        prod.style.display = 'none';
      }
    });
  });
});
