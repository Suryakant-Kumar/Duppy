const URL = "https://dummyjson.com/products";

const itemsList = document.querySelector(".container");

let cart = []

async function getData() {
    const res = await fetch(URL);
    const data = await res.json();
    renderUi(data);
}

function renderUi(data) {
    const { products } = data;
    let i = 0;
    while (i < products.length) {
        const product = products[i];

        const card = document.createElement("div");
        const thumbnail = document.createElement("img");
        const productName = document.createElement("p");
        const productPrice = document.createElement("p");
        const addToCart = document.createElement("button");
        const qtyRow = document.createElement("div");
        const minus = document.createElement("button");
        const qty = document.createElement("span");
        const plus = document.createElement("button");

        thumbnail.setAttribute("src", products[i].thumbnail);
        productName.innerText = products[i].title;
        productPrice.innerText = `$${products[i].price}`;
        addToCart.innerText = "Add to Cart";
        minus.innerText = "-";
        plus.innerText = "+";
        qty.innerText = 1;



        card.className = "card";
        productName.className = "product-name";
        productPrice.className = "product-price";
        addToCart.className = "add-to-cart";
        qtyRow.className = "qty-row hidden";

        let count = 0;
        addToCart.onclick = function () {
            count = 1;
            qty.innerText = count;
            addToCart.classList.add("hidden");
            qtyRow.classList.remove("hidden");
            const alreadyInCart = cart.some(item => item.id === product.id);

            if (!alreadyInCart) {
                product["userCartQty"] = count;
                cart.push(product);
            }
            console.log(cart);
        };

        plus.onclick = function () {
            count++;
            qty.innerText = count;
            product["userCartQty"] = count;
            console.log(cart);
        };

        minus.onclick = function () {
            count--;
            if (count == 0) {
                qtyRow.classList.add("hidden");
                addToCart.classList.remove("hidden");
            }
            qty.innerText = count;
            product["userCartQty"] = count;
            console.log(cart);
        };



        qtyRow.append(minus, qty, plus);
        card.append(thumbnail, productName, productPrice, addToCart, qtyRow);
        itemsList.appendChild(card);
        i++;
    }
}

function cartRedirect() {
    location.href = "/cart.html"
    console.log(cart)
}

getData();