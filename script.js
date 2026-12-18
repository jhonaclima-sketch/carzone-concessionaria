
var WA='5542999999999';
var CARS=[
 {id:1,marca:'Toyota',modelo:'Corolla Cross',versao:'XRX Hybrid 1.8',ano:2026,cond:'Novo',body:'SUV',preco:189990,km:0,cambio:'Automático CVT',comb:'Híbrido flex',cor:'Branco pérola',img:'toyota.jpg',pos:'center',desc:'O SUV híbrido que faz até 17 km/l na cidade, com pacote completo de segurança Toyota Safety Sense e teto panorâmico.',feats:['Teto panorâmico','Toyota Safety Sense','Banco de couro','Central de 10,1"','Ar digital dual zone','Sensor + câmera 360°']},
 {id:2,marca:'BMW',modelo:'X1',versao:'sDrive20i X Line',ano:2025,cond:'Novo',body:'SUV',preco:299990,km:0,cambio:'Automático 7 marchas',comb:'Gasolina',cor:'Branco alpino',img:'bmw.jpg',pos:'center',desc:'Presença de BMW com espaço de família: interior digital curvo, teto solar e o prazer de dirigir que só a marca entrega.',feats:['Tela curva BMW','Teto solar','Park Assistant','Banco elétrico','Som Harman Kardon','Porta-malas elétrico']},
 {id:3,marca:'Mercedes-Benz',modelo:'GLA 200',versao:'AMG Line 1.3 Turbo',ano:2025,cond:'Novo',body:'SUV',preco:329990,km:0,cambio:'Automático 7G-DCT',comb:'Gasolina',cor:'Branco polar',img:'mercedes.jpg',pos:'center',desc:'Compacto por fora, Mercedes por dentro: MBUX com comando de voz, acabamento AMG Line e 163 cv de fôlego.',feats:['MBUX inteligente','Pacote AMG Line','Iluminação ambiente','Teto panorâmico','Assistente de faixa','Carregador sem fio']},
 {id:4,marca:'Audi',modelo:'Q3',versao:'Performance 2.0 TFSI',ano:2025,cond:'Novo',body:'SUV',preco:309990,km:0,cambio:'Automático S tronic',comb:'Gasolina',cor:'Azul turbo',img:'audi.jpg',pos:'center',desc:'Tração quattro, 231 cv e o cockpit virtual Audi. O SUV premium para quem gosta de dirigir de verdade.',feats:['Tração quattro','Virtual Cockpit','Faróis Matrix LED','Banco esportivo','Som premium','Audi Drive Select']},
 {id:5,marca:'Honda',modelo:'HR-V',versao:'Touring 1.5 Turbo',ano:2024,cond:'Seminovo',body:'SUV',preco:164990,km:18400,cambio:'Automático CVT',comb:'Flex',cor:'Cinza grafite',img:'honda.jpg',pos:'center',desc:'Único dono, revisões na concessionária e garantia CarZone de 1 ano. O SUV mais querido do Brasil, pronto para rodar.',feats:['Honda Sensing','Banco de couro','Central de 8"','Ar digital','Chave presencial','Revisões na Honda']},
 {id:6,marca:'Hyundai',modelo:'Creta',versao:'Platinum 1.0 Turbo',ano:2023,cond:'Seminovo',body:'SUV',preco:124990,km:32750,cambio:'Automático 6 marchas',comb:'Flex',cor:'Branco',img:'hyundai.jpg',pos:'68% center',desc:'Turbo econômico, teto solar e câmera 360° por um preço que cabe no financiamento. Laudo cautelar aprovado.',feats:['Teto solar','Câmera 360°','Banco ventilado','Central de 10,25"','Alerta de ponto cego','Garantia de 1 ano']},
 {id:7,marca:'Ford',modelo:'Ranger',versao:'Limited 3.0 V6 Diesel',ano:2024,cond:'Seminovo',body:'Picape',preco:274990,km:21300,cambio:'Automático 10 marchas',comb:'Diesel',cor:'Prata',img:'ford.webp',pos:'center',desc:'V6 diesel de 250 cv, tração 4x4 e acabamento Limited. Força para o trabalho, conforto para a família.',feats:['Motor V6 diesel','Tração 4x4','Banco de couro','Central SYNC 4','Capota marítima','Piloto adaptativo']},
 {id:8,marca:'Chevrolet',modelo:'Onix',versao:'Premier 1.0 Turbo',ano:2023,cond:'Seminovo',body:'Hatch',preco:84990,km:28900,cambio:'Automático 6 marchas',comb:'Flex',cor:'Branco',img:'chevrolet.jpg',pos:'center',desc:'O hatch turbo mais econômico da categoria, com Wi-Fi nativo e estacionamento automático. Ideal primeiro carro.',feats:['Wi-Fi nativo','Park Assist','Central MyLink 8"','Banco de couro','Sensor de chuva','Garantia de 1 ano']},
 {id:9,marca:'Toyota',modelo:'Hilux',versao:'SRX 2.8 Diesel 4x4',ano:2024,cond:'Seminovo',body:'Picape',preco:289990,km:19800,cambio:'Automático 6 marchas',comb:'Diesel',cor:'Prata',img:'hilux.webp',pos:'center',desc:'A picape que não quebra: SRX completa, baixa quilometragem e histórico de revisões Toyota.',feats:['Tração 4x4','Toyota Safety Sense','Banco de couro','Central de 9"','Santo antônio','Revisões na Toyota']},
 {id:10,marca:'Honda',modelo:'Civic',versao:'Touring 1.5 Turbo',ano:2022,cond:'Seminovo',body:'Sedã',preco:149990,km:41200,cambio:'Automático CVT',comb:'Gasolina',cor:'Cinza',img:'civic.jpg',pos:'center',desc:'Sedã turbo de 173 cv com teto solar e som premium. Conforto de estrada e consumo de carro pequeno.',feats:['Teto solar','Som premium','Banco de couro','Honda Sensing','Central de 7"','Partida remota']}
];
var BRANDS=['Toyota','BMW','Mercedes-Benz','Audi','Honda','Hyundai','Ford','Chevrolet'];
var state={marca:'',modelo:'',preco:'',body:'',cond:'',sort:'destaque'};
var fmt=function(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})};
var fmtKm=function(v){return v===0?'0 km':v.toLocaleString('pt-BR')+' km'};
function parcelaDe(preco){var entrada=preco*.3,fin=preco-entrada,i=.0149,n=48;return fin*i/(1-Math.pow(1+i,-n));}
function waLink(msg){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(msg);}
var toastTimer;
function toast(msg){var t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('show')},3400);}

