document.addEventListener('DOMContentLoaded',()=>{
  initTheme()
  bindThemeToggle()
  bindLang()
  updateCartCount()
  const page=document.body.dataset.page
  if(page==='home') initHome()
  if(page==='products') initProducts()
  if(page==='product') initProduct()
  if(page==='cart') renderCart()
  if(page==='checkout') initCheckout()
  if(page==='order') initOrder()
  if(typeof applyI18n==='function') applyI18n()
})

const currency=v=>new Intl.NumberFormat('ru-RU',{style:'currency',currency:'KGS'}).format(v)

const getCart=()=>{
  try{ return JSON.parse(localStorage.getItem('neo_cart')||'[]') }catch{ return [] }
}
const saveCart=cart=>localStorage.setItem('neo_cart',JSON.stringify(cart))
const addToCart=(id,qty=1)=>{
  const cart=getCart()
  const idx=cart.findIndex(i=>i.id===id)
  if(idx>-1) cart[idx].qty+=qty
  else cart.push({id,qty})
  saveCart(cart)
  updateCartCount()
  toast('Добавлено в корзину')
}
const removeFromCart=id=>{
  const cart=getCart().filter(i=>i.id!==id)
  saveCart(cart)
  updateCartCount()
}
const setQty=(id,qty)=>{
  const cart=getCart()
  const item=cart.find(i=>i.id===id)
  if(item){ item.qty=Math.max(1,qty) }
  saveCart(cart)
}

function updateCartCount(){
  const el=document.getElementById('cartCount')
  if(!el) return
  const count=getCart().reduce((a,b)=>a+b.qty,0)
  el.textContent=String(count)
}

function bindThemeToggle(){
  const btn=document.getElementById('themeToggle')
  if(!btn) return
  btn.addEventListener('click',()=>{
    const next=document.documentElement.classList.toggle('dark')
    localStorage.setItem('neo_theme',next?'dark':'light')
    const icon=document.getElementById('themeIcon')
    if(icon) icon.textContent=next?'🌙':'🌞'
  })
}

function bindLang(){
  const select=document.getElementById('langSelect')
  if(!select) return
  select.addEventListener('change',()=>{
    localStorage.setItem('neo_lang',select.value)
    if(typeof applyI18n==='function') applyI18n()
    rerenderI18nParts()
  })
}

function rerenderI18nParts(){
  const page=document.body.dataset.page
  if(page==='home') initHome()
  if(page==='products') initProducts()
  if(page==='product') initProduct()
  if(page==='cart') renderCart()
  if(page==='checkout') initCheckout()
  if(page==='order') initOrder()
  if(typeof applyI18n==='function') applyI18n()
}

function initTheme(){
  const saved=localStorage.getItem('neo_theme')
  const prefers=window.matchMedia('(prefers-color-scheme: dark)').matches
  const dark=saved? saved==='dark' : prefers
  if(dark) document.documentElement.classList.add('dark')
  const icon=document.getElementById('themeIcon')
  if(icon) icon.textContent=dark?'🌙':'🌞'
}

function initHome(){
  const grid=document.getElementById('featuredGrid')
  const top=productsData.slice(0,8)
  grid.innerHTML=top.map(p=>cardHTML(p,true)).join('')
  bindCardHovers()
  if(typeof applyI18n==='function') applyI18n()
}

function initProducts(){
  const params=new URLSearchParams(location.search)
  const q=(params.get('q')||'').toLowerCase()
  const searchInput=document.getElementById('searchInput')
  if(searchInput){ searchInput.value=q }
  const catWrap=document.getElementById('categoryFilters')
  catWrap.innerHTML=categories.map(c=>`<label class="flex items-center gap-3"><input type="checkbox" value="${c}"> ${c}</label>`).join('')
  const apply=document.getElementById('applyFilters')
  const sort=document.getElementById('sortSelect')
  const grid=document.getElementById('productsGrid')
  function render(){
    const cats=[...catWrap.querySelectorAll('input:checked')].map(i=>i.value)
    const min=parseFloat(document.getElementById('priceMin').value||'')
    const max=parseFloat(document.getElementById('priceMax').value||'')
    let list=productsData.filter(p=>p.title.toLowerCase().includes((searchInput.value||'').toLowerCase()))
    if(cats.length) list=list.filter(p=>cats.includes(p.category))
    if(!Number.isNaN(min)) list=list.filter(p=>p.price>=min)
    if(!Number.isNaN(max)) list=list.filter(p=>p.price<=max)
    if(sort.value==='price_asc') list=list.sort((a,b)=>a.price-b.price)
    if(sort.value==='price_desc') list=list.sort((a,b)=>b.price-a.price)
    grid.innerHTML=list.map(p=>cardHTML(p)).join('')
    bindCardHovers()
    if(typeof applyI18n==='function') applyI18n()
  }
  apply.addEventListener('click',render)
  searchInput.addEventListener('input',debounce(render,200))
  sort.addEventListener('change',render)
  render()
}

