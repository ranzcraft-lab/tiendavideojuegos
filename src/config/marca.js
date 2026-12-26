// Cambia aquí el nombre, el lema o la moneda de la tienda.
export const marca = {
  nombre: 'Umbral',
  lema: 'Cruza al otro lado.',
  moneda: 'USD',
}

const formato = new Intl.NumberFormat('en-US', { style: 'currency', currency: marca.moneda })

export const precio = (valor) => formato.format(valor)
