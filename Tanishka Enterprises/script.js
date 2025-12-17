/* IMAGE SLIDER */
const images = [
  "https://via.placeholder.com/900x300?text=Cleaning+Service+1",
  "https://via.placeholder.com/900x300?text=Office+Cleaning",
  "https://via.placeholder.com/900x300?text=Deep+Cleaning"
];

let index = 0;
const slider = document.getElementById("slider-img");

setInterval(() => {
  index = (index + 1) % images.length;
  slider.src = images[index];
}, 3000);

/* COUNTER ANIMATION */
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  let start = 0;
  const target = +counter.getAttribute("data-target");
  const speed = 50;

  const updateCount = () => {
    if (start < target) {
      start += Math.ceil(target / speed);
      counter.innerText = start;
      setTimeout(updateCount, 50);
    } else {
      counter.innerText = target;
    }
  };
  updateCount();
});

function toggleFAQ(element) {
  const currentItem = element.parentElement;
  const allItems = document.querySelectorAll(".faq-item");

  // Auto close other FAQs
  allItems.forEach(item => {
    if (item !== currentItem) {
      item.classList.remove("active");
    }
  });

  // Toggle current
  currentItem.classList.toggle("active");
}

function sendToWhatsApp(e, service) {
  e.preventDefault();

  const form = e.target;
  const name = form.querySelector('input[name="name"]').value;
  const phone = form.querySelector('input[name="phone"]').value;
  const date = form.querySelector('input[name="date"]').value;
  const address = form.querySelector('textarea[name="address"]').value;

  const msg = `*New Booking - Tanishka Enterprises*%0A
Service: ${service}%0A
Name: ${name}%0A
Phone: ${phone}%0A
Date: ${date}%0A
Address: ${address}`;

  const url = `https://wa.me/919099699611?text=${msg}`;
  window.open(url, '_blank');

  return false;
}