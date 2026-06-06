let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(nombre, precio, imagen) {
  precio = Number(precio);

  let existente = carrito.find(p => p.nombre === nombre);

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      nombre,
      precio,
      imagen,
      cantidad: 1
    });
  }

  guardarCarrito();
  alert("Agregado al carrito: " + nombre);
}

function mostrarCarrito() {
  const lista = document.getElementById("carrito-lista");
  const totalSpan = document.getElementById("total");

  if (!lista) return;

  lista.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    let subtotal = item.precio * item.cantidad;
    total += subtotal;

    lista.innerHTML += `
      <tr>
        <td><img src="${item.imagen}" width="60"></td>
        <td>${item.nombre}</td>
        <td>S/ ${item.precio.toFixed(2)}</td>
        <td>${item.cantidad}</td>
        <td><b>S/ ${subtotal.toFixed(2)}</b></td>
        <td><button onclick="eliminarProducto(${index})">Eliminar</button></td>
      </tr>
    `;
  });

  totalSpan.textContent = total.toFixed(2);
}

function eliminarProducto(i) {
  carrito.splice(i, 1);
  guardarCarrito();
  mostrarCarrito();
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  mostrarCarrito();
}

mostrarCarrito();

function generarBoleta() {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    if (carrito.length === 0) {
        alert("Tu carrito está vacío");
        return;
    }

    localStorage.setItem("boletaDatos", JSON.stringify({
        fecha: new Date().toLocaleString(),
        numero: generarNumeroBoleta(),
        productos: carrito
    }));

    window.location.href = "boleta.html";
}

function generarNumeroBoleta() {
    const d = new Date();
    const y = d.getFullYear();
    const m = ("0" + (d.getMonth() + 1)).slice(-2);
    const day = ("0" + d.getDate()).slice(-2);
    const rand = Math.floor(Math.random() * 9000) + 1000;
  
    return y + m + day + "-" + rand;
}
