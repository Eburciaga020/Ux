function goRide() {
  window.location.href = "ride.html";
}

registerForm?.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;

  if (regName.value.length < 3) {
    regNameMsg.textContent = "Nombre muy corto";
    valid = false;
  } else regNameMsg.textContent = "";

  if (!regEmail.value.includes("@")) {
    regEmailMsg.textContent = "Correo inválido";
    valid = false;
  } else regEmailMsg.textContent = "";

  if (regPass.value.length < 8) {
    regPassMsg.textContent = "Mínimo 8 caracteres";
    valid = false;
  } else regPassMsg.textContent = "";

  if (valid) {
    regSuccess.textContent = "Cuenta creada correctamente";
    setTimeout(() => {
      window.location.href = "home.html";
    }, 700);
  }
});

rideForm?.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;

  if (origin.value.length < 3) {
    originMsg.textContent = "Origen inválido";
    valid = false;
  } else originMsg.textContent = "";

  if (destination.value.length < 3) {
    destMsg.textContent = "Destino inválido";
    valid = false;
  } else destMsg.textContent = "";

  if (valid) {
    rideSuccess.textContent = "Buscando conductor...";
  }
});
