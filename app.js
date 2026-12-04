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
{name:"Hot Coffee",cat:"drinks",price:null,desc:"Beverage category in the supplied menu; individual variants and prices require a clearer menu scan."},
{name:"Iced Coffee",cat:"drinks",price:null,desc:"Beverage category in the supplied menu; individual variants and prices require a clearer menu scan."},
{name:"Cold Brew",cat:"drinks",price:null,desc:"Beverage category in the supplied menu; individual variants and prices require a clearer menu scan."},
{name:"Matcha Bar",cat:"drinks",price:null,desc:"Dedicated matcha section in the supplied beverage menu."},
{name:"Smoothies",cat:"drinks",price:null,desc:"Beverage category in the supplied menu."},
{name:"Fresh Juice",cat:"drinks",price:null,desc:"Beverage category in the supplied menu."},
{name:"Tea & Kombucha",cat:"drinks",price:null,desc:"Beverage categories in the supplied menu."}
];
const grid=document.querySelector('#menu-grid');let current='all';
function render(){const q=document.querySelector('#menu-search').value.trim().toLowerCase();const list=dishes.filter(d=>(current==='all'||d.cat===current)&&(d.name+' '+d.desc).toLowerCase().includes(q));grid.innerHTML=list.length?list.map(d=>'<article class="menu-item"><span class="category">'+d.cat+'</span><span class="price">'+(d.price===null?'See current menu':'₹'+d.price)+'</span><h3>'+d.name+'</h3><p>'+d.desc+'</p>'+(d.diet?'<span class="diet">'+d.diet+'</span>':'')+'</article>').join(''):'<p>No menu items match that search. Try another word ♡</p>'}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');current=b.dataset.filter;render()}));document.querySelector('#menu-search').addEventListener('input',render);render();
document.querySelector('[data-drink-filter]').addEventListener('click',()=>{current='drinks';document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter==='drinks'));render()});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
const modal=document.querySelector('#lightbox');document.querySelectorAll('.gallery-tile').forEach(b=>b.addEventListener('click',()=>{modal.querySelector('img').src=b.dataset.full;modal.classList.add('open');modal.querySelector('button').focus()}));function closeModal(){modal.classList.remove('open')}modal.querySelector('button').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.section,.hero-copy,.hero-art').forEach(el=>{el.classList.add('reveal');reveal.observe(el)});
