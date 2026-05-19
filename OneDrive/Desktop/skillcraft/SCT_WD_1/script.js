const navbar =
document.getElementById("navbar");

const menuToggle =
document.getElementById("menu-toggle");

const navLinks =
document.getElementById("nav-links");


// NAVBAR SCROLL EFFECT

window.addEventListener("scroll", function(){

  if(window.scrollY > 50){

    navbar.classList.add("scrolled");

  }

  else{

    navbar.classList.remove("scrolled");

  }

});


// MOBILE MENU

menuToggle.addEventListener("click", function(){

  navLinks.classList.toggle("active");

});