/* menu */
var burger=document.getElementById('burger'),navLinks=document.getElementById('navLinks');
burger.addEventListener('click',function(){var open=navLinks.classList.toggle('open');burger.setAttribute('aria-expanded',open);burger.textContent=open?'✕':'☰';});
navLinks.addEventListener('click',function(e){if(e.target.tagName==='A'){navLinks.classList.remove('open');burger.textContent='☰';}});
document.querySelectorAll('[data-goto-cond]').forEach(function(a){a.addEventListener('click',function(){setCond(a.getAttribute('data-goto-cond'));});});

/* marcas */
var brandGrid=document.getElementById('brandGrid');
BRANDS.forEach(function(b){
  var n=CARS.filter(function(c){return c.marca===b}).length;
  var btn=document.createElement('button');btn.className='brand-tile';btn.dataset.brand=b;
  btn.innerHTML='<span class="ring">'+b.charAt(0)+'</span>'+b+'<small>'+n+(n===1?' carro':' carros')+' no estoque</small>';
  btn.addEventListener('click',function(){
    state.marca=(state.marca===b?'':b);state.modelo='';
    syncSearch();renderCars();
    document.getElementById('estoque').scrollIntoView({behavior:'smooth'});
  });
  brandGrid.appendChild(btn);
});

/* busca */
var fMarca=document.getElementById('fMarca'),fModelo=document.getElementById('fModelo'),fPreco=document.getElementById('fPreco'),fCarroceria=document.getElementById('fCarroceria');
BRANDS.forEach(function(b){var o=document.createElement('option');o.textContent=b;fMarca.appendChild(o);});
function fillModelos(){
  var atual=fModelo.value;fModelo.innerHTML='<option value="">Todos os modelos</option>';
  CARS.filter(function(c){return !fMarca.value||c.marca===fMarca.value}).forEach(function(c){
    var o=document.createElement('option');o.value=c.modelo;o.textContent=c.marca+' '+c.modelo;fModelo.appendChild(o);
  });
  fModelo.value=[].some.call(fModelo.options,function(o){return o.value===atual})?atual:'';
}
function syncSearch(){fMarca.value=state.marca;fillModelos();fModelo.value=state.modelo;fPreco.value=state.preco;fCarroceria.value=state.body;
  document.querySelectorAll('.brand-tile').forEach(function(t){t.classList.toggle('active',t.dataset.brand===state.marca)});}
