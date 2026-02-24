const API = "http://localhost:5000/products";

const productList = document.getElementById("product-list");

// 🔹 Barcha tovarlarni serverdan olish
async function loadProducts() {
    const res = await fetch(API);
    const products = await res.json();

    productList.innerHTML = "";

    products.forEach(product => {
        productList.innerHTML += `
            <div class="card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.price}</p>
                <button onclick="deleteProduct('${product._id}')">O‘chirish</button>
            </div>
        `;
    });
}

// 🔹 Yangi tovar qo‘shish
async function addProduct() {
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const image = document.getElementById("image").value;

    if (!name || !price || !image) {
        alert("Barcha maydonlarni to‘ldiring!");
        return;
    }

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, price, image })
    });

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("image").value = "";

    loadProducts();
}

// 🔹 O‘chirish
async function deleteProduct(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    loadProducts();
}

// Sahifa yuklanganda
loadProducts();