document.addEventListener("DOMContentLoaded", function () {

  /* ================= TESTIMONIAL SLIDER ================= */
  const slides = document.getElementById("slides");
  const dotsContainer = document.getElementById("dots");
  const cards = document.querySelectorAll(".card");

  if (slides && dotsContainer && cards.length) {

    let index = 0;
    const visibleCards = 4;
    const totalSlides = Math.ceil(cards.length / visibleCards);
    const cardWidth = cards[0].offsetWidth + 20;

    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement("span");
      dot.addEventListener("click", () => moveSlide(i));
      dotsContainer.appendChild(dot);
    }

    if (dotsContainer.children.length > 0) {
      dotsContainer.children[0].classList.add("active");
    }

    function moveSlide(i) {
      index = i;
      slides.style.transform =
        `translateX(-${i * cardWidth * visibleCards}px)`;

      document.querySelectorAll(".dots span")
        .forEach(dot => dot.classList.remove("active"));

      dotsContainer.children[i].classList.add("active");
    }

    setInterval(() => {
      index = (index + 1) % totalSlides;
      moveSlide(index);
    }, 2000);
  }


  /* ================= TOGGLE ================= */
  const buttons = document.querySelectorAll(".toggle-btn");
  const stays = document.querySelector(".stays");
  const sale = document.querySelector(".sale");

  const stayFilterBox = document.querySelector(".stays-filter");
  const saleFilterBox = document.querySelector(".sale-filter");

  if (buttons.length && stays && sale && stayFilterBox && saleFilterBox) {

    stays.style.display = "grid";
    sale.style.display = "none";

    stayFilterBox.style.display = "flex";
    saleFilterBox.style.display = "none";

    buttons.forEach((btn, index) => {
      btn.addEventListener("click", () => {

        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        if (index === 0) {
          stays.style.display = "grid";
          sale.style.display = "none";

          stayFilterBox.style.display = "flex";
          saleFilterBox.style.display = "none";

        } else {
          stays.style.display = "none";
          sale.style.display = "grid";

          stayFilterBox.style.display = "none";
          saleFilterBox.style.display = "flex";
        }

      });
    });
  }

    /* ================= STAY FILTER ================= */

  const stayFilter = document.getElementById("stayFilter");
const stayCards = document.querySelectorAll(".stays .property-card");

if (stayFilter) {
  stayFilter.addEventListener("change", () => {

    const value = stayFilter.value;

    stayCards.forEach(card => {
      const type = card.dataset.type;

      card.style.display =
        value === "all" || type === value ? "block" : "none";
    });

  });
}

  /* ================= SALE FILTER ================= */
  const saleFilter = document.getElementById("saleFilter");
  const saleCards = document.querySelectorAll(".sale .property-card");

  if (saleFilter) {
    saleFilter.addEventListener("change", () => {

      const value = saleFilter.value;

      saleCards.forEach(card => {
        const city = card.dataset.city;

        card.style.display =
          value === "all" || city === value ? "block" : "none";
      });

    });
  }

/* ================= BOOKING FORM ================= */

const form = document.getElementById("bookingForm");
const msg = document.getElementById("successMsg");

if (form && msg) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    form.style.display = "none";
    msg.style.display = "block";
  });
}


});