fMarca.addEventListener('change',function(){state.marca=fMarca.value;state.modelo='';syncSearch();renderCars();});
fModelo.addEventListener('change',function(){state.modelo=fModelo.value;renderCars();});
fPreco.addEventListener('change',function(){state.preco=fPreco.value;renderCars();});
fCarroceria.addEventListener('change',function(){state.body=fCarroceria.value;syncChips();renderCars();});
document.getElementById('searchForm').addEventListener('submit',function(e){
  e.preventDefault();
  var n=filtered().length;
  document.getElementById('estoque').scrollIntoView({behavior:'smooth'});
  toast(n?('Encontramos '+n+(n===1?' carro':' carros')+' para você 🚗'):'Nenhum carro com esses filtros — tente ampliar a busca.');
});

/* chips + ordenação */
function setCond(cond){state.cond=cond;state.body='';fCarroceria.value='';syncChips();renderCars();}
function syncChips(){
  document.querySelectorAll('#condChips .chip').forEach(function(ch){
    var on=(ch.dataset.cond!==undefined&&ch.dataset.cond===state.cond&&!state.body)||(ch.dataset.body&&ch.dataset.body===state.body);
    ch.classList.toggle('active',!!on);
  });
}
document.querySelectorAll('#condChips .chip').forEach(function(ch){
  ch.addEventListener('click',function(){
    if(ch.dataset.body){state.body=(state.body===ch.dataset.body?'':ch.dataset.body);state.cond='';}
    else{state.cond=ch.dataset.cond;state.body='';}
    fCarroceria.value=state.body;syncChips();renderCars();
  });
});
document.getElementById('sortSel').addEventListener('change',function(e){state.sort=e.target.value;renderCars();});

