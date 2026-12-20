
const products={
  manta:{id:"manta",name:"Manta de algodón orgánico",price:45000,emoji:"🌸"},
  tarjetas:{id:"tarjetas",name:"Kit tarjetas botánicas",price:18000,emoji:"🌿"},
  babero:{id:"babero",name:"Babero de tela suave",price:25000,emoji:"🧸"},
  autocuidado:{id:"autocuidado",name:"Kit de autocuidado para mamá",price:58000,emoji:"🛁"},
  lamina:{id:"lamina",name:"Lámina botánica decorativa",price:32000,emoji:"🌷"},
  tarjetasilustradas:{id:"tarjetasilustradas",name:"Kit de tarjetas ilustradas",price:22000,emoji:"🎨"},
  regalo:{id:"regalo",name:"Caja de regalo bienvenida",price:75000,emoji:"🎁"},
  juguete:{id:"juguete",name:"Juguete sensorial artesanal",price:35000,emoji:"🌼"}
};

let cart={};let shipping=8000;let customer={};
const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(n);
function count(){return Object.values(cart).reduce((s,q)=>s+q,0)}
function subtotal(){return Object.entries(cart).reduce((s,[id,q])=>s+products[id].price*q,0)}
function total(){return subtotal()+(count()?shipping:0)}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function add(id){cart[id]=(cart[id]||0)+1;refresh();toast("Producto agregado al carrito");}
function change(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];refresh()}
function refresh(){
 $("cartCount").textContent=count();
 $("cartItems").innerHTML=Object.entries(cart).map(([id,q])=>{const p=products[id];return `<div class="cart-line"><div class="cart-thumb">${p.emoji}</div><div><strong>${p.name}</strong><small>${money(p.price)}</small><div class="quantity"><button aria-label="Disminuir" data-change="${id}" data-delta="-1">−</button><span>${q}</span><button aria-label="Aumentar" data-change="${id}" data-delta="1">+</button><button class="remove" data-remove="${id}">Eliminar</button></div></div></div>`}).join("")||"<p>Tu carrito está vacío. Agrega productos desde la tienda.</p>";
 $("subtotal").textContent=money(subtotal());$("shippingDisplay").textContent=count()?money(shipping):"Por calcular";$("cartTotal").textContent=money(total());
 $("shippingTotal").textContent=money(total());$("paymentTotal").textContent=money(total());$("payButtonTotal").textContent=money(total());
}
document.querySelectorAll(".add-button").forEach(b=>b.addEventListener("click",()=>add(b.dataset.id)));
document.addEventListener("click",e=>{
 const ch=e.target.closest("[data-change]");if(ch)change(ch.dataset.change,Number(ch.dataset.delta));
 const rm=e.target.closest("[data-remove]");if(rm){delete cart[rm.dataset.remove];refresh()}
});
function openCheckout(){
 if(!count()){toast("Tu carrito está vacío");document.querySelector("#tienda").scrollIntoView();return}
 $("homeView").classList.add("hidden");$("checkoutView").classList.remove("hidden");showStep(1);refresh();window.scrollTo(0,0);
}
["cartTop","footerCart","footerCheckout"].forEach(id => {
  const button = $(id);
  if (button) button.addEventListener("click", openCheckout);
});
function showStep(n){
 ["stepCart","stepShipping","stepPayment","stepDone"].forEach((id,i)=>$(id).classList.toggle("hidden",i!==n-1));
 document.querySelectorAll(".step").forEach((el,i)=>el.classList.toggle("active",i===n-1));
}
$("toShipping").addEventListener("click",()=>{if(!count()){toast("Agrega al menos un producto");return}showStep(2)});
document.querySelectorAll('input[name="shipping"]').forEach(r=>r.addEventListener("change",()=>{shipping=Number(r.value);refresh()}));
$("shippingForm").addEventListener("submit",e=>{e.preventDefault();if(!e.target.reportValidity())return;customer=Object.fromEntries(new FormData(e.target));showStep(3);refresh()});
$("paymentForm").addEventListener("submit",e=>{
 e.preventDefault();if(!e.target.reportValidity())return;
 // Demo front-end: no se realiza ningún cobro ni se transmiten datos bancarios.
 const order="TF-"+Math.floor(100000+Math.random()*900000);
 $("orderNumber").textContent="Pedido "+order;
 $("orderDate").textContent="Fecha: "+new Date().toLocaleDateString("es-CO");
 $("orderAmount").textContent="Total: "+money(total());
 showStep(4);
});
$("backToShop").addEventListener("click",()=>{cart={};shipping=8000;refresh();$("checkoutView").classList.add("hidden");$("homeView").classList.remove("hidden");window.scrollTo(0,0)});
$("contactForm").addEventListener("submit",e=>{e.preventDefault();if(!e.target.reportValidity())return;$("contactFeedback").textContent="¡Gracias! Tu mensaje quedó registrado en esta demostración.";e.target.reset()});
document.querySelectorAll("[data-filter]").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    const filter = this.dataset.filter;
    const videoSection = $("videoBebe");
    const area = $("productos");

    area.classList.add("show");

    if (filter === "bebe") {
      videoSection.classList.remove("hidden");

      document.querySelectorAll(".product-card").forEach(card => {
        card.style.display = "none";
      });

      videoSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    } else {
      videoSection.classList.add("hidden");

      document.querySelectorAll(".product-card").forEach(card => {
        card.style.display = card.dataset.category.includes(filter) ? "flex" : "none";
      });

      area.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});
$("searchInput").addEventListener("input",e=>{const q=e.target.value.toLocaleLowerCase("es");$("productos").classList.add("show");document.querySelectorAll(".product-card").forEach(card=>card.style.display=card.dataset.name.toLocaleLowerCase("es").includes(q)?"flex":"none")});
$("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    const targetId = this.getAttribute("href").substring(1);

    // Si estamos en el carrito, regresar a la página principal
    if (!$("checkoutView").classList.contains("hidden")) {
      $("checkoutView").classList.add("hidden");
      $("homeView").classList.remove("hidden");
    }

    // Buscar la sección a la que queremos ir
    const target = $(targetId);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    // Cerrar el menú en dispositivos móviles
    $("mainNav").classList.remove("open");
  });
});

refresh();
