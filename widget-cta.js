(function(){
'use strict';
const base='https://aena-vuelos-server-production.up.railway.app/cta-widget/v1/';
const configKey='widget.v1.connection',months='ENERO FEBRERO MARZO ABRIL MAYO JUNIO JULIO AGOSTO SEPTIEMBRE OCTUBRE NOVIEMBRE DICIEMBRE'.split(' ');
const norm=v=>String(v||'').trim().toLowerCase();
const by=id=>document.getElementById('widget-'+id);
const status=t=>{if(by('state'))by('state').textContent=t};
const json=k=>JSON.parse(CTAStorage.getItem(k)||'{}');
const config=()=>JSON.parse(localStorage.getItem(configKey)||'{}');
function account(){
 const session=json('cta_session'),tryp=json('cta_mi_nombre_tryp');
 if(!session.ts||Date.now()-session.ts>7*86400000||!session.email||norm(session.email)!==norm(tryp.email))return null;
 return {email:norm(session.email),nomina:String(tryp.nomina||'').trim()};
}
function snapshot(user,details=false){
 const days={};
 const current=new Date().getFullYear();
 for(const yr of [current-1,current,current+1]){
  const own=json('cta_ed_'+yr);
  for(let m=0;m<12;m++){
   const mon=own[months[m]];if(!mon)continue;
   for(let d=1;d<=new Date(yr,m+1,0).getDate();d++){
    const key=yr+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
    let t=mon[d]||mon[String(d).padStart(2,'0')];if(!t)continue;
    const match=user.nomina&&window._CAMBIOS_TURNOS_COMPARTIDOS?.[yr]?.[key]?.['NOMINA:'+_normPlantillaNombre(user.nomina)];
    if(match&&String(match.nomina).trim()===user.nomina&&norm(match.email||match.actualizado_por)===user.email&&typeof _cambioToTurno==='function'){
     t=_cambioToTurno(match,t,true)||t;
    }else if(t.hlParcial?.ini&&t.hlParcial?.fin&&typeof _restarRangoDeTurno==='function'){
     const cropped=_restarRangoDeTurno(t,t.hlParcial);
     t={...t,...cropped,tipo:cropped?.e1?'trabajado':'libre'};
    }
    const type=norm(t.tipo);
    if(['libre','dl','descanso','hl','hlp'].includes(type)){days[key]='libre';continue}
    if(['vacaciones','festivo','baja','permiso','rm','bp','nh','h6','excedencia','cp'].includes(type)){
     const times=[t.e1,t.s1];
     const label=['vacaciones','festivo','baja'].includes(type)?type:'permiso';
     days[key]=details?label+(times.every(x=>/^([01]?\d|2[0-3]):[0-5]\d$/.test(x||''))?'|'+times.map(x=>x.padStart(5,'0')).join('|'):''):'off';
     continue;
    }
    const parts=[t.e1,t.s1];if(t.e2||t.s2)parts.push(t.e2,t.s2);
    if(!parts.every(x=>/^([01]?\d|2[0-3]):[0-5]\d$/.test(x||''))||parts[0]===parts[1])continue;
    days[key]='work|'+parts.map(x=>x.padStart(5,'0')).join('|');
   }
  }
 }
 return days;
}
async function post(path,data,writer){
 const headers={'Content-Type':'application/json'};
 if(writer)headers.Authorization='Bearer '+writer;
 const resp=await fetch(base+path,{method:'POST',headers,body:JSON.stringify(data),credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)});
 if(!resp.ok){const e=new Error('Sin conexión');e.status=resp.status;throw e}
 return resp.json();
}
let last='',busy=false,dirty=false,stale=false,login=null,waiting=false;
function detailed(u){return localStorage.getItem('widget.details.'+u.email)==='yes'}
function refresh(){
 const u=account(),c=config(),on=!!(u&&u.email===c.email&&c.writer);
 by('details').checked=!!u&&detailed(u);
 by('erase').hidden=!on;by('enable').textContent=on?'Generar otro código':'Vincular widget';
 if(!u)status('Importa primero tu TRYP personal con esta cuenta.');
 else if(!on)status('Sin vincular');
}
async function push(){
 if(stale||!window.__ctaStorageBooted)return;
 if(busy){dirty=true;return}
 busy=true;
 try{
  const c=config(),u=account();
  if(!u||c.email!==u.email||!c.writer)return;
  const days=snapshot(u,detailed(u)),s=JSON.stringify(days);if(s===last)return;
  await post('push',{days},c.writer);last=s;status('Sincronizado · '+new Date().toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'}));
 }catch(e){status(e.status===401?'Vuelve a entrar con Google para recuperar la conexión.':'Cambio pendiente. Se volverá a intentar automáticamente.')}
 finally{busy=false;if(dirty){dirty=false;setTimeout(push,300)}}
}
async function link(renew){
 const u=account(),c=config();
 if(!u||stale||!login||login.email!==u.email||busy){status('Comprueba tu cuenta y vuelve a intentarlo.');return}
 if(renew&&(!c.writer||c.email!==u.email))return;
 busy=true;
 try{
  const days=snapshot(u,detailed(u));
  if(!renew&&!Object.keys(days).length){status('Importa tu TRYP antes de vincular.');return}
  const out=await post('enable',{credential:login.credential,email:u.email,days,renew},renew?c.writer:null);
  localStorage.setItem(configKey,JSON.stringify({email:u.email,writer:out.writer}));
  last=JSON.stringify(days);refresh();
  if(!renew){
   by('code').value=out.code;by('code').hidden=false;by('copy').hidden=false;
   status('Pega este código en CTA Turnos. Caduca en cinco minutos.');
   by('code').scrollIntoView({block:'nearest'});const code=out.code;setTimeout(()=>{if(by('code').value===code)hideCode()},300000);
  }else status('Conexión renovada');
 }catch(e){status(e.status===401?'Vuelve a iniciar sesión con Google y vincula de nuevo.':'No se pudo vincular. Comprueba el servicio y reintenta.')}
 finally{busy=false;push()}
}
function hideCode(){by('code').value='';by('code').hidden=true;by('copy').hidden=true}
window.ctaWidgetLogin=(credential,email)=>{
 login={credential,email:norm(email),at:Date.now()};
 const requested=waiting;waiting=false;by('google').replaceChildren();hideCode();
 if(requested&&requested!==login.email){status('La cuenta de Google no coincide con la de tu TRYP.');return}
 if(requested)generate(requested);else link(true);
};
async function generate(email){
 if(by('enable').disabled)return;
 by('enable').disabled=true;
 try{
  status('Generando código…');
  for(let n=0;busy&&n<140;n++)await new Promise(r=>setTimeout(r,100));
  if(stale){status('Recarga CTA para generar el código con los últimos cambios.');return}
  if(account()?.email!==email||busy){status('Comprueba tu cuenta y vuelve a intentarlo.');return}
  await link(false);
 }finally{by('enable').disabled=false}
}
function boot(){
 const pane=document.getElementById('ti-pane-export');if(!pane)return;
 const box=document.createElement('section');
 box.style.cssText='background:#182744;padding:14px;border-radius:16px;margin:12px 0;color:#e5f0ff;line-height:1.5;font-size:13px';
 box.innerHTML='<b>CTA Turnos · Android</b><label style="display:block;margin:10px 0"><input type="checkbox" id="widget-details"> Mostrar tipos de día en el widget</label><small>Al activarlo, también se envían a CTA las vacaciones, bajas médicas, festivos y permisos con sus horarios y se muestran en la pantalla de inicio. Las HL completas aparecen como día libre. Puedes desactivarlo aquí.</small><p id="widget-state" role="status">Sin vincular</p><button id="widget-enable">Vincular widget</button> <button id="widget-erase" hidden>Desactivar y borrar</button><div id="widget-google"></div><input id="widget-code" style="width:95%;padding:8px;font-size:18px" readonly hidden aria-label="Código temporal"><button id="widget-copy" hidden>Copiar código</button>';
 for(const b of box.querySelectorAll('button')){b.type='button';b.style.cssText='border:0;border-radius:14px;padding:12px;margin:5px 0;background:#82efcc;color:#10233c;font-weight:bold'}
 pane.prepend(box);
 by('details').onchange=()=>{
  const u=account();if(!u){refresh();return}
  localStorage.setItem('widget.details.'+u.email,by('details').checked?'yes':'no');
  last='';status('Preferencia guardada.');push();
 };
 by('enable').onclick=()=>{
  const u=account();
  if(!u){refresh();return}
  if(!confirm('¿Vincular tu calendario de '+u.email+'? Se enviarán a CTA fechas, horarios y días sin servicio, sin datos de compañeros. Si activas los tipos de día, incluye bajas médicas y otras ausencias. Se actualizarán mientras uses CTA. La conexión anterior dejará de funcionar.'))return;
  if(login&&login.email===u.email&&Date.now()-login.at<3300000){generate(u.email);return}
  if(!window.google?.accounts?.id){status('Vuelve a iniciar sesión en CTA con Google.');return}
  waiting=u.email;status('Confirma la misma cuenta de Google.');by('google').replaceChildren();
  try{
   initGoogle();
   google.accounts.id.renderButton(by('google'),{theme:'outline',size:'large',width:240});
   by('google').scrollIntoView({block:'nearest'});
   setTimeout(()=>{if(waiting===u.email)status('Pulsa el botón de Google. Si ya lo hiciste y no aparece el código, recarga CTA y vuelve a intentarlo.')},25000);
  }catch(e){waiting=false;status('No se pudo abrir Google. Recarga CTA y vuelve a intentarlo.')}
 };
 by('copy').onclick=async()=>{try{await navigator.clipboard.writeText(by('code').value);status('Código copiado. Pégalo en CTA Turnos.')}catch{by('code').select()}};
 by('erase').onclick=async()=>{
  const c=config();if(c.email!==account()?.email||!c.writer||!confirm('¿Desactivar el widget y borrar la copia de horarios del servidor?'))return;
  try{await post('erase',{},c.writer)}catch(e){if(e.status!==401){status('No se pudo confirmar el borrado. Vuelve a intentarlo.');return}}
  localStorage.removeItem(configKey);last='';hideCode();refresh();
 };
 document.getElementById('ti-tab-export')?.addEventListener('click',()=>{refresh();push()});
 window.addEventListener('cta-widget-stale',()=>{stale=true;status('Recarga CTA para usar el calendario actualizado.')});
 window.addEventListener('cta-widget-change',()=>{setTimeout(push,350)});
 window.addEventListener('online',push);window.addEventListener('pageshow',push);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)push()});
 setInterval(()=>{if(!document.hidden)push()},30000);
 refresh();push();
}
if(typeof module!=='undefined'&&module.exports){module.exports={snapshot,account};return}
const start=setInterval(()=>{if(window.__ctaStorageBooted){clearInterval(start);boot()}},400);
})();
