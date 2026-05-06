let saldo = 0;
const historial = document.getElementById("historial");
const saldoElement = document.getElementById("saldo");
const notificacion = document.getElementById("notificacion");

function actualizarSaldo() {
  saldoElement.textContent = saldo;
}

function registrarTransaccion(tipo, monto, modulo) {
  const fecha = new Date();
  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${fecha.toLocaleDateString()}</td>
    <td>${fecha.toLocaleTimeString()}</td>
    <td>${tipo}</td>
    <td>${modulo}</td>
    <td>${monto}</td>
  `;
  historial.appendChild(fila);
}

function notificar(mensaje) {
  notificacion.textContent = mensaje;
  notificacion.classList.add('show');
  setTimeout(() => {
    notificacion.classList.remove('show');
    setTimeout(() => notificacion.textContent = "", 300); // Wait for fade out
  }, 3000);
}

function depositar() {
  const monto = parseFloat(document.getElementById("monto").value);
  if (monto > 0) {
    saldo += monto;
    actualizarSaldo();
    registrarTransaccion("Depósito", monto, "Módulo Finanzas");
    notificar(`Depósito de ${monto} realizado con éxito.`);
  }
}

function retirar() {
  const monto = parseFloat(document.getElementById("monto").value);
  if (monto > 0) {
    if (monto <= saldo) {
      saldo -= monto;
      actualizarSaldo();
      registrarTransaccion("Retiro", monto, "Módulo Finanzas");
      notificar(`Retiro de ${monto} realizado con éxito.`);
    } else {
      notificar("Error: el retiro excede el saldo disponible.");
      registrarTransaccion("Error Retiro", monto, "Módulo Finanzas");
    }
  }
}