function filtered(){
  var list=CARS.filter(function(c){
    return (!state.marca||c.marca===state.marca)&&(!state.modelo||c.modelo===state.modelo)
      &&(!state.preco||c.preco<=+state.preco)&&(!state.body||c.body===state.body)
      &&(!state.cond||c.cond===state.cond);
  });
  if(state.sort==='menor')list.sort(function(a,b){return a.preco-b.preco});
  if(state.sort==='maior')list.sort(function(a,b){return b.preco-a.preco});
  if(state.sort==='ano')list.sort(function(a,b){return b.ano-a.ano});
  if(state.sort==='km')list.sort(function(a,b){return a.km-b.km});
  return list;
}
var carGrid=document.getElementById('carGrid');
function renderCars(){
  var list=filtered();
  document.getElementById('resultsNote').innerHTML=list.length
    ?'Mostrando <b>'+list.length+'</b> de '+CARS.length+' carros em destaque'+(state.marca?' · '+state.marca:'')+(state.cond?' · '+state.cond+'s':'')+(state.body?' · '+state.body:'')
    :'';
  if(!list.length){
    carGrid.innerHTML='<div class="empty"><b>Nenhum carro por aqui… ainda</b>Amplie o preço ou limpe os filtros — ou chame a gente no WhatsApp que procuramos para você.<br><br><button class="btn btn-blue" id="clearFilters">Limpar filtros</button></div>';
    document.getElementById('clearFilters').addEventListener('click',function(){
      state={marca:'',modelo:'',preco:'',body:'',cond:'',sort:state.sort};syncSearch();syncChips();renderCars();
    });
    return;
  }
  carGrid.innerHTML=list.map(function(c){
    return '<article class="car-card">'
      +'<div class="car-photo"><img src="'+c.img+'" alt="'+c.marca+' '+c.modelo+' '+c.versao+'" style="object-position:'+c.pos+'" loading="lazy">'
      +'<span class="badge '+(c.cond==='Novo'?'novo':'seminovo')+'">'+(c.cond==='Novo'?'Novo 0 km':'Seminovo')+'</span></div>'
      +'<div class="car-body"><h3>'+c.marca+' '+c.modelo+'<small>'+c.versao+' · '+c.cor+'</small></h3>'
      +'<div class="specs"><span>📅 '+c.ano+'</span><span>🛣️ '+fmtKm(c.km)+'</span><span>⚙️ '+c.cambio.split(' ')[0]+'</span><span>⛽ '+c.comb+'</span></div>'
      +'<div class="price-row"><div class="price"><small>Preço CarZone</small>'+fmt(c.preco)+'</div>'
      +'<div class="parcela">ou 48× de '+fmt(parcelaDe(c.preco))+' com 30% de entrada*</div></div>'
      +'<div class="car-actions"><button class="btn btn-ghost" data-detail="'+c.id+'">Ver detalhes</button>'
      +'<a class="btn btn-orange" target="_blank" rel="noopener" href="'+waLink('Olá! Tenho interesse no '+c.marca+' '+c.modelo+' '+c.versao+' '+c.ano+' de '+fmt(c.preco)+' que vi no site da CarZone.')+'">Tenho interesse</a></div>'
      +'</div></article>';
  }).join('');
  carGrid.querySelectorAll('[data-detail]').forEach(function(b){b.addEventListener('click',function(){openModal(+b.dataset.detail);});});
}

/* modal */
var modal=document.getElementById('carModal'),modalCar=null;
function openModal(id){
  var c=CARS.filter(function(x){return x.id===id})[0];modalCar=c;
  var img=document.getElementById('modalImg');img.src=c.img;img.alt=c.marca+' '+c.modelo+' '+c.versao;img.style.objectPosition=c.pos;
  var badge=document.getElementById('modalBadge');badge.textContent=c.cond==='Novo'?'Novo 0 km':'Seminovo com garantia';badge.className='badge '+(c.cond==='Novo'?'novo':'seminovo');
  document.getElementById('modalTitle').textContent=c.marca+' '+c.modelo+' '+c.versao;
  document.getElementById('modalSub').textContent=c.ano+' · '+c.body+' · '+c.cor+' · Ponta Grossa — PR';
  document.getElementById('modalSpecs').innerHTML='<span>📅 Ano '+c.ano+'</span><span>🛣️ '+fmtKm(c.km)+'</span><span>⚙️ '+c.cambio+'</span><span>⛽ '+c.comb+'</span>';
  document.getElementById('modalFeats').innerHTML=c.feats.map(function(f){return '<div><span>Equipamento</span>'+f+'</div>'}).join('');
  document.getElementById('modalDesc').textContent=c.desc;
  document.getElementById('modalPrice').textContent=fmt(c.preco);
  document.getElementById('modalParcela').textContent='ou 48× de '+fmt(parcelaDe(c.preco))+' com 30% de entrada*';
  document.getElementById('modalWa').href=waLink('Olá! Tenho interesse no '+c.marca+' '+c.modelo+' '+c.versao+' '+c.ano+' de '+fmt(c.preco)+'. Ainda está disponível?');
  modal.classList.add('open');document.body.style.overflow='hidden';
}
function closeModal(){modal.classList.remove('open');document.body.style.overflow='';}
modal.querySelectorAll('[data-close]').forEach(function(el){el.addEventListener('click',closeModal);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal();});
document.getElementById('modalFin').addEventListener('click',function(){
  if(!modalCar)return;closeModal();
  document.getElementById('finCar').value=modalCar.id;updateFin();
  document.getElementById('financiamento').scrollIntoView({behavior:'smooth'});
  toast('Simulando o '+modalCar.marca+' '+modalCar.modelo+' para você 💳');
});

