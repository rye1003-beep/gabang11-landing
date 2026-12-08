{
const P=[
  {id:'t1',type:'tote',name:'데일리 토트',desc:'A4 서류와 13인치 노트북이 들어가요',price:189000,colors:['#a2521f','#2a2420','#efe4d2']},
  {id:'b1',type:'pack',name:'워크 백팩',desc:'15인치 노트북 칸, 도톰한 어깨 패드',price:269000,colors:['#2a2420','#6b6a2e']},
  {id:'c1',type:'cross',name:'새들 크로스백',desc:'길이 조절 스트랩과 황동 버클',price:159000,colors:['#2a2420','#a2521f','#2140d8']},
  {id:'l1',type:'clutch',name:'엔벨롭 클러치',desc:'스냅 단추, 손목 스트랩 분리형',price:99000,colors:['#2140d8','#2a2420','#efe4d2']},
  {id:'t2',type:'tote',name:'마켓 토트 미니',desc:'장보기와 산책용, 안쪽 지퍼 포켓',price:129000,colors:['#6b6a2e','#efe4d2','#a2521f']},
  {id:'b2',type:'pack',name:'롤탑 백팩',desc:'왁스 캔버스와 가죽 콤비, 생활 방수',price:219000,colors:['#6b6a2e','#a2521f']},
  {id:'c2',type:'cross',name:'폰 파우치',desc:'휴대폰과 카드 세 장, 가벼운 외출용',price:79000,colors:['#efe4d2','#6b6a2e','#2a2420']},
  {id:'l2',type:'clutch',name:'카드 지갑',desc:'카드 여섯 장과 지폐 칸',price:49000,colors:['#a2521f','#2140d8']}
];
const CN={'#a2521f':'코냑','#2a2420':'블랙','#efe4d2':'아이보리','#6b6a2e':'올리브','#2140d8':'코발트'};
const TYPES=[['all','전체'],['tote','토트'],['pack','백팩'],['cross','크로스백'],['clutch','클러치·지갑']];
const won=n=>n.toLocaleString('ko-KR')+'원';
const rgb=h=>{const n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255]};
const shade=(h,a)=>{const t=a<0?0:255,p=Math.abs(a);return 'rgb('+rgb(h).map(v=>Math.round(v+(t-v)*p)).join(',')+')'};
const lum=h=>{const [r,g,b]=rgb(h);return (0.299*r+0.587*g+0.114*b)/255};

