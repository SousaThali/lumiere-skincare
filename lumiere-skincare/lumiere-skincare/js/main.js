/* LUMIÈRE — núcleo compartilhado: dados, carrinho, favoritos, header/footer, cards */
const PRODUCTS = [
  {id:1,cat:'skincare',name:'Creme Hidratante Facial 50g',desc:'Hidratação intensa, pele macia e iluminada.',price:189,img:'assets/images/creme-facial.webp'},
  {id:2,cat:'skincare',name:'Sérum Facial Vitamina C 30ml',desc:'Antioxidante que ilumina e uniformiza o tom da pele.',price:219,img:'assets/images/serum-vitamina-c.webp'},
  {id:3,cat:'skincare',name:'Sabonete Líquido Facial 200ml',desc:'Limpeza profunda e equilibrada para todos os tipos de pele.',price:79,img:'assets/images/sabonete-facial.webp'},
  {id:4,cat:'skincare',name:'Creme para Área dos Olhos 15g',desc:'Reduz olheiras, linhas finas e sinais de cansaço.',price:149,img:'assets/images/creme-olhos.webp'},
  {id:15,cat:'skincare',name:'Esfoliante Facial 100g',desc:'Renovação celular, pele mais lisa, macia e iluminada.',price:99,img:'assets/images/esfoliante-facial.webp'},
  {id:16,cat:'skincare',name:'Esfoliante Labial 15g',desc:'Remove células mortas e deixa os lábios macios e hidratados.',price:49,img:'assets/images/esfoliante-labial.webp'},
  {id:5,cat:'corpo',name:'Creme Hidratante Corporal 500g',desc:'Hidratação intensa, maciez e toque aveludado.',price:129,img:'assets/images/creme-corporal.webp'},
  {id:6,cat:'corpo',name:'Óleo Corporal 200ml',desc:'Nutrição profunda, pele macia e radiante.',price:139,img:'assets/images/oleo-corporal.webp'},
  {id:7,cat:'corpo',name:'Óleo de Banho 200ml',desc:'Limpeza suave, hidratação e pele aveludada.',price:99,img:'assets/images/oleo-de-banho.webp'},
  {id:8,cat:'corpo',name:'Body Splash 200ml',desc:'Fragrância leve e refrescante que perfuma e revitaliza a pele.',price:89,img:'assets/images/body-splash.webp'},
  {id:17,cat:'corpo',name:'Desodorante Roll-on 50ml',desc:'Proteção e cuidado diário por 48h, sem álcool.',price:39,img:'assets/images/desodorante.webp'},
  {id:18,cat:'corpo',name:'Perfume Eau de Parfum 100ml',desc:'Eau de Parfum com fragrância marcante e elegante.',price:249,img:'assets/images/perfume.webp'},
  {id:9,cat:'cabelo',name:'Máscara de Hidratação 500g',desc:'Nutrição intensa e reparação dos fios.',price:119,img:'assets/images/mascara-hidratacao.webp'},
  {id:10,cat:'cabelo',name:'Shampoo Hidratante 500ml',desc:'Limpeza suave e equilíbrio dos fios.',price:79,img:'assets/images/shampoo-hidratante.webp'},
  {id:11,cat:'cabelo',name:'Condicionador Hidratante 500ml',desc:'Desembaraça, nutre e dá mais brilho.',price:79,img:'assets/images/condicionador-hidratante.webp'},
  {id:12,cat:'cabelo',name:'Óleo Capilar 100ml',desc:'Nutrição, brilho e proteção para os fios.',price:99,img:'assets/images/oleo-capilar.webp'},
  {id:13,cat:'cabelo',name:'Creme de Pentear 500ml',desc:'Hidratação, definição e controle de frizz.',price:89,img:'assets/images/creme-de-pentear.webp'},
  {id:14,cat:'cabelo',name:'Gel Modelador 500g',desc:'Definição, fixação e efeito natural de longa duração.',price:69,img:'assets/images/gel-modelador.webp'},
];
const CATS = {skincare:'Skin Care',corpo:'Corpo',cabelo:'Cabelo'};
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const money = v => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const store = {
  get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},
  set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
};
const byId = id => PRODUCTS.find(p=>p.id===+id);

