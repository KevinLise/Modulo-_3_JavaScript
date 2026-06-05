// ================================
// TASK 2: Seleccion de elementos
// ================================

// selecciono con getElementById
const inputNota = document.getElementById("inputNota");
const btnAgregar = document.getElementById("btnAgregar");
const listaNotas = document.getElementById("listaNotas");

// selecciono con querySelector (segundo metodo requerido)
const titulo = document.querySelector("h1");

// confirmo que existen en consola
console.log("input:", inputNota);
console.log("boton:", btnAgregar);
console.log("lista:", listaNotas);
console.log("titulo:", titulo);

// ================================
// TASK 5: arreglo de notas en memoria
// ================================

// cargo las notas guardadas o empiezo con arreglo vacio
let notas = JSON.parse(localStorage.getItem("notas")) || [];
console.log("Notas cargadas desde localStorage:", notas.length);

// funcion para guardar notas en localStorage
function guardarNotas() {
  localStorage.setItem("notas", JSON.stringify(notas));
  console.log("Notas guardadas en localStorage:", notas);
}

// ================================
// TASK 3: Agregar nota al DOM
// ================================

function agregarNota(texto) {
  // valido que no este vacio
  if (texto.trim() === "") {
    alert("Por favor escribe algo antes de agregar");
    return;
  }

  // creo el elemento li y le pongo el texto
  const li = document.createElement("li");
  li.textContent = texto;

  // creo el boton eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";

  // ================================
  // TASK 4: Eliminar nota del DOM
  // ================================

  btnEliminar.addEventListener("click", function() {
    // elimino el li de la lista
    listaNotas.removeChild(li);

    // quito la nota del arreglo y guardo
    notas = notas.filter(function(n) { return n !== texto; });
    guardarNotas();

    console.log("Nota eliminada:", texto);
  });

  // agrego el boton dentro del li
  li.appendChild(btnEliminar);

  // agrego el li a la lista
  listaNotas.appendChild(li);

  console.log("Nota agregada:", texto);
}

// evento del boton agregar
btnAgregar.addEventListener("click", function() {
  const texto = inputNota.value;

  // agrego al DOM
  agregarNota(texto);

  // guardo en el arreglo y en localStorage
  if (texto.trim() !== "") {
    notas.push(texto);
    guardarNotas();
  }

  // limpio el input y vuelvo a enfocar
  inputNota.value = "";
  inputNota.focus();
});

// ================================
// TASK 5: cargar notas al iniciar
// ================================

// si habia notas guardadas las muestro
notas.forEach(function(texto) {
  agregarNota(texto);
});
