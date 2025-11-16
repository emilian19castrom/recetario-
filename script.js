// === script.js ===

// Seleccionamos el botón por su ID
const botonMostrar = document.getElementById('mostrarRecetasBtn');

// Agregamos un evento al botón para hacer scroll hacia la sección de recetas
botonMostrar.addEventListener('click', () => {
  // Obtenemos la sección de recetas
  const seccionRecetas = document.getElementById('recetas');
  
  // Hacemos scroll suave hacia esa parte
  seccionRecetas.scrollIntoView({ behavior: 'smooth' });
});