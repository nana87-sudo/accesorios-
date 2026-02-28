let carrito = [];
let total = 0;

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;
    actualizarTotal();
    mostrarCarrito();
}

function mostrarCarrito() {
    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    carrito.forEach((producto, index) => {
        const li = document.createElement("li");
        li.textContent = producto.nombre + " - $" + producto.precio;

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.onclick = function() {
            eliminarProducto(index);
        };

        li.appendChild(botonEliminar);
        lista.appendChild(li);
    });
}

function actualizarTotal() {
    const totalElemento = document.getElementById("total");
    totalElemento.textContent = total;
}

function eliminarProducto(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    actualizarTotal();
    mostrarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    total = 0;
    actualizarTotal();
    mostrarCarrito();
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío 🛒");
        return;
    }

    alert("¡Compra realizada con éxito! 🎉 Total pagado: $" + total);

    carrito = [];
    total = 0;
    actualizarTotal();
    mostrarCarrito();
}