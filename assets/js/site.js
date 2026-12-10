/* L'Ambiance Rive-Sud — langue, menu, recherche */
(function(){
var app=document.getElementById('app');
function lang(){return app.getAttribute('lang-x')}
function setLang(l){
 app.setAttribute('lang-x',l);document.documentElement.lang=l;
 try{sessionStorage.setItem('lang',l)}catch(e){}
 var f=document.getElementById('bfr'),e=document.getElementById('ben');
 if(f){f.setAttribute('aria-pressed',l==='fr');e.setAttribute('aria-pressed',l==='en')}
 var q=document.getElementById('q');if(q)q.placeholder=l==='en'?'Search: moving, balcony, register…':'Rechercher : déménagement, balcon, registre…';
}
/* On arrive toujours en français ; le choix EN est gardé seulement pendant la visite. */
var start='fr';try{localStorage.removeItem('lang');if(sessionStorage.getItem('lang')==='en')start='en'}catch(e){}
setLang(start);
document.getElementById('bfr').onclick=function(){setLang('fr')};
document.getElementById('ben').onclick=function(){setLang('en')};

/* Menu mobile */
var burger=document.querySelector('.burger'),menu=document.getElementById('mainmenu');
burger.onclick=function(){var o=burger.getAttribute('aria-expanded')==='true';burger.setAttribute('aria-expanded',!o);menu.classList.toggle('open',!o)};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){burger.click();burger.focus()}});

/* Arrivée sur une ancre : surligner la zone */
function flash(){if(!location.hash)return;var el=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(el){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}}
window.addEventListener('hashchange',flash);flash();

/* Recherche dans tout le site */
var q=document.getElementById('q');if(!q)return;
var res=document.getElementById('qres'),clr=document.getElementById('qclear');
function syncClr(){if(clr)clr.hidden=!q.value}syncClr();q.addEventListener('input',syncClr);if(clr)clr.addEventListener('click',function(){setTimeout(syncClr,0)});
var norm=function(t){return t.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()};
var esc=function(s){return s.replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var SYN={'plainte':['plainte','signal','amende','complaint'],'cigarette':['cigarette','fumer','tabac','smok'],'amende':['amende','19.3.11','fine'],'registre':['registre','1070','document','register'],'fuite':['fuite','degat','akwa','leak'],'demenagement':['demenag','moving'],'urgence':['urgence','911','952','emergency'],'souris':['souris','rongeur','mice','rodent'],'location':['loue','locataire','1065','tenant','rent'],'loi':['art.','code civil','law']};
var SEL='h1,h2,h3,li,dd,p,figcaption';
var idx=null,loading=null;
function textOf(el,l){var c=el.cloneNode(true);c.querySelectorAll((l==='en'?'.fr':'.en')+',.n,.letter').forEach(function(x){x.remove()});c.querySelectorAll('div,p,br,li,b,small,h3,figcaption').forEach(function(x){x.append(' ')});return c.textContent.replace(/\s+/g,' ').trim()}
function build(){
 if(loading)return loading;
 loading=fetch((document.body.dataset.base||'')+'/search-pages.json').then(function(r){return r.json()}).then(function(urls){
  return Promise.all(urls.map(function(u){return fetch(u).then(function(r){return r.text()}).then(function(h){return [u,new DOMParser().parseFromString(h,'text/html')]}).catch(function(){return null})}));
 }).then(function(docs){
  idx=[];
  docs.forEach(function(d){if(!d)return;var u=d[0],doc=d[1];var main=doc.querySelector('main');if(!main)return;
   var h1=main.querySelector('h1');
   main.querySelectorAll(SEL).forEach(function(el){
    if(el.closest('.searchband,.sechead,.urgent'))return;
    if(el.tagName==='P'&&el.closest('li,dd'))return;
    var anc=el.closest('[id]');var sec=el.closest('section,article');var h=sec&&sec.querySelector('h2,h1');
    ['fr','en'].forEach(function(l){var t=textOf(el,l);if(t.length<4)return;
     var dt=el.tagName==='DD'&&el.previousElementSibling?textOf(el.previousElementSibling,l)+' — ':'';
     idx.push({l:l,u:u+(anc&&anc.id!=='contenu'?'#'+anc.id:''),sec:h?textOf(h,l):(h1?textOf(h1,l):''),t:dt+t,n:norm(dt+t)})});
   });
  });
  return idx;
 });
 return loading;
}
function run(){
 var v=norm(q.value.trim());
 if(v.length<2){res.hidden=true;res.innerHTML='';return}
 var en=lang()==='en';
 if(!idx){res.innerHTML='<li class="none">'+(en?'Searching…':'Recherche…')+'</li>';res.hidden=false;build().then(run);return}
 var terms=v.split(/\s+/),alt=[];
 terms.forEach(function(w){Object.keys(SYN).forEach(function(k){if(k.indexOf(w)===0||w.indexOf(k)===0)alt=alt.concat(SYN[k])})});
 var seen={};
 var hits=idx.filter(function(i){return i.l===lang()}).map(function(i){var sc=0;terms.forEach(function(w){if(i.n.indexOf(w)>=0)sc+=3});alt.forEach(function(w){if(i.n.indexOf(w)>=0)sc+=1});return [sc,i]})
  .filter(function(x){if(x[0]<=0)return false;var k=x[1].u+'|'+x[1].t;if(seen[k])return false;seen[k]=1;return true}).sort(function(a,b){return b[0]-a[0]}).slice(0,10);
 if(!hits.length){res.innerHTML='<li class="none">'+(en?'No result. Email us: lambiancerivesud@gmail.com':'Aucun résultat. Écrivez-nous : lambiancerivesud@gmail.com')+'</li>';res.hidden=false;return}
 res.innerHTML=hits.map(function(h){var s=esc(h[1].t.length>190?h[1].t.slice(0,190)+'…':h[1].t);
  terms.forEach(function(w){if(w.length<2)return;var i=norm(s).indexOf(w);if(i>=0)s=s.slice(0,i)+'<mark>'+s.slice(i,i+w.length)+'</mark>'+s.slice(i+w.length)});
  return '<li><a href="'+esc(h[1].u)+'"><small>'+esc(h[1].sec)+'</small>'+s+'</a></li>'}).join('');
 res.hidden=false;
}
q.addEventListener('input',run);
q.addEventListener('focus',function(){build()},{once:true});
clr.onclick=function(){q.value='';run();q.focus()};
document.querySelectorAll('.chips button').forEach(function(b){b.onclick=function(){q.value=b.dataset.q;run()}});
var p=new URLSearchParams(location.search).get('q');if(p){q.value=p;run()}
})();

