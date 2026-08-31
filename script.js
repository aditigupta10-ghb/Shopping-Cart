const cart = [];


// Add Item

function addItem(name, price) {

    // Check if item already exists

    const existingItem = cart.find(
        item => item.name === name
    );


    if (existingItem) {

        existingItem.quantity++;

    } 
    else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }


    display();

}


// Increase Quantity

function increaseQuantity(index) {

    cart[index].quantity++;

    display();

}


// Decrease Quantity

function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } 
    else {

        cart.splice(index, 1);

    }


    display();

}


// Remove Item

function removeItem(index) {

    cart.splice(index, 1);

    display();

}


// Clear Cart

function clearCart() {

    cart.length = 0;

    display();

}


// Checkout

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }


    alert(
        "Order placed successfully! 🎉"
    );

    cart.length = 0;

    display();

}


// Display Cart

function display() {

    const list =
        document.getElementById("cart");

    const total =
        document.getElementById("total");

    const cartCount =
        document.getElementById("cartCount");

    const emptyCart =
        document.getElementById("emptyCart");


    list.innerHTML = "";


    let totalPrice = 0;

    let totalItems = 0;


    cart.forEach((item, index) => {

        const subtotal =
            item.price * item.quantity;


        totalPrice += subtotal;

        totalItems += item.quantity;


        list.innerHTML += `

            <li class="cart-item">

                <div class="item-info">

                    <h3>
                        ${item.name}
                    </h3>

                    <span class="item-price">
                        ₹${item.price} each
                    </span>

                </div>


                <div class="quantity">

                    <button
                        onclick="decreaseQuantity(${index})">
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="increaseQuantity(${index})">
                        +
                    </button>

                </div>


                <div class="subtotal">

                    ₹${subtotal}

                </div>


                <button
                    class="remove-btn"
                    onclick="removeItem(${index})">

                    Remove

                </button>

            </li>

        `;

    });


    // Total price

    total.innerText =
        `Total: ₹${totalPrice.toLocaleString("en-IN")}`;


    // Cart count

    cartCount.innerText =
        `${totalItems} ${
            totalItems === 1
                ? "Item"
                : "Items"
        }`;


    // Empty cart message

    if (cart.length === 0) {

        emptyCart.style.display = "block";

    } 
    else {

        emptyCart.style.display = "none";

    }

}


// Initial Display

display();