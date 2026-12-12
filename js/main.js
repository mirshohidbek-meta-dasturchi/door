let activeFilter='all',searchTerm='';
function showToast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
function openOverlay(id){document.getElementById(id).classList.add('open');document.body.style.overflow='hidden'}
function closeOverlay(id){document.getElementById(id).classList.remove('open');if(!document.querySelector('.overlay.open'))document.body.style.overflow=''}
function productMatches(p){const term=searchTerm.toLocaleLowerCase();const hay=[p.name,p.description,p.material,p.color,p.style].join(' ').toLocaleLowerCase();const categoryOk=activeFilter==='all'||p.category===activeFilter||(activeFilter==='metal'&&p.materialType==='metal')||(activeFilter==='wood'&&p.materialType==='wood');return categoryOk&&hay.includes(term)}
function renderProducts(){const list=PRODUCTS.filter(productMatches),grid=document.getElementById('productGrid');if(!grid)return;document.getElementById('resultCount').textContent=`${list.length} / ${PRODUCTS.length}`;grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-photo" data-detail="${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-meta"><span>${p.material}</span><span>${p.color}</span></div><div class="product-price">${money(p.price)}</div><div class="card-actions"><button class="small-btn" data-detail="${p.id}">${t('detail')}</button><button class="small-btn primary" data-add="${p.id}">${t('addCart')} +</button></div></div></article>`).join(''):`<div class="empty-state">${t('noResults')}</div>`}
function showProduct(id){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;document.getElementById('productDetail').innerHTML=`<div class="detail-layout"><img src="${p.image}" alt="${p.name}"><div><span class="eyebrow">${p.tag}</span><h2>${p.name}</h2><p>${p.description}</p><div class="detail-list">${t('material')}: ${p.material}<br>${t('color')}: ${p.color}<br>${t('size')}: ${p.size}</div><div class="detail-price">${money(p.price)}</div><button class="btn btn-gold" data-add="${p.id}">${t('addCart')} +</button></div></div>`;openOverlay('productOverlay')}
document.addEventListener('DOMContentLoaded',()=>{
 renderProducts();renderCart();renderReviews();
 document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));renderProducts()});
 document.getElementById('searchInput').addEventListener('input',e=>{searchTerm=e.target.value;renderProducts()});
 document.addEventListener('click',e=>{const add=e.target.closest('[data-add]'),detail=e.target.closest('[data-detail]');if(add){addToCart(Number(add.dataset.add));if(add.closest('#productDetail'))closeOverlay('productOverlay')}if(detail)showProduct(Number(detail.dataset.detail))});
 document.getElementById('openCart').addEventListener('click',()=>openOverlay('cartOverlay'));document.getElementById('checkoutBtn').addEventListener('click',()=>{if(!cartProducts().length)return;closeOverlay('cartOverlay');renderCart();openOverlay('orderOverlay')});
 document.getElementById('openRegister').addEventListener('click',()=>openOverlay('registerOverlay'));
 document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>closeOverlay(b.dataset.close)));
 document.querySelectorAll('.overlay').forEach(o=>o.addEventListener('click',e=>{if(e.target===o)closeOverlay(o.id)}));
 const hamburger=document.getElementById('hamburger'),nav=document.getElementById('navLinks');hamburger.addEventListener('click',()=>{nav.classList.toggle('open');hamburger.setAttribute('aria-expanded',nav.classList.contains('open'))});nav.addEventListener('click',e=>{const a=e.target.closest('a');if(a){nav.classList.remove('open');const cat=a.dataset.categoryLink;if(cat){activeFilter=cat;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===cat));renderProducts()}}});
 document.getElementById('orderForm').addEventListener('submit',submitOrder);
 document.getElementById('registerForm').addEventListener('submit',submitRegistration);
 document.getElementById('reviewForm').addEventListener('submit',submitReview);
});
async function submitOrder(e){e.preventDefault();const form=e.currentTarget,btn=document.getElementById('sendOrder'),msg=document.getElementById('orderMessage'),rows=cartProducts();if(!rows.length){msg.textContent=t('cartEmptyError');return}const fd=new FormData(form);const payload={customer:{name:fd.get('name').trim(),phone:fd.get('phone').trim(),city:fd.get('city').trim(),address:fd.get('address').trim()},comment:fd.get('comment').trim(),items:rows.map(({product:p,qty})=>({id:p.id,name:p.name,quantity:qty,price:p.price})),total:rows.reduce((s,x)=>s+x.product.price*x.qty,0),language:currentLang};btn.disabled=true;btn.textContent=t('sending');msg.textContent='';try{const response=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await response.json();if(!response.ok||!data.ok)throw new Error(data.error||'Request failed');msg.textContent=t('orderSuccess');cart={};saveCart();form.reset();setTimeout(()=>closeOverlay('orderOverlay'),2200)}catch(err){msg.textContent=t('orderError');console.error(err)}finally{btn.disabled=false;btn.textContent=t('confirmOrder')}}
async function submitRegistration(e){e.preventDefault();const form=e.currentTarget,fd=new FormData(form),msg=document.getElementById('registerMessage');if(fd.get('password')!==fd.get('confirmPassword')){msg.textContent=t('passwordMismatch');return}const payload={name:fd.get('name').trim(),phone:fd.get('phone').trim(),email:fd.get('email').trim(),password:fd.get('password')};try{const r=await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await r.json();if(!r.ok||!data.ok)throw new Error(data.error||'Registration failed');msg.textContent=t('registerSuccess');form.reset()}catch(err){msg.textContent=t('registerError');console.error(err)}}


