function subscribeUser() {
  let emailInput = document.getElementById("subscribeEmail");

  if (!emailInput) {
    return;
  }

  let emailValue = emailInput.value.trim();

  if (emailValue === "") {
    alert("Please enter your email first.");
    return;
  }

  if (!emailValue.includes("@") || !emailValue.includes(".")) {
    alert("Please enter a valid email.");
    return;
  }

  alert("Thank you for subscribing!");
  emailInput.value = "";
}

function getCart() {
  let cart = sessionStorage.getItem("cartItems");

  if (cart) {
    return JSON.parse(cart);
  } else {
    return [];
  }
}

function saveCart(cart) {
  sessionStorage.setItem("cartItems", JSON.stringify(cart));
}

function addToCart(bookName) {
  let cart = getCart();
  cart.push(bookName);
  saveCart(cart);
  alert(bookName + " added to cart");
}

function openCart() {
  let modal = document.getElementById("cartModal");
  let cartItemsList = document.getElementById("cartItems");

  if (!modal || !cartItemsList) {
    return;
  }

  let cart = getCart();
  cartItemsList.innerHTML = "";

  if (cart.length === 0) {
    cartItemsList.innerHTML = "<li>Your cart is empty.</li>";
  } else {
    for (let i = 0; i < cart.length; i++) {
      let li = document.createElement("li");
      li.textContent = cart[i];
      cartItemsList.appendChild(li);
    }
  }

  modal.style.display = "block";
}

function closeCart() {
  let modal = document.getElementById("cartModal");
  if (modal) {
    modal.style.display = "none";
  }
}

function clearCart() {
  sessionStorage.removeItem("cartItems");
  alert("Cart is cleared!");
  openCart();
}

function processOrder() {
  let cart = getCart();

  if (cart.length === 0) {
    alert("Your cart is already empty.");
    return;
  }

  sessionStorage.removeItem("cartItems");
  alert("Thank you for your order!");
  openCart();
}

function clearForm() {
  let form = document.getElementById("contactForm");
  if (form) {
    form.reset();
  }
}

document.addEventListener("DOMContentLoaded", function () {
  let contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();
      let phone = document.getElementById("phone").value.trim();
      let message = document.getElementById("message").value.trim();
      let customOrder = document.getElementById("customOrder").checked;

      if (name === "" || email === "" || message === "") {
        alert("Please enter your name, email, and message.");
        return;
      }

      let formData = {
        name: name,
        email: email,
        phone: phone,
        message: message,
        customOrder: customOrder,
      };

      localStorage.setItem(name, JSON.stringify(formData));
      alert("Thank you for your message, " + name + "!");
      contactForm.reset();
    });
  }
});
