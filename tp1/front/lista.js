let globalUsers = [];

window.onload = () => {
  fetchData();
};

fetchData = async () => {
  try {
    const response = await fetch("http://localhost:3000/users/all", {
      method: "GET",
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });

    const data = await response.json();
    globalUsers = data.data;
    renderUsers(data.data);
  } catch (error) {
    alert(`ERROR: ${error.message}`);
  }
};

const renderUsers = (users) => {
  const tbody = document.getElementById("user-table-body");

  const rows = users
    .map((user) => {
      const className = user.bloqueado === "Y" ? "blocked-user" : "unblocked-user";

      return `
        <tr class=${className} data-id="${user.id}">
          <td>${user.id}</td>
          <td>${user.usuario}</td>
          <td>${user.bloqueado}</td>
          <td>${user.apellido}</td>
          <td>${user.nombre}</td>
          <td><button ${user.bloqueado === "Y" ? "disabled" : ""} onclick="changeUserStatus(${user.id}, 'Y')" >🚫️</button></td>
          <td><button ${user.bloqueado === "N" ? "disabled" : ""}  onclick="changeUserStatus(${user.id}, 'N')">✔️</button></td>
        </tr>
      `;
    })
    .join("");

  tbody.innerHTML = rows;
};

document.getElementById("search-bar").addEventListener("input", async (e) => {
  e.preventDefault();

  const search_criteria = e.target.value.toLowerCase();

  const filteredUsers = globalUsers.filter(
    (user) =>
      user.usuario.toLowerCase().includes(search_criteria) ||
      user.nombre.toLowerCase().includes(search_criteria) ||
      user.apellido.toLowerCase().includes(search_criteria),
  );

  renderUsers(filteredUsers);
});

const changeUserStatus = async (id, status) => {
  try {
    const response = await fetch(`http://localhost:3000/users/block/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        bloqueado: status,
      }),
    });

    const data = await response.json();

    if (data.error) {
      alert(data.message);
      return;
    }

    const userIndex = globalUsers.findIndex((user) => user.id === id);
    if (userIndex !== -1) {
      globalUsers[userIndex].bloqueado = status;
    }

    const row = document.querySelector(`tr[data-id="${id}"]`);

    if (row) {
      row.className = status === "Y" ? "blocked-user" : "unblocked-user";
    }

    row.children[2].textContent === status;

    const blockBtn = row.children[5].querySelector("button");
    const unblockBtn = row.children[6].querySelector("button");

    blockBtn.disabled = status === "Y";
    unblockBtn.disabled = status === "N";

    row.classList.add("fade-update");

    setTimeout(() => {
      row.classList.remove("fade-update");
    }, 300);
  } catch (error) {
    console.log(error);
  }
};

const logoutBtn = document
  .getElementById("logout-btn")
  .addEventListener("click", async (e) => {
    e.preventDefault();
    sessionStorage.removeItem("jwt");
    window.location.replace("login.html");
  });
