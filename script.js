const products = [
    {
        id: 1,
        name: "Chocolate Glaze",
        flavor: "Chocolate",
        price: 80,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHOmB13ugJB_Vt5NQR4SJUhX2tkXsOz0ckkClKc3NwRw&s=10"
    },

    {
        id: 2,
        name: "Strawberry Cream",
        flavor: "Strawberry",
        price: 100,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8hb-O8l9A3YrHWwUkCDByTl_dsRW2g9NBz16raYCxYUHj2MzZYEShwj0&s=10"
    },

    {
        id: 3,
        name: "Oreo Crunch",
        flavor: "Oreo",
        price: 120,
        image: "https://cdn.dotpe.in/longtail/store-items/8003470/mpq1FS1O.jpeg"
    },

    {
        id: 4,
        name: "Pistachio Delight",
        flavor: "Pistachio",
        price: 130,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRThFp77-xq8nXEe8yqLzseBURVJFoV8ZXh1XLYp4buS0Sg5fIpF1d-X4&s=10"
    }
];


const productContainer = document.getElementById("productContainer");

let cart = [];

const cartContainer = document.getElementById("cartContainer");

const cartTotal = document.getElementById("cartTotal");

const searchInput = document.getElementById("searchInput");

const categoryButtons = document.querySelectorAll(".category-btn");

const priceFilter = document.getElementById("priceFilter");

let selectedCategory = "All";


function displayProducts(productList) {

    productContainer.innerHTML = "";

    productList.forEach(function(product) {

        const productCard = document.createElement("div");

        productCard.className =
            "bg-pink-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition";

        productCard.innerHTML = `
           <img
    src="${product.image}"
    alt="${product.name}"
    class="w-full h-56 object-cover cursor-pointer"
    onclick="previewImage('${product.image}', '${product.name}')"
>

            <div class="p-5">

                <h3 class="text-xl font-bold text-gray-800">
                    ${product.name}
                </h3>

                <p class="text-gray-500 mt-2">
                    ${product.flavor}
                </p>

                <div class="flex justify-between items-center mt-4">

                    <span class="text-pink-600 font-bold text-lg">
                        ₹${product.price}
                    </span>

                    <button
    onclick="addToCart(${product.id})"
    class="bg-pink-600 text-white px-4 py-2 rounded-full hover:bg-pink-700">
    Add to Cart
</button>

                </div>

            </div>
        `;

        productContainer.appendChild(productCard);

    });
}




// Initial display
displayProducts(products);


function applyFilters() {

    const searchText = searchInput.value.toLowerCase();

    const maxPrice = priceFilter.value;


    const filteredProducts = products.filter(function(product) {

        // Search condition
        const matchesSearch =
            product.name.toLowerCase().includes(searchText);


        // Category condition
        const matchesCategory =
            selectedCategory === "All" ||
            product.flavor === selectedCategory;


        // Price condition
        const matchesPrice =
            maxPrice === "all" ||
            product.price <= Number(maxPrice);


        return matchesSearch &&
               matchesCategory &&
               matchesPrice;

    });


    displayProducts(filteredProducts);
}


// Search
searchInput.addEventListener("input", function() {

    applyFilters();

});


// Category
categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory =
            button.getAttribute("data-category");

        applyFilters();

    });

});


// Price
priceFilter.addEventListener("change", function() {

    applyFilters();

});



function displayCart() {

    cartContainer.innerHTML = "";

    let total = 0;


    cart.forEach(function(product) {

        const subtotal =
            product.price * product.quantity;

        total = total + subtotal;


        const cartItem = document.createElement("div");

        cartItem.className =
            "bg-white p-5 rounded-xl shadow flex flex-col sm:flex-row justify-between items-center gap-4";


        cartItem.innerHTML = `

            <div>

                <h3 class="font-bold text-gray-800">
                    ${product.name}
                </h3>

                <p class="text-gray-500">
                    ₹${product.price} × ${product.quantity}
                </p>

            </div>


            <div class="flex items-center gap-3">

                <button
                    onclick="decreaseQuantity(${product.id})"
                    class="w-8 h-8 bg-gray-200 rounded-full">
                    -
                </button>


                <span class="font-bold">
                    ${product.quantity}
                </span>


                <button
                    onclick="increaseQuantity(${product.id})"
                    class="w-8 h-8 bg-pink-600 text-white rounded-full">
                    +
                </button>

            </div>


            <div class="font-bold text-pink-600">
                ₹${subtotal}
            </div>


            <button
                onclick="removeFromCart(${product.id})"
                class="text-red-500 hover:text-red-700">
                Remove
            </button>

        `;


        cartContainer.appendChild(cartItem);

    });


    cartTotal.textContent = `₹${total}`;

}


function increaseQuantity(productId) {

    const product = cart.find(function(product) {

        return product.id === productId;

    });


    if (product) {

        product.quantity++;

    }


    displayCart();

}


function decreaseQuantity(productId) {

    const product = cart.find(function(product) {

        return product.id === productId;

    });


    if (product) {

        product.quantity--;

        
        if (product.quantity === 0) {

            removeFromCart(productId);

            return;

        }

    }


    displayCart();

}




function removeFromCart(productId) {

    cart = cart.filter(function(product) {

        return product.id !== productId;

    });

    displayCart();

}


function addToCart(productId) {

    const existingProduct = cart.find(function(product) {
        return product.id === productId;
    });


    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        const product = products.find(function(product) {
            return product.id === productId;
        });

        cart.push({
            ...product,
            quantity: 1
        });

    }


    displayCart();
}


