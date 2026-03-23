document.addEventListener("DOMContentLoaded", () => {
    // 1. Sélection des éléments globaux
    const cart = document.querySelector(".shopping-cart");
    const totalPriceElement = document.querySelector(".total");

    // 2. Fonction pour mettre à jour le prix total
    const updateTotalPrice = () => {
        let total = 0;
        const allItems = document.querySelectorAll(".card");
        
        allItems.forEach(item => {
            // On récupère le prix (on retire le "$" et on convertit en nombre)
            const priceText = item.querySelector(".unit-price").innerText;
            const price = parseFloat(priceText.replace('$', '').trim());
            const qty = parseInt(item.querySelector(".quantity").innerText);
            
            if (!isNaN(price) && !isNaN(qty)) {
                total += price * qty;
            }
        });
        
        totalPriceElement.innerText = total + " $";
    };

    // 3. Gestion des événements (Délégation d'événements)
    cart.addEventListener("click", (event) => {
        const target = event.target;

        // Bouton Plus (+)
        if (target.classList.contains("fa-plus-circle") || target.classList.contains("plus-btn")) {
            const card = target.closest(".card");
            const qtySpan = card.querySelector(".quantity");
            qtySpan.innerText = parseInt(qtySpan.innerText) + 1;
            updateTotalPrice();
        }

        // Bouton Moins (-)
        if (target.classList.contains("fa-minus-circle") || target.classList.contains("minus-btn")) {
            const card = target.closest(".card");
            const qtySpan = card.querySelector(".quantity");
            let currentQty = parseInt(qtySpan.innerText);
            if (currentQty > 0) {
                qtySpan.innerText = currentQty - 1;
                updateTotalPrice();
            }
        }

        // Bouton Supprimer (Poubelle)
        if (target.classList.contains("fa-trash-alt") || target.classList.contains("delete-btn")) {
            const card = target.closest(".card");
            card.remove();
            updateTotalPrice();
        }

        // Bouton Like (Cœur)
        if (target.classList.contains("fa-heart") || target.classList.contains("heart-btn")) {
            target.classList.toggle("liked");
            // Fach kat-cliqui, tqder t-beddel lih l-loun b CSS via class .liked
            if (target.classList.contains("liked")) {
                target.style.color = "red";
            } else {
                target.style.color = "black";
            }
        }
    });
});