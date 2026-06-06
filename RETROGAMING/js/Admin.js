document.addEventListener("DOMContentLoaded", () => {
    let tabla = document.getElementById("tablaUsuarios");
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    usuarios.forEach((u, index) => {
        if (!u.rol) {
            u.rol = "comprador"; 
        }
    });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    tabla.innerHTML = ""; 

    function mostrarUsuarios() {
        tabla.innerHTML = "";

        usuarios.forEach((u, index) => {
            let fila = `
                <tr>
                    <td>${u.usuario}</td>
                    <td>${u.correo}</td>
                    <td>${u.rol}</td>
                    <td>${u.estado}</td>
                    <td>
                        <button 
                            class="${u.estado === "activo" ? "bloquear" : "desbloquear"}"
                            onclick="toggleEstado(${index})">
                            ${u.estado === "activo" ? "Bloquear" : "Desbloquear"}
                        </button>
                    </td>
                </tr>
            `;
            tabla.innerHTML += fila;
        });
    }

    mostrarUsuarios();

    window.toggleEstado = function(index) {
        usuarios[index].estado = usuarios[index].estado === "activo" ? "bloqueado" : "activo";
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        mostrarUsuarios();
    };
});