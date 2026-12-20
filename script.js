// MR GULOSEIMAS — personalize os dados reais da loja neste arquivo.
const WHATSAPP_NUMBER = "5551981112392"; // Troque pelo número real: 55 + DDD + telefone.

const products = [
 {id:1,name:"Brigadeiro Tradicional",category:"Brigadeiros",description:"Chocolate cremoso com granulado.",price:4.5,unit:"unidade",tag:"MAIS PEDIDO",image:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"Brigadeiro de Pistache",category:"Brigadeiros",description:"Creme delicado de pistache.",price:6.5,unit:"unidade",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"Brigadeiro de Leite em Pó",category:"Brigadeiros",description:"Cobertura de leite em pó e recheio cremoso.",price:6,unit:"unidade",image:"https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"Beijinho",category:"Brigadeiros",description:"Coco e leite condensado.",price:4,unit:"unidade",image:"https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"Bolo de Cenoura",category:"Bolos",description:"Massa fofinha com cobertura de chocolate.",price:12,unit:"fatia",tag:"MAIS PEDIDO",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"Red Velvet",category:"Bolos",description:"Massa aveludada com recheio cremoso.",price:15,unit:"fatia",image:"https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=900&q=85"},
 {id:7,name:"Bolo no Pote",category:"Bolos",description:"Camadas de bolo e creme.",price:14,unit:"pote",image:"https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=85"},
 {id:8,name:"Torta de Limão",category:"Tortas",description:"Creme cítrico com merengue.",price:13,unit:"fatia",image:"https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=85"},
 {id:9,name:"Cheesecake de Frutas",category:"Tortas",description:"Creme leve com calda de frutas.",price:16,unit:"fatia",tag:"NOVIDADE",image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85"},
 {id:10,name:"Brownie Recheado",category:"Outras delícias",description:"Casquinha crocante e recheio cremoso.",price:10,unit:"unidade",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85"},
 {id:11,name:"Palha Italiana",category:"Outras delícias",description:"Brigadeiro com pedaços de biscoito.",price:8,unit:"unidade",image:"https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=900&q=85"},
 {id:12,name:"Pudim de Leite",category:"Outras delícias",description:"Cremoso com calda de caramelo.",price:11,unit:"unidade",image:"https://images.unsplash.com/photo-1551024506-0f8e4a4d0c6a?auto=format&fit=crop&w=900&q=85"}
];
const descriptions={"Brigadeiros":"Pequenos momentos de felicidade.","Bolos":"Fofinhos e feitos com carinho.","Tortas":"Uma fatia de carinho.","Outras delícias":"Para adoçar qualquer hora."};
let category="Todos",cart=[];
const $=id=>document.getElementById(id),money=n=>n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function renderProducts(){
 const term=$("searchInput").value.trim().toLocaleLowerCase("pt-BR"), cats=["Brigadeiros","Bolos","Tortas","Outras delícias"];
 const found=products.filter(p=>(category==="Todos"||p.category===category)&&(`${p.name} ${p.description}`.toLocaleLowerCase("pt-BR").includes(term)));
 $("productSections").innerHTML="";$("emptyState").classList.toggle("hidden",found.length>0);
 cats.forEach(cat=>{const list=found.filter(p=>p.category===cat);if(!list.length)return;
 const section=document.createElement("section");section.className="product-section";
 section.innerHTML=`<div class="section-heading"><div><h3>${cat}</h3><p>${descriptions[cat]}</p></div></div><div class="product-grid">${list.map(p=>`<article class="product-card"><div class="product-image-wrap"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/800x600/ddc4a8/563326?text=MR+Guloseimas'">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}</div><div class="product-info"><h4>${p.name}</h4><p>${p.description}</p><div class="product-bottom"><b class="product-price">${money(p.price)}</b><span class="product-unit">/ ${p.unit}</span></div><button class="add-button" data-add="${p.id}"><span>＋</span> Adicionar</button></div></article>`).join("")}</div>`;
 $("productSections").appendChild(section);
 });
}
function renderCart(){
 const qty=cart.reduce((s,p)=>s+p.quantity,0),total=cart.reduce((s,p)=>s+p.price*p.quantity,0);
 $("cartCount").textContent=qty;$("bottomCount").textContent=qty;$("cartTotal").textContent=money(total);
 $("cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><div><h4>${p.name}</h4><small>${money(p.price)} / ${p.unit}</small><div class="quantity"><button data-change="${p.id}" data-amount="-1">−</button><span>${p.quantity}</span><button data-change="${p.id}" data-amount="1">+</button></div></div><b class="cart-row-price">${money(p.price*p.quantity)}</b></div>`).join(""):`<div class="cart-empty"><span>🧁</span><b>Sua sacola está vazia</b><p>Adicione suas delícias favoritas.</p></div>`;
}
function add(id){const p=products.find(x=>x.id===id),item=cart.find(x=>x.id===id);item?item.quantity++:cart.push({...p,quantity:1});renderCart();toast(`${p.name} adicionado à sacola`)}
function change(id,amount){const p=cart.find(x=>x.id===id);if(!p)return;p.quantity+=amount;if(p.quantity<=0)cart=cart.filter(x=>x.id!==id);renderCart()}
function openCart(){ $("cartDrawer").classList.add("open");$("drawerBackdrop").classList.add("open");$("cartDrawer").setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeCart(){ $("cartDrawer").classList.remove("open");$("drawerBackdrop").classList.remove("open");$("cartDrawer").setAttribute("aria-hidden","true");document.body.style.overflow=""}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2000)}
$("categoryNav").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".category-chip").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
$("searchInput").addEventListener("input",renderProducts);
$("productSections").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)add(Number(b.dataset.add))});
$("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-change]");if(b)change(Number(b.dataset.change),Number(b.dataset.amount))});
["openCart","openCartBottom"].forEach(id=>$(id).addEventListener("click",openCart));
$("closeCart").addEventListener("click",closeCart);$("drawerBackdrop").addEventListener("click",closeCart);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart()});
$("checkoutButton").addEventListener("click",()=>{
 if(!cart.length){toast("Adicione pelo menos um produto.");return}
 if(WHATSAPP_NUMBER==="5551000000000"){toast("Configure o WhatsApp no início do script.js.");return}
 const lines=cart.map(p=>`• ${p.quantity}x ${p.name} — ${money(p.price*p.quantity)}`),total=cart.reduce((s,p)=>s+p.price*p.quantity,0),note=$("orderNote").value.trim();
 const message=`Olá! Gostaria de fazer um pedido na MR Guloseimas:\\n\\n${lines.join("\\n")}\\n\\n*Total: ${money(total)}*${note?`\\n\\nObservações: ${note}`:""}\\n\\nPoderiam confirmar a disponibilidade?`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
});
document.querySelectorAll(".bottom-link[href]").forEach(a=>a.addEventListener("click",()=>{document.querySelectorAll(".bottom-link").forEach(x=>x.classList.remove("active"));a.classList.add("active")}));
renderProducts();renderCart();
