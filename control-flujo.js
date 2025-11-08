function validarFormulario(datos) {
  try {
    // Validar nombre
    if (!datos.nombre || datos.nombre.trim() === "") {
      throw new Error("El nombre no puede estar vacío");
    }

    // Validar email
    let patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patronEmail.test(datos.email)) {
      throw new Error("El correo electrónico no es válido");
    }

    // Validar edad
    if (typeof datos.edad !== "number" || isNaN(datos.edad)) {
      throw new TypeError("La edad debe ser un número");
    }
    if (datos.edad < 18 || datos.edad > 99) {
      throw new RangeError("La edad debe estar entre 18 y 99 años");
    }

    // Validar contraseña
    let patronPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!patronPassword.test(datos.password)) {
      throw new Error("La contraseña debe tener mínimo 8 caracteres, una mayúscula, una minúscula y un número");
    }

    console.log("Formulario válido. Registro exitoso.");

  } catch (error) {
    if (error instanceof TypeError) {
      console.log(" Error de tipo:", error.message);
    } else if (error instanceof RangeError) {
      console.log(" Error de rango:", error.message);
    } else {
      console.log(" Error general:", error.message);
    }
  } finally {
    console.log("Validación finalizada.");
  }
}
 //--------EJEMPLOS DE USO--------//

// --- Ejemplo 1: Datos correctos ---
validarFormulario({
  nombre: "Ignacio Carrera",
  email: "ignacio@example.com",
  edad: 25,
  password: "Seguro123"
});

// --- Ejemplo 2: Datos incorrectos ---
validarFormulario({
  nombre: "",
  email: "correo_invalido",
  edad: 17,
  password: "abc"
});