/* each bag drawn in a 200 x 236 box, standing on y=222, light from the left */
const bag=(t,c)=>{
  const d=shade(c,-.38),dk=shade(c,-.14),l=lum(c)>.7?shade(c,-.3):shade(c,.5);
  const st=`stroke="${l}" stroke-width="2" stroke-dasharray="5 4" fill="none"`;
  const sh='fill="#000" opacity=".15"',hi='stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none"';
  const g='<ellipse cx="100" cy="224" rx="94" ry="7" fill="#000" opacity=".2"/>';
  const brass='#d9b45a';
  if(t==='tote')return g+`<path d="M62 86C62 20 138 20 138 86" fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round"/><path d="M30 80H170L184 222H16Z" fill="${c}"/><path d="M112 80H170L184 222H124Z" ${sh}/><path d="M30 82L16 220" ${hi}/><rect x="30" y="80" width="140" height="16" fill="${d}"/><path d="M36 106H164M22 210H178" ${st}/><rect x="56" y="92" width="10" height="18" rx="2" fill="${brass}"/><rect x="134" y="92" width="10" height="18" rx="2" fill="${brass}"/><rect x="128" y="128" width="26" height="34" rx="4" fill="${dk}"/><path d="M141 128v-10" stroke="${d}" stroke-width="2"/>`;
  if(t==='pack')return g+`<path d="M78 42Q100 12 122 42" fill="none" stroke="${d}" stroke-width="8" stroke-linecap="round"/><path d="M38 72Q38 36 74 36H126Q162 36 162 72V222H38Z" fill="${c}"/><path d="M106 36H126Q162 36 162 72V222H106Z" ${sh}/><path d="M40 70Q42 40 72 38" ${hi}/><path d="M50 82Q100 58 150 82" stroke="${d}" stroke-width="3" fill="none"/><path d="M52 90Q100 68 148 90" ${st}/><rect x="56" y="134" width="88" height="70" rx="14" fill="${dk}"/><path d="M56 150Q56 134 70 134H130Q144 134 144 150V164H56Z" fill="${d}"/><path d="M64 172H136" ${st}/><rect x="94" y="158" width="12" height="14" rx="2" fill="${brass}"/>`;
  if(t==='cross')return g+`<path d="M42 124C20 0 180 0 158 124" fill="none" stroke="${d}" stroke-width="7"/><rect x="26" y="108" width="148" height="114" rx="20" fill="${c}"/><path d="M110 108H154Q174 108 174 128V202Q174 222 154 222H110Z" ${sh}/><path d="M28 128Q28 110 46 110" ${hi}/><path d="M26 128Q26 108 46 108H154Q174 108 174 128V168Q100 196 26 168Z" fill="${dk}"/><path d="M34 164Q100 188 166 164" ${st}/><rect x="91" y="170" width="18" height="16" rx="3" fill="none" stroke="${brass}" stroke-width="4"/><path d="M100 178V200" stroke="${d}" stroke-width="5"/><rect x="20" y="112" width="12" height="14" rx="3" fill="${brass}"/><rect x="168" y="112" width="12" height="14" rx="3" fill="${brass}"/>`;
  return g+`<rect x="14" y="112" width="172" height="110" rx="12" fill="${c}"/><path d="M104 112H174Q186 112 186 124V210Q186 222 174 222H104Z" ${sh}/><path d="M16 128Q16 114 28 113" ${hi}/><path d="M14 124Q14 112 26 112H174Q186 112 186 124L100 176Z" fill="${dk}"/><path d="M24 122L100 168L176 122" ${st}/><circle cx="100" cy="166" r="7" fill="${brass}"/><path d="M24 210H176" ${st}/>`;
};

/* hero shelf */
const shelf=document.getElementById('shelf');
const place=(t,c,x,s)=>`<g transform="translate(${x} ${410-224*s}) scale(${s})">${bag(t,c)}</g>`;
let pegs='';for(let x=40;x<1200;x+=96)pegs+=`<circle cx="${x}" cy="40" r="5" fill="#000" opacity=".12"/>`;
shelf.innerHTML=`<defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient><linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4220"/><stop offset="1" stop-color="#4a230d"/></linearGradient></defs>
<rect width="1200" height="460" fill="url(#wall)"/>${pegs}
<path d="M0 418H1200V460H0Z" fill="#000" opacity=".12"/>
${place('clutch','#efe4d2',70,1.05)}${place('tote','#2a2420',250,1.72)}${place('pack','#6b6a2e',600,1.5)}${place('cross','#2140d8',900,1.32)}
<rect x="0" y="406" width="1200" height="16" fill="url(#wood)"/><rect x="0" y="406" width="1200" height="3" fill="#fff" opacity=".2"/>
<path d="M120 422H160L150 460H130ZM1040 422H1080L1070 460H1050Z" fill="#3a1c0b"/>`;

/* cart state, kept in this browser only */
let cart=[],seen=false;
try{const s=localStorage.getItem('gyeol-cart');seen=s!==null;cart=JSON.parse(s||'[]')}catch(e){cart=[]}
const save=()=>{try{localStorage.setItem('gyeol-cart',JSON.stringify(cart))}catch(e){}};
const pick={};P.forEach(p=>pick[p.id]=0);
let filter='all';

const chips=document.getElementById('chips');
const grid=document.getElementById('grid');
const renderChips=()=>{chips.innerHTML=TYPES.map(([k,n])=>`<button type="button" class="chip" data-f="${k}" aria-pressed="${k===filter}">${n}</button>`).join('')};
const card=p=>{const c=p.colors[pick[p.id]];return `<article class="card" data-id="${p.id}">
  <svg viewBox="0 0 200 236" role="img" aria-label="${p.name} ${CN[c]}">${bag(p.type,c)}</svg>
  <div class="row"><h3>${p.name}</h3><span class="price">${won(p.price)}</span></div>
  <p class="desc">${p.desc}</p>
  <div class="sws">${p.colors.map((x,i)=>`<button type="button" class="sw" data-i="${i}" style="background:${x}" aria-label="${CN[x]}" aria-pressed="${i===pick[p.id]}"></button>`).join('')}<span>${CN[c]}</span></div>
  <button type="button" class="btn add">장바구니 담기</button>
</article>`};
const renderGrid=()=>{grid.innerHTML=P.filter(p=>filter==='all'||p.type===filter).map(card).join('')};

