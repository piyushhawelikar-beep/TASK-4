const products = [

    {
        id:1,
        name:"Laptop",
        price:55000,
        image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },

    {
        id:2,
        name:"Headphones",
        price:3000,
        image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },

    {
        id:3,
        name:"Smartphone",
        price:25000,
        image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },

    {
        id:4,
        name:"Smart Watch",
        price:5000,
        image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    }

];

const productGrid =
document.getElementById("product-grid");

const cartItems =
document.getElementById("cart-items");

const totalPrice =
document.getElementById("total-price");

const searchInput =
document.getElementById("search-input");

const themeToggle =
document.getElementById("theme-toggle");

let cart =
JSON.parse(localStorage.getItem("cart")) || [];


// Display Products
function displayProducts(items){

    productGrid.innerHTML = "";

    items.forEach(product => {

        const card =
        document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productGrid.appendChild(card);
    });
}


// Add To Cart
function addToCart(id){

    const product =
    products.find(item => item.id === id);

    cart.push(product);

    saveCart();

    displayCart();
}


// Display Cart
function displayCart(){

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index) => {

        total += item.price;

        const div =
        document.createElement("div");

        div.classList.add("cart-item");

        div.innerHTML = `
            <span>
                ${item.name} - ₹${item.price}
            </span>

            <button onclick="removeCart(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(div);
    });

    totalPrice.textContent =
    `Total: ₹${total}`;
}


// Remove Cart Item
function removeCart(index){

    cart.splice(index,1);

    saveCart();

    displayCart();
}


// Save LocalStorage
function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}


// Search Products
searchInput.addEventListener(
    "input",
    () => {

        const value =
        searchInput.value.toLowerCase();

        const filtered =
        products.filter(product =>
            product.name
            .toLowerCase()
            .includes(value)
        );

        displayProducts(filtered);
    }
);


// Theme Toggle
themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList
        .toggle("light-mode");
    }
);


// Initial Load
displayProducts(products);

displayCart();