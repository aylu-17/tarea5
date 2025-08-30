//piedra papel o tijera
let Usuario = prompt("Elige: 0 para piedra, 1 para papel, 2 para tijera");
let Maquina = Math.random() * 3;

if (Maquina == 0 && Usuario == 0){
  console.log("EMPATE")
}else if (Maquina == 0 && Usuario == 1||Maquina==1 && Usuario ==2 || Maquina == 2 && Usuario == 0 ){
  console.log("Tu numero es: " + Usuario)
  console.log("El numero de la maquina es: " + Math.floor(Maquina))
  console.log("Ganaste")
}else{
  console.log("Tu numero es: " + Usuario)
  console.log("El numero de la maquina es: " + Math.floor(Maquina))
  console.log ("Perdiste")
}



// calculadora basica
  let numero1 = prompt("Escribe un numero");
  let numero2 = prompt("Escribe otro numero");
  let operacion = prompt("Escribe la operacion que deseas realizar:  1- suma, 2-resta, 3-multiplicacion,4-Division"  );

  if (operacion==1){
    let suma = parseInt(numero1) + parseInt(numero2);
    console.log("El resultado de la suma es: " + suma)
  }else if (operacion==2){
    let resta = parseInt(numero1) - parseInt(numero2);
    console.log("El resultado de la resta es: " + resta)
  }else if (operacion==3){
    let multiplicacion = parseInt(numero1) * parseInt(numero2);
    console.log("El resultado de la multiplicacion es: " + multiplicacion)
  }else if (operacion==4){
    let division = parseInt(numero1) / parseInt(numero2);
    console.log("El resultado de la division es: " + division)
  }else{
    console.log("Operacion existe")
  }
//lista de tareas
  let tareas = [];
  let continuar;
  do {
    continuar = prompt(
      "Tareas:\n1. Agregar tarea\n2. Ver tareas\n3. Marcar como hecha\n4. Eliminar tarea\n5. Salir"
    );
    switch (continuar) {
      case "1":
        let nueva = prompt("Escribe la tarea:");
        if (nueva) {
          tareas.push({ texto: nueva, hecha: false });
          alert("Tarea agregada.");
        }
        break;
      case "2":
        if (tareas.length === 0) {
          alert("No hay tareas.");
        } else {
          let lista = tareas
            .map(
              (t, i) =>
                `${i + 1}. ${t.texto} ${t.hecha ? "(hecha)" : ""}`
            )
            .join("\n");
          alert("Tareas:\n" + lista);
        }
        break;
      case "3":
        if (tareas.length === 0) {
          alert("No hay tareas.");
        } else {
          let idx = prompt(
            "¿Qué tarea marcar como hecha? (número)"
          );
          idx = parseInt(idx) - 1;
          if (tareas[idx]) {
            tareas[idx].hecha = !tareas[idx].hecha;
            alert(
              `Tarea "${tareas[idx].texto}" marcada como ${
                tareas[idx].hecha ? "hecha" : "pendiente"
              }.`
            );
          } else {
            alert("Índice inválido.");
          }
        }
        break;
      case "4":
        if (tareas.length === 0) {
          alert("No hay tareas.");
        } else {
          let idx = prompt(
            "¿Qué tarea eliminar? (número)"
          );
          idx = parseInt(idx) - 1;
          if (tareas[idx]) {
            let borrada = tareas.splice(idx, 1);
            alert(`Tarea "${borrada[0].texto}" eliminada.`);
          } else {
            alert("Índice inválido.");
          }
        }
        break;
      case "5":
        alert("¡Hasta luego!");
        break;
      default:
        alert("Opción inválida.");
    }
  } while (continuar !== "5");

  // Juego de adivinar el número secreto
  let secreto = Math.floor(Math.random() * 100) + 1;
  let intento = null;

  while (parseInt(intento) !== secreto) {
    intento = prompt("Adivina el número secreto (entre 1 y 100):");
    if (parseInt(intento) < secreto) {
      alert("El número secreto es mayor.");
    } else if (parseInt(intento) > secreto) {
      alert("El número secreto es menor.");
    } else if (parseInt(intento) === secreto) {
      alert("¡Felicidades! Adivinaste el número secreto.");
    } else {
      alert("Por favor, ingresa un número válido.");
    }
  }
  console.log("El número secreto era: " + secreto); 

//carrito de compras
  let carrito = [];

  let opcion;
  do {
    opcion = prompt(
      "Carrito Online:\n1. Agregar producto\n2. Mostrar total\n3. Vaciar carrito\n4. Salir"
    );

    switch (opcion) {
      case "1":
        let entrada = prompt("Ingresa producto en formato 'Nombre, Precio':");
        let partes = entrada.split(",");
        if (partes.length === 2) {
          let nombre = partes[0].trim();
          let precio = parseFloat(partes[1]);
          if (!isNaN(precio)) {
            carrito.push({ nombre, precio });
            alert("Producto agregado.");
          } else {
            alert("Precio inválido.");
          }
        } else {
          alert("Formato incorrecto.");
        }
        break;
      case "2":
        if (carrito.length === 0) {
          alert("El carrito está vacío.");
        } else {
          let total = carrito.reduce((sum, prod) => sum + prod.precio, 0);
          let lista = carrito.map(p => `${p.nombre}: $${p.precio}`).join("\n");
          alert(`Productos:\n${lista}\nTotal: $${total}`);
        }
        break;
      case "3":
        carrito = [];
        alert("Carrito vaciado.");
        break;
      case "4":
        alert("¡Gracias por usar el carrito!");
        break;
      default:
        alert("Opción inválida.");
    }
  } while (opcion !== "4");