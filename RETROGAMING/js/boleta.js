const boleta = JSON.parse(localStorage.getItem("boletaDatos"));

document.getElementById("boleta-numero").textContent = "Boleta Nº: " + boleta.numero;
document.getElementById("boleta-fecha").textContent = "Fecha: " + boleta.fecha;

const tabla = document.getElementById("tabla-boleta");
let total = 0;

boleta.productos.forEach(p => {
    let subtotal = p.precio * p.cantidad;
    total += subtotal;

    tabla.innerHTML += `
        <tr>
            <td>${p.nombre}</td>
            <td>S/ ${p.precio.toFixed(2)}</td>
            <td>${p.cantidad}</td>
            <td>S/ ${subtotal.toFixed(2)}</td>
        </tr>
    `;
});

document.getElementById("total-boleta").textContent = "S/ " + total.toFixed(2);

document.getElementById("metodo").addEventListener("change", function () {
    const metodo = this.value;
    const extra = document.getElementById("extra-pago");
    extra.innerHTML = "";

    if (metodo === "Tarjeta") {
        extra.innerHTML = `
            <div class="input-box">
                <label>Número de tarjeta:</label>
                <input type="text" id="tarjeta-num">
            </div>
            <div class="input-box">
                <label>CVV:</label>
                <input type="text" id="tarjeta-cvv">
            </div>
        `;
    }

    if (metodo === "Yape" || metodo === "Plin") {
        extra.innerHTML = `
            <div class="input-box">
                <label>Número de celular:</label>
                <input type="text" id="celular">
            </div>
        `;
    }
});

function confirmarPago() {
    const nombre = document.getElementById("cliente-nombre").value;
    const dni = document.getElementById("cliente-dni").value;
    const metodo = document.getElementById("metodo").value;

    if (!nombre || !dni || !metodo) {
        alert("Completa todos los campos");
        return;
    }

    document.getElementById("resumen-texto").innerHTML = `
        <b>Cliente:</b> ${nombre}<br>
        <b>DNI:</b> ${dni}<br>
        <b>Método de pago:</b> ${metodo}<br>
        <b>Total pagado:</b> S/ ${total.toFixed(2)}<br><br>
        ¡Gracias por tu compra en <b>RetroGaming Store</b>!
    `;

    document.getElementById("resumenFinal").style.display = "block";
}
