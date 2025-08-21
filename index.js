// Selecciona todos los productos
const productos = document.querySelectorAll('.productos div');

// Agrega un evento de clic a cada producto
productos.forEach((producto) => {
    producto.addEventListener('click', () => {
        // Redirige a productos.html
        window.location.href = 'producto.html';
    });
});

// Selecciona el contenedor de productos y las flechas
const contenedorProductos = document.querySelector('.productos');
const flechaIzquierda = document.querySelector('.flecha.izquierda');
const flechaDerecha = document.querySelector('.flecha.derecha');

// Función para desplazar hacia la izquierda
flechaIzquierda.addEventListener('click', () => {
    contenedorProductos.scrollBy({
        left: -300, // Desplaza 300px hacia la izquierda
        behavior: 'smooth', // Movimiento suave
    });
});


// Función para desplazar hacia la derecha
flechaDerecha.addEventListener('click', () => {
    contenedorProductos.scrollBy({
        left: 300, // Desplaza 300px hacia la derecha
        behavior: 'smooth', // Movimiento suave
    });
});

const botonSumar = document.querySelector('.boton-sumar');
const botonRestar = document.querySelector('.boton-restar');
const cantidadInput = document.querySelector('.cantidad input');
// Inicializa la cantidad en 1
let cantidad = 1;
// Actualiza el valor del input con la cantidad actual
cantidadInput.value = cantidad;
// Agrega evento de clic al botón de sumar
botonSumar.addEventListener('click', () => {
    cantidad++;
    cantidadInput.value = cantidad; // Actualiza el valor del input
});

