/* Carrinho, checkout demonstrativo e rastreamento simulado */
const ORDERS={LUM1001:0,LUM1002:1,LUM1003:2,LUM1004:3,LUM1005:4};
const STEPS=['Pedido recebido','Em preparação','Enviado','Em trânsito','Entregue'];
function renderCart(){
  const items=Cart.items(),box=$('#items'),sum=$('#summary');
  if(!items.length){box.innerHTML='<div class="empty"><p>Sua sacola está vazia.</p><a class="btn" href="produtos.html">Continuar comprando</a></div>';sum.hidden=true;return}
  sum.hidden=false;
  box.innerHTML=items.map(({id,qty})=>{const p=byId(id);return `<div class="line" data-id="${id}">
    <img src="${imgOf(p)}" alt="${p.name}"><div><h3>${p.name}</h3><p class="muted">${money(p.price)} cada</p></div>
    <div class="qty"><button aria-label="Diminuir" data-q="-1">−</button><span>${qty}</span><button aria-label="Aumentar" data-q="1">+</button></div>
    <strong>${money(p.price*qty)}</strong><button class="icon-btn" data-rm aria-label="Remover ${p.name}">✕</button></div>`}).join('');
  const t=Cart.total();$('#subtotal').textContent=money(t);$('#total').textContent=money(t);
}
function setErr(f,name,msg){const el=f.elements[name];el.setAttribute('aria-invalid',!!msg);el.closest('label').querySelector('.err').textContent=msg||''; return !msg}
function validate(f){
  const v=n=>f.elements[n].value.trim();let ok=true;
  ok&=setErr(f,'nome',v('nome').length<3?'Informe seu nome completo.':'');
  ok&=setErr(f,'email',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))?'':'Informe um e-mail válido.');
  ok&=setErr(f,'cep',/^\d{5}-?\d{3}$/.test(v('cep'))?'':'CEP com 8 dígitos, ex.: 01310-100.');
  ok&=setErr(f,'endereco',v('endereco')?'':'Informe o endereço.');
  ok&=setErr(f,'numero',v('numero')?'':'Informe o número.');
  ok&=setErr(f,'cidade',v('cidade')?'':'Informe a cidade.');
  ok&=setErr(f,'estado',/^[A-Za-z]{2}$/.test(v('estado'))?'':'Use a sigla, ex.: SP.');
  return !!ok;
}
document.addEventListener('DOMContentLoaded',()=>{
  renderCart();
  $('#items').addEventListener('click',e=>{
    const line=e.target.closest('.line');if(!line)return;const id=line.dataset.id;
    const q=e.target.closest('[data-q]');
    if(q)Cart.setQty(id,Cart.items().find(x=>x.id==id).qty+ +q.dataset.q);
    if(e.target.closest('[data-rm]'))Cart.remove(id);
    renderCart();
  });
  const dlg=$('#checkout');
  $('#finish').onclick=()=>dlg.showModal();
  $('#checkout-form').addEventListener('submit',e=>{
    e.preventDefault();if(!validate(e.target))return;
    const code='LUM'+(1000+Math.floor(Math.random()*9000));
    $('#order-done').innerHTML=`<h3>Pedido simulado confirmado</h3><p>Obrigada, ${e.target.nome.value.trim().split(' ')[0]}! Nenhum pagamento foi processado.</p><p>Código demonstrativo: <strong>${code}</strong></p><button class="btn" id="ok-done">Fechar</button>`;
    e.target.hidden=true;$('#order-done').hidden=false;Cart.clear();renderCart();
    $('#ok-done').onclick=()=>{dlg.close();e.target.hidden=false;e.target.reset();$('#order-done').hidden=true};
  });
  $('#track-form').addEventListener('submit',e=>{
    e.preventDefault();const code=e.target.code.value.trim().toUpperCase(),out=$('#track-out');
    if(!(code in ORDERS)){out.innerHTML=`<p class="err">Código não encontrado. Teste com ${Object.keys(ORDERS).join(', ')}.</p>`;return}
    const cur=ORDERS[code];
    out.innerHTML=`<ol class="steps">${STEPS.map((s,i)=>`<li class="${i<cur?'done':i===cur?'now':''}">${s}</li>`).join('')}</ol><p class="muted">Simulação para fins demonstrativos.</p>`;
  });
});
