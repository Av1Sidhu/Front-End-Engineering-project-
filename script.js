let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}
function updateCartCount() {
    let count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").innerText = count;
}
function updateCart() {
    let container = document.getElementById("cart-items");
    let totalPrice = 0;
    container.innerHTML = "";
    cart.forEach((item, i) => {
        totalPrice += item.price * item.quantity;
        let div = document.createElement("div");
        div.innerHTML = `
            ${item.name} - ₹${item.price} x ${item.quantity}
            <button onclick="changeQty(${i},1)">+</button>
            <button onclick="changeQty(${i},-1)">-</button>
        `;
        container.appendChild(div);
    });
    document.getElementById("total-price").innerText = totalPrice;
    saveCart();
    updateCartCount();
    updateButtons();
}
document.querySelectorAll(".add-cart").forEach(btn => {
    btn.addEventListener("click", function () {
        let name = this.dataset.name;
        let price = Number(this.dataset.price);
        let type = this.dataset.type;
        let item = cart.find(i => i.name === name);
        if (item) item.quantity++;
        else cart.push({ name, price, type, quantity: 1 });
        updateCart();
    });
});
function changeQty(i, change) {
    cart[i].quantity += change;
    if (cart[i].quantity <= 0) cart.splice(i, 1);
    updateCart();
}
document.getElementById("search").addEventListener("input", function () {
    let value = this.value.toLowerCase();
    document.querySelectorAll(".menu-card").forEach(card => {
        let name = card.querySelector("h3").innerText.toLowerCase();
        card.style.display = name.includes(value) ? "block" : "none";
    });
});
document.getElementById("filter").addEventListener("change", function () {
    let value = this.value;

    document.querySelectorAll(".menu-card").forEach(card => {
        let type = card.querySelector(".add-cart").dataset.type;

        if (value === "all" || value === type) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
document.getElementById("sort").addEventListener("change", function () {
    let cards = Array.from(document.querySelectorAll(".menu-card"));
    let grid = document.querySelector(".menu-grid");
    let sorted = cards.sort((a, b) => {
        let priceA = Number(a.querySelector(".add-cart").dataset.price);
        let priceB = Number(b.querySelector(".add-cart").dataset.price);
        if (this.value === "low") return priceA - priceB;
        if (this.value === "high") return priceB - priceA;
        return 0;
    });
    grid.innerHTML = "";
    sorted.forEach(card => grid.appendChild(card));
});
document.getElementById("dark-mode").addEventListener("click", function () {
    document.body.classList.toggle("dark");
});
document.getElementById("checkout").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }
    let summary = cart.map(i => `${i.name} x${i.quantity}`).join("\n");
    alert("Order Summary:\n" + summary);
    cart = [];
    updateCart();
});
document.getElementById("search").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        let value = this.value.toLowerCase().trim();
        let cards = document.querySelectorAll(".menu-card");
        let targetCard = null;
        cards.forEach(card => {
            let name = card.querySelector("h3").innerText.toLowerCase();
            if (name.includes(value)) {
                targetCard = card;
            }
        });
        if (targetCard) {
            targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
            // highlight effect
            targetCard.style.transition = "0.5s";
            targetCard.style.boxShadow = "0 0 25px #ff6b6b";
            setTimeout(() => {
                targetCard.style.boxShadow = "";
            }, 1500);
        } else {
            alert("Food not found!");
        }
    }
});
document.querySelector(".contact-form button").addEventListener("click", function () {
    let name = document.querySelector(".contact-form input[type='text']").value.trim();
    let email = document.querySelector(".contact-form input[type='email']").value.trim();
    let message = document.querySelector(".contact-form textarea").value.trim();
    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
        return;
    }
    let data = {
        name: name,
        email: email,
        message: message,
        time: new Date().toLocaleString()
    };
    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push(data);
    localStorage.setItem("messages", JSON.stringify(messages));
    alert("Message sent successfully!");
    document.querySelector(".contact-form input[type='text']").value = "";
    document.querySelector(".contact-form input[type='email']").value = "";
    document.querySelector(".contact-form textarea").value = "";
    showMessages();
});
function showMessages() {
    let box = document.getElementById("contact-message-box");
    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    box.innerHTML = "<h3>Recent Messages</h3>";
    messages.slice(-3).forEach(msg => {
        let div = document.createElement("div");
        div.style.border = "1px solid #ddd";
        div.style.padding = "10px";
        div.style.margin = "10px 0";
        div.style.borderRadius = "10px";
        div.innerHTML = `
            <b>${msg.name}</b> (${msg.email})<br>
            ${msg.message}<br>
            <small>${msg.time}</small>
        `;
        box.appendChild(div);
    });
}
function updateButtons() {
    document.querySelectorAll(".add-cart").forEach(btn => {
        let name = btn.dataset.name;
        let item = cart.find(i => i.name === name);

        if (item) {
            btn.innerText = `Added (${item.quantity})`;
        } else {
            btn.innerText = "Add to Cart";
        }
    });
}
showMessages();
updateCart();