function previewImage(image, name) {

    const modal = document.getElementById("imageModal");

    const previewImage =
        document.getElementById("previewImage");

    const previewName =
        document.getElementById("previewName");


    previewImage.src = image;

    previewImage.alt = name;

    previewName.textContent = name;


    modal.classList.remove("hidden");
}


function closeImagePreview() {

    const modal =
        document.getElementById("imageModal");

    modal.classList.add("hidden");

}


function addComboToCart(comboName, comboPrice) {

    const existingCombo = cart.find(function(item) {

        return item.name === comboName;

    });


    if (existingCombo) {

        existingCombo.quantity++;

    } else {

        cart.push({

            id: Date.now(),

            name: comboName,

            price: comboPrice,

            quantity: 1,

            isCombo: true

        });

    }


    displayCart();

}


const orderForm = document.getElementById("orderForm");

const fullName = document.getElementById("customerName");
const email = document.getElementById("customerEmail");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phone = document.getElementById("customerPhone");
const phoneError = document.getElementById("phoneError");
const address = document.getElementById("customerAddress");
const addressError = document.getElementById("addressError");
const orderDate = document.getElementById("orderDate");
const today = new Date().toISOString().split("T")[0];



orderDate.min = today;
const dateError = document.getElementById("dateError");
const orderTime = document.getElementById("orderTime");
const timeError = document.getElementById("timeError");
const orderSuccess = document.getElementById("orderSuccess");
const orderSummarySection =
    document.getElementById("orderSummarySection");

const summaryOrderId =
    document.getElementById("summaryOrderId");

const summaryName =
    document.getElementById("summaryName");

const summaryEmail =
    document.getElementById("summaryEmail");

const summaryPhone =
    document.getElementById("summaryPhone");

const summaryAddress =
    document.getElementById("summaryAddress");

const summaryDate =
    document.getElementById("summaryDate");

const summaryTime =
    document.getElementById("summaryTime");

    const summaryNotes =
    document.getElementById("summaryNotes");

    const orderNotes =
    document.getElementById("orderNotes");

const summaryItems =
    document.getElementById("summaryItems");




const summaryTotal =
    document.getElementById("summaryTotal");


    const summarySubtotal =
    document.getElementById("summarySubtotal");


function displayOrderSummary(name, email, phone, address, date, time,notes) {

    const orderId =
        "DD-" + Date.now();

    summaryOrderId.textContent = orderId;

    summaryName.textContent = name;
    summaryEmail.textContent = email;
    summaryPhone.textContent = phone;
    summaryAddress.textContent = address;
    summaryDate.textContent = date;
    summaryTime.textContent = time;
    summaryNotes.textContent = notes;

    summaryItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(product) {

        const subtotal =
            product.price * product.quantity;

        total = total + subtotal;

        const item = document.createElement("div");

        item.className =
            "flex justify-between bg-white p-4 rounded-xl";

        item.innerHTML = `
            <span>
                ${product.name} × ${product.quantity}
            </span>

            <span class="font-bold text-pink-600">
                ₹${subtotal}
            </span>
        `;

        summaryItems.appendChild(item);

    });
    summarySubtotal.textContent = `₹${total}`;

    summaryTotal.textContent = `₹${total}`;

    orderSummarySection.classList.remove("hidden");

    orderSummarySection.scrollIntoView({
        behavior: "smooth"
    });
}

orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
    orderSuccess.textContent = "🛒 Please add at least one donut to your cart";
    return;
}

    const nameValue = fullName.value.trim();
    const emailValue = email.value.trim();
    const phoneValue = phone.value.trim();
    const addressValue = address.value.trim();
   const dateValue = orderDate.value;
   const timeValue = orderTime.value;
   
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    addressError.textContent = "";
    dateError.textContent = "";
    timeError.textContent = "";
    orderSuccess.textContent = "";

    if (nameValue === "") {
        nameError.textContent = "Please enter your full name";
        return;
    }

    if (emailValue === "") {
        emailError.textContent = "Please enter your email";
        return;
    }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(emailValue)) {
    emailError.textContent = "Please enter a valid email address";
    return;
}

    if (phoneValue === "") {
    phoneError.textContent = "Please enter your phone number";
    return;
}

if (addressValue === "") {
    addressError.textContent = "Please enter your address";
    return;
}

if (dateValue === "") {
    dateError.textContent = "Please select a pickup date";
    return;
}
if (dateValue < today) {
    dateError.textContent = "Pickup date cannot be in the past";
    return;
}

if (timeValue === "") {
    timeError.textContent = "Please select a pickup time";
    return;
}



 const phonePattern = /^[0-9]{10}$/;


if (!phonePattern.test(phoneValue)) {
    phoneError.textContent = "Please enter a valid 10-digit phone number";
    return;
}

displayOrderSummary(
    nameValue,
    emailValue,
    phoneValue,
    addressValue,
    dateValue,
    timeValue,
    orderNotes.value
);


orderSuccess.textContent = "🎉 Order placed successfully!";

orderForm.reset();

cart = [];

displayCart();

    console.log("Name and Email are valid");
});


const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

});


const cartButton = document.getElementById("cartButton");
const cartSection = document.getElementById("cartSection");

cartButton.addEventListener("click", function() {

    cartSection.scrollIntoView({
        behavior: "smooth"
    });

});


const directionToggle = document.getElementById("directionToggle");

directionToggle.addEventListener("click", function() {

    if (document.body.dir === "rtl") {
        document.body.dir = "ltr";
    } else {
        document.body.dir = "rtl";
    }

});