/* Formulaire « Signaler un problème » : validation, anti-pourriel, envoi */
(function(){
var f=document.getElementById('report');if(!f)return;
function show(id,bad){var e=document.getElementById('err-'+id);if(e)e.hidden=!bad;var i=document.getElementById(id);if(i)i.setAttribute('aria-invalid',bad?'true':'false');return bad}
function check(){
 var bad=false,first=null;
 var cat=f.querySelector('input[name=categorie]:checked');
 if(show('categorie',!cat)){bad=true;first=first||f.querySelector('input[name=categorie]')}
 var d=f.description.value.trim();if(show('description',d.length<20)){bad=true;first=first||f.description}
 if(show('nom',f.nom.value.trim().length<2)){bad=true;first=first||f.nom}
 if(show('courriel',!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.courriel.value.trim()))){bad=true;first=first||f.courriel}
 var vq=document.getElementById('verif');
 if(vq&&show('verif',parseInt(vq.value,10)!==qa+qb)){bad=true;first=first||vq}
 var ts=f.querySelector('.cf-turnstile');
 if(ts){var tk=f.querySelector('[name="cf-turnstile-response"]');if(show('captcha',!tk||!tk.value)){bad=true;first=first||ts}}
 if(first)first.focus();
 return !bad;
}
['description','nom','courriel'].forEach(function(id){f[id].addEventListener('blur',function(){if(f[id].value)check()})});
f.addEventListener('submit',function(e){
 if(f._gotcha.value){e.preventDefault();return}            /* robot : on ignore */
 if(Date.now()-start<3000){e.preventDefault();return}      /* envoyé trop vite : robot */
 if(!check()){e.preventDefault();return}
 e.preventDefault();
 var cat=f.querySelector('input[name=categorie]:checked').value;
 var body='Type : '+cat+'\nImmeuble : '+f.immeuble.value+'\nEndroit : '+f.endroit.value+(f.date.value?'\nDate souhaitée : '+f.date.value:'')+'\n\n'+f.description.value.trim()+'\n\n— '+f.nom.value.trim()+' ('+f.courriel.value.trim()+')';
 var subject='Demande de service : '+cat+' ('+f.immeuble.value+')';
 var fb=document.getElementById('report-fallback');
 function fallback(mode){document.getElementById('fb-text').value='Objet : '+subject+'\n\n'+body;document.getElementById('fb-mail').hidden=mode!=='mail';document.getElementById('fb-error').hidden=mode!=='error';fb.hidden=false;fb.scrollIntoView({block:'nearest'})}
 var btn=f.querySelector('button[type=submit]');
 if(f.getAttribute('action')){                                /* Formspree configuré */
  btn.disabled=true;
  var data=new FormData(f);data.append('_subject',subject);
  fetch(f.getAttribute('action'),{method:'POST',body:data,headers:{'Accept':'application/json'}})
   .then(function(r){if(!r.ok)throw 0;f.reset();newQ();if(window.turnstile)try{turnstile.reset()}catch(x){}fb.hidden=true;document.getElementById('report-sent').hidden=false;document.getElementById('report-sent').scrollIntoView({block:'nearest'})})
   .catch(function(){fallback('error')})
   .then(function(){btn.disabled=false});
  return;
 }
 fallback('mail');
 location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
});
var cp=document.getElementById('fb-copy');
if(cp)cp.addEventListener('click',function(){var t=document.getElementById('fb-text');t.select();
 (navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).catch(function(){document.execCommand('copy')});
 cp.textContent=document.documentElement.lang==='en'?'Copied ✓':'Copié ✓'});
var pre=new URLSearchParams(location.search).get('type');
if(pre){var m={demenagement:'Déménagement',document:'Document'}[pre];var el=m&&f.querySelector('input[name=categorie][value="'+m+'"]');if(el)el.checked=true}
var start=Date.now();
var qa=3,qb=4;function newQ(){qa=1+Math.floor(Math.random()*8);qb=1+Math.floor(Math.random()*8);var a=document.getElementById('cq-a'),b=document.getElementById('cq-b');if(a){a.textContent=qa;b.textContent=qb}}newQ();
})();

