// pido el nombre del usuario
let nombreUsuario = prompt("Cual es tu nombre?");

// pido la edad del usuario
let edadIngresada = prompt("Cuantos anos tienes " + nombreUsuario + "?");

// convierto la edad a numero
let edadUsuario = parseInt(edadIngresada);

// valido si lo que escribio es un numero
if (isNaN(edadUsuario)) {
  console.error("Error: Por favor, ingresa una edad valida en numeros.");
  alert("La edad que ingresaste no es valida, intenta de nuevo");

} else {

  // si es menor de 18
  if (edadUsuario < 18) {
    alert("Hola " + nombreUsuario + ", eres menor de edad. Sigue aprendiendo y disfrutando del codigo!");
    console.log("Hola " + nombreUsuario + ", eres menor de edad. Sigue aprendiendo y disfrutando del codigo!");

  // si tiene 18 o mas
  } else {
    alert("Hola " + nombreUsuario + ", eres mayor de edad. !");
    console.log("Hola " + nombreUsuario + ", eres mayor de edad.");
  }

}