const items=document.getElementById('items');
const renderCart=()=>{
  const n=cart.reduce((a,b)=>a+b.q,0);
  document.getElementById('count').textContent=n;
  const sub=cart.reduce((a,b)=>a+P.find(p=>p.id===b.id).price*b.q,0);
  const ship=sub===0||sub>=50000?0:3000;
  items.innerHTML=cart.length?cart.map((b,i)=>{const p=P.find(x=>x.id===b.id);return `<li><svg viewBox="-10 0 220 236" aria-hidden="true">${bag(p.type,b.c)}</svg><div><b>${p.name}</b><small>${CN[b.c]} · ${won(p.price)}</small><div class="qty"><button type="button" data-q="-1" data-i="${i}" aria-label="하나 빼기">−</button><span>${b.q}</span><button type="button" data-q="1" data-i="${i}" aria-label="하나 더하기">+</button></div></div><span class="price">${won(p.price*b.q)}</span></li>`}).join(''):'<li class="empty" style="display:block">장바구니가 비어 있어요.<br>컬렉션에서 가방을 담아 보세요.</li>';
  document.getElementById('sub').textContent=won(sub);
  document.getElementById('ship').textContent=sub===0?'0원':ship?won(ship)+' (5만 원 이상 무료)':'무료';
  document.getElementById('tot').textContent=won(sub+ship);
  document.getElementById('pay-msg').textContent='';
};

const body=document.body,drawer=document.getElementById('drawer');
const openCart=v=>{body.classList.toggle('open',v);drawer.setAttribute('aria-hidden',String(!v));if(v)document.getElementById('close-cart').focus()};

chips.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;filter=b.dataset.f;renderChips();renderGrid()});
grid.addEventListener('click',e=>{
  const el=e.target.closest('.card');if(!el)return;
  const p=P.find(x=>x.id===el.dataset.id);
  const sw=e.target.closest('.sw');
  if(sw){pick[p.id]=+sw.dataset.i;el.outerHTML=card(p);return}
  const add=e.target.closest('.add');
  if(add){const c=p.colors[pick[p.id]];const hit=cart.find(b=>b.id===p.id&&b.c===c);if(hit)hit.q++;else cart.push({id:p.id,c,q:1});save();renderCart();add.textContent='담았어요';add.classList.add('done');setTimeout(()=>{add.textContent='장바구니 담기';add.classList.remove('done')},1400)}
});
items.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const it=cart[+b.dataset.i];it.q+=+b.dataset.q;if(it.q<=0)cart.splice(+b.dataset.i,1);save();renderCart()});
document.getElementById('open-cart').addEventListener('click',()=>openCart(true));
document.getElementById('close-cart').addEventListener('click',()=>openCart(false));
document.getElementById('dim').addEventListener('click',()=>openCart(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')openCart(false)});
document.getElementById('pay').addEventListener('click',()=>{document.getElementById('pay-msg').textContent=cart.length?'시안 페이지라 결제는 아직 연결되지 않았어요. 실제 쇼핑몰에서는 여기서 결제 단계로 넘어갑니다.':'먼저 가방을 담아 주세요.'});
document.getElementById('nl').addEventListener('submit',e=>{
  e.preventDefault();const v=document.getElementById('nl-email').value.trim();const m=document.getElementById('nl-msg');
  m.textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'등록됐어요. 시안 페이지라 실제 메일은 보내지 않아요.':'이메일 주소를 다시 확인해 주세요.';
});

if(!seen)cart=[{id:'t1',c:'#a2521f',q:1}];
renderChips();renderGrid();renderCart();
}
