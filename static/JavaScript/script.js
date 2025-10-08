document.addEventListener("DOMContentLoaded", () => {
    const productCards = document.querySelectorAll('.product-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // Add class when in view
            } else {
                entry.target.classList.remove('show'); // Remove class when out of view
            }
        });
    }, {
        threshold: 0.2 // Trigger when 20% of the card is visible
    });

    productCards.forEach(card => observer.observe(card));

    const hamburger = document.getElementById('hamburger');
    const navbar = document.getElementById('navbar');

    if(hamburger && navbar){
        hamburger.addEventListener('click', () => {
            navbar.classList.toggle('active');
        });
    }

    const hero = document.getElementById("hero");
    if(hero){
        hero.querySelectorAll("h4, h1, span, button").forEach(el => {
            el.classList.add("animate");
        });
    }

    // PRODUCT PAGE: Add to Cart
    const addToCartButtons = document.querySelectorAll(".btn-dark");
    if(addToCartButtons.length > 0){
        addToCartButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();

                const card = btn.closest(".card");
                if(!card) return;

                const nameElem = card.querySelector(".card-title");
                const priceElem = card.querySelector(".fw-bold");
                const imageElem = card.querySelector("img");

                if(!nameElem || !priceElem || !imageElem) return;

                const name = nameElem.innerText;
                const priceText = priceElem.innerText;
                const price = parseInt(priceText.replace(/[^0-9]/g, ""));
                const image = imageElem.src;

                const product = {
                    id: Date.now(),
                    name,
                    price,
                    image,
                    quantity: 1
                };

                let cart = JSON.parse(localStorage.getItem("cart")) || [];

                const existing = cart.find(p => p.name === product.name);
                if(existing){
                    existing.quantity += 1;
                } else {
                    cart.push(product);
                }

                localStorage.setItem("cart", JSON.stringify(cart));

                alert(`${name} added to cart!`);
            });
        });
    }

    // CART PAGE: Render Cart
    const cartItemsContainer = document.getElementById("cart-items");
    const totalPriceEl = document.getElementById("total-price");

    if(cartItemsContainer && totalPriceEl){
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        function renderCart(){
            cartItemsContainer.innerHTML = "";

            if(cart.length === 0){
                cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
                totalPriceEl.innerText = "Total: ₹0";
                return;
            }

            let total = 0;

            cart.forEach((product, index) => {
                total += product.price * product.quantity;

                const div = document.createElement("div");
                div.classList.add("cart-item", "d-flex", "align-items-center", "mb-3");
                div.innerHTML = `
                    <img src="${product.image}" alt="${product.name}" style="width: 80px; height: 80px; object-fit: cover; margin-right: 15px;">
                    <div class="flex-grow-1">
                        <h5>${product.name}</h5>
                        <p>Price: ₹${product.price}</p>
                        <p>Quantity: 
                            <button class="decrease btn btn-sm btn-outline-secondary">-</button>
                            <span class="quantity">${product.quantity}</span>
                            <button class="increase btn btn-sm btn-outline-secondary">+</button>
                        </p>
                    </div>
                    <button class="remove btn btn-sm btn-danger">Remove</button>
                `;

                div.querySelector(".increase").addEventListener("click", () => {
                    product.quantity += 1;
                    saveCart();
                    renderCart();
                });

                div.querySelector(".decrease").addEventListener("click", () => {
                    if(product.quantity > 1){
                        product.quantity -= 1;
                        saveCart();
                        renderCart();
                    }
                });

                div.querySelector(".remove").addEventListener("click", () => {
                    cart.splice(index, 1);
                    saveCart();
                    renderCart();
                });

                cartItemsContainer.appendChild(div);
            });

            totalPriceEl.innerText = `Total: ₹${total}`;
        }

        function saveCart(){
            localStorage.setItem("cart", JSON.stringify(cart));
        }

        renderCart();
    }
});
