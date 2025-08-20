async function cargarUsuarios() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const usuarios = await response.json();
 
        const tbody = document.querySelector("#userTable tbody");
        usuarios.forEach(user => {
          const fila = `
<tr>
<td>${user.id}</td>
<td>${user.name}</td>
<td>${user.username}</td>
<td>${user.email}</td>
<td>${user.address.city}</td>
</tr>
          `;
          tbody.innerHTML += fila;
        });

      } catch (error) {
        console.error("Error al cargar usuarios:", error);
      }

      document.getElementById("hola").remove();
    }