/* IMAGENS: placeholder SVG gerado. Para usar fotos reais, preencha p.img com 'assets/images/arquivo.jpg' */
const tones = {skincare:['#E6D8CB','#CBB8A7'],corpo:['#F5F0EA','#CBB8A7'],cabelo:['#CBB8A7','#A58D7A']};
function imgOf(p){
  if(p.img) return p.img;
  const [a,b]=tones[p.cat], t=encodeURIComponent(p.name);
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='${encodeURIComponent(a)}'/%3E%3Cstop offset='1' stop-color='${encodeURIComponent(b)}'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='500' fill='url(%23g)'/%3E%3Crect x='150' y='140' width='100' height='200' rx='18' fill='%23FFFFFF' fill-opacity='.55'/%3E%3Ctext x='200' y='400' text-anchor='middle' font-family='Georgia' font-size='18' fill='%2351443B'%3E${t}%3C/text%3E%3C/svg%3E`;
}

/* Carrinho */
const Cart = {
  items:()=>store.get('lumiere_cart',[]),
  save(i){store.set('lumiere_cart',i);Cart.badge();document.dispatchEvent(new Event('cartchange'))},
  add(id){const i=Cart.items(),f=i.find(x=>x.id===+id);f?f.qty++:i.push({id:+id,qty:1});Cart.save(i)},
  setQty(id,q){let i=Cart.items();i=q<1?i.filter(x=>x.id!==+id):i.map(x=>x.id===+id?{...x,qty:q}:x);Cart.save(i)},
  remove(id){Cart.save(Cart.items().filter(x=>x.id!==+id))},
  clear(){Cart.save([])},
  count:()=>Cart.items().reduce((s,x)=>s+x.qty,0),
  total:()=>Cart.items().reduce((s,x)=>s+x.qty*byId(x.id).price,0),
  badge(){$$('.cart-count').forEach(e=>{e.textContent=Cart.count();e.hidden=!Cart.count()})}
};
const Fav = {
  list:()=>store.get('lumiere_fav',[]),
  has:id=>Fav.list().includes(+id),
  toggle(id){const l=Fav.list(),i=l.indexOf(+id);i<0?l.push(+id):l.splice(i,1);store.set('lumiere_fav',l)}
};

function toast(msg){
  let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.append(t)}
  t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2200);
}

function productCard(p){
  return `<article class="card" data-id="${p.id}">
    <button class="fav ${Fav.has(p.id)?'on':''}" data-fav="${p.id}" aria-label="Favoritar ${p.name}" aria-pressed="${Fav.has(p.id)}">♥</button>
    <img src="${imgOf(p)}" alt="${p.name}" loading="lazy">
    <div class="card-body"><h3>${p.name}</h3><p>${p.desc}</p><strong>${money(p.price)}</strong>
    <div class="card-actions"><button class="btn" data-add="${p.id}">Adicionar à sacola</button><button class="btn btn-ghost" data-view="${p.id}">Ver produto</button></div></div></article>`;
}

function layout(){
  const page=document.body.dataset.page;
  const link=(h,t,k)=>`<a href="${h}" ${k===page?'aria-current="page"':''}>${t}</a>`;
  $('#site-header').innerHTML=`<div class="header-in">
    <button class="icon-btn menu-toggle" aria-label="Abrir menu" aria-expanded="false">☰</button>
    <a class="logo" href="index.html">LUMIÈRE <small>SKINCARE</small></a>
    <nav id="nav" aria-label="Principal">${link('index.html','Início','home')}
      <a href="produtos.html?cat=skincare">Skin Care</a><a href="produtos.html?cat=corpo">Corpo</a><a href="produtos.html?cat=cabelo">Cabelo</a></nav>
    <div class="header-tools">
      <button class="icon-btn" id="search-toggle" aria-label="Pesquisar">⌕</button>
      <button class="icon-btn" id="account-btn" aria-label="Minha conta (demonstrativo)">☺</button>
      <a class="icon-btn" href="carrinho.html" aria-label="Sacola">👜<span class="cart-count" hidden>0</span></a></div>
    <form class="search-bar" id="search-bar" action="produtos.html" hidden><input name="q" type="search" placeholder="Buscar produtos" aria-label="Buscar produtos"><button class="btn">Buscar</button></form></div>`;
  $('#site-footer').innerHTML=`<div class="footer-in">
    <div><a class="logo" href="index.html">LUMIÈRE <small>SKINCARE</small></a><p>Marca fictícia criada para fins de portfólio.</p></div>
    <div><h4>Navegue</h4><a href="index.html">Início</a><a href="produtos.html">Todos os produtos</a><a href="carrinho.html">Sacola</a><a href="carrinho.html#rastreamento">Rastrear pedido</a></div>
    <div><h4>Contato</h4><p>contato@lumiere.exemplo<br>(11) 0000-0000<br>São Paulo, SP</p></div>
    <div><h4>Redes</h4><a href="#" data-demo>Instagram</a><a href="#" data-demo>Pinterest</a><a href="#" data-demo>TikTok</a></div></div>
    <p class="copy">© 2026 LUMIÈRE SKINCARE. Todos os direitos reservados. Site demonstrativo, sem vendas reais.</p>`;
  const nav=$('#nav'),mt=$('.menu-toggle');
  mt.onclick=()=>{const o=nav.classList.toggle('open');mt.setAttribute('aria-expanded',o)};
  $('#account-btn').onclick=()=>toast('Área de conta demonstrativa');
  $('#search-toggle').onclick=()=>{const b=$('#search-bar');b.hidden=!b.hidden;if(!b.hidden)b.q.focus()};
  Cart.badge();
}

/* Delegação de eventos global: sacola, favoritos, ver produto, links demonstrativos */
document.addEventListener('click',e=>{
  const add=e.target.closest('[data-add]'),fav=e.target.closest('[data-fav]'),view=e.target.closest('[data-view]');
  if(add){Cart.add(add.dataset.add);toast('Adicionado à sacola')}
  if(fav){Fav.toggle(fav.dataset.fav);fav.classList.toggle('on');fav.setAttribute('aria-pressed',fav.classList.contains('on'));document.dispatchEvent(new Event('favchange'))}
  if(view){const p=byId(view.dataset.view),d=$('#quick-view');
    d.innerHTML=`<form method="dialog"><button class="icon-btn close" aria-label="Fechar">✕</button></form><img src="${imgOf(p)}" alt="${p.name}"><div><p class="muted">${CATS[p.cat]}</p><h3>${p.name}</h3><p>${p.desc}</p><strong>${money(p.price)}</strong><button class="btn" data-add="${p.id}">Adicionar à sacola</button></div>`;d.showModal()}
  if(e.target.closest('[data-demo]')){e.preventDefault();toast('Link demonstrativo')}
});

/* Newsletter com validação */
function initNewsletter(){
  const f=$('#newsletter');if(!f)return;
  f.addEventListener('submit',e=>{e.preventDefault();const i=f.email,m=$('.form-msg',f);
    const ok=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim());
    m.textContent=ok?'Cadastro realizado. Obrigada!':'Digite um e-mail válido, como nome@email.com.';
    m.className='form-msg '+(ok?'ok':'err');if(ok)f.reset()});
}
document.addEventListener('DOMContentLoaded',()=>{
  layout();initNewsletter();
  const d=document.createElement('dialog');d.id='quick-view';d.className='modal';document.body.append(d);
  const feat=$('#featured');if(feat)feat.innerHTML=[1,2,5,9].map(id=>productCard(byId(id))).join('');
});
