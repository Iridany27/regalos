/**
 * Proyecto: Búsqueda Recursiva de Regalos
 * Estudiante: Alondra Iridany Saucedo Jiménez
 */

const listaDeRegalos = ["Bicicleta", "Consola", "Libro", "Balón", "Guitarra", "Reloj"];

/**
 * Función recursiva para buscar un regalo
 * @param {string[]} gifts - El arreglo de regalos
 * @param {string} giftName - El regalo que buscamos
 * @param {number} index - Posición actual en la lista
 */
function buscarRegaloRecursivo(gifts, giftName, index = 0) {
    // CASO BASE 1: Si el índice llega al final del arreglo, el regalo no existe.
    if (index === gifts.length) {
        return `❌ El regalo "${giftName}" no está en la lista.`;
    }

    // CASO BASE 2: Si encontramos el regalo en la posición actual.
    if (gifts[index] === giftName) {
        return `✅ ¡Encontrado! El regalo "${giftName}" está en la posición ${index}.`;
    }

    // LLAMADA RECURSIVA: Si no se cumplen los casos anteriores, buscamos en el siguiente índice.
    console.log(`Buscando en posición ${index}...`); // Para ver la recursión en acción
    return buscarRegaloRecursivo(gifts, giftName, index + 1);
}