// Xaridor fikrlari: sharhlar shu brauzerda LocalStorage orqali saqlanadi.
const REVIEW_STORAGE_KEY='eshikart_customer_reviews_v1';
function getReviews(){
 try{const value=JSON.parse(localStorage.getItem(REVIEW_STORAGE_KEY)||'[]');return Array.isArray(value)?value:[]}
 catch{return []}
}
function renderReviews(){
 const list=document.getElementById('reviewsList'),count=document.getElementById('reviewCount');
 if(!list||!count)return;
 const reviews=getReviews();
 count.textContent=reviews.length;
 if(!reviews.length){list.innerHTML='<div class="empty-state">Hozircha fikrlar yo‘q. Birinchi bo‘lib o‘z fikringizni qoldiring.</div>';return}
 list.replaceChildren();
 reviews.slice().reverse().forEach(review=>{
  const card=document.createElement('article');card.className='review-card';
  const head=document.createElement('div');head.className='review-card-head';
  const name=document.createElement('h4');name.textContent=review.name;
  const date=document.createElement('time');date.dateTime=review.date;date.textContent=new Date(review.date).toLocaleDateString('uz-UZ');
  head.append(name,date);
  const stars=document.createElement('div');stars.className='stars';stars.textContent='★'.repeat(review.rating)+'☆'.repeat(5-review.rating);stars.setAttribute('aria-label',review.rating+' / 5');
  const body=document.createElement('p');body.textContent=review.text;
  card.append(head,stars,body);list.append(card);
 });
}
function submitReview(event){
 event.preventDefault();
 const form=event.currentTarget,fd=new FormData(form),message=document.getElementById('reviewMessage');
 const name=String(fd.get('reviewName')||'').trim(),reviewText=String(fd.get('reviewText')||'').trim(),rating=Number(fd.get('rating'));
 if(name.length<2||reviewText.length<8||!Number.isInteger(rating)||rating<1||rating>5){message.textContent='Iltimos, barcha maydonlarni to‘g‘ri to‘ldiring.';return}
 const reviews=getReviews();
 reviews.push({name, text:reviewText, rating, date:new Date().toISOString()});
 try{localStorage.setItem(REVIEW_STORAGE_KEY,JSON.stringify(reviews));form.reset();message.textContent='Fikringiz saqlandi. Rahmat!';renderReviews()}
 catch(error){message.textContent='Saqlash imkoni bo‘lmadi. Brauzer xotirasini tekshiring.';console.error(error)}
}
