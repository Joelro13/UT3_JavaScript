# UT3_JavaScript – Elige tu estilo

Tarea 2 de Lenguajes de Marcas: catálogo de cinco estilos de peluquería con un visor de fotos hecho en JavaScript.

## Autores
- Jose Cano Semitiel
- Joel Rodríguez Payá

## Web publicada
https://joelro13.github.io/UT3_JavaScript/

## Cómo se usa
1. En la página principal (`index.html`) se pulsa **Consultar**.
2. Se abre el catálogo (`catalogo.html`) con la primera foto ampliada.
3. Cada vez que se pulsa **Siguiente** se muestra el estilo siguiente. Después del quinto vuelve al primero.

## Archivos del proyecto
- **index.html**: página principal con el enlace *Consultar* al catálogo.
- **catalogo.html**: el visor (foto grande, nombre del estilo y botón *Siguiente*) y debajo las cinco miniaturas.
- **estilos.css**: el diseño de las dos páginas.
- **script.js**: la lógica del visor.
- **img/**: las cinco fotos guardadas en local, para que funcione sin conexión.

## Cómo funciona el JavaScript
- **Array `fotos`**: guarda las rutas de las cinco imágenes en orden.
- **Array `nombres`**: guarda el nombre de cada estilo en el mismo orden que las fotos.
- **Variable `indice`**: indica qué foto se está viendo. Empieza en 0, que es la primera posición del array.
- **`querySelector`**: sirve para seleccionar en el HTML la imagen grande (`#visor`), el botón (`#siguiente`) y el título (`#nombre`).
- **`querySelectorAll`**: selecciona las cinco miniaturas a la vez (`#catalogo img`).
- **Función `mostrarFoto()`**: cambia el atributo `src` de la imagen por la ruta que toca según el índice. También cambia el texto alternativo (`alt`), el nombre del estilo y la miniatura marcada.
- **`addEventListener("click", ...)`**: hace que, al pulsar *Siguiente*, el índice aumente en 1 y se llame a `mostrarFoto()`.
- **Operador `%` (resto)**: `(indice + 1) % fotos.length` hace que, al llegar a la quinta foto (índice 4), el siguiente valor sea 0 y se vuelva a la primera. Por ejemplo, 5 % 5 = 0.

La foto cambia sin recargar la página porque solo se modifica el atributo `src` de la imagen que ya existe.

## Cómo se marca la miniatura activa
- En CSS, todas las miniaturas tienen un borde de 4px transparente.
- La clase `activa` le pone a ese borde el color verde.
- En cada clic, el JavaScript quita la clase `activa` a todas las miniaturas y se la pone solo a la que coincide con el índice. Como el borde ya existía, la imagen no se mueve al marcarla.

## Diseño (CSS)
- El visor usa **flexbox** para poner la foto y el texto uno al lado del otro.
- `object-fit: cover` hace que las fotos llenen el recuadro sin deformarse.
- El enlace *Consultar* tiene la clase `consultar`, que lo muestra como un botón del mismo verde que *Siguiente*.
- Con **`@media (max-width: 700px)`**, en pantallas pequeñas como un móvil la foto se coloca encima del texto, los títulos se hacen más pequeños y las miniaturas pueden pasar a otra fila.
- La etiqueta `<meta name="viewport">` hace que en el móvil la página se vea a su tamaño real y no reducida.

## Publicación
El repositorio es público y está publicado con **GitHub Pages** desde la rama `main`, carpeta raíz. Por eso `index.html` es la página que se abre al entrar en la URL.