function initProduct(){
  const params=new URLSearchParams(location.search)
  const id=params.get('id')
  const p=productsData.find(x=>x.id===id) || productsData[0]
  const root=document.getElementById('productRoot')
  root.innerHTML=`
    <div class="grid md:grid-cols-2 gap-10">
      <div>
        <div class="aspect-square overflow-hidden rounded-3xl border border-neutral-200 dark:border-neutral-800">
          <img id="mainImage" class="w-full h-full object-cover" src="${p.images[0]}" alt="${p.title}">
        </div>
        <div class="mt-4 grid grid-cols-4 gap-3">
          ${p.images.map((src,i)=>`<button data-src="${src}" class="thumb h-20 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 ${i===0?'ring-2 ring-violet-600':''}"><img class="w-full h-full object-cover" src="${src}"></button>`).join('')}
        </div>
      </div>
      <div>
        <h1 class="text-2xl md:text-3xl font-semibold">${p.title}</h1>
        <div class="mt-2 text-neutral-600 dark:text-neutral-400">${p.category} • ★ ${p.rating}</div>
        <div class="mt-6 text-3xl font-semibold">${currency(p.price)}</div>
        <p class="mt-4 text-neutral-700 dark:text-neutral-300">${p.desc||''}</p>
        <div class="mt-6 flex gap-3">
          <button id="buyNow" class="px-5 py-3 rounded-xl bg-violet-600 text-white hover:bg-violet-700" data-i18n="product.buy">${typeof t==='function'?t('product.buy'):'Купить'}</button>
          <button id="addCart" class="px-5 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800" data-i18n="product.add">${typeof t==='function'?t('product.add'):'В корзину'}</button>
        </div>
      </div>
    </div>
  `
  const main=document.getElementById('mainImage')
  document.querySelectorAll('.thumb').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('.thumb').forEach(t=>t.classList.remove('ring-2','ring-violet-600'))
    b.classList.add('ring-2','ring-violet-600')
    main.src=b.dataset.src
  }))
  document.getElementById('addCart').addEventListener('click',()=>addToCart(p.id,1))
  document.getElementById('buyNow').addEventListener('click',()=>{
    addToCart(p.id,1)
    location.href='/checkout.html'
  })
  bindCardHovers()
  if(typeof applyI18n==='function') applyI18n()
}

function renderCart(){
  const list=document.getElementById('cartList')
  const items=getCart().map(i=>{
    const p=productsData.find(x=>x.id===i.id)
    return {...p,qty:i.qty}
  })
  if(!items.length){
    list.innerHTML=`<div class="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800" data-i18n="cart.empty">${typeof t==='function'?t('cart.empty'):'Корзина пуста'}</div>`
    document.getElementById('summaryItems').textContent='0'
    document.getElementById('summaryTotal').textContent=currency(0)
    if(typeof applyI18n==='function') applyI18n()
    return
  }
  list.innerHTML=items.map(p=>`
    <div class="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 flex gap-4 items-center">
      <img class="h-20 w-20 rounded-xl object-cover" src="${p.images[0]}">
      <div class="flex-1">
        <div class="font-medium">${p.title}</div>
        <div class="text-neutral-600 dark:text-neutral-400">${currency(p.price)}</div>
      </div>
      <div class="flex items-center gap-2">
        <button class="h-9 w-9 rounded-lg border border-neutral-200 dark:border-neutral-800" data-dec="${p.id}">−</button>
        <input class="w-12 text-center rounded-lg border border-neutral-200 dark:border-neutral-800 px-2 py-1" value="${p.qty}" data-input="${p.id}">
        <button class="h-9 w-9 rounded-lg border border-neutral-200 dark:border-neutral-800" data-inc="${p.id}">+</button>
      </div>
      <button class="ml-2 px-3 py-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700" data-remove="${p.id}">✕</button>
    </div>
  `).join('')
  list.querySelectorAll('[data-inc]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.inc
    const cart=getCart()
    const it=cart.find(i=>i.id===id)
    if(it){ it.qty+=1 }
    saveCart(cart)
    renderCart()
  }))
  list.querySelectorAll('[data-dec]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.dec
    const cart=getCart()
    const it=cart.find(i=>i.id===id)
    if(it){ it.qty=Math.max(1,it.qty-1) }
    saveCart(cart)
    renderCart()
  }))
  list.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{
    removeFromCart(b.dataset.remove)
    renderCart()
  }))
  list.querySelectorAll('input[data-input]').forEach(inp=>inp.addEventListener('change',()=>{
    const id=inp.dataset.input
    const v=parseInt(inp.value||'1')
    setQty(id,isNaN(v)?1:v)
    renderCart()
  }))
  const total=items.reduce((a,b)=>a+b.price*b.qty,0)
  const count=items.reduce((a,b)=>a+b.qty,0)
  document.getElementById('summaryItems').textContent=String(count)
  document.getElementById('summaryTotal').textContent=currency(total)
  if(typeof applyI18n==='function') applyI18n()
}