/* Bouton Urgence : fenêtre avec les numéros */
(function(){
var d=document.getElementById('urgence'),b=document.querySelector('.urg-btn');if(!d||!b)return;
b.addEventListener('click',function(){if(d.showModal)d.showModal();else location.href='tel:+15149521796'});
d.querySelector('.urg-x').addEventListener('click',function(){d.close();b.focus()});
d.addEventListener('click',function(e){if(e.target===d)d.close()});
})();

/* Carrousel des avis : flèches qui font défiler la piste */
(function(){
document.querySelectorAll('.carousel').forEach(function(c){
 var t=c.querySelector('.car-track');if(!t)return;
 var btns=c.querySelectorAll('.car-btn');
 function upd(){var max=t.scrollWidth-t.clientWidth-2;btns[0].disabled=t.scrollLeft<=2;btns[1].disabled=t.scrollLeft>=max}
 btns.forEach(function(b){b.addEventListener('click',function(){var s=t.querySelector('.slide');var w=s?s.getBoundingClientRect().width+16:t.clientWidth;t.scrollBy({left:w*+b.dataset.dir,behavior:'smooth'})})});
 t.addEventListener('scroll',function(){window.requestAnimationFrame(upd)});window.addEventListener('resize',upd);upd();
});
})();

/* Apparition douce des sections au défilement */
(function(){
var els=document.querySelectorAll('.reveal');if(!els.length)return;
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){return}
document.documentElement.classList.add('js');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
els.forEach(function(el){io.observe(el)});
})();

/* Typographie française : espaces insécables (« ? », « : », 2 000 000 $, numéros de téléphone) */
(function(){
var w=document.createTreeWalker(document.querySelector('main')||document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return /SCRIPT|STYLE|TEXTAREA|CODE/.test(n.parentNode.nodeName)?2:1}});
var n;while((n=w.nextNode())){var t=n.nodeValue,o=t;
 t=t.replace(/ ([?!:;»])/g,' $1').replace(/« /g,'« ').replace(/(\d) (?=\d{3}\b)/g,'$1 ').replace(/(\d) \$/g,'$1 $').replace(/(\d) (h|%|min|Ko|Mo)\b/g,'$1 $2');
 if(t!==o)n.nodeValue=t}
})();

/* Hauteur réelle de l'en-tête flottant, pour les ancres (#balcons, #demenagement…) */
(function(){
var h=document.querySelector('.sitebar');if(!h)return;
function set(){var r=h.getBoundingClientRect();document.documentElement.style.setProperty('--sbh',Math.ceil(r.bottom>0?r.bottom:r.height)+'px')}
set();addEventListener('resize',set);
if(location.hash){var t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t)setTimeout(function(){t.scrollIntoView()},60)}
})();
