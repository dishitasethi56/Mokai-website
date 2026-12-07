const dishes=[
{name:"Edamame Avo Toast",cat:"breakfast",price:550,desc:"Truffle edamame hummus, chunky guacamole and furikake on crispy quinoa sourdough.",diet:"Plant-based option shown"},
{name:"Chilli Fried Egg Avo Toast",cat:"breakfast",price:490,desc:"Sliced avocado, fried egg cooked with chilli oil, served on crispy quinoa sourdough."},
{name:"Congee",cat:"breakfast",price:350,desc:"Savory rice porridge topped with miso butter, shiitake and shimeji mushrooms."},
{name:"Chawanmushi",cat:"breakfast",price:375,desc:"Japanese steamed ultra-silky egg custard topped with light soy, butter and shimeji mushrooms."},
{name:"Asian Shakshuka",cat:"breakfast",price:350,desc:"Miso tomato jam topped with two poached eggs, ginger scallion and jalapeños."},
{name:"Okonomiyaki",cat:"breakfast",price:350,desc:"Japanese savoury pancake with mixed vegetables and eggs, topped with kewpie mayo."},
{name:"Miso Aubergine",cat:"appetizers",price:375,desc:"Roasted aubergine with miso glaze over creamy aubergine purée, pine nuts and pomegranate."},
{name:"Roasted Togarashi Potatoes with Truffle Aioli",cat:"appetizers",price:350,desc:"Togarashi roasted potato wedges served with house truffle aioli."},
{name:"Burrata & Miso Cherry Tomato",cat:"appetizers",price:425,desc:"Burrata cheese, miso tomato jam, cherry tomato salad and crispy croutons."},
{name:"Edamame Hummus with Mushroom Crackers",cat:"appetizers",price:395,desc:"Creamy truffle edamame hummus with baked mushroom crackers."},
{name:"Gomae",cat:"salads",price:350,desc:"A cold spinach salad with a nutty sesame and ginger dressing."},
{name:"Crispy Shrooms",cat:"salads",price:450,desc:"Citrus soy glazed dressing, mixed lettuce, onions and chillies, topped with crispy shiitake mushrooms and sesame seeds."},
{name:"Mango Ponzu",cat:"salads",price:450,desc:"Lettuce, onion, carrot, cucumber, mango and orange with house ponzu sauce, sesame and pumpkin seeds."},
{name:"Scallion Pesto Noodles with Sundried Tomatoes",cat:"slurps",price:495,desc:"Alkaline noodles in creamy scallion pesto, confit garlic and parmesan, topped with sundried tomatoes and nori furikake."},
{name:"Miso Mushroom-y Noodles",cat:"slurps",price:495,desc:"Alkaline noodles and assorted mushrooms tossed in miso butter and parmesan."},
{name:"Peanut & Chilli Jam Noodles",cat:"slurps",price:395,desc:"Cold noodles tossed in peanut butter dressing, topped with chilli jam and pickled chillies."},
{name:"Katsu Chicken",cat:"sandos",price:520,desc:"Panko fried chicken, house-made katsu sauce and slaw, shokupan bread."},
{name:"Convenience Store Egg",cat:"sandos",price:375,desc:"Soft boiled eggs, kewpie mayo, spring onions, shokupan bread."},
{name:"Grilled Chicken",cat:"sandos",price:490,desc:"Grilled chicken patty, onion, tomato, lettuce, coriander wasabi and sourdough."},
{name:"3 Mushroom Truffle Brie",cat:"sandos",price:495,desc:"Medley of mushrooms, truffle and brie cheese stuffed in shokupan bread.",diet:"Vegetarian symbol shown"},
{name:"Honey Kimchi Grilled",cat:"sandos",price:450,desc:"Sweet and spicy honey, fermented kimchi, cheddar in quinoa sourdough."},
{name:"Poke Bowl",cat:"bowls",price:625,desc:"Sushi rice, edamame, togarashi corn, crispy onion, radish, scallion, sesame purple cabbage, coriander wasabi drizzle and ponzu. Tofu price shown."},
{name:"Massaman Curry",cat:"bowls",price:525,desc:"Medium-spiced curry with aromatic Thai spices served with jasmine rice. Baby potato option."},
{name:"Rendang Curry",cat:"bowls",price:550,desc:"Spicy Indonesian curry base served with jasmine rice. Jackfruit & broccoli option."},
{name:"Mango Matcha Smoothie Bowl",cat:"sweet",price:620,desc:"Mango, ceremonial grade matcha, banana, dates topped with house granola, fresh fruit and seeds."},
{name:"The Berry Good Acai",cat:"sweet",price:590,desc:"Acai, blueberry, mango, banana, dates topped with house granola, fresh fruit and seeds."},
{name:"Hazelnut Cacao Smoothie Bowl",cat:"sweet",price:590,desc:"Raw cacao, hazelnuts, banana, dates, chia topped with house granola, fresh fruit and seeds."},
{name:"Honey Butter Toast",cat:"sweet",price:325,desc:"Listed on the supplied menu under breakfast and sweet plates."},
{name:"Tokyo Style Tiramisu",cat:"sweet",price:420,desc:"Listed under overnight oats & chia pudding."},
// Beverage menu transcribed from the clearer user-supplied menu photograph
{name:"Espresso",cat:"hot-coffee",group:"drinks",price:170,desc:"Hot coffee · The mother of all coffees, extracted under high pressure."},
{name:"Macchiato",cat:"hot-coffee",group:"drinks",price:180,desc:"Hot coffee · Double espresso with a hint of milk foam."},
{name:"Americano",cat:"hot-coffee",group:"drinks",price:220,desc:"Hot coffee · Hot water with shots of double espresso on top."},
{name:"Cortado",cat:"hot-coffee",group:"drinks",price:230,desc:"Hot coffee · Double espresso with an equal amount of textured milk."},
{name:"Cappuccino",cat:"hot-coffee",group:"drinks",price:250,desc:"Hot coffee · Double espresso with steamed milk and foam."},
{name:"Café Latte",cat:"hot-coffee",group:"drinks",price:250,desc:"Hot coffee · Double espresso topped with steamed milk and a thin layer of milk foam."},
{name:"Piccolo",cat:"hot-coffee",group:"drinks",price:180,desc:"Hot coffee · Single espresso with latte-style milk."},
{name:"Flat White",cat:"hot-coffee",group:"drinks",price:250,desc:"Hot coffee · Double espresso with steamed milk."},
{name:"Mocha (White/Dark)",cat:"hot-coffee",group:"drinks",price:280,desc:"Hot coffee · Double espresso, couverture chocolate and textured milk."},
{name:"Aero-Cano",cat:"hot-coffee",group:"drinks",price:230,desc:"Hot coffee · Double espresso, organic cold-pressed coconut oil in an aeropress-style coffee."},
{name:"Peach Mocha",cat:"hot-coffee",group:"drinks",price:320,desc:"Hot coffee · Double espresso with peach, gourmet chocolate and textured milk."},
{name:"Vietnamese Latte",cat:"hot-coffee",group:"drinks",price:270,desc:"Hot coffee · Espresso with condensed milk."},
{name:"Honey Cortado",cat:"hot-coffee",group:"drinks",price:250,desc:"Hot coffee · Equal amounts of milk and double espresso sweetened with organic honey."},
{name:"Roasted Almond Latte",cat:"hot-coffee",group:"drinks",price:320,desc:"Hot coffee · House-made roasted almond mixture whisked with double-shot espresso, organic honey and textured milk."},
{name:"Hazelnut Latte",cat:"hot-coffee",group:"drinks",price:320,desc:"Hot coffee · House-made hazelnut paste with double espresso and steamed milk sweetened with organic honey."},
{name:"Activated Charcoal Latte",cat:"hot-coffee",group:"drinks",price:250,desc:"Hot coffee · Activated charcoal whisked in double espresso and steamed whole milk, sweetened with organic honey."},
{name:"Mumma’s Turmeric Latte",cat:"hot-coffee",group:"drinks",price:250,desc:"Hot coffee · Turmeric, honey, cinnamon and cardamom."},
{name:"Iced Americano",cat:"iced-coffee",group:"drinks",price:220,desc:"Iced coffee · Espresso and filtered water."},
{name:"Iced Cortado",cat:"iced-coffee",group:"drinks",price:230,desc:"Iced coffee · Equal amount of double espresso and milk with ice."},
{name:"Iced Cappuccino",cat:"iced-coffee",group:"drinks",price:250,desc:"Iced coffee · Double espresso topped with cold foam."},
{name:"Iced Latte",cat:"iced-coffee",group:"drinks",price:250,desc:"Iced coffee · Double espresso and milk over ice."},
{name:"House Cold Coffee",cat:"iced-coffee",group:"drinks",price:290,desc:"Iced coffee · Double espresso, milk and ice sweetened with agave."},
{name:"Iced Mocha (White/Dark)",cat:"iced-coffee",group:"drinks",price:300,desc:"Iced coffee · Espresso, couverture chocolate, ice and milk."},
{name:"Iced Vietnamese",cat:"iced-coffee",group:"drinks",price:290,desc:"Iced coffee · Double espresso, condensed milk and ice."},
{name:"Cold Foam Americano",cat:"iced-coffee",group:"drinks",price:230,desc:"Iced coffee · Americano topped with silky cold foam."},
{name:"Iced Tiger Milk Coffee",cat:"iced-coffee",group:"drinks",price:320,desc:"Iced coffee · Classic brown sugar boba tea, but with coffee instead."},
{name:"Tiramisu Iced Latte",cat:"iced-coffee",group:"drinks",price:330,desc:"Iced coffee · Rich chocolate-y iced espresso, froth milk and topped with a mascarpone cream."},
{name:"Gula Melaka Iced Latte",cat:"iced-coffee",group:"drinks",price:290,desc:"Iced coffee · Double espresso, milk and ice sweetened with Malaysian Gula Melaka."},
{name:"Dirty Chai Latte",cat:"iced-coffee",group:"drinks",price:320,desc:"Iced coffee · Chai, in-house spices, double espresso, milk sweetened with honey."},
{name:"Classic Cold Brew",cat:"cold-brew",group:"drinks",price:280,desc:"Cold brew · Cold brew, condensed milk and ice."},
{name:"Kyoto Cold Brew",cat:"cold-brew",group:"drinks",price:300,desc:"Cold brew · Cold brew, condensed milk and ice."},
{name:"Orange Cold Brew",cat:"cold-brew",group:"drinks",price:320,desc:"Cold brew · Fresh orange juice, cold brew and organic honey."},
{name:"Almond Cold Brew",cat:"cold-brew",group:"drinks",price:320,desc:"Cold brew · Almond milk, cold brew and organic honey."},
{name:"Coconut Malai Cold Brew",cat:"cold-brew",group:"drinks",price:330,desc:"Cold brew · Fresh coconut water, cold brew, coconut malai and organic honey."},
{name:"Sparkling Cold Brew",cat:"cold-brew",group:"drinks",price:300,desc:"Cold brew · Tonic water, cold brew, lime and organic honey."},
{name:"French Press",cat:"manual-brew",group:"drinks",price:300,desc:"Manual brew · Choose between CMCR’s Aricha & Heza or MOKAI’s Manual Brews."},
{name:"Clever Dripper",cat:"manual-brew",group:"drinks",price:300,desc:"Manual brew · Choose between CMCR’s Aricha & Heza or MOKAI’s Manual Brews."},
{name:"Chemex / Iced Chemex",cat:"manual-brew",group:"drinks",price:300,desc:"Manual brew · Choose between CMCR’s Aricha & Heza or MOKAI’s Manual Brews."},
{name:"Cinnamon Chemex",cat:"manual-brew",group:"drinks",price:320,desc:"Manual brew · Choose between CMCR’s Aricha & Heza or MOKAI’s Manual Brews."},
{name:"Iced Cinnamon Chemex",cat:"manual-brew",group:"drinks",price:320,desc:"Manual brew · Choose between CMCR’s Aricha & Heza or MOKAI’s Manual Brews."},
{name:"14 Hours Cold Drip",cat:"cold-drip",group:"drinks",price:300,desc:"Cold drip · Slow-steeped cold drip coffee."},
{name:"Espresso Cacao",cat:"smoothies",group:"drinks",price:350,desc:"Smoothie · Cacao, cold brew, banana and dates."},
{name:"Banana Cinnamon Oat",cat:"smoothies",group:"drinks",price:350,desc:"Smoothie · Oats, banana, dates, cinnamon and almond milk."},
{name:"Mango Blueberry",cat:"smoothies",group:"drinks",price:390,desc:"Smoothie · Fresh mango, blueberry and dates."},
{name:"Classic Hot Chocolate 55%",cat:"hot-chocolate",group:"drinks",price:300,desc:"Hot chocolate · Made with internationally sourced premium French chocolate."},
{name:"Dark Hot Chocolate 70%",cat:"hot-chocolate",group:"drinks",price:350,desc:"Hot chocolate · Made with internationally sourced premium French chocolate."},
{name:"Matcha Latte",cat:"matcha",group:"drinks",price:300,desc:"Matcha bar · Ceremonial-grade matcha, textured milk and honey."},
{name:"Iced Cloud Matcha Latte",cat:"matcha",group:"drinks",price:350,desc:"Matcha bar · Ceremonial-grade matcha, silky cold foam, honey and ice."},
{name:"Vanilla Matcha",cat:"matcha",group:"drinks",price:310,desc:"Matcha bar · Ceremonial-grade matcha, vanilla and milk."},
{name:"Iced Vanilla Matcha Latte",cat:"matcha",group:"drinks",price:350,desc:"Matcha bar · Ceremonial-grade matcha, vanilla, milk and ice."},
{name:"Blueberry Matcha",cat:"matcha",group:"drinks",price:320,desc:"Matcha bar · Ceremonial-grade matcha, blueberry purée, milk and ice."},
{name:"Ginger, Lime & Honey",cat:"shots",group:"drinks",price:70,desc:"Shot."},
{name:"Aloe Vera",cat:"shots",group:"drinks",price:70,desc:"Shot."},
{name:"Wheatgrass",cat:"shots",group:"drinks",price:70,desc:"Shot."},
{name:"Orange Juice",cat:"fresh-juice",group:"drinks",price:300,desc:"Fresh juice."},
{name:"Pineapple Juice",cat:"fresh-juice",group:"drinks",price:280,desc:"Fresh juice."},
{name:"Green Apple Juice",cat:"fresh-juice",group:"drinks",price:300,desc:"Fresh juice."},
{name:"Watermelon Juice",cat:"fresh-juice",group:"drinks",price:280,desc:"Fresh juice."},
{name:"Fresh Coconut Water",cat:"fresh-juice",group:"drinks",price:250,desc:"Fresh juice."},
{name:"Pineapple, Turmeric & Ginger",cat:"fresh-juice",group:"drinks",price:320,desc:"Fresh juice."},
{name:"Pomegranate, Orange & Mint",cat:"fresh-juice",group:"drinks",price:350,desc:"Fresh juice."},
{name:"Apple, Beetroot, Carrot & Ginger",cat:"fresh-juice",group:"drinks",price:300,desc:"Fresh juice."},
{name:"Kale, Fennel, Thyme, Green Apple & Pineapple",cat:"fresh-juice",group:"drinks",price:320,desc:"Fresh juice."},
{name:"Masala Chai",cat:"tea",group:"drinks",price:250,desc:"Tea · Alternate milk options available."},
{name:"Jasmine Green Tea",cat:"tea",group:"drinks",price:200,desc:"Tea."},
{name:"Chamomile Green Tea",cat:"tea",group:"drinks",price:200,desc:"Tea."},
{name:"Lemongrass Ginger Tea",cat:"tea",group:"drinks",price:200,desc:"Tea."},
{name:"Pandan Coconut Cooler",cat:"coolers",group:"drinks",price:250,desc:"Cooler · Sweetened with organic honey."},
{name:"Jasmine Iced Tea",cat:"coolers",group:"drinks",price:230,desc:"Cooler · Sweetened with organic honey."},
{name:"Classic Kombucha",cat:"kombucha",group:"drinks",price:250,desc:"Kombucha."},
{name:"Spiced Kairi Kombucha",cat:"kombucha",group:"drinks",price:250,desc:"Kombucha."},
{name:"Rokum Ginger Kombucha",cat:"kombucha",group:"drinks",price:250,desc:"Kombucha."}
];
const grid=document.querySelector('#menu-grid');let current='top-picks';
const topPickNames=new Set(['Edamame Avo Toast','Roasted Togarashi Potatoes with Truffle Aioli','Crispy Shrooms','Scallion Pesto Noodles with Sundried Tomatoes','3 Mushroom Truffle Brie','Poke Bowl','Tokyo Style Tiramisu','Vanilla Matcha']);
function render(){
 const q=document.querySelector('#menu-search').value.trim().toLocaleLowerCase();
 const list=dishes.filter(d=>{
   const categoryMatch=current==='top-picks'?topPickNames.has(d.name):(current==='all'||(current==='drinks'?d.group==='drinks':(d.cat===current||(d.group==='drinks'&&d.cat===current))));
   const searchMatch=!q||(d.name+' '+d.desc+' '+d.cat).toLocaleLowerCase().includes(q);
   return categoryMatch&&searchMatch;
 });
 grid.innerHTML=list.length?list.map(d=>{const index=dishes.indexOf(d),qty=cart.get(index)||0;return '<article class="menu-item"><span class="category">'+(d.group==='drinks'?d.cat.replace(/-/g,' '):d.cat)+'</span><span class="price">₹'+d.price+'</span><h3>'+d.name+'</h3><p>'+((d.group==='drinks'&&d.desc.includes(' · '))?d.desc.split(' · ').slice(1).join(' · '):d.desc)+'</p>'+(d.diet?'<span class="diet">'+d.diet+'</span>':'')+'<div class="menu-quantity"><button type="button" data-menu-qty="'+index+'" data-change="-1" aria-label="Remove one">−</button><span>'+qty+'</span><button type="button" data-menu-qty="'+index+'" data-change="1" aria-label="Add one">＋</button></div></article>'}).join(''):'<p>No menu items match that search. Try another word ♡</p>';
}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');current=b.dataset.filter;document.querySelector('#menu-search').value='';render()}));document.querySelector('#menu-search').addEventListener('input',render);
const savedCart=(()=>{try{return JSON.parse(localStorage.getItem('mokai-cart-v1')||'{}')}catch(e){return {}}})();
const cart=new Map(Object.entries(savedCart).map(([k,v])=>[Number(k),Number(v)]).filter(([k,v])=>Number.isInteger(k)&&k>=0&&v>0));
const cartSection=document.querySelector('#order-cart');
const cartItems=document.querySelector('#cart-items');
const cartCount=document.querySelector('#cart-count');
const cartSubtotal=document.querySelector('#cart-subtotal');
const money=value=>'₹'+value.toLocaleString('en-IN');
function updateCart(){
 const entries=[...cart.entries()];
 const count=entries.reduce((sum,[,qty])=>sum+qty,0);
 const total=entries.reduce((sum,[index,qty])=>sum+dishes[index].price*qty,0);
 document.querySelector('#nav-cart-count').textContent=count;
 try{localStorage.setItem('mokai-cart-v1',JSON.stringify(Object.fromEntries(cart)))}catch(e){}
 cartSubtotal.textContent=money(total);
 cartItems.innerHTML=entries.length?entries.map(([index,qty])=>{const d=dishes[index];return '<div class="cart-line"><div><strong>'+d.name+'</strong><span>'+money(d.price)+' each</span></div><div class="quantity-control"><button type="button" data-qty="'+index+'" data-change="-1" aria-label="Remove one">−</button><span>'+qty+'</span><button type="button" data-qty="'+index+'" data-change="1" aria-label="Add one">＋</button></div><strong>'+money(d.price*qty)+'</strong></div>'}).join(''):'<p class="cart-empty">Your bag is empty for now. Add something delicious from the menu ♡</p>';
 render();
}
grid.addEventListener('click',event=>{const button=event.target.closest('[data-menu-qty]');if(!button)return;const index=Number(button.dataset.menuQty);const next=(cart.get(index)||0)+Number(button.dataset.change);if(next<=0)cart.delete(index);else cart.set(index,next);updateCart()});
cartItems.addEventListener('click',event=>{const button=event.target.closest('[data-qty]');if(!button)return;const index=Number(button.dataset.qty);const next=(cart.get(index)||0)+Number(button.dataset.change);if(next<=0)cart.delete(index);else cart.set(index,next);updateCart()});
function showCart(){cartSection.hidden=false;cartSection.scrollIntoView({behavior:'smooth',block:'start'})}
document.querySelector('#cart-nav').addEventListener('click',event=>{event.preventDefault();showCart()});
document.querySelector('#continue-menu').addEventListener('click',()=>document.querySelector('#menu').scrollIntoView({behavior:'smooth',block:'start'}));
function buildOrderMessage(){
 const form=document.querySelector('#checkout-form');
 if(!form.reportValidity())return null;
 if(!cart.size){alert('Your bag is empty. Please add an item before checkout.');return null}
 const data=new FormData(form);
 const lines=[...cart.entries()].map(([index,qty])=>{const d=dishes[index];return qty+' × '+d.name+' — '+money(d.price*qty)});
 const total=[...cart.entries()].reduce((sum,[index,qty])=>sum+dishes[index].price*qty,0);
 return 'Hello MOKAI! I would like to enquire about this order:\n\n'+lines.join('\n')+'\n\nSubtotal: '+money(total)+'\n\nName: '+data.get('customerName')+'\nPhone: '+data.get('phone')+'\nPickup / delivery details: '+(data.get('address')||'Not specified')+'\nSpecial instructions: '+(data.get('notes')||'None')+'\n\nPlease confirm availability and the final amount. Thank you!';
}
document.querySelector('#send-whatsapp').addEventListener('click',()=>{const message=buildOrderMessage();if(message)window.open('https://wa.me/919820983607?text='+encodeURIComponent(message),'_blank','noopener')});
document.querySelector('#send-email').addEventListener('click',()=>{const message=buildOrderMessage();if(message){window.location.href='mailto:cafe@mokai.in?subject='+encodeURIComponent('MOKAI order enquiry')+'&body='+encodeURIComponent(message)}});
updateCart();
if(location.hash==='#order-cart')showCart();

document.querySelector('[data-drink-filter]').addEventListener('click',()=>{current='hot-coffee';document.querySelector('#menu-search').value='';document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter==='hot-coffee'));render()});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
const modal=document.querySelector('#lightbox');document.querySelectorAll('.gallery-tile').forEach(b=>b.addEventListener('click',()=>{modal.querySelector('img').src=b.dataset.full;modal.classList.add('open');modal.querySelector('button').focus()}));function closeModal(){modal.classList.remove('open')}modal.querySelector('button').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.section,.hero-copy,.hero-art').forEach(el=>{el.classList.add('reveal');reveal.observe(el)});
