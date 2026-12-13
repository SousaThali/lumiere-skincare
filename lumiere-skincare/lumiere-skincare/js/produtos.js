/* Catálogo: filtros por categoria/preço, busca, ordenação e favoritos */
document.addEventListener('DOMContentLoaded',()=>{
  const params=new URLSearchParams(location.search);
  const st={cat:CATS[params.get('cat')]?params.get('cat'):'todos',q:params.get('q')||'',price:'all',sort:'novidades',favs:false};
  const grid=$('#grid'),title=$('#cat-title'),count=$('#count');
  const ranges={all:[0,1e9],a:[0,100],b:[100,150],c:[150,1e9]};
  const intros={todos:'Toda a coleção LUMIÈRE.',skincare:'Rituais de rosto para uma pele iluminada.',corpo:'Textura e perfume para o corpo todo.',cabelo:'Fios nutridos, macios e com brilho.'};
  const banners={todos:['assets/images/banner-home.webp','LUMIÈRE SKINCARE: cuidado completo para a sua pele'],skincare:['assets/images/banner-skincare.webp','Skin Care: tratamento completo para uma pele saudável, radiante e equilibrada'],corpo:['assets/images/banner-corpo.webp','Corpo: hidratação intensa, maciez e proteção para a sua pele'],cabelo:['assets/images/banner-cabelo.webp','Cabelos: nutrição, força e brilho para fios mais saudáveis e radiantes']};
  function render(){
    const [lo,hi]=ranges[st.price];
    let l=PRODUCTS.filter(p=>(st.cat==='todos'||p.cat===st.cat)&&p.price>=lo&&p.price<hi&&(!st.favs||Fav.has(p.id))
      &&(p.name+' '+p.desc).toLowerCase().includes(st.q.toLowerCase()));
    if(st.sort==='menor')l.sort((a,b)=>a.price-b.price);
    if(st.sort==='maior')l.sort((a,b)=>b.price-a.price);
    if(st.sort==='novidades')l.sort((a,b)=>b.id-a.id);
    title.textContent=st.cat==='todos'?'Todos os produtos':CATS[st.cat];
    $('#cat-intro').textContent=intros[st.cat];
    const b=banners[st.cat],im=$('#cat-img');im.src=b[0];im.alt=b[1];
    count.textContent=`${l.length} produto${l.length===1?'':'s'}`;
    grid.innerHTML=l.length?l.map(productCard).join(''):'<p class="empty">Nenhum produto encontrado. Tente limpar os filtros.</p>';
    $$('.chip').forEach(c=>c.classList.toggle('on',c.dataset.cat===st.cat));
  }
  $$('.chip').forEach(c=>c.onclick=()=>{st.cat=c.dataset.cat;history.replaceState(null,'',c.dataset.cat==='todos'?'produtos.html':'?cat='+c.dataset.cat);render()});
  $('#f-price').onchange=e=>{st.price=e.target.value;render()};
  $('#f-sort').onchange=e=>{st.sort=e.target.value;render()};
  $('#f-favs').onchange=e=>{st.favs=e.target.checked;render()};
  const s=$('#f-search');s.value=st.q;s.oninput=()=>{st.q=s.value;render()};
  document.addEventListener('favchange',()=>{if(st.favs)render()});
  render();
});
