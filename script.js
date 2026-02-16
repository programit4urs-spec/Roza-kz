// Scroll to catalog
function scrollToCatalog() {
  document.getElementById("catalog").scrollIntoView({
    behavior: "smooth"
  });
}


// Store selected product
let selectedProduct = "";


// Open order form when clicking Order button
function order(productName) {

  selectedProduct = productName;

  const form = document.getElementById("orderForm");

  form.classList.remove("hidden");

  form.scrollIntoView({
    behavior: "smooth"
  });

}


// Show card fields only if Card selected
function showPayment() {

  const payment = document.getElementById("payment").value;

  const cardBox = document.getElementById("fakeCard");

  if (payment === "Card") {
    cardBox.classList.remove("hidden");
  } else {
    cardBox.classList.add("hidden");
  }

}


// Send order (demo)
function sendOrder(event) {

  event.preventDefault();

  const inputs = document.querySelectorAll("#orderForm input");
  const payment = document.getElementById("payment").value;

  let data = [];

  inputs.forEach(input => {
    data.push(input.value);
  });

  if (!selectedProduct) {
    alert("No product selected");
    return;
  }

  if (!payment) {
    alert("Please select payment method");
    return;
  }

  alert(
    "Order confirmed!\n\n" +
    "Product: " + selectedProduct + "\n" +
    "Customer: " + data[0] + " " + data[1] + "\n" +
    "Country: " + data[5] + "\n" +
    "Payment: " + payment + "\n\n" +
    "ROZA KZ will contact you soon."
  );

  document.getElementById("orderForm").classList.add("hidden");

}
// LUXURY SCROLL ANIMATION

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");

    }

  });

}, {
  threshold: 0.15
});


// Apply animation when page loads
window.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(
    ".product, .craft-item, .factory-box, section, h2, .review"
  ).forEach(el => {

    el.classList.add("hidden-start");

    observer.observe(el);

  });

});
// HEADER SCROLL LUXURY EFFECT

window.addEventListener("scroll", () => {

const header = document.querySelector("header");

if(window.scrollY > 50){
header.classList.add("scrolled");
}else{
header.classList.remove("scrolled");
}

});


// HERO PARALLAX EFFECT

window.addEventListener("scroll", () => {

const hero = document.querySelector(".hero");

if(hero){
hero.style.backgroundPositionY = window.scrollY * 0.5 + "px";
}

});
// ===============================
// CINEMATIC FACTORY REVEAL (WORLD-CLASS)
// ===============================

const craftObserver = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");

    }

  });

}, {
  threshold: 0.2
});


// Activate cinematic animation for factory items
document.querySelectorAll(".craft-item").forEach(item => {

  craftObserver.observe(item);

});
// FACTORY CINEMATIC ANIMATION

document.querySelectorAll(".factory-item").forEach(el => {
observer.observe(el);
});