/* selects de carros (financiamento + test drive) */
function fillCarSelect(sel){
  CARS.forEach(function(c){var o=document.createElement('option');o.value=c.id;o.textContent=c.marca+' '+c.modelo+' '+c.versao+' '+c.ano+' — '+fmt(c.preco);sel.appendChild(o);});
}
var finCar=document.getElementById('finCar'),bCar=document.getElementById('bCar');
fillCarSelect(finCar);fillCarSelect(bCar);

/* financiamento */
var finEntrada=document.getElementById('finEntrada'),finPrazoVal=48;
document.querySelectorAll('#finPrazo button').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('#finPrazo button').forEach(function(x){x.classList.remove('active')});
    b.classList.add('active');finPrazoVal=+b.dataset.v;updateFin();
  });
});
finCar.addEventListener('change',updateFin);
finEntrada.addEventListener('input',updateFin);
function updateFin(){
  var c=CARS.filter(function(x){return x.id===+finCar.value})[0]||CARS[0];
  var pct=+finEntrada.value,entrada=c.preco*pct/100,fin=c.preco-entrada,i=.0149,n=finPrazoVal;
  var parcela=fin===0?0:fin*i/(1-Math.pow(1+i,-n));
  document.getElementById('finEntradaVal').textContent=pct+'% · '+fmt(entrada);
  document.getElementById('finParcela').innerHTML=fmt(parcela)+' <i>/mês</i>';
  document.getElementById('finValor').textContent=fmt(fin);
  document.getElementById('finTotal').textContent=fmt(entrada+parcela*n);
  document.getElementById('finWa').href=waLink('Olá! Quero a pré-aprovação do financiamento do '+c.marca+' '+c.modelo+' '+c.versao+' '+c.ano+' ('+fmt(c.preco)+'), com entrada de '+fmt(entrada)+' ('+pct+'%) em '+n+'× de '+fmt(parcela)+'. Podem analisar meu crédito?');
}

/* avaliação do usado */
var tAno=document.getElementById('tAno');
for(var y=2026;y>=2012;y--){var o=document.createElement('option');o.textContent=y;tAno.appendChild(o);}
tAno.value=2020;
var tKm=document.getElementById('tKm'),tEstadoVal=1;
tKm.addEventListener('input',function(){document.getElementById('tKmVal').textContent=(+tKm.value).toLocaleString('pt-BR')+' km';});
document.querySelectorAll('#tEstado button').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('#tEstado button').forEach(function(x){x.classList.remove('active')});
    b.classList.add('active');tEstadoVal=+b.dataset.v;
  });
});
document.getElementById('tradeForm').addEventListener('submit',function(e){
  e.preventDefault();
  var marca=document.getElementById('tMarca').value,modelo=document.getElementById('tModelo').value.trim(),
      ano=+tAno.value,tipo=document.getElementById('tTipo').value,km=+tKm.value;
  if(!marca||!modelo){toast('Preencha a marca e o modelo do seu carro 🙂');return;}
  var base={Hatch:82000,'Sedã':118000,SUV:152000,Picape:215000}[tipo];
  var idade=Math.max(0,2026-ano);
  var valor=base*Math.pow(.90,idade);
  valor*=Math.max(.62,1-Math.max(0,km-idade*12000)/400000);
  valor*=tEstadoVal;
  if(['BMW','Mercedes-Benz','Audi'].indexOf(marca)>-1)valor*=1.9;
  if(marca==='Toyota'||marca==='Honda')valor*=1.12;
  var min=Math.round(valor*.93/500)*500,max=Math.round(valor*1.05/500)*500;
  document.getElementById('tradeValue').textContent=fmt(min)+' a '+fmt(max);
  document.getElementById('tradeNote').textContent='Estimativa para o seu '+marca+' '+modelo+' '+ano+' com '+km.toLocaleString('pt-BR')+' km. O valor final é confirmado na avaliação presencial, sem compromisso.';
  document.getElementById('tradeWa').href=waLink('Olá! Avaliei meu carro no site da CarZone: '+marca+' '+modelo+' '+ano+' ('+tipo+'), '+km.toLocaleString('pt-BR')+' km. A estimativa foi de '+fmt(min)+' a '+fmt(max)+'. Quero agendar a avaliação presencial.');
  var box=document.getElementById('tradeResult');box.classList.add('show');
  box.scrollIntoView({behavior:'smooth',block:'nearest'});
});

