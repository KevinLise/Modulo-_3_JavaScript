// ================================
// TASK 1: seleccion de elementos
// ================================

const inputNombre = document.getElementById("inputNombre");
const inputPrecio = document.getElementById("inputPrecio");
const btnAgregar = document.getElementById("btnAgregar");
const btnSincronizar = document.getElementById("btnSincronizar");
const listaProductos = document.getElementById("listaProductos");
const mensaje = document.getElementById("mensaje");

// url del servidor local con JSON Server
const API_URL = "http://localhost:3000/productos";

// ================================
// TASK 4: arreglo global y localStorage
// ================================

// cargo productos guardados o empiezo vacio
let productos = JSON.parse(localStorage.getItem("productos")) || [];
console.log("Productos cargados desde localStorage:", productos.length);

// guardo el arreglo en localStorage
function guardarEnStorage() {
  localStorage.setItem("productos", JSON.stringify(productos));
}

// ================================
// TASK 2: mostrar mensajes en el DOM
// ================================

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = tipo; // "exito" o "error"
  setTimeout(function() { mensaje.textContent = ""; }, 3000);
}

// ================================
// TASK 3: manipulacion del DOM
// ================================

function renderizarProducto(producto) {
  const li = document.createElement("li");
  li.textContent = producto.nombre + " - $" + producto.precio;
  li.setAttribute("data-id", producto.id);

  // boton eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";
  btnEliminar.addEventListener("click", async function() {
    await eliminarProducto(producto.id);
    listaProductos.removeChild(li);
  });

  // boton editar
  const btnEditar = document.createElement("button");
  btnEditar.textContent = "Editar";
  btnEditar.addEventListener("click", function() {
    const nuevoNombre = prompt("Nuevo nombre:", producto.nombre);
    const nuevoPrecio = prompt("Nuevo precio:", producto.precio);
    if (nuevoNombre && nuevoPrecio) {
      actualizarProducto(producto.id, nuevoNombre, parseFloat(nuevoPrecio), li);
    }
  });

  li.appendChild(btnEditar);
  li.appendChild(btnEliminar);
  listaProductos.appendChild(li);
}

// ================================
// TASK 5: Fetch API - GET
// ================================

async function obtenerProductos() {
  try {
    const respuesta = await fetch(API_URL);
    const datos = await respuesta.json();
    console.log("GET - productos del servidor:", datos);

    // limpio la lista y renderizo los del servidor
    listaProductos.innerHTML = "";
    datos.forEach(function(p) { renderizarProducto(p); });

    mostrarMensaje("Productos sincronizados correctamente", "exito");
  } catch (error) {
    console.error("Error al obtener productos:", error);
    mostrarMensaje("Error al conectar con el servidor", "error");
  }
}

// ================================
// TASK 5: Fetch API - POST
// ================================

async function agregarEnServidor(producto) {
  try {
    const respuesta = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(producto)
    });
    const datos = await respuesta.json();
    console.log("POST - producto agregado en servidor:", datos);
    return datos;
  } catch (error) {
    console.error("Error al agregar en servidor:", error);
  }
}

// ================================
// TASK 5: Fetch API - PUT
// ================================

async function actualizarProducto(id, nuevoNombre, nuevoPrecio, li) {
  const productoActualizado = { nombre: nuevoNombre, precio: nuevoPrecio };
  try {
    const respuesta = await fetch(API_URL + "/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productoActualizado)
    });
    const datos = await respuesta.json();
    console.log("PUT - producto actualizado:", datos);

    // actualizo el texto en el DOM
    li.firstChild.textContent = nuevoNombre + " - $" + nuevoPrecio;

    // actualizo en el arreglo local
    productos = productos.map(function(p) {
      return p.id === id ? { id, nombre: nuevoNombre, precio: nuevoPrecio } : p;
    });
    guardarEnStorage();
    mostrarMensaje("Producto actualizado", "exito");
  } catch (error) {
    console.error("Error al actualizar:", error);
    mostrarMensaje("Error al actualizar en servidor", "error");
  }
}

// ================================
// TASK 5: Fetch API - DELETE
// ================================

async function eliminarProducto(id) {
  try {
    await fetch(API_URL + "/" + id, { method: "DELETE" });
    console.log("DELETE - producto eliminado, id:", id);

    // quito del arreglo local y guardo
    productos = productos.filter(function(p) { return p.id !== id; });
    guardarEnStorage();
    mostrarMensaje("Producto eliminado", "exito");
  } catch (error) {
    console.error("Error al eliminar:", error);
    mostrarMensaje("Error al eliminar en servidor", "error");
  }
}

// ================================
// TASK 2: evento boton agregar
// ================================

btnAgregar.addEventListener("click", async function() {
  const nombre = inputNombre.value.trim();
  const precio = parseFloat(inputPrecio.value);

  // validacion de campos
  if (nombre === "") {
    mostrarMensaje("El nombre no puede estar vacio", "error");
    return;
  }
  if (isNaN(precio) || precio <= 0) {
    mostrarMensaje("El precio debe ser un numero valido", "error");
    return;
  }

  // creo el objeto producto
  const nuevoProducto = { nombre, precio };

  // agrego en el servidor y obtengo el id
  const productoGuardado = await agregarEnServidor(nuevoProducto);

  if (productoGuardado) {
    // guardo en arreglo local y localStorage
    productos.push(productoGuardado);
    guardarEnStorage();

    // renderizo en el DOM
    renderizarProducto(productoGuardado);
    mostrarMensaje("Producto agregado correctamente", "exito");
  }

  // limpio los inputs
  inputNombre.value = "";
  inputPrecio.value = "";
  inputNombre.focus();
});

// boton sincronizar hace un GET al servidor
btnSincronizar.addEventListener("click", function() {
  obtenerProductos();
});

// ================================
// TASK 4: cargar productos al iniciar
// ================================

// muestro los productos guardados en localStorage al cargar
productos.forEach(function(p) { renderizarProducto(p); });
