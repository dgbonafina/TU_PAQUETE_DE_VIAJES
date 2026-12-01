'use strict';const $=s=>document.querySelector(s),cfg=window.TPV_CONFIG,form=$('#quote'),result=$('#result'),message=$('#message');const menu=$('#menu'),nav=$('#nav');menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();function filter(){let n=0;const q=norm($('#search').value).split(/\s+/),c=$('#category').value;document.querySelectorAll('.experience').forEach(el=>{const ok=(!c||el.dataset.category===c)&&q.every(w=>norm(el.textContent).includes(w));el.hidden=!ok;if(ok)n++});$('#count').textContent=n?n+' '+(n===1?'experiencia':'experiencias'):'Sin resultados. Probá otra búsqueda.'}$('#search').addEventListener('input',filter);$('#category').addEventListener('change',filter);$('#clear').addEventListener('click',()=>{$('#search').value='';$('#category').value='';filter()});function reset(){result.hidden=true;message.value='';$('#wa').removeAttribute('href');$('#email').removeAttribute('href')}form.addEventListener('input',reset);form.addEventListener('change',reset);document.querySelectorAll('.choose').forEach(b=>b.addEventListener('click',()=>{form.elements.trip.value=b.dataset.trip;reset();location.hash='consulta';form.elements.trip.focus({preventScroll:true})}));const now=new Date();form.elements.date.min=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);form.addEventListener('submit',ev=>{ev.preventDefault();if(!form.reportValidity())return;const d=new FormData(form),date=d.get('date'),txt=['Hola, Tu Paquete de Viajes. Quisiera consultar por turismo receptivo en La Pampa.','Experiencia: '+d.get('trip'),'Viajeros: '+d.get('people'),'Tipo de grupo: '+d.get('group'),'Fecha estimada: '+(date?date.split('-').reverse().join('/'):'A definir'),d.get('person').trim()?'Nombre: '+d.get('person').trim():'',d.get('notes').trim()?'Comentarios: '+d.get('notes').trim():'','Solicito información sobre disponibilidad, servicios incluidos, precio y condiciones.'].filter(Boolean).join('\n');message.value=txt;$('#wa').href='https://wa.me/'+cfg.whatsapp+'?text='+encodeURIComponent(txt);$('#email').href='mailto:'+cfg.email+'?subject='+encodeURIComponent('Consulta turismo receptivo')+'&body='+encodeURIComponent(txt);result.hidden=false;$('#status').textContent='Mensaje preparado, todavía no enviado.';message.focus()});$('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);$('#status').textContent='Mensaje copiado.'}catch{message.focus();message.select();$('#status').textContent='Mensaje seleccionado. Usá Copiar o Ctrl+C.'}});
/* v2 */
const detailsIds=['creditos','privacidad','condiciones'];function revealDetails(){const id=location.hash.slice(1);if(detailsIds.includes(id))document.getElementById(id).open=true}window.addEventListener('hashchange',revealDetails);revealDetails();document.querySelectorAll('img[data-fallback]').forEach(img=>{const fallback=()=>{if(!img.dataset.fallback)return;img.src=img.dataset.fallback;delete img.dataset.fallback;img.alt='Ilustración de respaldo: '+img.alt;const cap=img.closest('.visual')?.querySelector('small');if(cap)cap.textContent='Ilustración de respaldo';const fig=img.closest('figure');if(fig){const caption=fig.querySelector('figcaption');if(caption)caption.textContent='Ilustración de respaldo — '+img.alt.replace('Ilustración de respaldo: ','')}if(img.classList.contains('hero-photo')){const hc=document.querySelector('.heroCaption');hc.textContent='Ilustración de respaldo'}};img.addEventListener('error',fallback);if(img.complete&&!img.naturalWidth)fallback()});const play=document.getElementById('play-video');play.addEventListener('click',()=>{const iframe=document.createElement('iframe');iframe.title='La Pampa Original — video de Turismo La Pampa';iframe.src='https://www.youtube-nocookie.com/embed/TtaMYQQXTiY?autoplay=1&rel=0';iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';document.getElementById('video-stage').replaceChildren(iframe);play.disabled=true;play.textContent='Reproductor cargado'});const channel=document.getElementById('channel-link');if(typeof cfg.channelUrl==='string'&&/^https:\/\/whatsapp\.com\/channel\/[A-Za-z0-9_-]+$/.test(cfg.channelUrl)){channel.href=cfg.channelUrl;channel.textContent='Seguir canal de WhatsApp ↗';document.getElementById('channel-description').textContent='Seguí el canal para conocer próximas salidas y novedades.'}document.getElementById('newsletter').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const email=form.elements.email.value.trim();const subject='Solicitud de suscripción al newsletter';const body='Solicito el alta voluntaria en el newsletter de Tu Paquete de Viajes. Correo: '+email+'. Acepto recibir novedades y puedo solicitar la baja.';document.getElementById('news-status').textContent='Se abrirá tu aplicación de correo. Enviá el mensaje para solicitar el alta; todavía no estás suscripto.';location.href='mailto:'+cfg.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)});

/* v3: animaciones progresivas sin dependencias; contenido visible si no hay soporte */
(function(){
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const targets=Array.from(document.querySelectorAll('.section > .eyebrow,.section > h2,.section > p:not(.note),.cards > article,.services > article,.gallery > figure,.videoFeature,.trustgrid > article,.newsgrid > article,.consultgrid > div,.consultgrid > form,.discover-grid > button,.proof-copy,.proof-image'));
  let observer;
  function makeVisible(el,animate){
    if(!el.classList.contains('reveal-pending'))return;
    el.classList.remove('reveal-pending');
    if(animate&&!reduce.matches){
      el.classList.add('reveal-visible');
      el.addEventListener('animationend',()=>el.classList.remove('reveal-visible','reveal-delay-1','reveal-delay-2','reveal-delay-3'),{once:true});
    }
    if(observer)observer.unobserve(el);
  }
  if('IntersectionObserver' in window&&!reduce.matches){
    try{
      observer=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{if(entry.isIntersecting)makeVisible(entry.target,true)});
      },{threshold:0,rootMargin:'0px 0px -16px 0px'});
      targets.forEach(el=>{
        if(el.getBoundingClientRect().top>window.innerHeight||el.hidden){
          const pos=Array.from(el.parentElement.children).indexOf(el);
          el.classList.add('reveal-pending');
          if(el.matches('article,figure,.interest'))el.classList.add('reveal-delay-'+(pos%4));
          observer.observe(el);
        }
      });
    }catch(e){targets.forEach(el=>makeVisible(el,false))}
    document.addEventListener('focusin',e=>{const el=e.target.closest('.reveal-pending');if(el)makeVisible(el,false)});
    const showAnchor=()=>{const id=location.hash.slice(1);const section=document.getElementById(id);if(section){if(section.matches('.reveal-pending'))makeVisible(section,false);section.querySelectorAll('.reveal-pending').forEach(el=>{if(el.getBoundingClientRect().top<window.innerHeight)makeVisible(el,false)})}};
    window.addEventListener('hashchange',showAnchor);
    const onPreference=()=>{if(reduce.matches){targets.forEach(el=>makeVisible(el,false));if(observer)observer.disconnect()}};
    if(reduce.addEventListener)reduce.addEventListener('change',onPreference);
  }
  const progress=document.getElementById('reading-progress');
  const links=Array.from(document.querySelectorAll('#nav a[href^="#"]'));
  const sections=links.map(a=>({a,el:document.getElementById(a.getAttribute('href').slice(1))})).filter(x=>x.el);
  let queued=false;
  function update(){
    queued=false;
    const total=document.documentElement.scrollHeight-window.innerHeight;
    if(progress)progress.value=total>0?Math.max(0,Math.min(100,100*window.scrollY/total)):0;
    let active=null;
    sections.forEach(s=>{if(s.el.getBoundingClientRect().top<=Math.max(110,window.innerHeight*.28))active=s});
    links.forEach(a=>{if(active&&active.a===a)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('load',schedule,{once:true});
  document.addEventListener('input',schedule);
  document.addEventListener('change',schedule);
  schedule();
})();

/* v4: accesos temáticos */
document.querySelectorAll('[data-interest]').forEach(button=>{button.addEventListener('click',()=>{const cat=document.getElementById('category'),search=document.getElementById('search');if(!cat||!search)return;search.value='';cat.value=button.dataset.interest;cat.dispatchEvent(new Event('change',{bubbles:true}));location.hash='experiencias';document.getElementById('experiencias').scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});cat.focus({preventScroll:true})})});
