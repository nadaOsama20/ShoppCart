// ======= بيانات المنتجات =======
const product = [
    { id: 0, image: 'image/gg1.jpg', title: 'Power Bank', price: 120 },
    { id: 1, image: 'image/gg3.jpg', title: 'Laptop', price: 230 },
    { id: 2, image: 'image/gg4.jpg', title: 'Mouse', price: 100 },
    { id: 3, image: 'image/gg5.jpg', title: 'Keyboard', price: 110 },
    { id: 4, image: 'image/gg6.jpg', title: 'Laptop', price: 600 },
    { id: 5, image: 'image/gg7.jpg', title: 'Mouse Lit', price: 50 },
    { id: 6, image: 'image/gg8.jpg', title: 'Music player', price: 70 },
    { id: 7, image: 'image/gg9.jpg', title: 'Head Phones', price: 20 },
    { id: 8, image: 'image/gg10.jpg', title: 'iPhone headset', price: 50 },
    { id: 9, image: 'image/gg11.jpg', title: 'Smart watch', price: 450 },
    { id: 10, image: 'image/gg12.jpg', title: 'Printer', price: 980 },
    { id: 11, image: 'image/gg13.jpg', title: 'Camera', price: 1000 }
];

let cart = [];
let wishlist = [];
let currentModalProduct = null;

// عرض المنتجات
const root = document.getElementById('root');
root.innerHTML = product.map((item, index) => `
<div class="box">
    <button class="wishlist-btn" onclick="addToWishlist(${index});event.stopPropagation()">❤️</button>
    <div class="img-box" onclick="openModal(${index})">
        <img class="images" src="${item.image}" alt="${item.title}">
    </div>
    <div class="bottom">
        <p>${item.title}</p>
        <h2>$ ${item.price}.00</h2>
        <button onclick="addtocart(${index})">Add to cart</button>
    </div>
</div>
`).join('');

// ===== Cart Functions =====
function addtocart(index) {
    let existing = cart.find(item => item.id === product[index].id);
    if (existing) { existing.quantity += 1; } else { cart.push({...product[index], quantity: 1 }); }
    showToast("✅ The product has been added to the cart.");
    displaycart();
    animateCartCount();
}

// ===== Wishlist Functions =====
function addToWishlist(index) {
    let existing = wishlist.find(item => item.id === product[index].id);
    if (!existing) {
        wishlist.push(product[index]);
        showToast("💖 Added to favorites");
    } else { showToast("⚠️ Already in Favorites"); }
}

function addToWishlistFromModal() {
    if (currentModalProduct !== null) addToWishlist(currentModalProduct);
}

// ===== Modal Functions =====
function openModal(index) {
    currentModalProduct = index;
    document.getElementById('productModal').style.display = 'block';
    document.getElementById('modalImg').src = product[index].image;
    document.getElementById('modalTitle').innerText = product[index].title;
    document.getElementById('modalPrice').innerText = "$ " + product[index].price + ".00";
}

function closeModal() { document.getElementById('productModal').style.display = 'none'; }

function addtocartFromModal() { if (currentModalProduct !== null) { addtocart(currentModalProduct); } }

// ===== Display Cart =====
function displaycart() {
    let total = 0;
    let totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    document.getElementById("count").innerHTML = totalCount;
    const cartContainer = document.getElementById("cartItem");
    if (cart.length === 0) {
        cartContainer.innerHTML = "Your cart is empty";
        document.getElementById("total").innerHTML = "$ 0.00";
        return;
    }
    cartContainer.innerHTML = cart.map((item, j) => `
        <div class='cart-item'>
            <div class='row-img'><img class='rowimg' src='${item.image}'></div>
            <div class='cart-details'>
                <p>${item.title}</p>
                <h2>$ ${(item.price*item.quantity).toFixed(2)}</h2>
                <div class='qty-control'>
                    <button onclick='decreaseQty(${j})'>-</button>
                    <span>${item.quantity}</span>
                    <button onclick='increaseQty(${j})'>+</button>
                </div>
            </div>
            <i class='fa-solid fa-trash' onclick='delElement(${j})'></i>
        </div>
    `).join('');
    document.getElementById("total").innerHTML = "$ " + cart.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);
}

function increaseQty(i) {
    cart[i].quantity += 1;
    displaycart();
}

function decreaseQty(i) {
    if (cart[i].quantity > 1) { cart[i].quantity -= 1; } else { cart.splice(i, 1); }
    displaycart();
}

function delElement(i) {
    cart.splice(i, 1);
    displaycart();
}

// ===== Toast =====
function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.innerHTML = msg;
    toast.className = "show";
    setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 2500);
}

function animateCartCount() {
    const count = document.getElementById("count");
    count.classList.add("animate");
    setTimeout(() => count.classList.remove("animate"), 500);
}

function toggleCart() { document.getElementById("cartSidebar").classList.toggle("active"); }