const navbar = document.getElementById("navbar");
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", function () {

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  cards.forEach(card => {
    const position = card.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {
      card.classList.add("show");
    }
  });

});