/* SUNS · Monto de los packs en el carrito (no suman para la escalera) */
window.sxPackIds=[385033818,385230780,385232549,385233381];
window.sxPack=function(){var t=0,r=document.querySelectorAll('.js-cart-item');if(r.length){[].forEach.call(r,function(x){if(x.querySelector('a[href*="/productos/pack-x"]')){var u=x.querySelector('.js-cart-item-unit-price'),q=x.querySelector('.js-cart-quantity-input');t+=(u?+u.textContent.replace(/[^\d,]/g,'').replace(',','.'):0)*(q?+q.value||1:1);}});return t;}try{LS.cart.items.forEach(function(i){if(window.sxPackIds.indexOf(+i.product_id)>-1)t+=i.unit_price*i.quantity/100;});}catch(e){}return t;};
/* SUNS · Super Packs: seccion de la home, pagina de producto de cada pack, avisos y etiqueta de descuento en tarjetas */
(function(){
var B=document.body,CDN='https://acdn-us.mitiendanube.com/stores/003/374/396/products/',GH='https://cdn.jsdelivr.net/gh/sunsind2030/suns-media@main/';
/* Guias de talles (cm), sacadas de las tablas de cada producto */
var T_CAM={n:'Camisa de lino',c:['Talle','Largo','Ancho','Manga'],r:[['M','71','47','21,5'],['L','74','47','23'],['XL','75','51','23'],['XXL','78','58','25']]};
var T_SHO={n:'Short de lino',c:['Talle','Largo','Cintura*','Botamanga'],r:[['M','48','30 / 55','26'],['L','50','33 / 58','28'],['XL','50','33 / 58','28'],['XXL','53','35 / 63','28']],x:'*Cintura elastizada: sin estirar / estirada.'};
var T_RUS={n:'Bermuda rústica',c:['Talle','Cintura*','Largo','Botamanga'],r:[['S','31,5 / 53','56','32'],['M','33 / 55','58','34'],['L','34,5 / 57','59,5','35,5'],['XL','36 / 59','61,5','37,5']],x:'*Cintura elastizada, medida de frente (no a la redonda): sin estirar / estirada. En las fotos el modelo mide 1,76 m y usa talle S.'};
/* Packs en el orden de la home.
   p = precio de lista del pack, sep = lo que cuestan las prendas compradas por separado (lista).
   Si cambian los precios en Tiendanube, actualizar p y sep aca.
   fs = envio gratis. off:1 = no se muestra (producto oculto). x3 = promo automatica en el carrito. */
var PK=[
{k:'Pack x2',t:'Conjuntos de Lino',d:'2 conjuntos completos: camisa cuello mao + short.',h:'/productos/pack-x2-conjuntos-lino/',i:CDN+'pack-x2-conjuntos-lino-portada-68d7d826341f3c187317962492883530-640-0.webp',p:79889,sep:99800,fs:1,u:'Conjunto',
 inc:['2 conjuntos completos de lino importado: camisa cuello mao + short','Elegís color (blanco o negro) y talle de cada conjunto','Fresco, liviano y prolijo: ideal para el verano y las fiestas'],tz:[T_CAM,T_SHO],
 bn:[['leaf','Lino importado','Fibra natural, fresca y respirable. Ideal para los días de calor.'],['mao','Cuello mao','Camisa con un look moderno y prolijo, sin el cuello clásico.'],['feather','Fresco y liviano','No da calor ni se pega al cuerpo. Cómodo de la mañana a la noche.'],['short','Short cómodo','Cintura elastizada sin cordón, con bolsillos laterales y trasero.'],['layers','Listo para usar','Conjunto armado sin pensar qué combinar. También va por separado.'],['gift','Para regalar','Uno para vos y otro para regalar en las fiestas.']]},
{k:'Pack x2',t:'Camisas de Lino',d:'2 camisas cuello mao de lino importado.',h:'/productos/pack-x2-camisas-lino-importadas-1254r/',i:CDN+'pack-x2-camisas-lino-portada-c02edd09aadb9987d517962489670601-640-0.webp',p:55444,sep:59800,fs:1,u:'Camisa',
 inc:['2 camisas cuello mao de lino importado','Elegís color (blanco o negro) y talle de cada camisa','Calce regular, manga corta y botones al tono'],tz:[T_CAM],
 bn:[['leaf','Lino importado','Fibra natural, fresca y respirable. Ideal para los días de calor.'],['mao','Cuello mao','Un look moderno y prolijo, sin el cuello clásico de camisa.'],['feather','Liviana','No da calor ni se pega al cuerpo. Cómoda de la mañana a la noche.'],['layers','Combina con todo','Con bermuda, jean o short de lino. Va de día y para las fiestas.'],['ruler','Calce regular','Manga corta y corte cómodo: elegí tu talle de siempre.'],['btn','Botones al tono','Terminación prolija en blanco o negro, a tono con la tela.']],
 xs:{t:'¿Querés el conjunto completo?',d:'Sumá el short de lino: Pack x2 Conjuntos a $71.900 con transferencia',h:'/productos/pack-x2-conjuntos-lino/'}},
{k:'Pack x2',t:'Bermudas Rústicas',d:'2 bermudas rústicas de calce baggy.',h:'/productos/pack-x2-bermudas-rusticas-baggy-13uvj/',i:CDN+'pack-x2-bermudas-rusticas-portada-24be35b1c529e85d4917962486570454-640-0.webp',p:66556,sep:82000,fs:1,u:'Bermuda',
 inc:['2 bermudas rústicas de calce baggy','Elegís color (negro, gris o rosa) y talle de cada bermuda','Cintura elastizada y largo debajo de la rodilla'],tz:[T_RUS]},
{k:'Pack x3',t:'Musculosas',d:'3 musculosas slim fit, del color y talle que quieras.',h:'/remeras/musculosas/',i:'https://cdn.jsdelivr.net/gh/sunsind2030/suns-media@91de03e00afa1379d5e13e09e611c5b9f325a179/pack-x3-musculosas-portada.jpg',x3:1},
{k:'Pack x2',t:'Remeras Over Basic',d:'2 remeras oversize lisas.',h:'/productos/pack-x2-remeras-over-basic-vmy44/',i:CDN+'pack-x2-remeras-basic-fda2bf276fc7ae96c917962422096439-640-0.webp',p:59900,sep:0,fs:0,off:1,u:'Remera',
 inc:['2 remeras oversize lisas','Elegís color (blanco o negro) y talle de cada remera'],tz:[]}
];
/* Producto suelto -> su pack x2 */
var UP=[[/\/productos\/conjunto-lino-importado/,'/productos/pack-x2-conjuntos-lino/'],[/\/productos\/camisa-lino-/,'/productos/pack-x2-camisas-lino-importadas-1254r/'],[/\/productos\/bermuda-rustica-baggy/,'/productos/pack-x2-bermudas-rusticas-baggy-13uvj/']];
/* Categorias con promo x3 automatica (aviso arriba del listado) */
var X3=[['/remeras/musculosas','3 musculosas']];
var IC={
bolt:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/></svg>',
truck:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7" cy="17.5" r="1.8" fill="#fff" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="17.5" r="1.8" fill="#fff" stroke="currentColor" stroke-width="1.6"/></svg>',
clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
swap:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h13l-3-3M20 15H7l3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
leaf:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
mao:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8l5 3-2 4-2-1v10H7V10l-2 1-2-4zM9 4v2.5c0 1 1.3 1.8 3 1.8s3-.8 3-1.8V4M12 8.3V20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
feather:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4c-7 0-12 4-13 12l-2 4M7 16c5 0 9-2 11-7M9 12h6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
layers:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 4 9 5-9 5-9-5zM3 14l9 5 9-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
ruler:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15 15 3l6 6L9 21zM7 11l2 2M10 8l2 2M13 5l2 2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>',
btn:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="10" r="1.2" fill="currentColor"/><circle cx="14" cy="10" r="1.2" fill="currentColor"/><circle cx="10" cy="14" r="1.2" fill="currentColor"/><circle cx="14" cy="14" r="1.2" fill="currentColor"/></svg>',
short:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14l1.5 15-6 1L12 10l-2.5 10-6-1zM5 7h14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
gift:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zm0 0c1-3 5-4 5-1.5S14 7 12 7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
arrow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
function lp(){var t='';try{var v=window.LS&&LS.variants;if(v&&v.length)t=String(v[0].price_short||'');}catch(e){}if(!t){var el=document.querySelector('.js-price-display');if(el)t=el.textContent;}var n=+t.replace(/[^\d,]/g,'').replace(',','.');return n>0?n:0;}
function $(s,c){return (c||document).querySelector(s);}
function f100(n){return Math.floor(n/100)*100;}
function fm(n){return '$'+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function pk(h){var r=null;h=h.replace(/\/?$/,'/');PK.forEach(function(o){if(o.h===h)r=o;});return r;}
function css(){if($('#sx-pk2-css'))return;var s=document.createElement('style');s.id='sx-pk2-css';s.textContent=
/* Home */
'.sx-pk2{width:100%;min-width:0;box-sizing:border-box;align-self:stretch;background:#f1f0ec;margin:24px 0 8px;padding:30px 0 26px}'+
'.sx-pk2-in{max-width:1240px;margin:0 auto;min-width:0}'+
'.sx-pk2-top{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;padding:0 16px;margin:0 0 18px}'+
'.sx-pk2-eb{display:inline-flex;align-items:center;gap:6px;color:#c8102e;font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;margin-bottom:8px}.sx-pk2-eb svg{width:13px;height:13px}'+
'.sx-pk2-h{font-size:24px;line-height:1.1;font-weight:800;letter-spacing:-.3px;margin:0 0 6px;color:#111}'+
'.sx-pk2-sub{font-size:13px;line-height:1.4;color:#555;margin:0;max-width:520px}'+
'.sx-pk2-act{display:flex;align-items:center;gap:8px;flex:0 0 auto}'+
'.sx-pk2-all{font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#111!important;text-decoration:underline!important;text-underline-offset:4px;white-space:nowrap}'+
'.sx-pk2-nav{display:none;gap:6px}.sx-pk2-nav button{width:36px;height:36px;border:1px solid #d9d9d6;background:#fff;color:#111;font-size:18px;line-height:1;cursor:pointer}'+
'.sx-pk2-row{display:flex;gap:12px;min-width:0;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;padding:0 16px 6px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.sx-pk2-row::-webkit-scrollbar{display:none}'+
'.sx-pk2-c{flex:0 0 76%;scroll-snap-align:start;display:flex;flex-direction:column;background:#fff;color:#111!important;text-decoration:none!important;transition:transform .2s,box-shadow .2s}'+
'.sx-pk2-c:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,.08)}'+
'.sx-pk2-im{display:block;position:relative;aspect-ratio:3/4;background:#ecebe7;overflow:hidden}.sx-pk2-im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}'+
'.sx-pk2-bd{position:absolute;z-index:2;left:10px;right:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:5px}'+
'.sx-pk2-sv,.sx-pk2-fs{font-size:10px;font-weight:700;letter-spacing:1.2px;line-height:1;padding:6px 8px;text-transform:uppercase;white-space:nowrap}'+
'.sx-pk2-sv{background:#c8102e;color:#fff}.sx-pk2-fs{background:#111;color:#fff}'+
'.sx-pk2-i{display:flex;flex-direction:column;flex:1;padding:14px 14px 16px}'+
'.sx-pk2-k{font-size:10px;font-weight:700;letter-spacing:1.6px;color:#c8102e;text-transform:uppercase;margin-bottom:5px}'+
'.sx-pk2-t{font-size:16px;font-weight:800;line-height:1.2;margin-bottom:5px}'+
'.sx-pk2-d{font-size:12px;color:#6b6b6b;line-height:1.4;margin-bottom:12px}'+
'.sx-pk2-pr{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 8px;margin-top:auto}'+
'.sx-pk2-p{font-size:19px;font-weight:800}.sx-pk2-s{font-size:13px;color:#8a8a8a;text-decoration:line-through}'+
'.sx-pk2-tr{font-size:12px;font-weight:700;color:#c8102e;margin:3px 0 12px}'+
'.sx-pk2-o{font-size:17px;font-weight:800;color:#c8102e;margin-top:auto}'+
'.sx-pk2-n{font-size:12px;color:#6b6b6b;margin:3px 0 12px}'+
'.sx-pk2-b{display:block;text-align:center;background:#111;color:#fff;font-size:11px;font-weight:700;letter-spacing:1.6px;padding:13px 10px;text-transform:uppercase}'+
'.sx-pk2-c:hover .sx-pk2-b{background:#c8102e}'+
'@media(min-width:768px){.sx-pk2{padding:44px 0 38px}.sx-pk2-c{flex-basis:calc((100% - 36px)/4)}.sx-pk2-nav{display:flex}.sx-pk2-h{font-size:32px}.sx-pk2-sub{font-size:14px}.sx-pk2-top{margin-bottom:24px}}'+
/* Aviso de promo x3 en categoria */
'.sx-x3{display:flex;justify-content:space-between;align-items:center;gap:10px;border:1px solid #111;padding:10px 12px;margin:0 0 14px;font-size:13px;color:#111!important;text-decoration:none!important}.sx-x3 b{font-weight:700}'+
'.sx-x3c{margin:0 0 16px;justify-content:flex-start}'+
/* Pagina de producto del pack */
'.sx-pkn .sx-inc-h,.sx-pkn .sx-inc-bar,.sx-pkn .sx-inc-ts,.sx-pkn .sx-inc-msg{display:none!important}'+
'.sx-fsp .sx-inc{display:none!important}'+
'.sx-po{border:1px solid #111;margin:4px 0 18px;background:#fff}'+
'.sx-po-top{display:flex;align-items:center;gap:7px;background:#c8102e;color:#fff;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:9px 12px}.sx-po-top svg{width:14px;height:14px;flex:0 0 auto}'+
'.sx-po-b{padding:14px 14px 12px;border-bottom:1px solid #ececec}'+
'.sx-po-r{display:flex;justify-content:space-between;align-items:baseline;font-size:13px;color:#555;margin-bottom:4px}.sx-po-r s{color:#8a8a8a}'+
'.sx-po-r.sx-po-big{color:#111;font-weight:700;font-size:14px}.sx-po-r.sx-po-big b{font-size:22px;font-weight:800}'+
'.sx-po-sv{display:inline-block;background:#111;color:#fff;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;padding:6px 9px;margin:6px 0 8px}'+
'.sx-po-tr{font-size:13px;color:#c8102e;font-weight:700}'+
'.sx-po-ul{list-style:none;margin:0;padding:10px 14px 12px}.sx-po-ul li{display:flex;align-items:center;gap:10px;font-size:13px;color:#111;padding:6px 0}.sx-po-ul li svg{width:20px;height:20px;flex:0 0 auto;color:#111}.sx-po-ul b{font-weight:700}'+
'.sx-pi{margin:6px 0 22px;border-top:1px solid #111}'+
'.sx-pi-s{border-bottom:1px solid #e6e6e6;padding:16px 0}'+
'.sx-pi-h{font-size:12px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;margin:0 0 12px;color:#111}'+
'.sx-pi-l{list-style:none;margin:0;padding:0}.sx-pi-l li{display:flex;gap:10px;font-size:13px;line-height:1.45;color:#333;padding:4px 0}.sx-pi-l li svg{width:16px;height:16px;flex:0 0 auto;margin-top:2px;color:#c8102e}'+
'.sx-pi-st{list-style:none;margin:0;padding:0;counter-reset:st}.sx-pi-st li{counter-increment:st;display:flex;gap:12px;align-items:flex-start;font-size:13px;line-height:1.45;color:#333;padding:5px 0}.sx-pi-st li:before{content:counter(st);flex:0 0 22px;height:22px;border-radius:50%;background:#111;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center}'+
'.sx-pi-tn{font-size:12px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;margin:14px 0 8px;color:#111}.sx-pi-tn:first-of-type{margin-top:0}'+
'.sx-pi-t{width:100%;border-collapse:collapse;font-size:12px;margin:0 0 4px}.sx-pi-t th{background:#111;color:#fff;font-weight:700;text-transform:uppercase;letter-spacing:.8px;font-size:10px;padding:8px 6px;text-align:center}.sx-pi-t td{border-bottom:1px solid #ececec;padding:8px 6px;text-align:center;color:#333}.sx-pi-t td:first-child{font-weight:800;color:#111;background:#f6f5f2}'+
'.sx-pi-x{font-size:11px;color:#6b6b6b;line-height:1.45;margin:6px 0 0}'+
'.sx-pi-bn{display:grid;grid-template-columns:1fr 1fr;gap:10px}.sx-pi-bi{background:#f5f4f1;border-radius:12px;padding:14px 12px;display:flex;flex-direction:column;gap:5px;min-width:0}.sx-pi-bi svg{width:26px;height:26px;color:#111;margin-bottom:4px}.sx-pi-bi b{font-size:12px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:#111}.sx-pi-bi span{font-size:12.5px;line-height:1.4;color:#555}'+
'.sx-pi-xs{display:flex;align-items:center;justify-content:space-between;gap:12px;background:#111;color:#fff!important;border-radius:12px;padding:14px 16px;text-decoration:none!important;margin-top:12px}.sx-pi-xs b{display:block;font-size:13px;font-weight:800;letter-spacing:.3px;color:#fff}.sx-pi-xs span{display:block;font-size:12px;color:#d9d9d9;margin-top:2px}.sx-pi-xs svg{width:22px;height:22px;flex:0 0 auto;color:#fff}'+
'.sx-pi-q{border-bottom:1px solid #ececec}.sx-pi-q:last-child{border-bottom:0}.sx-pi-q summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:13px;font-weight:700;padding:11px 0;color:#111}.sx-pi-q summary::-webkit-details-marker{display:none}.sx-pi-q summary:after{content:"+";font-size:18px;font-weight:400}.sx-pi-q[open] summary:after{content:"–"}.sx-pi-q p{font-size:13px;line-height:1.5;color:#444;margin:0 0 12px}';
document.head.appendChild(s);}
/* Navidad 2026: 1 = 23/12 hasta las 21 hs, 2 = desde ahi hasta el 24/12 inclusive, 0 = normal */
function nav(a,b,c,f){var t=new Date(Date.now()-3*36e5).toISOString().slice(0,13);if(f&&t>='2026-12-30'&&t<'2027-01-04')return t<'2026-12-31'?f[0]:(t<'2027-01-01'?f[1]:(f[2]||a));return t>='2026-12-23T00'&&t<'2026-12-23T21'?b:(t>='2026-12-23T21'&&t<'2026-12-25T00'?c:a);}
/* ---------- Home ---------- */
function card(o){var sv=o.sep&&o.sep>o.p?f100(o.sep-o.p):0,pr;
if(o.x3)pr='<span class="sx-pk2-o">20% OFF llevando 3</span><span class="sx-pk2-n">Se aplica solo en el carrito</span>';
else pr='<span class="sx-pk2-pr"><span class="sx-pk2-p">'+fm(o.p)+'</span>'+(sv?'<span class="sx-pk2-s">'+fm(o.sep)+'</span>':'')+'</span><span class="sx-pk2-tr">'+fm(o.p*0.9)+' con transferencia / efectivo</span>';
return '<a class="sx-pk2-c" href="'+o.h+'"><span class="sx-pk2-im"><img src="'+o.i+'" alt="'+o.k+' '+o.t+'" loading="lazy"><span class="sx-pk2-bd">'+(sv?'<span class="sx-pk2-sv">Ahorrás '+fm(sv)+'</span>':(o.x3?'<span class="sx-pk2-sv">20% OFF</span>':''))+(o.fs?'<span class="sx-pk2-fs">Envío gratis</span>':'')+'</span></span><span class="sx-pk2-i"><span class="sx-pk2-k">'+o.k+'</span><span class="sx-pk2-t">'+o.t+'</span><span class="sx-pk2-d">'+o.d+'</span>'+pr+'<span class="sx-pk2-b">'+(o.x3?'Armar mi pack':'Comprar pack')+'</span></span></a>';}
function home(){if(!B.classList.contains('template-home'))return 1;[].forEach.call(document.querySelectorAll('.sv-nw .js-item-product'),function(c){if(c.querySelector('a[href*="/productos/pack-x"]'))c.remove();});var old=$('section.sx-pk');if(old)old.remove();if($('.sx-pk2'))return 1;var a=$('section.sv-cats');if(!a)return 0;css();var s=document.createElement('section');s.className='sx-pk2';
s.innerHTML='<div class="sx-pk2-in"><div class="sx-pk2-top"><div><span class="sx-pk2-eb">'+IC.bolt+'Oferta express · Hasta agotar stock</span><h2 class="sx-pk2-h">Súper Packs</h2><p class="sx-pk2-sub">Precio especial por llevar más.'+nav(' Comprando hoy, llega mañana en moto a CABA y GBA.',' Comprando hoy hasta las 21 hs, llega mañana en moto a CABA y algunas zonas de GBA.','')+'</p></div><div class="sx-pk2-act"><a class="sx-pk2-all" href="/packs/">Ver todos</a><div class="sx-pk2-nav"><button type="button" aria-label="Anterior" data-d="-1">‹</button><button type="button" aria-label="Siguiente" data-d="1">›</button></div></div></div><div class="sx-pk2-row">'+PK.filter(function(o){return !o.off;}).map(card).join('')+'</div></div>';
a.parentNode.insertBefore(s,a.nextSibling);var row=$('.sx-pk2-row',s);[].forEach.call(s.querySelectorAll('.sx-pk2-nav button'),function(b){b.addEventListener('click',function(){row.scrollBy({left:(+b.getAttribute('data-d'))*row.clientWidth*0.9,behavior:'smooth'});});});return 1;}
/* ---------- Pagina de producto del pack ---------- */
function tbl(t){return '<p class="sx-pi-tn">'+t.n+'</p><table class="sx-pi-t"><thead><tr>'+t.c.map(function(c){return '<th>'+c+'</th>';}).join('')+'</tr></thead><tbody>'+t.r.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table>'+(t.x?'<p class="sx-pi-x">'+t.x+'</p>':'');}
function qa(q,a){return '<details class="sx-pi-q"><summary>'+q+'</summary><p>'+a+'</p></details>';}
function page(){if(!/\/productos\/pack-x\d/.test(location.pathname))return 1;var o=pk(location.pathname);if(!o)return 1;css();
var pc=$('.js-price-container'),fo=$('form.js-product-form');if(!pc||!fo)return 0;
if(!$('.sx-po')){var P=lp()||o.p,sv=o.sep&&o.sep>P?f100(o.sep-P):0,b=document.createElement('div');b.className='sx-po';
b.innerHTML='<div class="sx-po-top">'+IC.bolt+'Oferta express · Hasta agotar stock</div>'+
'<div class="sx-po-b">'+(sv?'<div class="sx-po-r"><span>Comprando por separado</span><s>'+fm(o.sep)+'</s></div><div class="sx-po-r sx-po-big"><span>Con el pack</span><b>'+fm(P)+'</b></div><span class="sx-po-sv">Ahorrás '+fm(sv)+' · '+Math.round(sv*100/o.sep)+'% OFF</span>':'<div class="sx-po-r sx-po-big"><span>Precio del pack</span><b>'+fm(P)+'</b></div>')+
'<div class="sx-po-tr">o '+fm(P*0.9)+' pagando con transferencia o efectivo</div></div>'+
'<ul class="sx-po-ul">'+(o.fs?'<li>'+IC.truck+'<span><b>Envío gratis</b> a todo el país</span></li>':'')+'<li>'+IC.clock+'<span>'+nav('<b>Llega mañana</b> en moto a CABA y GBA comprando hoy','<b>Llega mañana</b> en moto a CABA y algunas zonas de GBA comprando hoy hasta las 21 hs','<b>Envío en moto</b> a CABA y GBA',['<b>Recibilo mañana, jueves 31:</b> por Uber Moto a coordinar (CABA y GBA) o retirando en el local','<b>Recibilo hoy, jueves 31:</b> por Uber Moto a coordinar (CABA y GBA) o retirando en el local'])+'</span></li><li>'+IC.swap+'<span><b>Cambios fáciles:</b> si no te queda, lo cambiás</span></li></ul>';
pc.parentNode.insertBefore(b,pc.nextSibling);}
if(!$('.sx-pi')){var s=document.createElement('section');s.className='sx-pi';var u=o.u||'Prenda';
s.innerHTML=(o.bn?'<div class="sx-pi-s"><h3 class="sx-pi-h">Por qué te va a encantar</h3><div class="sx-pi-bn">'+o.bn.map(function(x){return '<div class="sx-pi-bi">'+(IC[x[0]]||IC.check)+'<b>'+x[1]+'</b><span>'+x[2]+'</span></div>';}).join('')+'</div></div>':'')+'<div class="sx-pi-s"><h3 class="sx-pi-h">Qué incluye tu pack</h3><ul class="sx-pi-l">'+o.inc.map(function(t){return '<li>'+IC.check+'<span>'+t+'</span></li>';}).join('')+(o.fs?'<li>'+IC.check+'<span>Envío gratis incluido</span></li>':'')+'</ul>'+(o.xs?'<a class="sx-pi-xs" href="'+o.xs.h+'"><span><b>'+o.xs.t+'</b><span>'+o.xs.d+'</span></span>'+IC.arrow+'</a>':'')+'</div>'+
'<div class="sx-pi-s"><h3 class="sx-pi-h">Cómo armar tu pack</h3><ol class="sx-pi-st"><li>Elegí color y talle en '+u+' 1.</li><li>Elegí color y talle en '+u+' 2. Pueden ser iguales o distintos.</li><li>Agregalo al carrito'+(o.fs?': el envío gratis ya está incluido.':'.')+'</li></ol></div>'+
(o.tz&&o.tz.length?'<div class="sx-pi-s"><h3 class="sx-pi-h">Guía de talles</h3>'+o.tz.map(tbl).join('')+'<p class="sx-pi-x">Medidas en cm, tomadas con la prenda apoyada sobre una superficie plana. Pueden variar 1/2 cm.</p></div>':'')+
'<div class="sx-pi-s"><h3 class="sx-pi-h">Preguntas sobre el pack</h3>'+
qa('¿Puedo elegir talles y colores distintos?','Sí. Cada prenda del pack se elige por separado: podés llevar dos iguales o combinarlas como quieras (por ejemplo, una para vos y otra para regalar).')+
qa('¿Cuándo me llega?',nav('De domingo a viernes, comprando hoy te llega mañana en moto a CABA y GBA. Al resto del país lo despachamos al día siguiente por Correo Argentino.','Comprando hoy hasta las 21 hs te llega mañana en moto a CABA y algunas zonas de GBA: 3 de Febrero, San Martín, Morón y Hurlingham, entre otras. Si no sabés si llegamos a tu zona, consultanos. Al resto del país lo despachamos al día siguiente por Correo Argentino.','Hacemos envíos en moto a CABA y GBA, y por Correo Argentino a todo el país. Por las fiestas, consultanos cuándo te llega.',['El jueves 31 podés recibirlo por Uber Moto a coordinar (CABA y GBA) o retirarlo en el local. El costo del Uber Moto varía según la zona: es lo que salga el viaje en ese momento, no el precio de envío que figura en la web. Los pedidos que no salgan por Uber Moto ese día, salen el sábado 2. Los pedidos por Correo Argentino los despachamos entre el viernes 1 y el lunes 4. Cualquier duda, escribinos por WhatsApp.','El jueves 31 podés recibirlo por Uber Moto a coordinar (CABA y GBA) o retirarlo en el local. El costo del Uber Moto varía según la zona: es lo que salga el viaje en ese momento, no el precio de envío que figura en la web. Los pedidos que no salgan por Uber Moto ese día, salen el sábado 2. Los pedidos por Correo Argentino los despachamos entre el viernes 1 y el lunes 4. Cualquier duda, escribinos por WhatsApp.','De domingo a viernes, comprando hoy te llega mañana en moto a CABA y GBA. Los pedidos por Correo Argentino los despachamos hasta el lunes 4.']))+
qa('¿Hasta cuándo está esta oferta?','Es una oferta express con stock limitado: el precio del pack se mantiene hasta agotar stock.')+
(o.fs?qa('¿El envío es gratis?','Sí. El pack tiene envío gratis a todo el país, sin monto mínimo.'):'')+
qa('¿Y si no me queda?','Cambios fáciles: si no te queda, lo cambiás. Escribinos por WhatsApp y te ayudamos.')+'</div>';
fo.parentNode.insertBefore(s,fo.nextSibling);}
return 1;}
function fsp(){if(!/\/productos\/pack-x\d/.test(location.pathname))return 1;var o=pk(location.pathname);B.classList.add(o&&!o.fs?'sx-pkn':'sx-fsp');return 1;}
/* ---------- Avisos ---------- */
function up(){if(!/\/productos\//.test(location.pathname)||/\/productos\/pack-x/.test(location.pathname)||$('.sx-lp'))return 1;var m=null;UP.forEach(function(u){if(u[0].test(location.pathname))m=u;});if(!m)return 1;var o=pk(m[1]);if(!o||o.off)return 1;var pc=$('.js-price-container');if(!pc)return 0;var sv=o.sep&&o.sep>o.p?f100(o.sep-o.p):0;var l=document.createElement('a');l.className='sx-lp';l.href=m[1];l.innerHTML='<span><b>Llevá 2 por '+fm(o.p*0.9)+'</b> con transferencia'+(sv?' y ahorrás '+fm(sv):'')+(o.fs?' · envío gratis':'')+'</span><span>Ver pack</span>';pc.parentNode.insertBefore(l,pc.nextSibling);return 1;}
function x3c(){if(/\/productos\//.test(location.pathname)||$('.sx-x3c'))return 1;var p=location.pathname,m=null;X3.forEach(function(x){if(!m&&p.indexOf(x[0])===0)m=x;});if(!m)return 1;var g=$('.js-product-table, .js-products-grid, .product-grid, [data-store="category-grid"]');if(!g)return 0;css();var d=document.createElement('div');d.className='sx-x3 sx-x3c';d.innerHTML='<span><b>Pack x3: llevando '+m[1]+', 20% OFF</b> automático en el carrito. Elegí los colores y talles que quieras.</span>';g.parentNode.insertBefore(d,g);return 1;}
/* ---------- Etiqueta de % OFF en tarjetas ---------- */
function tl(w){var r=w.getBoundingClientRect();return [].some.call(w.querySelectorAll('span,div'),function(e){if(e.classList.contains('sx-off')||e.children.length||!e.textContent.trim())return 0;var b=e.getBoundingClientRect();return b.width>0&&b.top-r.top<24&&b.left-r.left<40;});}
function off(){[].forEach.call(document.querySelectorAll('.js-item-product'),function(c){var w=c.querySelector('.product-item-image-container');if(!w)return;if(!c.sxOff){var p=c.querySelector('.js-offer-percentage'),m=c.querySelector('.js-compare-price-display');if(!p||!m)return;var n=parseInt(p.textContent,10);if(!(n>0)||getComputedStyle(m).display=='none')return;c.sxOff=1;var s=document.createElement('span');s.className='sx-off';s.textContent=n+'% OFF';w.appendChild(s);}var o=w.querySelector('.sx-off');if(o)o.classList.toggle('sx-off2',tl(w));});}
var n=0;(function t(){var a=home(),b=up(),c=fsp(),d=page(),e=x3c();off();if(!(a&&b&&c&&d&&e)&&++n<40)setTimeout(t,250);})();
var q;new MutationObserver(function(){if(q)return;q=setTimeout(function(){q=0;off();home();fsp();page();},300);}).observe(B,{childList:true,subtree:true});
})();

/* SUNS · Inicio: escalera de descuentos Navi Suns, minimalista (compu: abajo de categorias · celular: abajo del banner) */
(function(){
var C=document.querySelector('.js-home-sections-container');if(!C||document.querySelector('.sx-esc'))return;
var TIERS=[[82500,5],[109500,10],[164500,15],[274500,20]];
var DOTS=['#cfcfcf','#9a9a9a','#555','#111'];
function $f(n){return '$'+String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function cartSub(){try{return (LS.cart&&LS.cart.subtotal||0)/100;}catch(e){return 0;}}
var css='.sx-esc{padding:34px 16px 30px;text-align:center;background:#fff;border-top:1px solid #eee;border-bottom:1px solid #eee;font-family:Montserrat,Arial,sans-serif;color:#111}'
+'.sx-esc p{margin:0}'
+'.sx-esc-t{font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#111;margin-bottom:22px!important}'
+'.sx-esc-t b{color:#c8102e;font-weight:700}'
+'.sx-esc-t i{font-style:normal;color:#c8102e;margin-right:6px}'
+'.sx-esc-bar{position:relative;display:flex;max-width:640px;margin:0 auto}'
+'.sx-esc-bar:before{content:"";position:absolute;left:12.5%;right:12.5%;top:33px;height:1px;background:linear-gradient(90deg,#ddd,#111)}'
+'.sx-esc-st{position:relative;flex:1 1 0;display:flex;flex-direction:column;align-items:center;min-width:0}'
+'.sx-esc-st b{font-family:"Inter Tight",Montserrat,Arial,sans-serif;font-size:22px;font-weight:700;line-height:1;letter-spacing:-.01em;color:#111}'
+'.sx-esc-st i{display:block;width:9px;height:9px;border-radius:50%;margin:7px 0 8px;position:relative;z-index:1;box-shadow:0 0 0 3px #fff}'
+'.sx-esc-st span{font-size:11px;color:#999;line-height:1.35}.sx-esc-st span em{font-style:normal;font-weight:600;color:#333}'
+'.sx-esc-st.on b{color:#c8102e}.sx-esc-st.on i{background:#c8102e!important}'
+'.sx-esc-me{font-size:11.5px;font-weight:600;color:#111;margin-top:16px!important}.sx-esc-me:empty{display:none}.sx-esc-me b{color:#c8102e}'
+'.sx-esc-n{font-size:11px;line-height:1.5;color:#888;margin-top:16px!important}'
+'@media(max-width:767px){.sx-esc{padding:26px 10px 22px;order:-3}.sx-esc-t{font-size:10px;letter-spacing:.16em;margin-bottom:18px!important}'
+'.sx-esc-st b{font-size:18px}.sx-esc-bar:before{top:29px}.sx-esc-st span{font-size:10px}.sx-esc-me,.sx-esc-n{font-size:10px;padding:0 6px}}';
var st=document.createElement('style');st.id='sx-esc-css';st.textContent=css;document.head.appendChild(st);
var box=document.createElement('section');box.className='sx-esc';
box.innerHTML='<p class="sx-esc-t"><i>❄</i><b>Navi Suns</b> · Llevando más, ahorrás más</p>'
+'<div class="sx-esc-bar">'+TIERS.map(function(t,i){return '<div class="sx-esc-st" data-min="'+t[0]+'"><b>'+t[1]+'%</b><i style="background:'+DOTS[i]+'"></i><span>desde<br><em>'+$f(t[0])+'</em></span></div>';}).join('')+'</div>'
+'<p class="sx-esc-me"></p>'
+'<p class="sx-esc-n">Se aplica solo en el carrito · +10% extra pagando con transferencia · No incluye packs</p>';
function place(){
  var mob=window.matchMedia('(max-width:767px)').matches;
  var ref=(mob&&C.querySelector('.sv-hero'))||C.querySelector('.sv-cats')||C.querySelector('[data-store="home-slider"]');
  if(ref&&ref.nextSibling!==box)ref.parentNode.insertBefore(box,ref.nextSibling);
  else if(!ref&&!box.parentNode)C.insertBefore(box,C.firstChild);
}
var last=-1;
function upd(){
  var all=cartSub(),pk=0;try{pk=window.sxPack?sxPack():0;}catch(e){}
  var sub=Math.max(0,all-pk);if(sub===last)return;last=sub;
  var me=box.querySelector('.sx-esc-me'),cur=null,nxt=null;
  TIERS.forEach(function(t){if(sub>=t[0])cur=t;else if(!nxt)nxt=t;});
  [].forEach.call(box.querySelectorAll('.sx-esc-st'),function(el){el.classList.toggle('on',!!cur&&+el.getAttribute('data-min')===cur[0]);});
  if(!sub){me.innerHTML='';return;}
  if(!nxt){me.innerHTML='Ya tenés el <b>'+cur[1]+'% OFF</b>, el máximo de la promo.';return;}
  me.innerHTML=(cur?'Ya tenés <b>'+cur[1]+'% OFF</b> · ':'')+'Te faltan <b>'+$f(nxt[0]-sub)+'</b> para el <b>'+nxt[1]+'% OFF</b>';
}
place();upd();
var n=0,iv=setInterval(function(){place();if(++n>40)clearInterval(iv);},250);
setInterval(upd,1500);
try{window.matchMedia('(max-width:767px)').addEventListener('change',place);}catch(e){}
})();

/* SUNS · Tarjetas de producto estilo Sport: precio con transferencia + "10% de descuento" + "Hasta 20% OFF llevando más" */
(function(){
if(window.__sxCard)return;window.__sxCard=1;
var css='.js-item-product.sxc-on .product-item-price-container,.js-item-product.sxc-on .js-payment-discount-price-product-container,.js-item-product.sxc-on .js-max-installments-container{display:none!important}'
+'.sxc{display:block;margin:2px 0 4px}'
+'.sxc-p{font-family:Montserrat,Arial,sans-serif;font-size:16px;font-weight:800;color:#000;line-height:1.2;letter-spacing:-.01em}'
+'.sxc-p span{display:inline-block;white-space:nowrap;font-size:11px;font-weight:500;color:#888;letter-spacing:0;margin-left:4px}'
+'.sxc-w{display:block;line-height:0;margin:6px 0 0}'
+'.sxc-t{display:inline-block;padding:4px 7px 3px;background:#000;color:#fff;border-radius:3px;font:700 9.5px/1.1 Montserrat,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}'
+'.sxc-l{display:block;margin-top:6px;font:700 11px/1.25 Montserrat,Arial,sans-serif;color:#c8102e;text-wrap:balance}'
+'@media(max-width:767px){.sxc-p{font-size:15px}.sxc-p span{font-size:10.5px;margin-left:3px}.sxc-t{font-size:8.5px;padding:3px 6px 2px}.sxc-l{font-size:10.5px}}';
var st=document.createElement('style');st.id='sxc-css';st.textContent=css;document.head.appendChild(st);
function fmt(n){return '$'+String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function num(t){var m=(t||'').replace(/\s/g,'').match(/([\d.]+)(?:,(\d{1,2}))?/);return m?parseFloat(m[1].replace(/\./g,'')+'.'+(m[2]||'0')):0;}
function card(it){
  if(it.classList.contains('sxc-on'))return;
  var name=it.querySelector('.js-item-name');if(!name)return;
  var pd=it.querySelector('.js-payment-discount-price-product'),pp=it.querySelector('.js-price-display');
  var t=(pd&&num(pd.textContent))||(pp?Math.round(num(pp.textContent)*0.9):0);if(!t)return;
  var pack=/^\s*pack x/i.test(name.textContent);
  var d=document.createElement('div');d.className='sxc';
  d.innerHTML='<div class="sxc-p">'+fmt(t)+'<span>con transferencia</span></div><span class="sxc-w"><span class="sxc-t">10% de descuento</span></span>'+(pack?'':'<span class="sxc-l">Hasta 20% OFF llevando más</span>');
  var ref=it.querySelector('.product-item-price-container')||name;
  ref.parentNode.insertBefore(d,ref.nextSibling);
  [].forEach.call(it.querySelectorAll('.product-item-price-container,.js-payment-discount-price-product-container,.js-max-installments-container'),function(e){e.style.setProperty('display','none','important');});
  it.classList.add('sxc-on');
}
function all(){[].forEach.call(document.querySelectorAll('.js-item-product'),card);}
all();
var q;new MutationObserver(function(){if(q)return;q=setTimeout(function(){q=0;all();},250);}).observe(document.body,{childList:true,subtree:true});
})();

/* SUNS · Tarjetas: productos con precio promocional -> un solo cartel negro "X% OFF" (reemplaza NEW, el % OFF rojo y los carteles de la app: un solo cartel por tarjeta) */
(function(){
if(window.__sxDisc)return;window.__sxDisc=1;
var css='.js-item-product.sx-disc .sx-new-wrap,.js-item-product.sx-disc .js-nubesdk-slot:has(.nube-text),.js-item-product.sx-disc .sx-hide{display:none!important}'
+'.js-item-product .sx-off.sx-offb{background:#000!important;color:#fff!important;font:700 9.5px/1 Montserrat,Arial,sans-serif!important;letter-spacing:.12em!important;text-transform:uppercase;padding:5px 8px 4px!important;border-radius:2px!important;white-space:nowrap}'
+'.js-item-product .sx-off.sx-offb b{font-weight:800;letter-spacing:.04em;margin-left:5px;padding-left:6px;border-left:1px solid rgba(255,255,255,.35)}'
+'@media(max-width:767px){.js-item-product .sx-off.sx-offb{font-size:8.5px!important;padding:4px 6px 3px!important;letter-spacing:.1em!important}.js-item-product .sx-off.sx-offb b{margin-left:4px;padding-left:5px}}';
var st=document.createElement('style');st.id='sx-disc-css';st.textContent=css;document.head.appendChild(st);
function run(){[].forEach.call(document.querySelectorAll('.js-item-product .sx-off'),function(o){if(o.classList.contains('sx-offb'))return;var m=o.textContent.match(/(\d+)/);if(!m)return;o.textContent=m[1]+'% OFF';o.classList.add('sx-offb');var c=o.closest('.js-item-product');if(c)c.classList.add('sx-disc');});[].forEach.call(document.querySelectorAll('.js-item-product.sx-disc .nube-text'),function(t){var sl=t.closest('.js-nubesdk-slot');if(sl&&!sl.classList.contains('sx-hide'))sl.classList.add('sx-hide');});[].forEach.call(document.querySelectorAll('.js-item-product.sx-disc'),function(c){var w=c.querySelector('.product-item-image-container'),o=w&&w.querySelector('.sx-off');if(!o)return;var r=w.getBoundingClientRect();var busy=[].some.call(w.querySelectorAll('span,div'),function(e){if(e===o||o.contains(e)||e.children.length||!e.textContent.trim())return 0;var b=e.getBoundingClientRect();return b.width>0&&b.top-r.top<24&&b.left-r.left<40;});o.classList.toggle('sx-off2',busy);});}
run();
var q;new MutationObserver(function(){if(q)return;q=setTimeout(function(){q=0;run();},300);}).observe(document.body,{childList:true,subtree:true});
})();

/* SUNS · Super Packs compacto: fondo blanco, titulo chico, fotos cuadradas (4 por fila en compu), solo nombre y precio con transferencia */
(function(){
if(window.__sxPkMin)return;window.__sxPkMin=1;
var css='body .sx-pk2{background:#fff;margin:6px 0;padding:24px 0 20px;border-top:1px solid #eee;border-bottom:1px solid #eee}'
+'body .sx-pk2-top{margin:0 0 14px;align-items:center}'
+'body .sx-pk2-eb{font-size:10px;letter-spacing:.18em;margin-bottom:5px}body .sx-pk2-eb svg{width:12px;height:12px}'
+'body .sx-pk2-h{font-size:21px;margin:0;letter-spacing:-.2px}'
+'body .sx-pk2-sub,body .sx-pk2-bd,body .sx-pk2-d,body .sx-pk2-pr,body .sx-pk2-b{display:none!important}'
+'body .sx-pk2-row{gap:12px}'
+'body .sx-pk2-c{flex:0 0 58%;background:transparent}body .sx-pk2-c:hover{transform:none;box-shadow:none}'
+'body .sx-pk2-im{aspect-ratio:1/1}'
+'body .sx-pk2-i{padding:10px 0 2px}'
+'body .sx-pk2-k{font-size:9.5px;letter-spacing:.14em;margin-bottom:3px}'
+'body .sx-pk2-t{font-size:14px;font-weight:600;margin-bottom:4px;line-height:1.25}'
+'body .sx-pk2-tr{margin:0;color:#111;font-size:11px;font-weight:500}body .sx-pk2-tr b{font-size:15px;font-weight:800;color:#000;margin-right:4px}body .sx-pk2-tr span{color:#888;display:inline-block;white-space:nowrap}'
+'body .sx-pk2-o{font-size:14px;margin-top:0}body .sx-pk2-n{font-size:11px;margin:2px 0 0}'
+'@media(max-width:767px){body .sx-pk2-eb{font-size:9px;letter-spacing:.08em;white-space:nowrap}body .sx-pk2-tr span{font-size:10.5px}}'
+'@media(min-width:768px){body .sx-pk2{padding:36px 0 30px}body .sx-pk2-h{font-size:26px}body .sx-pk2-c{flex-basis:calc((100% - 36px)/4)}body .sx-pk2-top{margin-bottom:18px}body .sx-pk2-t{font-size:15px}body .sx-pk2-tr b{font-size:16px}body .sx-pk2-tr{font-size:12px}}';
var st=document.createElement('style');st.id='sx-pkmin-css';st.textContent=css;document.head.appendChild(st);
function fix(){[].forEach.call(document.querySelectorAll('.sx-pk2-tr'),function(e){if(e.querySelector('b'))return;var m=e.textContent.trim().match(/^(\$\s?[\d.]+)\s*(.*)$/);if(!m)return;e.innerHTML='<b>'+m[1]+'</b><span>'+m[2].replace(/\s*\/\s*efectivo/i,'')+'</span>';});}
fix();
var q;new MutationObserver(function(){if(q)return;q=setTimeout(function(){q=0;fix();},300);}).observe(document.body,{childList:true,subtree:true});
})();

/* SUNS · Contador "comprando hoy antes de las 23:59 te llega mañana": barra roja fija arriba en todas las paginas + caja negra en producto (abajo del precio) + caja negra en carrito. Reemplaza a la vista el cartel chico .suns-envio (app timer-envio-suns), que queda oculto. */
(function(){
if(window.sxEta)return;window.sxEta=1;
/* Dias SIN entrega en moto: NO_DIAS = dias de la semana (0=domingo) y NO_FECHAS = feriados (AAAA-MM-DD). Si mañana no hay entrega, no se muestra nada. */
var NO_DIAS=[0];
var NO_FECHAS=['2026-12-07','2026-12-25','2027-01-01'];
var ZONA='CABA y GBA',ZCORTA='CABA/GBA';
/* Dias especiales: clave = dia de la compra (AAAA-MM-DD). corte = hora hasta la que se promete para mañana (despues de esa hora no se muestra nada); zona = texto de zonas */
var ESP={'2026-12-23':{corte:21,zona:'<b>CABA</b> y algunas zonas de <b>GBA</b>: 3 de Febrero, San Martín, Morón y Hurlingham, entre otras.'}};
/* Fin de año: compras del 30 y 31/12. El jueves 31 solo Uber Moto a coordinar o retiro en el local; lo que no sale por Uber Moto sale el sabado 2; Correo se despacha entre el viernes 1 y el lunes 4. Se apaga solo el 1/1 a las 00:00. */
var WAFA='https://wa.me/5491139465267?text='+encodeURIComponent('Hola! Quiero consultar por el envío en Uber Moto. Mi zona es: ');
var SINCLK='<span class="sx-eta-c" style="display:none"></span>'; /* marca vacia: en la tienda hay un CSS que oculta el cartel si no tiene reloj */
var FA={'2026-12-30':{d:'mañana',reloj:1},'2026-12-31':{d:'hoy',reloj:0}},FAC='entre el viernes 1 y el lunes 4';
var WA='https://wa.me/5491139465267?text='+encodeURIComponent('Hola! Quiero saber si comprando hoy me llega mañana 24. Mi zona es: ');
var DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
function p2(n){return (n<10?'0':'')+n;}
function ymd(d){return d.toISOString().slice(0,10);}
function hayEntrega(d){return NO_DIAS.indexOf(d.getUTCDay())<0&&NO_FECHAS.indexOf(ymd(d))<0;}
function calc(){
  var ar=new Date(Date.now()-3*36e5);
  var hoy=Date.UTC(ar.getUTCFullYear(),ar.getUTCMonth(),ar.getUTCDate());
  var man=new Date(hoy+864e5),nx=man,k=0;
  while(!hayEntrega(nx)&&k++<20)nx=new Date(nx.getTime()+864e5);
  var e=ESP[ymd(new Date(hoy))]||null,s=Math.max(0,Math.floor((hoy+(e?e.corte*36e5:864e5)-ar.getTime())/1000));
  return {hoy:ymd(new Date(hoy)),fa:FA[ymd(new Date(hoy))]||null,esp:e,cuenta:nx.getTime()===man.getTime()&&s>0,dia:DIAS[nx.getUTCDay()]+' '+nx.getUTCDate(),h:Math.floor(s/3600),m:Math.floor(s%3600/60),s:s%60};
}
var ICO='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6M12 2v3"/></svg>';
var CLK='<span class="sx-eta-c"><small>Te quedan</small><span class="sx-eta-n"><u data-k="h"></u>:<u data-k="m"></u>:<u data-k="s"></u></span></span>';
var css='.suns-envio{display:none!important}'
+'.sx-eta{background:#c8102e;color:#fff;font-family:inherit;position:relative;z-index:2}'
+'.sx-eta-in{display:flex;align-items:center;justify-content:center;gap:14px;min-height:34px;padding:5px 12px;font-size:12px;line-height:1.25;letter-spacing:.02em;text-align:left}'
+'.sx-eta-t{display:flex;align-items:center;gap:7px}.sx-eta-t svg{flex:0 0 auto}'
+'.sx-eta-t b{font-weight:700;text-transform:uppercase;letter-spacing:.04em}'
+'.sx-eta-t em{font-style:normal;opacity:.8}'
+'.sx-eta-m{display:none;line-height:1.4}'
+'.sx-eta-c{flex:0 0 auto;display:inline-flex;align-items:center;gap:9px;padding-left:14px;border-left:1px solid rgba(255,255,255,.3);white-space:nowrap}'
+'.sx-eta-c small{font-size:9px;line-height:1;font-weight:500;letter-spacing:.1em;text-transform:uppercase;opacity:.8}'
+'.sx-eta-n{font-size:15px;line-height:1;font-weight:700;letter-spacing:.02em;font-variant-numeric:tabular-nums}.sx-eta-n u{text-decoration:none;display:inline-block;min-width:1.28em;text-align:center}'
+'.sx-eta-pp{margin:4px 0 18px;padding:14px 16px 12px;background:#111;color:#fff;font-family:inherit;text-align:left;border-radius:0}'
+'.sx-eta-row{display:flex;align-items:center;justify-content:space-between;gap:12px}'
+'.sx-eta-pt{flex:1 1 auto;min-width:0}'
+'.sx-eta-pp p{margin:0}'
+'.sx-eta-k{display:flex;align-items:center;gap:8px;font-size:10px;line-height:1.2;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:#9b9b9b;margin-bottom:9px!important;white-space:nowrap}'
+'.sx-eta-dot{flex:0 0 auto;width:6px;height:6px;border-radius:50%;background:#e0112b;box-shadow:0 0 0 0 rgba(224,17,43,.6);animation:sxEtaPulse 1.8s infinite}'
+'@keyframes sxEtaPulse{0%{box-shadow:0 0 0 0 rgba(224,17,43,.55)}70%{box-shadow:0 0 0 6px rgba(224,17,43,0)}100%{box-shadow:0 0 0 0 rgba(224,17,43,0)}}'
+'@media(prefers-reduced-motion:reduce){.sx-eta-dot{animation:none}}'
+'.sx-eta-pp .sx-eta-p1{font-size:16px;line-height:1.2;font-weight:600;color:#fff;text-wrap:balance}'
+'.sx-eta-pp .sx-eta-p1 b{font-weight:700}'
+'.sx-eta-pp .sx-eta-p2{font-size:12px;line-height:1.3;color:#b5b5b5;margin-top:4px!important}'
+'.sx-eta-pp .sx-eta-c{flex-direction:column;align-items:flex-start;gap:7px;padding:3px 0 3px 16px;border-left-color:#333}'
+'.sx-eta-pp .sx-eta-c small{font-size:9px;letter-spacing:.14em;color:#9b9b9b;opacity:1}'
+'.sx-eta-pp .sx-eta-n{font-size:19px;font-weight:600}'
+'.sx-eta-ft{margin-top:12px!important;padding-top:10px;border-top:1px solid #2b2b2b;font-size:11px;line-height:1.3;color:#9b9b9b;letter-spacing:.02em}'
+'.sx-eta-ft b{font-weight:600;color:#fff}.sx-eta-wa{display:block;margin-top:5px}.sx-eta-wa a{color:#fff!important;font-weight:600;white-space:nowrap;text-decoration:underline;text-underline-offset:2px}@media(max-width:345px){.sx-eta-k{letter-spacing:.06em}}'
+'.sx-eta-cart{margin:0 0 14px}'
+'.sx-eta-pp .sx-eta-l{list-style:none;margin:13px 0 0;padding:0;border-top:1px solid #2b2b2b}'
+'.sx-eta-pp .sx-eta-l li{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0;padding:8px 0;border-bottom:1px solid #2b2b2b;font-size:11.5px;line-height:1.3;color:#b5b5b5;text-align:right}'
+'.sx-eta-pp .sx-eta-l li:last-child{border-bottom:0;padding-bottom:0}'
+'.sx-eta-pp .sx-eta-l b{flex:0 0 auto;font-weight:600;color:#fff;text-align:left}'
+'@media(max-width:767px){.sx-eta-in{gap:8px;min-height:32px;padding:4px 6px;font-size:10.5px;letter-spacing:0}.sx-eta-d{display:none}.sx-eta-m{display:inline}'
+'.sx-eta-t{gap:5px}.sx-eta-t svg{width:13px;height:13px}.sx-eta-c{flex-direction:column;align-items:flex-start;gap:4px;padding-left:11px}.sx-eta-c small{font-size:7.5px}.sx-eta-n{font-size:13.5px}'
+'.sx-eta-pp{padding:13px 14px 11px}.sx-eta-row{gap:10px}.sx-eta-pp .sx-eta-p1{font-size:15px}.sx-eta-pp .sx-eta-p2{font-size:11.5px}'
+'.sx-eta-pp .sx-eta-c{padding-left:13px}.sx-eta-pp .sx-eta-c small{font-size:8.5px}.sx-eta-pp .sx-eta-n{font-size:18px}}'
+'@media(max-width:374px){.sx-eta-fa .sx-eta-in{font-size:9.8px}.sx-eta-pp .sx-eta-l li{font-size:11px}}'
+'@media(max-width:345px){.sx-eta-in{font-size:9.6px}.sx-eta-pp .sx-eta-n{font-size:16px}}';
var st=document.createElement('style');st.id='sx-eta-css';st.textContent=css;document.head.appendChild(st);
var bar=document.createElement('div');bar.className='sx-eta';bar.setAttribute('role','note');
var pp=document.createElement('div');pp.className='sx-eta-pp';
var ct=document.createElement('div');ct.className='sx-eta-pp sx-eta-cart';
var lastKey='';
function caja(t1,t2,t3,reloj,z){return '<p class="sx-eta-k"><span class="sx-eta-dot"></span>Envío en moto · '+(z||ZONA)+'</p><div class="sx-eta-row"><div class="sx-eta-pt"><p class="sx-eta-p1">'+t1+'</p><p class="sx-eta-p2">'+t2+'</p></div>'+(reloj?CLK:'')+'</div><p class="sx-eta-ft">'+t3+'</p>';}
function cajaFA(f,sub){var D=f.d.charAt(0).toUpperCase()+f.d.slice(1);return '<p class="sx-eta-k"><span class="sx-eta-dot"></span>Entregas de fin de año</p><div class="sx-eta-row"><div class="sx-eta-pt"><p class="sx-eta-p1">Recibilo <b>'+f.d+', jueves 31</b></p><p class="sx-eta-p2">'+sub+'</p></div>'+(f.reloj?CLK:SINCLK)+'</div><ul class="sx-eta-l"><li><b>Uber Moto</b><span>A coordinar · '+ZONA+'</span></li><li><b>Si no sale por Uber Moto</b><span>Sale el sábado 2</span></li><li><b>Retiro en el local</b><span>'+D+', jueves 31</span></li><li><b>Correo Argentino</b><span>Sale '+FAC+'</span></li></ul><p class="sx-eta-ft"><b>Costo del Uber Moto:</b> varía según la zona. Es lo que salga el viaje en ese momento, no el precio de envío que figura en la web.<span class="sx-eta-wa">¿Alguna duda? <a href="'+WAFA+'" target="_blank" rel="noopener">Escribinos por WhatsApp</a></span></p>';}
function render(){
  var c=calc(),ver=!!(c.cuenta||c.fa),key=c.cuenta+'|'+c.hoy+'|'+(c.esp?1:0);
  if(key!==lastKey){
    lastKey=key;
    bar.classList.toggle('sx-eta-fa',!!c.fa);
    if(c.fa){
      bar.innerHTML='<div class="sx-eta-in"><span class="sx-eta-t">'+'<span class="sx-eta-d">Recibilo <b>'+c.fa.d+' jueves 31</b> por Uber Moto a coordinar o retiralo en el local<em> · Si no, sale el sábado 2 · Correo: '+FAC+'</em></span><span class="sx-eta-m"><b>'+c.fa.d+':</b> Uber Moto o retiro en el local<br><em>Si no, sábado 2 · Correo: del vie 1 al lun 4</em></span></span>'+(c.fa.reloj?CLK:SINCLK)+'</div>';
      pp.innerHTML=cajaFA(c.fa,c.fa.reloj?'Comprando antes de las 23:59':'Por Uber Moto o retirando en el local');
      ct.innerHTML=cajaFA(c.fa,c.fa.reloj?'Comprando antes de las 23:59':'Por Uber Moto o retirando en el local');
    }else if(c.cuenta&&c.esp){
      var hs=c.esp.corte+' hs',tz=c.esp.zona+'<span class="sx-eta-wa">¿No sabés si llegamos a tu zona? <a href="'+WA+'" target="_blank" rel="noopener">Consultanos por WhatsApp</a></span><span class="sx-eta-wa">Por Correo Argentino se despacha mañana</span>';
      bar.innerHTML='<div class="sx-eta-in"><span class="sx-eta-t">'+'<span class="sx-eta-d">Comprá hoy hasta las '+hs+' y te llega <b>mañana '+c.dia+'</b><em> · CABA y algunas zonas de GBA</em></span><span class="sx-eta-m">Comprá hasta las '+hs+' y te llega <b>mañana</b><br><em>CABA y algunas zonas de GBA</em></span></span>'+CLK+'</div>';
      pp.innerHTML=caja('Llega <b>mañana, '+c.dia+'</b>','Comprando hoy hasta las '+hs,tz,1,'CABA y zonas de GBA');
      ct.innerHTML=caja('Llega <b>mañana, '+c.dia+'</b>','Comprando hoy hasta las '+hs,tz,1,'CABA y zonas de GBA');
    }else if(c.cuenta){
      var t2='Por Correo Argentino se despacha '+(c.hoy==='2027-01-01'?'hasta el lunes 4':'mañana');
      bar.innerHTML='<div class="sx-eta-in"><span class="sx-eta-t">'+'<span class="sx-eta-d">Comprá hoy antes de las 23:59 y te llega <b>mañana '+c.dia+'</b><em> · Envío en moto '+ZONA+'</em></span><span class="sx-eta-m">Comprá hoy y te llega <b>mañana</b><em> · '+ZCORTA+'</em></span></span>'+CLK+'</div>';
      pp.innerHTML=caja('Llega <b>mañana, '+c.dia+'</b>','Comprando antes de las 23:59',t2,1);
      ct.innerHTML=caja('Llega <b>mañana, '+c.dia+'</b>','Terminando la compra antes de las 23:59',t2,1);
    }else{
      bar.innerHTML=pp.innerHTML=ct.innerHTML='';
    }
    [bar,pp,ct].forEach(function(el){el.style.display=ver?'':'none';});
  }
  if(ver){
    var v={h:p2(c.h),m:p2(c.m),s:p2(c.s)};
    [bar,pp,ct].forEach(function(el){[].forEach.call(el.querySelectorAll('[data-k]'),function(u){var t=v[u.getAttribute('data-k')];if(u.textContent!==t)u.textContent=t;});});
  }
}
function esViejo(e){return !!(e&&e.classList&&e.classList.contains('suns-envio'));}
function place(){
  var hd=document.querySelector('.js-head-main');
  if(hd&&bar.parentNode!==hd){var ad=hd.querySelector('.js-adbar'),row=hd.querySelector('.js-head-row');if(ad&&ad.parentNode===hd)hd.insertBefore(bar,ad.nextSibling);else hd.insertBefore(bar,row&&row.parentNode===hd?row:hd.firstChild);}
  /* producto: abajo del precio (despues del cartel viejo oculto, si esta) */
  var pc=document.querySelector('#single-product .js-price-container');
  if(pc&&pc.parentNode){var ref=esViejo(pc.nextElementSibling)?pc.nextElementSibling:pc;if(pp.previousElementSibling!==ref)ref.parentNode.insertBefore(pp,ref.nextSibling);}
  else{var f=document.querySelector('#product_form');if(f&&!f.contains(pp)){var b=f.querySelector('.js-addtocart'),r=b;while(r&&r.parentNode!==f)r=r.parentNode;if(r)f.insertBefore(pp,r);}}
  /* carrito: arriba del boton de finalizar compra */
  var gos=[].slice.call(document.querySelectorAll('input[name="go_to_checkout"]')),go=gos.filter(function(g){return g.offsetParent;})[0]||gos[0];
  if(go){var btn=go.closest('.cart-button-container')||go.parentElement,r2=esViejo(btn.previousElementSibling)?btn.previousElementSibling:btn;if(ct.nextElementSibling!==r2)r2.parentNode.insertBefore(ct,r2);}
  else if(ct.parentNode)ct.parentNode.removeChild(ct);
  /* oculta el timer viejo de Wigy (no la Tabla de talles) */
  [].forEach.call(document.querySelectorAll('.js-nubesdk-slot .nube-button'),function(b){var t=b.textContent;if((/pedido sale/i.test(t)||(/Comprando hoy/i.test(t)&&/Te quedan/i.test(t)))&&!/talles/i.test(t)&&b.style.getPropertyValue('display')!=='none')b.style.setProperty('display','none','important');});
}
render();place();
setInterval(function(){render();place();},1000);
})();

/* SUNS · Home "New in": productos fijados primero (Baggy Jean Joao), siempre con cartel NEW. Para fijar otro, sumar el comienzo de su link a PIN */
(function(){
if(window.__sxPin)return;window.__sxPin=1;
var B=document.body;if(!B||!B.classList.contains('template-home'))return;
var PIN=['baggy-jean-joao'];
var css='.sv-nw .js-item-product.sx-pin .sx-off{display:none!important}'
+'.sv-nw .js-item-product.sx-pin .sx-new-wrap{display:block!important}';
var st=document.createElement('style');st.id='sx-pin-css';st.textContent=css;document.head.appendChild(st);
function key(c){var a=c.querySelector('a[href*="/productos/"]');if(!a)return '';var m=a.getAttribute('href').match(/\/productos\/([^\/?#]+)/);return m?m[1]:'';}
function pinOf(c){var k=key(c);for(var i=0;i<PIN.length;i++)if(k.indexOf(PIN[i])===0)return PIN[i];return '';}
function tag(c){c.classList.add('sx-pin');var w=c.querySelector('.js-product-item-image-container-private')||c.querySelector('.product-item-image-container');if(w&&!w.querySelector('.sx-new-wrap')){var d=document.createElement('div');d.className='sx-new-wrap';d.innerHTML='<span class="sx-new-tag">NEW</span>';w.appendChild(d);}return c;}
var cache={},busy={};
function find(p){
  if(cache[p])return cache[p].cloneNode(true);
  var all=document.querySelectorAll('.js-item-product');
  for(var i=0;i<all.length;i++){if(!all[i].closest('.sv-nw')&&pinOf(all[i])===p)return all[i].cloneNode(true);}
  if(!busy[p]){busy[p]=1;fetch('/productos/',{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(h){var doc=new DOMParser().parseFromString(h,'text/html');var it=doc.querySelectorAll('.js-item-product');for(var i=0;i<it.length;i++){if(pinOf(it[i])===p){cache[p]=document.importNode(it[i],true);run();return;}}}).catch(function(){});}
  return null;
}
function run(){
  var g=document.querySelector('.sv-nw .sv-new-grid');if(!g)return;
  var kids=[].filter.call(g.children,function(c){return c.classList.contains('js-item-product');});
  var rest=kids.filter(function(c){return !pinOf(c);});if(!rest.length)return;
  /* el carrusel repite la lista dos veces para girar sin fin: el fijado va al principio de cada vuelta */
  var h=rest.length/2,loop=rest.length>=4&&rest.length%2===0;
  for(var i=0;loop&&i<h;i++)if(key(rest[i])!==key(rest[i+h]))loop=false;
  var starts=loop?[rest[0],rest[h]]:[rest[0]];
  var src={},ps=[];
  PIN.forEach(function(p){var c=null;for(var j=0;j<kids.length;j++)if(pinOf(kids[j])===p){c=kids[j];break;}if(!c)c=find(p);if(c){src[p]=c;ps.push(p);}});
  if(!ps.length)return;
  var ok=kids.length===rest.length+ps.length*starts.length&&starts.every(function(s){var e=s;for(var i=ps.length-1;i>=0;i--){e=e.previousElementSibling;if(!e||pinOf(e)!==ps[i])return false;}return true;});
  if(ok)return;
  kids.forEach(function(c){if(pinOf(c))c.remove();});
  starts.forEach(function(s,si){ps.forEach(function(p){g.insertBefore(tag(si?src[p].cloneNode(true):src[p]),s);});});
}
var n=0;(function t(){run();if(++n<40)setTimeout(t,300);})();
var q;new MutationObserver(function(){if(q)return;q=setTimeout(function(){q=0;run();},300);}).observe(B,{childList:true,subtree:true});
})();

/* SUNS · Home "Ofertas": productos que no van en esa seccion (Baggy Jean Joao). Para sacar otro, sumar el comienzo de su link a OUT */
(function(){
if(window.__sxOut)return;window.__sxOut=1;
var B=document.body;if(!B||!B.classList.contains('template-home'))return;
var OUT=['baggy-jean-joao'];
var st=document.createElement('style');st.id='sx-out-css';st.textContent=OUT.map(function(p){return 'section.sv-new .js-item-product:has(a[href*="/productos/'+p+'"])';}).join(',')+'{display:none!important}';document.head.appendChild(st);
function key(c){var a=c.querySelector('a[href*="/productos/"]');if(!a)return '';var m=a.getAttribute('href').match(/\/productos\/([^\/?#]+)/);return m?m[1]:'';}
function run(){[].forEach.call(document.querySelectorAll('section.sv-new .js-item-product'),function(c){var k=key(c);if(OUT.some(function(p){return k.indexOf(p)===0;}))c.remove();});}
var n=0;(function t(){run();if(++n<40)setTimeout(t,300);})();
var q;new MutationObserver(function(){if(q)return;q=setTimeout(function(){q=0;run();},300);}).observe(B,{childList:true,subtree:true});
})();

/* SUNS · Navidad: "Llega antes de Navidad · a todo el país" en la barra negra de arriba (primer mensaje, en lugar del de moto que ya esta en la barra roja), y "Envíos a todo el país. Comprando hoy, te llega sí o sí antes del 24/12" abajo de la caja negra de entrega del producto y arriba de la del carrito. Se ve hasta el 16/12 a las 23:59 (hora Argentina) y despues se va solo */
(function(){
if(window.__sxXmas)return;window.__sxXmas=1;
var FIN=Date.UTC(2026,11,17,3,0,0);
if(Date.now()>=FIN)return;
var GIFT='<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>';
var css='.sx-xm{display:flex;align-items:center;gap:12px;margin:4px 0 18px;padding:11px 16px;background:#fff;border:1px solid #111;color:#111;font-family:inherit;text-align:left}'
+'.sx-xm.sx-xm-at{margin-top:-18px;border-top:0}'
+'.sx-xm.sx-xm-c{margin:0;border-bottom:0}'
+'.sx-xm svg{flex:0 0 auto;width:20px;height:20px;fill:none;stroke:#c8102e;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}'
+'.sx-xm p{margin:0}'
+'.sx-xm .sx-xm-1{font-size:11px;line-height:1.2;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#111}'
+'.sx-xm .sx-xm-2{margin-top:3px;font-size:12px;line-height:1.3;color:#555;text-wrap:pretty}'
+'.sx-xm .sx-xm-2 b{font-weight:600;color:#111}'
+'@media(max-width:767px){.sx-xm{padding:10px 14px;gap:10px}.sx-xm .sx-xm-1{font-size:10.5px}.sx-xm .sx-xm-2{font-size:11.5px}}';
var st=document.createElement('style');st.id='sx-xm-css';st.textContent=css;document.head.appendChild(st);
function caja(extra){var d=document.createElement('div');d.className='sx-xm'+(extra||'');d.setAttribute('role','note');d.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+GIFT+'</svg><div><p class="sx-xm-1">Llega antes de Navidad</p><p class="sx-xm-2"><b>Envíos a todo el país.</b> Comprando hoy, te llega sí\u00a0o\u00a0sí antes del\u00a024/12.</p></div>';return d;}
var pp=caja(''),ct=caja(' sx-xm-c'),orig=null;
function after(box,el){if(box.nextElementSibling!==el)box.parentNode.insertBefore(el,box.nextSibling);el.classList.add('sx-xm-at');}
function barra(fin){
  var box=document.querySelector('.js-adbar .sx-ad');if(!box)return;
  var s=[].filter.call(box.children,function(k){return k.classList.contains('sx-ad-s');});if(s.length<2)return;
  if(fin){if(orig&&s[0].getAttribute('data-sx-xm')){s.forEach(function(k,i){if(orig[i]!=null)k.innerHTML=orig[i];k.removeAttribute('data-sx-xm');});}return;}
  if(s[0].getAttribute('data-sx-xm'))return;
  var mi=-1;s.forEach(function(k,i){if(mi<0&&/moto/i.test(k.textContent))mi=i;});if(mi<0)return;
  orig=s.map(function(k){return k.innerHTML;});
  if(mi>0)s[mi].innerHTML=orig[0];
  s[0].innerHTML='<svg viewBox="0 0 24 24">'+GIFT+'</svg><b>Llega antes de Navidad</b><span>a todo el país</span>';
  s[0].setAttribute('data-sx-xm','1');
}
function place(){
  if(Date.now()>=FIN){[pp,ct].forEach(function(e){if(e.parentNode)e.parentNode.removeChild(e);});barra(1);clearInterval(iv);return;}
  barra(0);
  /* producto: pegado abajo de la caja negra de entrega; si no esta, abajo del precio */
  var bx=document.querySelector('.sx-eta-pp:not(.sx-eta-cart)');
  if(bx&&bx.parentNode)after(bx,pp);
  else{var pc=document.querySelector('#single-product .js-price-container');if(pc&&pc.parentNode&&pc.nextElementSibling!==pp){pp.classList.remove('sx-xm-at');pc.parentNode.insertBefore(pp,pc.nextSibling);}}
  /* carrito: pegado arriba de la caja negra del carrito (abajo va el boton de finalizar compra) */
  var cb=document.querySelector('.sx-eta-cart');
  if(cb&&cb.parentNode){if(cb.previousElementSibling!==ct)cb.parentNode.insertBefore(ct,cb);}else if(ct.parentNode)ct.parentNode.removeChild(ct);
}
var iv=setInterval(place,1000);place();
})();

/* SUNS · Envios: la sucursal de Correo de Envio Nube (Tiendanube la llama "Punto de retiro") se muestra como "Correo Argentino Envío a Sucursal" en el carrito y en el calculador de envio */
(function(){
var TO='Correo Argentino Envío a Sucursal';
var SEL='[id*="shipping"],[class*="shipping"],[class*="fulfillment"]';
function fix(root){
  if(!root||root.nodeType!==1)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,l=[];
  while((n=w.nextNode())){if(/^\s*Punto de retiro\s*$/i.test(n.nodeValue))l.push(n);}
  for(var i=0;i<l.length;i++){l[i].nodeValue=l[i].nodeValue.replace(/Punto de retiro/i,TO);}
}
function start(){
  fix(document.body);
  new MutationObserver(function(ms){
    var seen=[];
    for(var i=0;i<ms.length;i++){
      var t=ms[i].target;if(!t||t.nodeType!==1)continue;
      var c=t.closest(SEL)||(t.querySelector&&t.querySelector(SEL)?t:null);
      if(c&&seen.indexOf(c)<0){seen.push(c);fix(c);}
    }
  }).observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
