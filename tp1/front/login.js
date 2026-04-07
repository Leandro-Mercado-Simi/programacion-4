document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const user = document.getElementById("user").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");
  const userMessage = document.getElementById("user-message");
  const passMessage = document.getElementById("password-message");

  try {
    if (!user || user === "") {
      userMessage.style.display = "inline";
    }

    if (!password || password === "") {
      passMessage.style.display = "inline";
    }

    const response = await fetch("http://localhost:3000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ usuario: user, clave: password }),
    });

    const data = await response.json();

    if (response.ok) {
      alert(`Login exitoso: Bienvenido/a ${data.data.user.usuario}`);
      sessionStorage.setItem("jwt", data.data.token);
      console.log("token guardado en sessionStorage");
      window.location.replace("./lista.html");
    } else {
      message.style.color = "red";
      message.style.display = "inline";
      message.textContent = `${data.message}`;
    }
  } catch (error) {
    message.style.color = "red";
    message.style.display = "inline";
    message.textContent = `Error de conexión, ${error}`;
  }
});
