const container = document.getElementById("cardContainer");
const loader = document.getElementById("loader");

async function fetchProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();

    loader.style.display = "none";

    data.forEach(product => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title.slice(0, 40)}...</h3>
        <p>${product.description.slice(0, 80)}...</p>
        <div class="price">₹ ${product.price}</div>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    loader.innerText = "Failed to load data";
    console.error(error);
  }
}

fetchProducts();
