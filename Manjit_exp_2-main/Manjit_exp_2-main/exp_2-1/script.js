const categoryFilter = document.getElementById('categoryFilter');
const productList = document.getElementById('productList');
const products = productList.getElementsByTagName('li');

categoryFilter.addEventListener('change', function() {
  const selectedCategory = this.value;

  for (let product of products) {
    if (selectedCategory === "All" || product.getAttribute('data-category') === selectedCategory) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  }
});