const fotos = ["img/pixie.jpg", "img/bob.jpg", "img/ondas_suaves.jpg", "img/rizos.jpg", "img/recogido_bajo.jpg"];
const nombres = ["Corte pixie", "Corte bob", "Ondas suaves", "Rizos definidos", "Recogido bajo"];
let indice = 0;
const imagen = document.querySelector("#visor");
const boton = document.querySelector("#siguiente");
const nombre = document.querySelector("#nombre");

boton.addEventListener("click", () => {
  indice = (indice + 1) % fotos.length;
  imagen.src = fotos[indice];
  nombre.textContent = nombres[indice];
});