function initCheckout(){
  const items=getCart()
  const total=items.reduce((a,b)=>{
    const p=productsData.find(x=>x.id===b.id)
    return a+p.price*b.qty
  },0)
  const t=document.getElementById('checkoutTotal')
  if(t) t.textContent=currency(total)
  const form=document.getElementById('checkoutForm')
  form.addEventListener('submit',e=>{
    e.preventDefault()
    const id='NM'+Math.random().toString(36).slice(2,8).toUpperCase()
    const order={
      id,
      items:getCart(),
      total,
      status:'Подтвержден',
      at:Date.now()
    }
    localStorage.setItem('neo_last_order',JSON.stringify(order))
    localStorage.removeItem('neo_cart')
    location.href='/order.html?id='+id
  })
  if(typeof applyI18n==='function') applyI18n()
}

function initOrder(){
  const raw=localStorage.getItem('neo_last_order')
  if(!raw) return
  const order=JSON.parse(raw)
  document.getElementById('orderId').textContent=order.id
  document.getElementById('orderStatus').textContent=order.status
  const wrap=document.getElementById('orderSummary')
  const items=order.items.map(i=>{
    const p=productsData.find(x=>x.id===i.id)
    return `<div class="flex items-center justify-between py-2">
      <div class="flex items-center gap-3"><img class="h-10 w-10 rounded-lg object-cover" src="${p.images[0]}"><span>${p.title} × ${i.qty}</span></div>
      <div>${currency(p.price*i.qty)}</div>
    </div>`
  }).join('')
  wrap.innerHTML=items+`<div class="mt-3 pt-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between font-medium"><span>Итого</span><span>${currency(order.total)}</span></div>`
  launchConfetti()
  if(typeof applyI18n==='function') applyI18n()
}

function cardHTML(p,small=false){
  const scaleClass='tile transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/10'
  return `
  <a href="/product.html?id=${p.id}" class="product-card block rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden bg-white dark:bg-[#141017] ${scaleClass}">
    <div class="aspect-square overflow-hidden"><img class="w-full h-full object-cover" src="${p.images[0]}" alt="${p.title}"></div>
    <div class="p-4">
      <div class="font-medium line-clamp-1 text-neutral-900 dark:text-neutral-100">${p.title}</div>
      <div class="mt-1 text-neutral-600 dark:text-neutral-300 text-sm">${p.category} • ★ ${p.rating}</div>
      <div class="mt-3 flex items-center justify-between">
        <div class="text-lg font-semibold text-neutral-900 dark:text-neutral-100">${currency(p.price)}</div>
        <button data-add="${p.id}" class="px-3 py-2 rounded-lg btn-primary" data-i18n="product.add">${typeof t==='function'?t('product.add'):'В корзину'}</button>
      </div>
    </div>
  </a>`
}

function bindCardHovers(){
  document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',e=>{
    e.preventDefault()
    addToCart(b.dataset.add,1)
  }))
}

function debounce(fn,ms){
  let t
  return (...args)=>{
    clearTimeout(t)
    t=setTimeout(()=>fn(...args),ms)
  }
}

function toast(text){
  const el=document.createElement('div')
  el.textContent=text
  el.className='fixed left-1/2 -translate-x-1/2 top-4 z-[60] px-4 py-2 rounded-xl bg-neutral-900 text-white shadow-xl'
  document.body.appendChild(el)
  setTimeout(()=>{
    el.style.transition='transform .3s, opacity .3s'
    el.style.transform='translate(-50%, -20px)'
    el.style.opacity='0'
  },1200)
  setTimeout(()=>el.remove(),1600)
}

function launchConfetti(){
  const canvas=document.getElementById('confetti')
  if(!canvas) return
  const ctx=canvas.getContext('2d')
  const dpr=window.devicePixelRatio||1
  function resize(){
    canvas.width=innerWidth*dpr
    canvas.height=innerHeight*dpr
  }
  resize()
  const colors=['#8b5cf6','#22c55e','#ef4444','#f59e0b','#06b6d4']
  const parts=Array.from({length:180}).map(()=>({
    x:Math.random()*canvas.width,
    y:-Math.random()*innerHeight*dpr,
    s:5+Math.random()*10,
    vy:2+Math.random()*3,
    vx:-2+Math.random()*4,
    r:Math.random()*Math.PI,
    vr:-0.1+Math.random()*0.2,
    c:colors[Math.floor(Math.random()*colors.length)]
  }))
  let t=0
  const tick=()=>{
    t++
    ctx.clearRect(0,0,canvas.width,canvas.height)
    parts.forEach(p=>{
      p.x+=p.vx
      p.y+=p.vy
      p.r+=p.vr
      if(p.y>canvas.height) p.y=-20
      if(p.x<0) p.x=canvas.width
      if(p.x>canvas.width) p.x=0
      ctx.save()
      ctx.translate(p.x,p.y)
      ctx.rotate(p.r)
      ctx.fillStyle=p.c
      ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s)
      ctx.restore()
    })
    if(t<600) requestAnimationFrame(tick)
  }
  tick()
}


