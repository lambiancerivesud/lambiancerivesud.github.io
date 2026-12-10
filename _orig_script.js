
{
const R=[
['A','Généralités','General',['Assurance responsabilité de 2 000 000 $ obligatoire.','Remettre une clé de l\'unité au conseil pour les urgences.','Paix et tranquillité en tout temps ; ne laissez entrer aucun inconnu.','Gardez une température adéquate, surtout l\'hiver.','Ordures en sacs bien fermés dans la chute ; sacs biodégradables pour les déchets d\'animaux.','Fenêtres lavées au moins une fois par année.','Cannabis interdit partout, sauf raison médicale (preuve exigée).','Thermopompe : achetée seulement, aucune thermopompe louée.','Voiture électrique : aviser le syndicat ; installation et électricité aux frais du propriétaire.'],['$2,000,000 liability insurance required.','Give the Board a key to the unit for emergencies.','Peace and quiet at all times; do not let strangers in.','Keep an adequate temperature, especially in winter.','Garbage in sealed bags down the chute; biodegradable bags for pet waste.','Windows cleaned at least once a year.','Cannabis forbidden everywhere, except for medical use (proof required).','Heat pump: purchased only, no rented heat pumps.','Electric car: notify the Syndicate; installation and electricity at the owner\'s expense.']],
['B','Balcons','Balconies',['Aucun pneu, balai, vélo ou produit dangereux.','Pas de jardinières à l\'extérieur des garde-corps, pas de jupe de balcon.','Aucun clou ni vis dans le balcon ; aucune enseigne à l\'extérieur.','Climatiseur : tout à l\'intérieur de la balustrade ; drain d\'au moins 24 pouces du mur.','Séchage du linge interdit.'],['No tires, brooms, bikes or dangerous products.','No planters outside the railing, no balcony skirts.','No nails or screws in the balcony; no signs outside.','Air conditioner: everything inside the railing; drain at least 24 inches from the wall.','No drying laundry.']],
['C','Animaux','Animals',['En règle avec la Ville.','En laisse à l\'extérieur et autour des immeubles.','Besoins ramassés, jamais sur le balcon.','L\'animal ne doit pas déranger les voisins.'],['Registered with the City.','On a leash outside and around the buildings.','Waste picked up, never on the balcony.','The animal must not disturb neighbours.']],
['D','Garage souterrain','Underground garage',['Aucune voiture qui fuit l\'huile.','Aucune matière dangereuse (pneus, carburant). Seul un petit chariot d\'épicerie est permis.','Stationnez seulement dans votre espace.','Aucun déchet, meuble ou objet abandonné, même au recyclage.','Assurance responsabilité de 2 000 000 $ pour le véhicule.'],['No cars leaking oil.','No dangerous materials (tires, fuel). Only a small grocery cart is allowed.','Park only in your own space.','No garbage, furniture or abandoned items, including at recycling.','$2,000,000 liability insurance for the vehicle.']],
['E','Stationnement extérieur','Outdoor parking',['Espaces communs, pour les résidents et leurs visiteurs.','Aucune réparation de voiture.','Déplacez votre véhicule pour le déneigement ou à la demande du syndicat.'],['Shared spaces, for residents and their visitors.','No car repairs.','Move your vehicle for snow removal or when the Syndicate asks.']],
['F','Unités louées','Rented units',['Le copropriétaire reste responsable envers le syndicat.','Il paie les amendes de son locataire, le cas échéant.','Le locataire doit avoir une assurance responsabilité de 2 000 000 $.'],['The co-owner remains responsible to the Syndicate.','They pay their tenant\'s fines, if any.','The tenant must hold $2,000,000 liability insurance.']],
['G','Casiers','Lockers',['Rien de dangereux, d\'inflammable ou d\'odorant.','Laissez 2 pieds libres sous le plafond.','Location : 240 $ par année, non remboursable.'],['Nothing dangerous, flammable or smelly.','Keep 2 feet clear below the ceiling.','Rental: $240 a year, non-refundable.']],
['H','Eau','Water',['La facture d\'eau des deux immeubles est d\'environ 30 000 $ par an : consommez de façon responsable.','Climatiseur à eau potable : responsabilité du propriétaire ; valve fermée d\'octobre à avril.'],['The water bill for both buildings is about $30,000 a year: use water responsibly.','Water-cooled air conditioner: owner\'s responsibility; valve closed October to April.']]
];
const T=[
['Portes coupe-feu','Fire doors','Ne bloquez jamais une porte coupe-feu ouverte. Elle doit se refermer seule pour arrêter la fumée.','Never prop a fire door open. It must close by itself to stop smoke.'],
['Avertisseurs de fumée','Smoke alarms','Testez votre avertisseur chaque mois et ne le débranchez jamais.','Test your smoke alarm every month and never disconnect it.'],
['Détecteurs de fuite AKWA','AKWA leak detectors','Gardez-les en place sous le chauffe-eau et les appareils. Un détecteur absent peut compliquer l\'indemnisation.','Keep them in place under the water heater and appliances. A missing detector can complicate insurance claims.'],
['Plinthes chauffantes','Baseboard heaters','Laissez un espace libre devant les plinthes et les appareils de chauffage.','Keep the space in front of heaters clear.'],
['Portes d\'entrée','Entrance doors','Ne tenez pas la porte à une personne que vous ne connaissez pas.','Do not hold the door for someone you do not know.'],
['Hiver','Winter','Gardez le chauffage allumé, même en voyage, pour éviter le gel des tuyaux.','Keep the heat on, even when travelling, so pipes do not freeze.']
];
const C=[
['Avertisseurs de fumée','Smoke alarms','Présents, fonctionnels, non débranchés, moins de 10 ans.','Present, working, not disconnected, less than 10 years old.'],
['Détecteurs de fuite AKWA','AKWA leak detectors','En place sous le chauffe-eau et les appareils, et ils réagissent bien à l\'eau.','In place under the water heater and appliances, and they react to water.'],
['Trous et ouvertures','Holes and openings','Aucun trou autour des tuyaux, sous les éviers ou le long des plinthes, pour bloquer le passage des souris.','No holes around pipes, under sinks or along baseboards, to block mice.'],
['Salubrité de la cuisine','Kitchen cleanliness','Pas de graisse ni de crasse accumulée, pas de nourriture laissée à l\'air, aucune trace d\'insectes ou de rongeurs.','No built-up grease or grime, no food left out, no sign of insects or rodents.'],
['Joints de la salle de bain','Bathroom seals','Joints de la baignoire, de la douche, du lavabo et de la toilette en bon état, sans moisissure. Une fuite lente peut pourrir le gypse sans qu\'on la voie.','Bathtub, shower, sink and toilet seals in good condition, without mould. A slow leak can rot drywall unseen.'],
['Plomberie et chauffe-eau','Plumbing and water heater','Pas de fuite sous les éviers, chauffe-eau sans rouille ni fuite et dans sa durée de vie, valve d\'eau facile d\'accès.','No leaks under sinks, water heater without rust or leaks and within its lifespan, water valve easy to reach.'],
['Fenêtres et thermos','Windows and sealed glass','Aucune vitre fissurée, pas de buée entre les deux vitres, joints intacts, fenêtres lavées au moins une fois par année.','No cracked glass, no fog between panes, intact seals, windows cleaned at least once a year.'],
['Ventilation','Ventilation','Ventilateur de salle de bain et hotte de cuisine fonctionnels, pour limiter l\'humidité.','Bathroom fan and kitchen hood working, to limit humidity.'],
['Sécurité incendie','Fire safety','Aucun produit inflammable ou dangereux, plinthes chauffantes dégagées, conduit de sécheuse propre.','No flammable or dangerous products, baseboard heaters clear, dryer vent clean.'],
['Entreposage et état général','Storage and general condition','Pas d\'entreposage excessif qui bloque les accès ou cache un problème. Balcon conforme au règlement.','No excessive storage blocking access or hiding a problem. Balcony compliant with the rules.']
];
const L=()=>document.getElementById('app').getAttribute('lang-x');
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
 const en=L()==='en';
 document.getElementById('rules').innerHTML=R.map(r=>'<div class="card"><h3><span class="letter">'+r[0]+'</span>'+esc(en?r[2]:r[1])+'</h3><ul>'+(en?r[4]:r[3]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>').join('');
 document.getElementById('tips').innerHTML=T.map(t=>'<div class="card"><h3>'+esc(en?t[1]:t[0])+'</h3><p style="margin:0">'+esc(en?t[3]:t[2])+'</p></div>').join('');
 document.getElementById('chk').innerHTML=C.map((c,i)=>'<li><span class="n">'+(i+1)+'</span><div><b>'+esc(en?c[1]:c[0])+'</b><span class="d">'+esc(en?c[3]:c[2])+'</span></div></li>').join('');
 document.documentElement.lang=en?'en':'fr';
 document.getElementById('bfr').setAttribute('aria-pressed',!en);document.getElementById('ben').setAttribute('aria-pressed',en);
}
function setLang(l){document.getElementById('app').setAttribute('lang-x',l);try{localStorage.setItem('lang',l)}catch(e){}render()}
document.getElementById('bfr').onclick=()=>setLang('fr');
document.getElementById('ben').onclick=()=>setLang('en');
let start='fr';try{const s=localStorage.getItem('lang');if(s==='en'||s==='fr')start=s;else if((navigator.language||'').startsWith('en'))start='en'}catch(e){}
setLang(start);

}

{
const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const q=document.getElementById('q'),res=document.getElementById('qres'),clr=document.getElementById('qclear');
const SYN={'plainte':['plainte','signal','amende'],'cigarette':['cigarette','fumer','tabac'],'amende':['amende','19.3.11'],'registre':['registre','1070','document'],'fuite':['fuite','degat','akwa'],'demenagement':['demenag','moving'],'urgence':['urgence','911','952'],'souris':['souris','rongeur'],'location':['loue','locataire','1065'],'loi':['art.','code civil']};
function items(){
 const out=[];
 document.querySelectorAll('#app section').forEach(sec=>{
  const h=sec.querySelector('h2');if(!h)return;const ht=h.innerText.trim();
  sec.querySelectorAll('h3,li,dd,.opb p,.sv,.oc,figcaption,.card>p,.ok p').forEach(el=>{
   if(!el.offsetParent)return;const t=el.innerText.replace(/\s+/g,' ').trim();if(t.length<4)return;
   let txt=t;if(el.tagName==='DD'){const dt=el.previousElementSibling;if(dt)txt=dt.innerText+' — '+t;}
   out.push({el,sec:ht,t:txt,n:norm(txt)});
  });
 });
 return out;
}
function esc2(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let cache=null;
function run(){
 const v=norm(q.value.trim());
 if(v.length<2){res.hidden=true;res.innerHTML='';return}
 cache=items();
 let terms=v.split(/\s+/);let alt=[];terms.forEach(w=>{Object.keys(SYN).forEach(k=>{if(k.startsWith(w)||w.startsWith(k))alt=alt.concat(SYN[k])})});
 const hits=cache.map(i=>{let sc=0;terms.forEach(w=>{if(i.n.includes(w))sc+=3});alt.forEach(w=>{if(i.n.includes(w))sc+=1});return [sc,i]}).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,10);
 const en=document.getElementById('app').getAttribute('lang-x')==='en';
 if(!hits.length){res.innerHTML='<li class="none">'+(en?'No result. Email us: lambiancerivesud@gmail.com':'Aucun résultat. Écrivez-nous : lambiancerivesud@gmail.com')+'</li>';res.hidden=false;return}
 res.innerHTML=hits.map((h,k)=>{let s=esc2(h[1].t.length>190?h[1].t.slice(0,190)+'…':h[1].t);terms.forEach(w=>{if(w.length<2)return;const i=norm(s).indexOf(w);if(i>=0)s=s.slice(0,i)+'<mark>'+s.slice(i,i+w.length)+'</mark>'+s.slice(i+w.length)});return '<li><a href="#" data-k="'+k+'"><small>'+esc2(h[1].sec)+'</small>'+s+'</a></li>'}).join('');
 res.hidden=false;
 res.querySelectorAll('a').forEach(a=>a.onclick=e=>{e.preventDefault();const el=hits[+a.dataset.k][1].el;el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')});
}
q.addEventListener('input',run);
clr.onclick=()=>{q.value='';run();q.focus()};
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{q.value=b.dataset.q;run()});
}
