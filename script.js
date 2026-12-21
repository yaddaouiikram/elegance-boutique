let cart = [];

function addToCart(name, price) {
    cart.push({ name: name, price: price });
    updateCart();
    alert("Produit ajouté au panier !");
}

function updateCart() {
    document.getElementById("cart-count").textContent = cart.length;

    let items = document.getElementById("cart-items");
    let total = 0;

    items.innerHTML = "";

    cart.forEach((product, index) => {
        total += product.price;

        items.innerHTML += `
            <p>
                ${product.name} - ${product.price} DH
                <button onclick="removeItem(${index})">Supprimer</button>
            </p>
        `;
    });

    document.getElementById("total").textContent = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    document.getElementById("cart").classList.add("open");
}

function closeCart() {
    document.getElementById("cart").classList.remove("open");
}

function orderWhatsApp() {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    let message = "Bonjour, je souhaite commander :%0A";
    let total = 0;

    cart.forEach(product => {
        message += "- " + product.name + " : " + product.price + " DH%0A";
        total += product.price;
    });

    message += "%0ATotal : " + total + " DH";

    let phone = "212600000000";

    window.open(
        "https://wa.me/" + phone + "?text=" + message,
        "_blank"
    );
}