/* depoimentos */
var TESTI=[
 {q:'“Troquei meu carro antigo num HR-V seminovo e ainda sobrou troco na parcela. Avaliação justa, papelada resolvida e saí dirigindo no mesmo dia.”',n:'Mariana S.',w:'Comprou um Honda HR-V · Ponta Grossa',ini:'MS'},
 {q:'“Fiz a pré-aprovação pelo WhatsApp de manhã e à tarde já estava com a Ranger na garagem. Atendimento sem pressão, do jeito que tem que ser.”',n:'Carlos Eduardo M.',w:'Comprou uma Ford Ranger · Castro',ini:'CM'},
 {q:'“O Corolla Cross híbrido que comprei veio com laudo, garantia e tanque cheio. Um ano depois, só alegria — e a revisão na oficina deles é impecável.”',n:'Família Ribeiro',w:'Comprou um Toyota Corolla Cross · Ponta Grossa',ini:'FR'}
];
var track=document.getElementById('testiTrack'),dots=document.getElementById('testiDots'),tIdx=0,tTimer;
track.innerHTML=TESTI.map(function(t){
  return '<div class="testi-slide"><div class="quote-card"><div class="stars">★★★★★</div><blockquote>'+t.q+'</blockquote>'
    +'<div class="quote-who"><span class="avatar">'+t.ini+'</span><div><b>'+t.n+'</b><span>'+t.w+'</span></div></div></div></div>';
}).join('');
dots.innerHTML=TESTI.map(function(_,i){return '<i'+(i===0?' class="on"':'')+'></i>'}).join('');
function goTesti(i){
  tIdx=(i+TESTI.length)%TESTI.length;
  track.style.transform='translateX(-'+(tIdx*100)+'%)';
  dots.querySelectorAll('i').forEach(function(d,j){d.classList.toggle('on',j===tIdx)});
}
function autoTesti(){clearInterval(tTimer);tTimer=setInterval(function(){goTesti(tIdx+1)},6000);}
document.getElementById('testiNext').addEventListener('click',function(){goTesti(tIdx+1);autoTesti();});
document.getElementById('testiPrev').addEventListener('click',function(){goTesti(tIdx-1);autoTesti();});
autoTesti();

/* test drive */
var HOURS=['9h00','10h30','14h00','15h30','17h00'],bHour='10h30';
var bHours=document.getElementById('bHours');
HOURS.forEach(function(h){
  var b=document.createElement('button');b.type='button';b.textContent=h;
  if(h===bHour)b.classList.add('active');
  b.addEventListener('click',function(){bHour=h;bHours.querySelectorAll('button').forEach(function(x){x.classList.toggle('active',x===b)});});
  bHours.appendChild(b);
});
var bData=document.getElementById('bData');
var hoje=new Date();hoje.setDate(hoje.getDate()+1);
bData.min=hoje.toISOString().slice(0,10);bData.value=bData.min;
document.getElementById('bookForm').addEventListener('submit',function(e){
  e.preventDefault();
  var nome=document.getElementById('bNome').value.trim();
  if(!nome){toast('Conta pra gente o seu nome 🙂');return;}
  var c=CARS.filter(function(x){return x.id===+bCar.value})[0];
  var dataFmt=bData.value?new Date(bData.value+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}):'';
  toast('Quase lá, '+nome.split(' ')[0]+'! Abrindo o WhatsApp para confirmar 🚗');
  window.open(waLink('Olá! Sou '+nome+' e quero agendar um test drive no '+c.marca+' '+c.modelo+' '+c.versao+' '+c.ano+', '+dataFmt+' às '+bHour+'. Pode confirmar?'),'_blank');
});

