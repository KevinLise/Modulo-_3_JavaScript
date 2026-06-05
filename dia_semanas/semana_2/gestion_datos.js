// ================================
// TASK 1: Objeto de productos
// ================================

// creo un objeto con varios productos
let productos = {
  producto1: { id: 1, nombre: "Camisa", precio: 25000 },
  producto2: { id: 2, nombre: "Pantalon", precio: 45000 },
  producto3: { id: 3, nombre: "Zapatos", precio: 80000 },
  producto4: { id: 4, nombre: "Gorra", precio: 15000 }
};

// ================================
// TASK 2: Set con numeros
// ================================

// creo un Set con numeros repetidos, el Set borra los duplicados solo
let numerosSet = new Set([1, 2, 3, 2, 4, 3, 5]);

console.log("Set sin duplicados:");
console.log(numerosSet);

// agrego un numero nuevo
numerosSet.add(6);

// verifico si un numero existe
console.log("Tiene el numero 3?", numerosSet.has(3));

// elimino un numero
numerosSet.delete(2);

// recorro el Set con for...of
console.log("Valores del Set:");
for (let numero of numerosSet) {
  console.log(numero);
}

// ================================
// TASK 3: Map de categorias
// ================================

// creo un Map que relaciona categoria con nombre de producto
let categoriasMap = new Map();
categoriasMap.set("Ropa", "Camisa");
categoriasMap.set("Pantalones", "Pantalon");
categoriasMap.set("Calzado", "Zapatos");
categoriasMap.set("Accesorios", "Gorra");

// ================================
// TASK 4: Iteracion sobre las estructuras
// ================================

// recorro el objeto con for...in
console.log("--- Lista de productos (for...in) ---");
for (let clave in productos) {
  let p = productos[clave];
  console.log("Nombre:", p.nombre, "| Precio:", p.precio);
}

// muestro solo las claves del objeto
console.log("Claves del objeto:");
console.log(Object.keys(productos));

// muestro solo los valores
console.log("Valores del objeto:");
console.log(Object.values(productos));

// muestro claves y valores juntos
console.log("Entradas del objeto:");
Object.entries(productos).forEach(function(entrada) {
  console.log(entrada[0], "->", entrada[1]);
});

// recorro el Map con forEach
console.log("--- Categorias y productos (forEach) ---");
categoriasMap.forEach(function(valor, clave) {
  console.log("Categoria:", clave, "| Producto:", valor);
});

// ================================
// TASK 5: Validaciones
// ================================

// funcion que valida si un producto tiene todo lo necesario
function validarProducto(producto) {
  if (!producto.id || !producto.nombre || !producto.precio) {
    console.error("Error: el producto le faltan datos");
    return false;
  }
  if (typeof producto.precio !== "number") {
    console.error("Error: el precio debe ser un numero");
    return false;
  }
  return true;
}

// pruebo la validacion con cada producto
console.log("--- Validando productos ---");
for (let clave in productos) {
  let p = productos[clave];
  if (validarProducto(p)) {
    console.log(p.nombre, "es valido");
  }
}

// pruebo con un producto incompleto
let productoMalo = { id: 5, nombre: "", precio: 10000 };
validarProducto(productoMalo);
