const foods = [
    { name: "Burger", price: 120, image: "https://cdn.pixabay.com/photo/2014/10/23/18/05/burger-500054_1280.jpg" },
    { name: "Pizza", price: 250, image: "https://cdn.pixabay.com/photo/2021/12/30/11/33/italian-cuisine-6903774_1280.jpg" },
    { name: "Dosa", price: 80, image: "https://png.pngtree.com/thumb_back/fh260/background/20230611/pngtree-dosa-is-sitting-on-a-plate-and-sauce-image_2887017.jpg" },
    { name: "Pasta", price: 180, image: "https://static.vecteezy.com/system/resources/previews/027/144/753/original/penne-pasta-with-tomato-sauce-parmesan-cheese-and-basil-on-transparent-background-png.png" },
    { name: "Sandwich", price: 90, image: "https://tse2.mm.bing.net/th/id/OIP.FnC30gM0AE6rE1UK7ugrewHaE8?pid=Api&P=0&h=180" },
    { name: "French Fries", price: 100, image: "https://tse3.mm.bing.net/th/id/OIP.JaytWyZs9bA0_WlvQkF_KQHaEJ?pid=Api&P=0&h=180" },
    { name: "Ice Cream", price: 70, image: "https://tse4.mm.bing.net/th/id/OIP.TaDOmYcU8-0ozg8fyMOORAHaE7?pid=Api&P=0&h=180" },
    { name: "Momos", price: 100, image: "https://tse4.mm.bing.net/th/id/OIP.oyaRq9NBT_LEC7HUt2zbIwHaEK?pid=Api&P=0&h=180" }
];

let cart = [];
let orderType = "";

const menuDiv = document.getElementById("menu");
const cartDiv = document.getElementById("cart");
const totalText = document.getElementById("total");


// 🔹 Show Food Items
foods.forEach((food, index) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${food.image}" width="150">
        <h3>${food.name}</h3>
        <p>₹${food.price}</p>
        <button onclick="addToCart(${index})">Add to Cart</button>
    `;

    menuDiv.appendChild(card);
});


// 🔹 Add to Cart
function addToCart(index) {
    const item = foods[index];

    const existing = cart.find(food => food.name === item.name);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCart();
}


// 🔹 Update Cart
function updateCart() {
    cartDiv.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        cartDiv.innerHTML += `
            <div style="margin-bottom:10px;">
                <strong>${item.name}</strong> - ₹${item.price} × ${item.quantity}
                <br>
                <button onclick="increase(${index})">+</button>
                <button onclick="decrease(${index})">-</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    totalText.innerText = "Total: ₹" + total;
}


// 🔹 Increase Quantity
function increase(index) {
    cart[index].quantity += 1;
    updateCart();
}


// 🔹 Decrease Quantity
function decrease(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        cart.splice(index, 1);
    }
    updateCart();
}


// 🔹 Remove Item
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}


// 🔹 Select Order Type (ONLY ONE FUNCTION NOW)
function selectOrderType(type) {
    orderType = type;

    const form = document.getElementById("tableForm");

    if (type === "Table Booking") {
        form.style.display = "block";
    } else {
        form.style.display = "none";
    }
}


// 🔹 Place Order
function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (!orderType) {
        alert("Please select Table Booking or Takeaway!");
        return;
    }

    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (orderType === "Table Booking") {

        const name = document.getElementById("customerName").value;
        const guests = document.getElementById("guests").value;
        const time = document.getElementById("bookingTime").value;

        if (!name || !guests || !time) {
            alert("Please fill all booking details!");
            return;
        }

        alert(
            "Table Booked Successfully!\n\n" +
            "Name: " + name +
            "\nGuests: " + guests +
            "\nTime: " + time +
            "\nTotal: ₹" + total
        );

    } else {
        alert("Takeaway Order Placed Successfully!\n\nTotal: ₹" + total);
    }

    cart = [];
    updateCart();
}