/* FAQ */
var FAQ=[
 ['Vocês aceitam meu carro usado na troca?','Sim! Avaliamos seu usado na hora e o valor entra como entrada do próximo carro. Se preferir, também compramos seu carro mesmo sem você levar outro — pagamento via Pix após a transferência.'],
 ['Como funciona a garantia dos seminovos?','Todos os seminovos passam por revisão de 120 itens e laudo cautelar, e saem com até 1 ano de garantia CarZone em motor e câmbio, além dos 90 dias legais.'],
 ['Consigo financiar sem entrada?','Em alguns casos, sim — depende do carro e da análise de crédito. Com entrada a partir de 20% (que pode ser o seu usado), as taxas ficam bem melhores. Faça a simulação aqui no site e peça a pré-aprovação.'],
 ['Vocês entregam fora de Ponta Grossa?','Entregamos em toda a região dos Campos Gerais — Castro, Carambeí, Palmeira, Telêmaco Borba e arredores — com o carro revisado, transferido e de tanque cheio.'],
 ['Posso reservar um carro pelo WhatsApp?','Pode. Com um sinal simbólico a gente segura o carro por 48 horas enquanto você organiza a visita, o financiamento ou a avaliação do seu usado.']
];
document.getElementById('faqList').innerHTML=FAQ.map(function(f,i){
  return '<div class="faq-item'+(i===0?' open':'')+'"><button type="button" aria-expanded="'+(i===0)+'">'+f[0]+'<span class="plus">+</span></button><div class="faq-body"><p>'+f[1]+'</p></div></div>';
}).join('');
document.querySelectorAll('.faq-item').forEach(function(item){
  var body=item.querySelector('.faq-body'),btn=item.querySelector('button');
  if(item.classList.contains('open'))body.style.maxHeight=body.scrollHeight+'px';
  btn.addEventListener('click',function(){
    var open=item.classList.toggle('open');
    btn.setAttribute('aria-expanded',open);
    body.style.maxHeight=open?body.scrollHeight+'px':'0px';
  });
});

/* contadores + reveal + parallax */
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(!en.isIntersecting)return;
    en.target.classList.add('in');
    en.target.querySelectorAll('[data-count]').forEach(function(el){
      if(el.dataset.done)return;el.dataset.done=1;
      var target=+el.dataset.count,start=performance.now();
      (function tick(now){
        var p=Math.min(1,(now-start)/1400),v=Math.round(target*(1-Math.pow(1-p,3)));
        el.textContent=v.toLocaleString('pt-BR');
        if(p<1)requestAnimationFrame(tick);
      })(start);
    });
    io.unobserve(en.target);
  });
},{threshold:.05,rootMargin:'0px 0px 120px 0px'});
document.querySelectorAll('.reveal,.hero-stats,.about-nums').forEach(function(el){io.observe(el);});
var heroImg=document.getElementById('heroImg'),reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce){
  document.getElementById('heroMedia').addEventListener('mousemove',function(e){
    var r=this.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    heroImg.style.transform='perspective(900px) rotateY('+(x*4)+'deg) rotateX('+(-y*4)+'deg) scale(1.02)';
  });
  document.getElementById('heroMedia').addEventListener('mouseleave',function(){heroImg.style.transform='';});
  window.addEventListener('scroll',function(){
    var y=window.scrollY;
    if(y<700)heroImg.style.translate='0 '+(y*.06)+'px';
  },{passive:true});
}

fillModelos();renderCars();updateFin();
