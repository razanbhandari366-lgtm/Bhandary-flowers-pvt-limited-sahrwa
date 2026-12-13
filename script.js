// Thamel Flowers storefront
// IMPORTANT: Replace the WhatsApp number below with your shop's number in international format.
// Nepal example: 97798XXXXXXXX (digits only, no +, spaces or dashes).
const WHATSAPP_NUMBER = "9779800000000";

const products = [
  {id:1,name:"Classic Red Roses",category:"Roses",tag:"Bestseller",price:2800,image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85"},
  {id:2,name:"Blush Garden Bouquet",category:"Seasonal",tag:"Hand-tied",price:3500,image:"https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85"},
  {id:3,name:"White Orchid Grace",category:"Luxury",tag:"Elegant choice",price:4200,image:"https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=85"},
  {id:4,name:"Sunshine Mix",category:"Seasonal",tag:"Bright & joyful",price:2400,image:"https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85"},
  {id:5,name:"Pink Rose Romance",category:"Roses",tag:"Customer favourite",price:3200,image:"https://images.unsplash.com/photo-1548094967-e25a127d1d8e?auto=format&fit=crop&w=900&q=85"},
  {id:6,name:"The Grand Luxe",category:"Luxury",tag:"Statement bouquet",price:6500,image:"https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=85"}
];
// Replace any image URL above with a preferred bouquet photo if needed.
products[0].image = "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85";

let cart = [];
const money = n => "NPR " + n.toLocaleString("en-IN");
const grid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("cartOverlay");
const toast = document.getElementById("toast");

function renderProducts(filter="All"){
  const shown = filter==="All" ? products : products.filter(p=>p.category===filter);
  grid.innerHTML = shown.map(p=>`
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div>
      <div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span>${p.category} collection</span><strong>${money(p.price)}</strong></div>
      <button class="add-button" data-add="${p.id}">Add to bag +</button></div>
    </article>`).join("");
}
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200)}
function addToCart(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});renderCart();showToast("Added to your bag");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart();}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+x.qty*products.find(p=>p.id===x.id).price,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartTotal").textContent=money(total);
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)} each</p><div class="qty-controls"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="remove" data-remove="${p.id}">Remove</button></div>`}).join(""):'<p class="empty-cart">Your bag is waiting for something lovely.</p>';
}
function openCart(){cartDrawer.classList.add("show");overlay.classList.add("show");}
function closeCart(){cartDrawer.classList.remove("show");overlay.classList.remove("show");}
function orderMessage(){
  if(!cart.length){showToast("Add a bouquet to your bag first");return;}
  const lines=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `• ${p.name} x ${x.qty} — ${money(p.price*x.qty)}`});
  const total=cart.reduce((s,x)=>s+x.qty*products.find(p=>p.id===x.id).price,0);
  const message=`Hello Thamel Flowers! I'd like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability, delivery fee and payment options.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank");
}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add));});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts(b.dataset.filter);});
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q)changeQty(Number(q.dataset.qty),Number(q.dataset.delta));if(r)changeQty(Number(r.dataset.remove),-999);});
document.getElementById("checkoutBtn").addEventListener("click",orderMessage);
document.getElementById("contactWhatsApp").addEventListener("click",e=>{e.preventDefault();window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Thamel Flowers! I'd like to ask about a flower arrangement.")}`,"_blank");});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
