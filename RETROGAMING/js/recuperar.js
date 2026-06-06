document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const usuario = document.getElementById("Usuario").value.trim();
        const nueva = document.getElementById("password").value;
        const confirmar = document.getElementById("passwor").value;

        if (usuario === "" || nueva === "" || confirmar === "") {
            alert("Completa todos los campos");
            return;
        }

        if (nueva !== confirmar) {
            alert("Las contraseñas no coinciden");
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        let index = usuarios.findIndex(u => u.usuario === usuario);

        if (index === -1) {
            alert("El usuario no existe ❌");
            return;
        }

        usuarios[index].contraseña = nueva;

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("Contraseña actualizada correctamente ✔");

        window.location = "Acceso.html";
    });

});