const fotos = ["img/pixie.jpg", "img/bob.jpg", "img/ondas_suaves.jpg", "img/rizos.jpg", "img/recogido_bajo.jpg"];
let indice = 0;
const imagen = document.querySelector("#visor img");
const boton = document.querySelector("#siguiente");

boton.addEventListener("click", () => {
  indice = (indice + 1) % fotos.length;
  imagen.src = fotos[indice];
});