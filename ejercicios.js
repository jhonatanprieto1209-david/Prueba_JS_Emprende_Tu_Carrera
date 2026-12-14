// Prueba de JavaScript — Practicante de desarrollo de software (DTI, Emprende Tu Carrera)
//
// Completa las 5 funciones. No cambies sus nombres ni lo que reciben.
// Para probar en tu computador:  node --test
// (necesitas Node.js 18 o superior; no hay que instalar nada más)

/**
 * 1. Total de un carrito de compras.
 * Recibe una lista de productos con { nombre, precio, cantidad } y devuelve el total (precio × cantidad).
 * Si la lista está vacía, devuelve 0.
 * Ejemplo: sumarCarrito([{ nombre: 'Lápiz', precio: 1000, cantidad: 3 }]) → 3000
 */
function sumarCarrito(items) {
    let total = 0;
    for (const item of items) total += item.precio * item.cantidad;
    return total;
}

/**
 * 2. Contar vocales.
 * Devuelve cuántas vocales (a, e, i, o, u) tiene el texto, sin importar mayúsculas ni tildes.
 * Ejemplo: contarVocales('Canción') → 3
 */
function contarVocales(texto) {
    return (texto.match(/[aeiou]/gi)) || [].length;
}

/**
 * 3. ¿Es palíndromo?
 * Devuelve true si el texto se lee igual al derecho y al revés, ignorando espacios,
 * mayúsculas y tildes. Si no, devuelve false.
 * Ejemplo: esPalindromo('Anita lava la tina') → true
 */
function esPalindromo(texto) {
    const limpio = texto.toLowerCase().replace(/[áéíóú\s]/g, (letra) => 
        letra === 'á' ? 'a' : letra === 'é' ? 'e' : letra === 'í' ? 'i' : letra === 'ó' ? 'o' : letra === 'ú' ? 'u' : '' );
    const inverso = limpio.split('').reverse().join('');
    return limpio === inverso;
}

/**
 * 4. Agrupar equipos por tipo.
 * Recibe una lista de equipos { nombre, tipo } y devuelve un objeto donde cada tipo
 * tiene la lista de nombres de ese tipo, en el mismo orden en que llegaron.
 * Ejemplo:
 *   agruparPorTipo([{ nombre: 'PC-01', tipo: 'portátil' }, { nombre: 'CAM-01', tipo: 'cámara' }])
 *   → { 'portátil': ['PC-01'], 'cámara': ['CAM-01'] }
 */
function agruparPorTipo(equipos) {
    const grupos = {};
    for (const equipo of equipos) {
        if (!grupos[equipo.tipo]) {
            grupos[equipo.tipo] = [];
        }
        grupos[equipo.tipo].push(equipo.nombre);
    }
    return grupos;
}

/**
 * 5. Validar un correo.
 * Devuelve true si el correo tiene esta forma: texto sin espacios, una sola @,
 * y después un dominio con al menos un punto (por ejemplo nombre@empresa.com). Si no, false.
 * Ejemplos: validarCorreo('ana@empresa.co') → true · validarCorreo('ana@empresa') → false
 */
function validarCorreo(correo) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo);
}

module.exports = { sumarCarrito, contarVocales, esPalindromo, agruparPorTipo, validarCorreo }
