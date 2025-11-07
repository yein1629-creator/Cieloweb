
document.addEventListener("DOMContentLoaded", () => {
  const titulo = document.querySelector(".hero h1");
  titulo.classList.add("animacion-titulo");
});


const enlaces = document.querySelectorAll('a[href^="#"]');

enlaces.forEach(enlace => {
  enlace.addEventListener("click", function(e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute("href"));
    destino.scrollIntoView({ behavior: "smooth" });
  });
});
