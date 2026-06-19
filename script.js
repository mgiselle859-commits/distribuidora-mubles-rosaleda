let carrito = [];

// AGREGAR PRODUCTO
function agregarCarrito(nombre, precio){
    carrito.push({nombre, precio});
    actualizarCarrito();
}

// ACTUALIZAR CARRITO
function actualizarCarrito(){
    let lista = document.getElementById("lista-carrito");
    let total = 0;

    lista.innerHTML = "";

    carrito.forEach((p, index)=>{
        total += p.precio;

        lista.innerHTML += `
        <li>
            ${p.nombre} - $${p.precio}
            <button onclick="eliminar(${index})">❌</button>
        </li>`;
    });

    document.getElementById("total").innerText = "Total: $" + total;

    // 🔥 CONTADOR DEL CARRITO
    document.getElementById("contador").innerText = carrito.length;
}

// ELIMINAR
function eliminar(index){
    carrito.splice(index,1);
    actualizarCarrito();
}

// 📱 WHATSAPP (MEJORADO)
function enviarWhatsApp(){
    if(carrito.length === 0){
        alert("Tu carrito está vacío");
        return;
    }

    let mensaje = "Hola quiero comprar:\n";
    let total = 0;

    carrito.forEach(p=>{
        mensaje += "- " + p.nombre + " $" + p.precio + "\n";
        total += p.precio;
    });

    mensaje += "\nTotal: $" + total;

    let telefono = "5217121653470";

    let url = "https://wa.me/" + telefono + "?text=" + encodeURIComponent(mensaje);

    window.open(url, "_blank");
}

// 🛒 ABRIR CARRITO
function abrirCarrito(){
    document.getElementById("ventana-carrito").style.display = "flex";
}

// ❌ CERRAR CARRITO
function cerrarCarrito(){
    document.getElementById("ventana-carrito").style.display = "none";
}

// 🔍 IMAGEN GRANDE
function abrirImagen(src){
    document.getElementById("visor").style.display = "flex";
    document.getElementById("img-grande").src = src;
}

function cerrarImagen(){
    document.getElementById("visor").style.display = "none";
}
function comprar(){

if(carrito.length === 0){
alert("Tu carrito está vacío");
return;
}

window.open("https://link.mercadopago.com.mx/rosaledapago","_blank");

}
function abrirMenu(){

    let menu = document.getElementById("menuLateral");

    if(menu.style.left=="0px"){
        menu.style.left="-250px";
    }else{
        menu.style.left="0px";
    }

}
function filtrarCategoria(categoria){

    let productos = document.querySelectorAll(".producto");

    productos.forEach(producto => {

        if(producto.classList.contains(categoria)){
            producto.style.display = "";
        }else{
            producto.style.display = "none";
        }

    });

    abrirMenu();
}

function mostrarTodo(){

    let productos = document.querySelectorAll(".producto");

    productos.forEach(producto => {
        producto.style.display = "";
    });

    abrirMenu();
}