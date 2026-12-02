/* SUNS · Monto de los packs en el carrito (no suman para la escalera) */
window.sxPackIds=[385033818,385230780,385232549,385233381];
window.sxPack=function(){var t=0,r=document.querySelectorAll('.js-cart-item');if(r.length){[].forEach.call(r,function(x){if(x.querySelector('a[href*="/productos/pack-x"]')){var u=x.querySelector('.js-cart-item-unit-price'),q=x.querySelector('.js-cart-quantity-input');t+=(u?+u.textContent.replace(/[^\d,]/g,'').replace(',','.'):0)*(q?+q.value||1:1);}});return t;}try{LS.cart.items.forEach(function(i){if(window.sxPackIds.indexOf(+i.product_id)>-1)t+=i.unit_price*i.quantity/100;});}catch(e){}return t;};
/* SUNS · Seccion "Packs para regalar" (home), avisos de pack y etiqueta de descuento en tarjetas */
(function(){
var B=document.body,CDN='https://acdn-us.mitiendanube.com/stores/003/374/396/products/',GH='https://cdn.jsdelivr.net/gh/sunsind2030/suns-media@main/';
/* Packs en el orden de la home. p = precio de lista (si cambia el precio del pack en Tiendanube, actualizarlo aca). fs = envio gratis. off:1 = no se muestra en la home (producto oculto). x3 = promo automatica en el carrito. */
var PK=[
{k:'Pack x2',t:'Conjuntos de Lino',d:'Camisa + short. Elegís color y talle de cada uno.',h:'/productos/pack-x2-conjuntos-lino/',i:CDN+'pack-x2-conjuntos-lino-v2-131f492a9591861b7617962445253835-640-0.webp',p:79900,fs:1},
{k:'Pack x2',t:'Camisas de Lino',d:'Blanco o negro. Elegís color y talle de cada una.',h:'/productos/pack-x2-camisas-lino-importadas-1254r/',i:CDN+'pack-x2-camisas-lino-613a49bb5ec7cb0c3117962418971018-640-0.webp',p:54900,fs:1},
{k:'Pack x2',t:'Bermudas Rústicas',d:'Negro, gris o rosa. Elegís color y talle de cada una.',h:'/productos/pack-x2-bermudas-rusticas-baggy-13uvj/',i:CDN+'pack-x2-bermudas-rusticas-v2-84ad40378faa6b06b017962444303078-640-0.webp',p:65900,fs:1},
{k:'Pack x3',t:'Musculosas',d:'Elegís color y talle de cada una.',h:'/remeras/musculosas/',i:GH+'pack-x3-musculosas.jpg',x3:1},
{k:'Pack x2',t:'Remeras Over Basic',d:'Blanco o negro. Elegís color y talle de cada una.',h:'/productos/pack-x2-remeras-over-basic-vmy44/',i:CDN+'pack-x2-remeras-basic-fda2bf276fc7ae96c917962422096439-640-0.webp',p:59900,fs:0,off:1}
];
/* Producto suelto -> su pack x2 */
var UP=[[/\/productos\/conjunto-lino-importado/,'/productos/pack-x2-conjuntos-lino/'],[/\/productos\/camisa-lino-/,'/productos/pack-x2-camisas-lino-importadas-1254r/'],[/\/productos\/bermuda-rustica-baggy/,'/productos/pack-x2-bermudas-rusticas-baggy-13uvj/']];
function pk(h){var r=null;h=h.replace(/\/?$/,'/');PK.forEach(function(o){if(o.h===h)r=o;});return r;}
/* Categorias con promo x3 automatica (aviso arriba del listado) */
var X3=[['/remeras/musculosas','3 musculosas']];
function $(s,c){return (c||document).querySelector(s);}
function fm(n){return '$'+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function css(){if($('#sx-pk2-css'))return;var s=document.createElement('style');s.id='sx-pk2-css';s.textContent=
'.sx-pk2{padding:28px 0 6px;width:100%;max-width:1240px;min-width:0;box-sizing:border-box;margin:0 auto;align-self:center}'+
'.sx-pk2-top{display:flex;align-items:center;justify-content:space-between;padding:0 16px;margin:0 0 14px}'+
'.sx-pk2-h{font-size:20px;font-weight:700;margin:0}'+
'.sx-pk2-nav{display:none;gap:6px}.sx-pk2-nav button{width:34px;height:34px;border:1px solid #e6e6e6;background:#fff;color:#111;font-size:18px;line-height:1;cursor:pointer}'+
'.sx-pk2-row{display:flex;gap:12px;min-width:0;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;padding:0 16px 8px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.sx-pk2-row::-webkit-scrollbar{display:none}'+
'.sx-pk2-c{flex:0 0 68%;scroll-snap-align:start;display:flex;flex-direction:column;border:1px solid #e6e6e6;background:#fff;color:#111!important;text-decoration:none!important}'+
'.sx-pk2-im{display:block;position:relative;aspect-ratio:3/4;background:#f3f2ef;overflow:hidden}.sx-pk2-im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}'+
'.sx-pk2-tag{position:absolute;top:10px;left:10px;z-index:2;background:#c8102e;color:#fff;font-size:10px;font-weight:600;letter-spacing:1.4px;line-height:10px;padding:4px 6px 4px 7px;border-radius:2px;text-transform:uppercase}'+
'.sx-pk2-i{display:flex;flex-direction:column;flex:1;padding:12px}'+
'.sx-pk2-k{font-size:10px;font-weight:600;letter-spacing:1.4px;color:#c8102e;text-transform:uppercase;margin-bottom:4px}'+
'.sx-pk2-t{font-size:15px;font-weight:700;line-height:1.2;margin-bottom:4px}'+
'.sx-pk2-d{font-size:12px;color:#6b6b6b;line-height:1.35;margin-bottom:10px}'+
'.sx-pk2-p{font-size:16px;font-weight:700;margin-top:auto}'+
'.sx-pk2-tr{font-size:12px;font-weight:700;color:#c8102e;margin:2px 0 6px}'+
'.sx-pk2-o{font-size:15px;font-weight:700;color:#c8102e;margin-top:auto}'+
'.sx-pk2-n{font-size:12px;color:#6b6b6b;margin:2px 0 6px}'+
'.sx-pk2-e{font-size:12px;font-weight:600;margin-bottom:10px}'+
'.sx-pk2-b{align-self:flex-start;background:#111;color:#fff;font-size:11px;font-weight:600;letter-spacing:1.4px;padding:9px 14px;text-transform:uppercase}'+
'@media(min-width:768px){.sx-pk2-c{flex-basis:calc((100% - 36px)/4)}.sx-pk2-nav{display:flex}.sx-pk2-h{font-size:22px}}'+
'.sx-x3{display:flex;justify-content:space-between;align-items:center;gap:10px;border:1px solid #111;padding:10px 12px;margin:0 0 14px;font-size:13px;color:#111!important;text-decoration:none!important}.sx-x3 b{font-weight:700}.sx-x3 span+span{font-size:11px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;white-space:nowrap}'+
'.sx-x3c{margin:0 0 16px;justify-content:flex-start}'+
'.sx-pkn .sx-inc-h,.sx-pkn .sx-inc-bar,.sx-pkn .sx-inc-ts,.sx-pkn .sx-inc-msg{display:none!important}';
document.head.appendChild(s);}
function card(o){var pr=o.x3?'<span class="sx-pk2-o">20% OFF llevando 3</span><span class="sx-pk2-n">Se aplica solo en el carrito</span>':'<span class="sx-pk2-p">'+fm(o.p)+'</span><span class="sx-pk2-tr">'+fm(o.p*0.9)+' con Transferencia / Efectivo</span>'+(o.fs?'<span class="sx-pk2-e">Envío gratis</span>':'<span class="sx-pk2-e">&nbsp;</span>');
return '<a class="sx-pk2-c" href="'+o.h+'"><span class="sx-pk2-im"><img src="'+o.i+'" alt="'+o.k+' '+o.t+'" loading="lazy"></span><span class="sx-pk2-i"><span class="sx-pk2-k">'+o.k+'</span><span class="sx-pk2-t">'+o.t+'</span><span class="sx-pk2-d">'+o.d+'</span>'+pr+'<span class="sx-pk2-b">'+(o.x3?'Armar pack':'Ver pack')+'</span></span></a>';}
function home(){if(!B.classList.contains('template-home'))return 1;[].forEach.call(document.querySelectorAll('.sv-nw .js-item-product'),function(c){if(c.querySelector('a[href*="/productos/pack-x"]'))c.remove();});var old=$('section.sx-pk');if(old)old.remove();if($('.sx-pk2'))return 1;var a=$('section.sv-cats');if(!a)return 0;css();var s=document.createElement('section');s.className='sx-pk2';s.innerHTML='<div class="sx-pk2-top"><h2 class="sx-pk2-h">Packs para regalar</h2><div class="sx-pk2-nav"><button type="button" aria-label="Anterior" data-d="-1">‹</button><button type="button" aria-label="Siguiente" data-d="1">›</button></div></div><div class="sx-pk2-row">'+PK.filter(function(o){return !o.off;}).map(card).join('')+'</div>';a.parentNode.insertBefore(s,a.nextSibling);var row=$('.sx-pk2-row',s);[].forEach.call(s.querySelectorAll('.sx-pk2-nav button'),function(b){b.addEventListener('click',function(){row.scrollBy({left:(+b.getAttribute('data-d'))*row.clientWidth*0.9,behavior:'smooth'});});});return 1;}
function up(){if(!/\/productos\//.test(location.pathname)||/\/productos\/pack-x/.test(location.pathname)||$('.sx-lp'))return 1;var m=null;UP.forEach(function(u){if(u[0].test(location.pathname))m=u;});if(!m)return 1;var pc=$('.js-price-container');if(!pc)return 0;var o=pk(m[1]);if(!o)return 1;var l=document.createElement('a');l.className='sx-lp';l.href=m[1];l.innerHTML='<span><b>Llevá 2 por '+fm(o.p)+'</b>'+(o.fs?' con envío gratis':'')+'</span><span>Ver pack</span>';pc.parentNode.insertBefore(l,pc.nextSibling);return 1;}
function x3c(){if(/\/productos\//.test(location.pathname)||$('.sx-x3c'))return 1;var p=location.pathname,m=null;X3.forEach(function(x){if(!m&&p.indexOf(x[0])===0)m=x;});if(!m)return 1;var g=$('.js-product-table, .js-products-grid, .product-grid, [data-store="category-grid"]');if(!g)return 0;css();var d=document.createElement('div');d.className='sx-x3 sx-x3c';d.innerHTML='<span><b>Pack x3: llevando '+m[1]+', 20% OFF</b> automático en el carrito. Elegí los modelos y talles que quieras.</span>';g.parentNode.insertBefore(d,g);return 1;}
function tl(w){var r=w.getBoundingClientRect();return [].some.call(w.querySelectorAll('span,div'),function(e){if(e.classList.contains('sx-off')||e.children.length||!e.textContent.trim())return 0;var b=e.getBoundingClientRect();return b.width>0&&b.top-r.top<24&&b.left-r.left<40;});}
function off(){[].forEach.call(document.querySelectorAll('.js-item-product'),function(c){var w=c.querySelector('.product-item-image-container');if(!w)return;if(!c.sxOff){var p=c.querySelector('.js-offer-percentage'),m=c.querySelector('.js-compare-price-display');if(!p||!m)return;var n=parseInt(p.textContent,10);if(!(n>0)||getComputedStyle(m).display=='none')return;c.sxOff=1;var s=document.createElement('span');s.className='sx-off';s.textContent=n+'% OFF';w.appendChild(s);}var o=w.querySelector('.sx-off');if(o)o.classList.toggle('sx-off2',tl(w));});}
function fsp(){if(!/\/productos\/pack-x\d/.test(location.pathname))return 1;var o=pk(location.pathname);if(o&&!o.fs){css();B.classList.add('sx-pkn');return 1;}B.classList.add('sx-fsp');var f=$('.sx-inc-fs:not(.sx-fs-ok)');if(!f)return 0;if(f.parentNode.querySelector('.sx-fs-ok'))return 1;var n=document.createElement('p');n.className='sx-inc-fs sx-fs-ok';var s=f.querySelector('svg');n.innerHTML=(s?s.outerHTML:'')+'<span>Este pack tiene <b>envío gratis</b></span>';f.parentNode.insertBefore(n,f.nextSibling);return 1;}
var n=0;(function t(){var a=home(),b=up(),c=fsp(),e=x3c();off();if(!(a&&b&&c&&e)&&++n<40)setTimeout(t,250);})();
var q;new MutationObserver(function(){if(q)return;q=setTimeout(function(){q=0;off();home();fsp();},300);}).observe(B,{childList:true,subtree:true});
})();
