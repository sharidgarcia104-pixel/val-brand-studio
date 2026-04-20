function enviarFormulario() {

  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;

  if (nombre === "" || correo === "") {
    alert("Completa todos los campos ✨");
    return;
  }

  const mensaje = document.getElementById("mensaje");

  mensaje.textContent = "Mensaje enviado 💌";
  mensaje.style.color = "#4b4e91";
  mensaje.style.marginTop = "10px";

}
