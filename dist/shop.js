// Set the verified myshopify hostname and map each active fragrance to a numeric variant ID string after onboarding.
const store={host:'',variants:{},enabled:false}
const list=`Sarah Smile|Peach Nectar|Fruity|0
Jades Kisses|Japanese Cherry Blossom|Floral|1
Lavender|Lavender|Soothing|2
HIM|Palo Santo & Sandalwood|Woody|3
Joy|Mango & Gardenia|Floral|1
Baby Cakes|Strawberry Cheesecake|Sweet|0
Banana Nut Bread|Banana Nut Bread|Sweet|0
Heavenly|Hot Apple Pie & Cinnamon|Sweet|0
Honey|Honeydew Melon & Strawberry Guava|Fruity|0
Raspberry Passion|Black Raspberry Vanilla|Fruity|0
Pina Cilantro Breeze|Pineapple & Cilantro|Fruity|0
Delightful|Fresh Linen|Fresh|2
Fresh|Clean Cotton|Fresh|2
Nana Baby|Baby Powder|Fresh|2
Lavender and Vanilla|Lavender & Vanilla|Soothing|2
Peppermint and Eucalyptus|Peppermint & Eucalyptus|Soothing|2
Babe|Cashmere Musk|Woody|3
Bobo|Caribbean Teakwood|Woody|3
Harlem Nights|Speakeasy|Woody|3
My Brother|Cool Water|Fresh|2
Mannie|Sel De Mar|Fresh|2
Girls Trip|Jamaican Me Crazy|Fruity|0
HER|Coco Chanel|Floral|1
Love|Love Spell|Floral|1`.split('\n').map((s,id)=>{let [name,note,type,img]=s.split('|');return {id,name,note,type,img,price:12}})
const $=id=>document.getElementById(id), d=$('drawer')
let cart={},fav=[],filter='All',mode='',last=null
try{({cart,fav}=JSON.parse(localStorage.getItem('blackdress1'))||{cart,fav})}catch{}
const photo=p=>'<span class="photo" style="background-image:url('+p.img+'.webp)"></span>'
function save(){
try{localStorage.setItem('blackdress1',JSON.stringify({cart,fav}))}catch{}
$('count').textContent=Object.values(cart).reduce((a,b)=>a+b,0)
$('grid').innerHTML=list.slice(0,4).map(p=>`<article><button style="width:100%" onclick="product(${p.id})">${photo(p)}<span class="row"><h3>${p.name}</h3>$${p.price}</span><span class="fine" style="display:block;text-align:left">${p.note}</span></button><button aria-label="Favorite ${p.name}" aria-pressed="${fav.includes(p.id)}" class="fav ${fav.includes(p.id)?'saved':''}" onclick="toggleFav(${p.id})"><svg><use href="#heart"/></svg></button></article>`).join('')
}
function toggleFav(i){fav=fav.includes(i)?fav.filter(j=>j!==i):[...fav,i];save();if(d.open)product(i,last)}
function show(title,body){
d.innerHTML=`<div class="row"><h2 id="title">${title}</h2><button aria-label="Close" class="close" onclick="d.close()">×</button></div>${body}`
if(!d.open)d.showModal()
d.scrollTop=0;d.querySelector('.close').focus()
}
d.onclick=e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left)d.close()}
function menu(){show('Explore',`<button class="line" onclick="browse()">Shop all scents</button><button class="line" onclick="quiz()">Scent finder</button><button class="line" onclick="browse('Favorites')">Favorites</button><a class="line" onclick="d.close()" href="#story">Our story</a><a class="line" onclick="d.close()" href="#help">Care & FAQs</a><a class="line" onclick="d.close()" href="#contact">Contact us</a>`)}
const types=['Fruity','Floral','Soothing','Woody','Sweet','Fresh']
function browse(title='All scents',family='All',q=''){
mode=title;filter=family
show(title,`<input type="search" id="query" aria-label="Search fragrances" placeholder="Search by name or scent note" oninput="results()"><div class="filters" id="filters"></div><div id="matches"></div>`)
$('query').value=q;results();if(title==='Search')$('query').focus()
}
function results(){
let q=$('query').value.toLowerCase().trim()
$('filters').innerHTML=['All',...types].map(t=>`<button aria-pressed="${filter===t}" onclick="filter='${t}';results()">${t}</button>`).join('')
$('matches').innerHTML=list.filter(p=>(mode!=='Favorites'||fav.includes(p.id))&&(filter==='All'||filter===p.type)&&[p.name,p.note,p.type].join(' ').toLowerCase().includes(q)).map(p=>`<button class="line" onclick="product(${p.id},[mode,filter,$('query').value])">${photo(p)}<div>${p.name}<p class="fine">${p.note}</p></div>$${p.price}</button>`).join('')||`<p>${mode==='Favorites'&&!fav.length?'Tap the heart on a scent to save it here.':'No scents match that search.'}</p><button class="under" onclick="browse()">Show all scents</button>`
}
function quiz(){
show('Find your scent',`<p>What would you love to walk into?</p>${['A kitchen full of ripe peaches','A garden in full bloom','A quiet lavender spa','A wood-paneled lounge','A bakery on a Sunday morning','A room full of sun-dried linens'].map((x,i)=>`<button class="line" onclick="browse('Your matches',types[${i}])">${x}</button>`).join('')}`)
}
function product(i,back=null){
last=back;let p=list[i]
show(p.name,`<div style="margin:auto;max-width:320px">${photo(p)}</div><p class="fine">${p.type} · Wickless candle tin</p><h3>${p.note}</h3><p>Handmade in Toledo, Ohio. Use with a compatible tin warmer.</p><button class="cta" onclick="change(${i},1)">Add to bag · $${p.price}</button><div class="row"><button class="under" onclick="toggleFav(${i})">${fav.includes(i)?'Remove favorite':'Save favorite'}</button><button class="under" onclick="browse(...(last||[]))">${back?'Back to results':'All scents'}</button></div><p class="fine">Illustrative packaging · ${store.enabled?'':'Preview price and availability subject to confirmation.'}</p>`)
}
function change(i,n){cart[i]=Math.max(0,Math.min(99,(cart[i]||0)+n));if(!cart[i])delete cart[i];save();bag()}
function checkout(items,config=store){
if(!config.enabled||!items.length||!(/^[a-z0-9-]+\.myshopify\.com$/).test(config.host))return ''
const lines=items.map(p=>[config.variants[p.name],cart[p.id]])
if(!lines.every(([id,n])=>/^[1-9]\d*$/.test(id)&&Number.isInteger(n)&&n>0&&n<=99))return ''
return 'https://'+config.host+'/cart/'+lines.map(pair=>pair.join(':')).join(',')
}
function bag(){
let items=list.filter(p=>cart[p.id]),total=items.reduce((a,p)=>a+cart[p.id]*p.price,0)
let url=checkout(items),inquiry=encodeURIComponent('Hello Black Dress Candle Co.,\n\nCould you confirm current pricing and availability for these wickless tins?\n'+items.map(p=>cart[p.id]+' × '+p.name+' ('+p.note+')').join('\n')+'\n\nPlease let me know about shipping or Toledo pickup and any three-tin specials. Thank you!')
show('Your bag',items.length?items.map(p=>`<div class="line">${photo(p)}<div>${p.name}<p class="fine">Wickless tin</p><div class="step"><button aria-label="Decrease ${p.name}" onclick="change(${p.id},-1)">−</button>${cart[p.id]}<button aria-label="Increase ${p.name}" ${cart[p.id]>=99?'disabled':''} onclick="change(${p.id},1)">+</button></div></div><span>$${cart[p.id]*p.price}</span></div>`).join('')+`<p class="row">${url?'Subtotal':'Estimated subtotal'}<b>$${total}.00</b></p>${url?`<a class="cta" href="${url}">Checkout with Shopify</a>`:`<p class="fine">Online checkout isn’t open yet. Ask about availability, shipping and current specials. This opens a draft in your email app. No order is placed.</p><a class="cta" href="mailto:hifromblackdresscandleco@gmail.com?subject=Candle%20availability&body=${inquiry}">Ask about my bag</a><p><a href="tel:+14192130534">Or call (419) 213-0534</a></p>`}<button class="under" onclick="browse()">Continue shopping</button>`:'<p>Your bag is empty.</p><button class="cta" onclick="browse()">Explore scents</button>')
}
save()
