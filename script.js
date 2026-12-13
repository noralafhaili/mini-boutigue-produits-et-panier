let products = [
    {
        id: 1,
        name: "Clavier Gaming",
        price: 350,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
    },
    {
        id: 2,
        name: "Souris Gaming",
        price: 180,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
    },
    {
        id: 3,
        name: "Casque Audio",
        price: 450,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 4,
        name: "Ecran PC",
        price: 1200,
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500"
    },
    {
        id: 5,
        name: "Ordinateur Portable",
        price: 6500,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },
    {
        id: 6,
        name: "Clavier Sans Fil",
        price: 250,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
    }
];
let cart = [];
const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const totalSpan = document.getElementById("total");
function displayProducts() {
    productsDiv.innerHTML = "";
    products.forEach((product) => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price} DH</p>
            <button class="addBtn">Ajouter au panier</button>
        `;
        const addBtn = card.querySelector(".addBtn");
        addBtn.addEventListener("click", () => {
            addToCart(product.id);
        });
        card.addEventListener("mouseover", (event) => {
            if (!card.contains(event.relatedTarget)) {
                card.style.width = "280px";
                const image = card.querySelector("img");
                image.style.height = "190px";
                card.style.border = "2px solid #2878a8";
                card.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
                card.classList.add("active");
            }
        });
        card.addEventListener("mouseout", (event) => {
            if (!card.contains(event.relatedTarget)) {
                card.style.width = "250px";
                const image = card.querySelector("img");
                image.style.height = "160px";
                card.style.border = "1px solid #ddd";
                card.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
                card.classList.remove("active");
            }
        });
        productsDiv.appendChild(card);
    });
}
function addToCart(id) {
    const product = products.find((p) => p.id === id);
    const existingProduct = cart.find((p) => p.id === id);
    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        const newProduct = {
            ...product,
            quantity: 1
        };
        cart.push(newProduct);
    }
    displayCart();
}
function displayCart() {
    cartDiv.innerHTML = "";
    let total = 0;
    if (cart.length === 0) {
        cartDiv.innerHTML = `
            <p class="empty-cart">Votre panier est vide.</p>
        `;
    }

    cart.forEach((product) => {
        const subtotal = product.price * product.quantity;
        total += subtotal;
        const item = document.createElement("div");
        item.classList.add("cart-item");
        item.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="cart-info">
                <h3>${product.name}</h3>
                <p>${product.price} DH × ${product.quantity}</p>
                <div class="quantity">
                    <button class="minusBtn">-</button>
                    <span>${product.quantity}</span>
                    <button class="plusBtn">+</button>
                </div>
                <p>
                    Sous-total : ${subtotal} DH
                </p>
                <button class="deleteBtn">Supprimer</button>
            </div>
        `;
        item.querySelector(".plusBtn").addEventListener("click", () => {
            increaseQuantity(product.id);
        });
        item.querySelector(".minusBtn").addEventListener("click", () => {
            decreaseQuantity(product.id);
        });
        item.querySelector(".deleteBtn").addEventListener("click", () => {
            removeFromCart(product.id);
        });

        cartDiv.appendChild(item);
    });
    totalSpan.textContent = total;
}
function increaseQuantity(id) {

    const product = cart.find((p) => p.id === id);

    if (product) {
        product.quantity++;
    }
    displayCart();
}
function decreaseQuantity(id) {

    const index = cart.findIndex((p) => p.id === id);

    if (index !== -1) {
        cart[index].quantity--;
        if (cart[index].quantity === 0) {

            cart.splice(index, 1);
        }
    }

    displayCart();
}
function removeFromCart(id) {
    const index = cart.findIndex((p) => p.id === id);
    if (index !== -1) {
        cart.splice(index, 1);
    }
    displayCart();
}
displayProducts();
displayCart();