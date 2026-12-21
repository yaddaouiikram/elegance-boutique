let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
    alert("Produit ajouté au panier !");
}

function updateCart() {
    document.getElementById("cart-count").textContent = cart.length;
    const items = document.getElementById("cart-items");
    const total = cart.reduce((sum, product) => sum + product.price, 0);

    items.replaceChildren();

    if (cart.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "cart-empty";
        emptyMessage.textContent = "Votre panier est encore vide. Laissez-vous inspirer par notre collection.";
        items.append(emptyMessage);
    }

    cart.forEach((product, index) => {
        const item = document.createElement("div");
        item.className = "cart-item";

        const name = document.createElement("span");
        name.className = "cart-item-name";
        name.textContent = product.name;

        const actions = document.createElement("div");
        actions.className = "cart-item-actions";

        const price = document.createElement("span");
        price.className = "cart-item-price";
        price.textContent = `${product.price} DH`;

        const removeButton = document.createElement("button");
        removeButton.className = "remove-item";
        removeButton.type = "button";
        removeButton.textContent = "Supprimer";
        removeButton.setAttribute("aria-label", `Supprimer ${product.name} du panier`);
        removeButton.addEventListener("click", () => removeItem(index));

        actions.append(price, removeButton);
        item.append(name, actions);
        items.append(item);
    });

    document.getElementById("total").textContent = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    const panel = document.getElementById("cart");
    const trigger = document.getElementById("cart-trigger");

    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    trigger.setAttribute("aria-expanded", "true");
    document.getElementById("cart-backdrop").classList.add("visible");
    document.body.classList.add("cart-open");
    panel.focus();
}

function closeCart() {
    const panel = document.getElementById("cart");

    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    document.getElementById("cart-trigger").setAttribute("aria-expanded", "false");
    document.getElementById("cart-backdrop").classList.remove("visible");
    document.body.classList.remove("cart-open");
    document.getElementById("cart-trigger").focus();
}

function orderWhatsApp() {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    let message = "Bonjour, je souhaite commander :\n";
    let total = 0;

    cart.forEach(product => {
        message += `- ${product.name} : ${product.price} DH\n`;
        total += product.price;
    });

    message += `\nTotal : ${total} DH`;

    let phone = "212600000000";

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer"
    );
}

document.querySelectorAll("img").forEach(image => {
    const showFallback = () => {
        image.hidden = true;
        image.parentElement.classList.add("image-unavailable");
    };

    if (image.complete && image.naturalWidth === 0) {
        showFallback();
    } else {
        image.addEventListener("error", showFallback, { once: true });
    }
});

document.addEventListener("keydown", event => {
    const panel = document.getElementById("cart");
    if (!panel.classList.contains("open")) return;

    if (event.key === "Escape") {
        closeCart();
        return;
    }

    if (event.key !== "Tab") return;

    const focusable = panel.querySelectorAll("button:not(:disabled), [href], [tabindex]:not([tabindex='-1'])");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
});

updateCart();