/* CTA owner companion view: isolated enhancement for approved account only. */
if(window._ctaOwnerCompEligible && window._ctaOwnerCompEligible()){
(function(){
'use strict';
const p=document.getElementById('calc-panel'), group=document.getElementById('grupo-panel');
if(!p||!group)throw Error('Missing companion panel');
const legacy=Array.from(p.children).filter(x=>x!==group && (x.compareDocumentPosition(group)&Node.DOCUMENT_POSITION_FOLLOWING));
const style=document.createElement('style');style.id='cta-owner-comp-style';style.textContent="\n#calc-panel.cta-comp-compact{top:max(18px,calc(env(safe-area-inset-top) + 10px))!important;bottom:calc(var(--cta-comp-nav-height, calc(60px + env(safe-area-inset-bottom))) + 10px)!important;padding:7px 10px 8px!important;display:flex;flex-direction:column;gap:4px;overflow:hidden}\n#calc-panel.cta-comp-compact .cta-comp-head{display:flex;align-items:center;gap:5px;flex:0 0 auto;min-height:27px}\n#calc-panel.cta-comp-compact .cta-comp-head .calc-title{font-size:clamp(16px,4.2vw,21px)!important;letter-spacing:.35px!important;line-height:1!important;flex:1;min-width:0;margin:0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#calc-panel.cta-comp-compact #cta-pdf-roster-badge{font:600 10px/1.1 'Outfit',sans-serif;color:var(--gray);white-space:nowrap;max-width:105px;overflow:hidden;text-overflow:ellipsis;height:24px;padding:0 4px;flex:none;border-color:rgba(148,163,184,.16);background:rgba(148,163,184,.04)}\n#calc-panel.cta-comp-compact #cta-comp-more,#calc-panel.cta-comp-compact #cta-comp-close{height:27px!important;min-height:27px!important;padding:0 7px!important;font-size:10px!important;flex:none}\n#calc-panel.cta-comp-compact #cta-comp-close{width:29px;padding:0!important}\n#calc-panel.cta-comp-compact #cta-comp-sector{display:flex;gap:4px;flex:0 0 auto;margin:0!important;padding:0}\n#calc-panel.cta-comp-compact #cta-comp-sector button{flex:1;min-width:0}\n#calc-panel.cta-comp-compact .cta-comp-main{display:grid!important;grid-template-columns:1.25fr .9fr 1fr .87fr 1.1fr;gap:4px;flex:0 0 auto;margin:0!important;padding:0}\n#calc-panel.cta-comp-compact #cta-comp-sector button,#calc-panel.cta-comp-compact .cta-comp-main button{height:29px!important;min-height:29px!important;padding:0 3px!important;font-size:clamp(9px,2.7vw,12px)!important;line-height:1.08!important;letter-spacing:-.08px!important;white-space:normal!important;text-overflow:clip!important;border-radius:7px!important;max-width:none!important;min-width:0}\n#calc-panel.cta-comp-compact #btn-toda-plantilla2{height:29px!important;min-height:29px!important;max-width:none!important;font-size:clamp(9px,2.7vw,12px)!important;padding:0 3px!important;white-space:normal!important;line-height:1.08!important;text-overflow:clip!important}\n#calc-panel.cta-comp-compact .cta-comp-main #btn-en-turno.active{background:rgba(34,197,94,.20);border-color:#22c55e;color:#86efac}\n#calc-panel.cta-comp-compact #cta-comp-extras{flex:0 0 auto;max-height:42%;overflow-y:auto;overscroll-behavior:contain;background:rgba(96,165,250,.07);border:1px solid rgba(148,163,184,.22);border-radius:8px;padding:6px;min-height:0}\n#calc-panel.cta-comp-compact #cta-comp-extras[hidden]{display:none!important}\n#calc-panel.cta-comp-compact .cta-comp-extra-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin-bottom:4px}\n#calc-panel.cta-comp-compact .cta-comp-extra-grid button{min-width:0;height:27px!important;min-height:27px!important;font-size:10px!important;line-height:1.1!important;padding:0 5px!important;white-space:normal!important}\n#calc-panel.cta-comp-compact .cta-comp-doc-status{font-size:10px;line-height:1.3;padding:3px 1px;color:var(--gray)}\n#calc-panel.cta-comp-compact #cta-pdf-roster-errors[hidden]{display:none!important}\n#calc-panel.cta-comp-compact #grupo-panel.open,#calc-panel.cta-comp-compact #grupo-timeline.open{min-height:0;flex:1 1 0;max-height:none!important;margin-top:1px!important;padding-top:0!important}\n#calc-panel.cta-comp-compact #grupo-panel.open,#calc-panel.cta-comp-compact #grupo-timeline.open{padding-bottom:22px!important;scroll-padding-bottom:22px;box-sizing:border-box}\n#calc-panel.cta-comp-compact #btn-vista-horas{font-size:clamp(8.5px,2.4vw,11px)!important;white-space:normal!important;line-height:1.08!important;overflow-wrap:normal}\n";document.head.appendChild(style);
const template=document.createElement('template');template.innerHTML="\n  <header class=\"cta-comp-head\">\n    <div class=\"calc-title\">Compañeros por día</div>\n    <button type=\"button\" class=\"calc-small-btn\" id=\"cta-pdf-roster-badge\" aria-live=\"polite\" title=\"Pulsa para actualizar los PDF\" onclick=\"if(typeof _ctaPdfForceRefresh==='function')_ctaPdfForceRefresh()\">PDF…</button>\n    <button type=\"button\" class=\"calc-small-btn\" id=\"cta-comp-more\" aria-expanded=\"false\" aria-controls=\"cta-comp-extras\" onclick=\"ctaCompToggleExtras()\">⋯ Más</button>\n    <button type=\"button\" class=\"calc-small-btn\" id=\"cta-comp-close\" aria-label=\"Cerrar compañeros\" onclick=\"cerrarCompanerosPorDia()\">✕</button>\n  </header>\n  <div id=\"cta-comp-sector\" role=\"group\" aria-label=\"Colectivo de compañeros\">\n    <button type=\"button\" class=\"calc-small-btn active\" data-comp-sector=\"AMBOS\" aria-pressed=\"true\" onclick=\"ctaSetCompSector('AMBOS')\">Ambos</button>\n    <button type=\"button\" class=\"calc-small-btn\" data-comp-sector=\"RAMPA\" aria-pressed=\"false\" onclick=\"ctaSetCompSector('RAMPA')\">Rampa</button>\n    <button type=\"button\" class=\"calc-small-btn\" data-comp-sector=\"PAX\" aria-pressed=\"false\" onclick=\"ctaSetCompSector('PAX')\">PAX</button>\n  </div>\n  <div class=\"cta-comp-main\" role=\"group\" aria-label=\"Filtros de jornada\">\n    <button type=\"button\" id=\"btn-toda-plantilla2\" class=\"calc-small-btn active\" onclick=\"toggleTodaPlantilla()\" aria-pressed=\"true\">Toda la plantilla</button>\n    <button type=\"button\" class=\"calc-small-btn\" id=\"btn-en-turno\" onclick=\"filtrarEnTurno()\" aria-pressed=\"false\">⚡ En turno</button>\n    <button type=\"button\" class=\"calc-small-btn\" id=\"btn-mismo-turno\" onclick=\"filtrarMismoTurno()\" aria-pressed=\"false\">Mismo turno</button>\n    <button type=\"button\" class=\"calc-small-btn\" id=\"btn-import-grupo\" onclick=\"importarGrupo()\">📥 Importar</button>\n    <button type=\"button\" class=\"calc-small-btn\" id=\"btn-vista-horas\" onclick=\"toggleVistaHoras()\">🕐 Vista por horas</button>\n  </div>\n  <section id=\"cta-comp-extras\" hidden aria-label=\"Más opciones de compañeros\">\n    <div class=\"cta-comp-extra-grid\">\n      <button type=\"button\" class=\"calc-small-btn\" id=\"btn-gestionar-grupo\" onclick=\"gestionarImportacionesCompaneros()\" title=\"Gestionar las importaciones\">🧹 Gestionar</button>\n      <button type=\"button\" class=\"calc-small-btn\" id=\"btn-coinciden-comp\" onclick=\"ctaCompSetScope('coincide')\" aria-pressed=\"false\">Coinciden conmigo</button>\n      <button type=\"button\" class=\"calc-small-btn\" id=\"btn-sort-salida\" onclick=\"toggleSortSalida()\" title=\"Ordenar por próxima salida\">⇅ Ordenar salida</button>\n      <button type=\"button\" class=\"calc-small-btn\" onclick=\"abrirBuscadorEvento()\">🎉 Evento</button>\n      <button type=\"button\" class=\"calc-small-btn\" id=\"cta-pdf-roster-mode\" onclick=\"_ctaPdfToggleManual()\" aria-pressed=\"false\">📥 Usar Excel manual</button>\n      <button type=\"button\" class=\"calc-small-btn\" id=\"cta-pdf-roster-refresh\" onclick=\"_ctaPdfForceRefresh()\" title=\"Volver a consultar PDF publicados\">↻ Actualizar PDF</button>\n    </div>\n    <div class=\"cta-comp-doc-status\"><span id=\"cta-pdf-roster-status\" aria-live=\"polite\">PDF automáticos · pendiente de consulta</span><details id=\"cta-pdf-roster-errors\" hidden></details></div>\n  </section>\n  <input type=\"file\" id=\"grupo-file-input\" accept=\".xlsx\" style=\"display:none\" onchange=\"procesarGrupoXlsx(this.files[0])\">\n";
for(const el of legacy)el.remove();p.insertBefore(template.content,group);p.classList.add('cta-comp-compact');
window._ctaCompSector='AMBOS';
// Leave all original global functions intact for other accounts. This script loads only for the owner.
window.verCompanerosHoy = function verCompanerosHoy(){
  window._grupoOffsetDias=0;
  ctaCompToggleExtras(false);
  ctaCompSetScope('day',false);
  if(typeof logActividad==='function')logActividad('ver_companeros');
  // Always render, never toggle — reset open state first
  var gp=document.getElementById('grupo-panel');
  if(gp)gp.classList.remove('open');
  var tl=document.getElementById('grupo-timeline');
  if(tl)tl.classList.remove('open');
  return refrescarCompanerosPanel(window._grupoOffsetDias,false);
};
window.moverCompanerosDia = function moverCompanerosDia(delta){
  if(typeof window._grupoOffsetDias!=='number')window._grupoOffsetDias=0;
  window._grupoOffsetDias+=delta;
  if(window._grupoOffsetDias!==0&&_enTurnoMode)ctaCompSetScope('day',false);
  refrescarCompanerosPanel(window._grupoOffsetDias,false);
};
window.ctaCompToggleExtras = function ctaCompToggleExtras(force){
  var p=document.getElementById('cta-comp-extras'),b=document.getElementById('cta-comp-more');if(!p||!b)return;
  var open=typeof force==='boolean'?force:p.hidden;p.hidden=!open;b.setAttribute('aria-expanded',String(open));b.classList.toggle('active',open);if(open&&typeof window._ctaPdfRefreshStatus==='function')window._ctaPdfRefreshStatus();
};
window.ctaCompSetScope = function ctaCompSetScope(mode,render){
  if(mode==='now')window._grupoOffsetDias=0;
  window._grupoMostrarTodaPlantilla=mode!=='coincide'&&mode!=='same';
  _mismoTurnoMode=mode==='same';
  _enTurnoMode=mode==='now';
  var b=document.getElementById('btn-toda-plantilla2');
  if(b){b.classList.toggle('active',mode==='day');b.textContent='Toda la plantilla';b.setAttribute('aria-pressed',String(mode==='day'));}
  var c=document.getElementById('btn-coinciden-comp');if(c){c.classList.toggle('active',mode==='coincide');c.setAttribute('aria-pressed',String(mode==='coincide'));}
  var s=document.getElementById('btn-mismo-turno');if(s){s.classList.toggle('active',_mismoTurnoMode);s.setAttribute('aria-pressed',String(_mismoTurnoMode));}
  var e=document.getElementById('btn-en-turno');if(e){e.classList.toggle('active',_enTurnoMode);e.setAttribute('aria-pressed',String(_enTurnoMode));}
  if(render!==false)refrescarCompanerosPanel(window._grupoOffsetDias||0,false);
};
window.toggleTodaPlantilla = function toggleTodaPlantilla(){ctaCompSetScope('day');};
window.ctaCompScopeLabel = function ctaCompScopeLabel(){var s=typeof _ctaCompSector!=='undefined'&&ctaCompSectorDisponible()&&_ctaCompSector!=='AMBOS'?' · '+(_ctaCompSector==='RAMPA'?'Rampa':'PAX'):'';return (_enTurnoMode?'En turno ahora':_mismoTurnoMode?'Mismo turno':window._grupoMostrarTodaPlantilla?'Toda la plantilla':'Coinciden conmigo')+s;};
window.normalizaCategoriaGrupo = function normalizaCategoriaGrupo(cat){
  cat=String(cat||'General').trim();
  if(/^(Rampa|PAX) · /.test(cat))return cat;
  if(/\bFDS?\b|FIJOS?\s+DISCONTINUOS?/i.test(cat))return 'FD';
  if(/AGENTES?\s*JEFE/i.test(cat))return 'Agentes Jefe';
  if(/SUPERVIS/i.test(cat))return 'Supervisores';
  if(/OPERARI/i.test(cat))return 'Operarios';
  return cat||'General';
};
window._getCambioCompartidoEmpleado = function _getCambioCompartidoEmpleado(emp,dateObj){
  if(!emp||!dateObj)return null;
  var year=dateObj.getFullYear();
  var fecha=_fechaISOPlantilla(dateObj);
  var byFecha=(_CAMBIOS_TURNOS_COMPARTIDOS[year]||{})[fecha];
  if(!byFecha)return null;
  if(emp._pdf&&typeof _ctaPdfFindCambio==='function')return _ctaPdfFindCambio(byFecha,emp);
  var keys=[];
  if(emp.nomina)keys.push('NOMINA:'+_normPlantillaNombre(emp.nomina));
  if(emp.nombre)keys.push('NOMBRE:'+_normPlantillaNombre(emp.nombre));
  for(var i=0;i<keys.length;i++){if(byFecha[keys[i]])return byFecha[keys[i]];}
  // Fallback flexible por nombre, por si el nombre viene abreviado desde la importación.
  var n=_normPlantillaNombre(emp.nombre||'');
  if(n){
    var ks=Object.keys(byFecha);
    for(var j=0;j<ks.length;j++){
      if(ks[j].indexOf('NOMBRE:')!==0)continue;
      var nn=ks[j].slice(7);
      if(n===nn||n.indexOf(nn)>=0||nn.indexOf(n)>=0)return byFecha[ks[j]];
    }
  }
  return null;
};
window._tieneMarcaNoCambiableCambio = function _tieneMarcaNoCambiableCambio(t){
  if(!t)return false;
  if(t.noCambiableCambio||t.ausencia||t.disponibilidadNoConfirmada)return true;
  var up=_textoMarcaCambioTurno(t).toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  if(up.indexOf('!')>=0||up.indexOf('?')>=0)return true;
  var tokens=up.replace(/[^A-Z0-9]+/g,' ').trim().split(/\s+/).filter(Boolean);
  var bloquea={
    V:1,VAC:1,VACACION:1,VACACIONES:1,
    MA:1,FM:1,FY:1,B0:1,EXC:1,BAJA:1,
    HL:1,HLP:1,HV:1,FESTIVO:1,FT:1,
    RM:1,CURSO:1,H6:1,HFUN:1,NH:1,BP:1,CP:1,PERMISO:1
  };
  for(var i=0;i<tokens.length;i++){if(bloquea[tokens[i]])return true;}
  var compact=up.replace(/[^A-Z0-9]+/g,'');
  return /HFUN|HFUNCION|HORASFUNCION/.test(compact);
};
window._turnoGrupoOperativo = function _turnoGrupoOperativo(t){
  if(!t||!t.e1||!t.s1)return false;
  if(_esTipoNoTrabaja(t.tipo))return false;
  if(t.disponibilidadNoConfirmada||t.noVieneInterrogacion||/[!?]/.test(String(t.rawGrupo||'')))return false;
  if(_turnoGrupoTieneMarcaNoOperativa(t))return false;
  return true;
};
window._turnoGrupoTieneMarcaNoOperativa = function _turnoGrupoTieneMarcaNoOperativa(t){
  if(!t)return false;
  if(t.ausencia)return true;
  // HL parcial no debe bloquear el turno restante.
  // Si Arturo puede ver la etiqueta "HL 12:00–15:00", antes el token HL hacía
  // que el empleado desapareciera completo aunque quedara tramo operativo.
  if(t.hlParcialRecortada&&t.e1&&t.s1)return false;
  var up=_textoMarcaCambioTurno(t).toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  var tokens=up.replace(/[^A-Z0-9]+/g,' ').trim().split(/\s+/).filter(Boolean);
  var bloquea={
    V:1,VAC:1,VACACION:1,VACACIONES:1,'V-':1,'V+':1,
    MA:1,FM:1,FY:1,EXC:1,BAJA:1,
    B0:1,B1:1,B2:1,B4:1,B6:1,AC:1,ACI:1,
    HL:1,HLP:1,HV:1,FESTIVO:1,FT:1,
    RM:1,CURSO:1,H6:1,HFUN:1,NH:1,BP:1,CP:1,PERMISO:1
  };
  for(var i=0;i<tokens.length;i++){if(bloquea[tokens[i]])return true;}
  return /HFUN|HFUNCION|HORASFUNCION/.test(up.replace(/[^A-Z0-9]+/g,''));
};
window._getMiEmpleadoGrupoActual = function _getMiEmpleadoGrupoActual(year,monthKey,day){
  var nominaMap={};
  try{nominaMap=JSON.parse(CTAStorage.getItem(_GRUPO_KEY+'_map')||'{}')||{};}catch(e){nominaMap={};}
  var sess=(typeof _ctaSession==='function')?_ctaSession():null;
  var key=null;
  try{if(typeof _ctaPdfMapParaDia==='function'&&_monthIndexFromKey(monthKey)>=0){var mapped=_ctaPdfMapParaDia(new Date(Number(year),_monthIndexFromKey(monthKey),Number(day)),true);if(mapped){key=_identificarMiEmpleadoGrupo(mapped,sess);if(key)nominaMap=mapped;}}}catch(e){}
  if(!key)key=_identificarMiEmpleadoGrupo(nominaMap,sess);
  if(!key||!nominaMap[key])return null;
  var emp=nominaMap[key];
  var res={nomina:String(emp.nomina||key||'').trim(),nombre:emp.nombre||'',categoria:emp.categoria||''};
  try{localStorage.setItem('cta_mi_empleado',JSON.stringify(res));}catch(e){}
  return res;
};
window.ctaCompSectorDisponible = function ctaCompSectorDisponible(){return typeof _ctaPdfUsaManual==='function'&&!_ctaPdfUsaManual();};
window.ctaUpdateCompSector = function ctaUpdateCompSector(){
  var viewButton=document.getElementById('btn-vista-horas');if(viewButton){viewButton.classList.toggle('active',!!window._grupoVistaHoras);var viewText=window._grupoVistaHoras?'📋 Vista lista':'🕐 Vista por horas';if(viewButton.textContent!==viewText)viewButton.textContent=viewText;}
  var container=document.getElementById('cta-comp-sector');if(!container)return;
  var enabled=ctaCompSectorDisponible();container.style.display=enabled?'flex':'none';
  container.querySelectorAll('[data-comp-sector]').forEach(function(b){var active=b.dataset.compSector===_ctaCompSector;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
};
window.ctaSetCompSector = function ctaSetCompSector(sector){
  if(['AMBOS','RAMPA','PAX'].indexOf(sector)<0||!ctaCompSectorDisponible())return;
  _ctaCompSector=sector;ctaUpdateCompSector();refrescarCompanerosPanel(window._grupoOffsetDias||0,false);
};
window.ctaCompSectorCoincide = function ctaCompSectorCoincide(emp){
  if(!ctaCompSectorDisponible()||_ctaCompSector==='AMBOS')return true;
  return String(emp.categoria||'').toUpperCase().indexOf(_ctaCompSector+' · ')===0;
};
window.renderCompanerosDia = function renderCompanerosDia(offsetDias,toggleIfOpen){
  ctaUpdateCompSector();
  var panel=document.getElementById('grupo-panel');
  var tlPanel=document.getElementById('grupo-timeline');
  if(tlPanel)tlPanel.classList.remove('open');
  if(toggleIfOpen&&panel.classList.contains('open')){panel.classList.remove('open');return;}
  var modoToda=!!window._grupoMostrarTodaPlantilla;
  var modoMismoTurno=!!_mismoTurnoMode;
  var modoEnTurno=!!_enTurnoMode;
  var ahoraReal=new Date();
  var nowMinReal=ahoraReal.getHours()*60+ahoraReal.getMinutes();
  var navHtml='<div class="grupo-nav"><button class="grupo-nav-btn" onclick="moverCompanerosDia(-1)">← Día anterior</button><div class="grupo-nav-date">'+formateaFechaGrupo(new Date(),offsetDias)+'</div><button class="grupo-nav-btn" onclick="moverCompanerosDia(1)">Día siguiente →</button></div>';

  var now=new Date();
  var target=new Date(now.getTime());
  target.setDate(target.getDate()+offsetDias);
  var monthKey=_GRUPO_MONTHS[target.getMonth()];
  var day=target.getDate();

  // Get group data from flat map
  var nominaMapHoy=null;
  try{if(typeof _ctaPdfMapParaDia==='function')nominaMapHoy=_ctaPdfMapParaDia(target);}catch(e){}
  if(nominaMapHoy===null){nominaMapHoy={};try{nominaMapHoy=JSON.parse(CTAStorage.getItem(_GRUPO_KEY+'_map')||'{}')}catch(e){}}
  var empleados=[];
  for(var _nk in nominaMapHoy){
    if(nominaMapHoy.hasOwnProperty(_nk)){
      var _emp=nominaMapHoy[_nk];
      var _dias=(_emp.meses&&_emp.meses[monthKey])||null;
      if(_dias)empleados.push({nomina:_emp.nomina,nombre:_emp.nombre,categoria:_emp.categoria,dias:_dias,meses:_emp.meses||{},_pdf:_emp._pdf,nombreOficial:_emp.nombreOficial,_pdfAlias:_emp._pdfAlias,_pdfUniqueDisplay:_emp._pdfUniqueDisplay});
    }
  }
  var fechaISOGrupo=_fechaISOPlantilla(target);
  empleados=empleados.filter(function(emp){
    return ctaCompSectorCoincide(emp)&&!_estaExcluidoPlantilla(emp.nombre||emp.nomina,fechaISOGrupo);
  });

  if(!empleados.length){
    panel.innerHTML=navHtml+'<div class="grupo-empty">'+(typeof _ctaPdfEmptyMessage==='function'?escH(_ctaPdfEmptyMessage()):'📋 Importa el Excel del grupo primero')+'</div>';
    panel.classList.add('open');return;
  }

  // Get my shift today
  var myData={};
  try{myData=JSON.parse(CTAStorage.getItem('cta_ed_'+target.getFullYear())||'{}')}catch(e){}
  var myDay=(myData[monthKey]||{})[day];
  // Si mi propio calendario tiene HL parcial, en compañeros se usa solo el tramo real de trabajo.
  // No debe mostrarse ni contar el tramo HL dentro del turno propio.
  var _miDiaLocalHL=(typeof _miCalendarioDiaLocal==='function')?_miCalendarioDiaLocal(target):null;
  var _myDayAjustado=(typeof _ajustarTurnoConHLPersonal==='function')?_ajustarTurnoConHLPersonal(myDay,_miDiaLocalHL):myDay;
  if(_myDayAjustado!==undefined)myDay=_myDayAjustado;
  var myE1=myDay&&myDay.e1?toMinG(myDay.e1):null;
  var myS1=myDay&&myDay.s1?toMinG(myDay.s1):null;
  var myE2=myDay&&myDay.e2?toMinG(myDay.e2):null;
  var myS2=myDay&&myDay.s2?toMinG(myDay.s2):null;
  if(!myDay||!myDay.e1){
    if(!modoToda){
      panel.innerHTML=navHtml+'<div class="grupo-empty">📅 No tienes turno ese día</div>';
      panel.classList.add('open');return;
    }
    // modoToda + día libre → continuar mostrando toda la plantilla
  }

  var ahoraMin=now.getHours()*60+now.getMinutes();
  var esDiaActual=offsetDias===0;

  // Turno de noche real: solo tramos que empiezan sobre 22:00/23:00 y terminan de madrugada (05:00-07:59) al día siguiente.
  // No marca turnos cortos tipo 19:00→01:30 o 16:00→19:00 / 23:00→01:00.
  function _esTramoNocheReal(e,s){
    if(e===null||s===null||typeof e==='undefined'||typeof s==='undefined')return false;
    return (s<e && e>=22*60 && e<24*60 && s>=5*60 && s<8*60);
  }
  function _turnoTieneNocheReal(e1,s1,e2,s2){
    return _esTramoNocheReal(e1,s1)||_esTramoNocheReal(e2,s2);
  }

  // Build list: coincidencias o toda la plantilla
  var coinciden=[];
  empleados.forEach(function(emp){
    // Today's shift
    var turno=emp.dias[day];
    var cambioDia=(typeof _getCambioCompartidoEmpleado==='function')?_getCambioCompartidoEmpleado(emp,target):null;
    var esMiFilaGrupo=!!(typeof _esFilaPropiaParaHL==='function'&&_esFilaPropiaParaHL(emp,target));
    var puedeVerHLDia=!!(!esMiFilaGrupo&&cambioDia&&typeof _cambioCompartidoEsHL==='function'&&_cambioCompartidoEsHL(cambioDia)&&typeof _usuarioPuedeVerHLCompartido==='function'&&_usuarioPuedeVerHLCompartido());
    var labelHLDia=puedeVerHLDia?_labelHLCompartido(cambioDia):'';
    turno=_turnoGrupoConCambioCompartido(emp,target,turno);
    // Si es Arturo y su calendario personal marca HL ese día, se ajusta su turno:
    // día completo → sin turno; parcial → se descuenta solo ese tramo.
    turno=_aplicarHLPersonalLocalAEmpleado(emp,target,turno);
    if(esMiFilaGrupo&&turno){turno=Object.assign({},turno,{hlVisible:false,hlLabel:'',etiquetaCambio:''});}
    if(_turnoGrupoOperativo(turno)){
      var grE1=toMinG(turno.e1),grS1=toMinG(turno.s1);
      var grE2=turno.e2?toMinG(turno.e2):null,grS2=turno.s2?toMinG(turno.s2):null;
      var solapa=turnosSeSuperponen(myE1,myS1,myE2,myS2,grE1,grS1,grE2,grS2);
      var mismoTurno=modoMismoTurno?(Math.abs(grE1-(myE1||0))<=30):true;
      // Fix overnight today: only working if nowMin >= e1
      var _t1ok=minutoEnTramo(nowMinReal,grE1,grS1);
      if(esDiaActual&&grE1!==null&&grS1!==null&&grS1<grE1)_t1ok=(nowMinReal>=grE1);
      var _t2ok=minutoEnTramo(nowMinReal,grE2,grS2);
      if(esDiaActual&&grE2!==null&&grS2!==null&&grS2<grE2)_t2ok=(nowMinReal>=grE2);
      var trabAhora=!modoEnTurno||(esDiaActual&&(_t1ok||_t2ok));
      var _esExcl=!!(turno&&(turno.noVieneInterrogacion||turno.disponibilidadNoConfirmada));
      if((modoToda||solapa)&&mismoTurno&&trabAhora&&(!_esExcl||window._showExcl)){
        var horario=turno.e1+'→'+turno.s1+(turno.e2&&turno.s2?' / '+turno.e2+'→'+turno.s2:'');
        if(puedeVerHLDia&&labelHLDia)horario+=' · '+labelHLDia;
        var enT1=minutoEnTramo(ahoraMin,grE1,grS1),enT2=minutoEnTramo(ahoraMin,grE2,grS2);
        // TODAY overnight: only active if already started (nowMin >= e1)
        // After-midnight portion handled by yesterday's data block
        if(esDiaActual&&grE1!==null&&grS1!==null&&grS1<grE1)enT1=(ahoraMin>=grE1);
        if(esDiaActual&&grE2!==null&&grS2!==null&&grS2<grE2)enT2=(ahoraMin>=grE2);
        var opAhora=esDiaActual&&(enT1||enT2)&&!turno.disponibilidadNoConfirmada&&!turno.noVieneInterrogacion;
        // Marca solo noches reales largas: 22/23 → 05/06/07 del día siguiente.
        var _nocheReal=_turnoTieneNocheReal(grE1,grS1,grE2,grS2);
        var _futOvn=_nocheReal&&nowMinReal<grE1;
        coinciden.push({nombre:emp.nombre,horario:horario,e1:grE1,s1:grS1,e2:grE2,s2:grS2,categoria:emp.categoria||'General',disponibilidadNoConfirmada:!!turno.disponibilidadNoConfirmada,noVieneInterrogacion:!!turno.noVieneInterrogacion,operativoAhora:opAhora,overnight:false,futuraNoche:_futOvn,nocheReal:_nocheReal,nocheDiaFin:false,origenDia:'actual',hlVisible:puedeVerHLDia,hlLabel:labelHLDia});
      }
    }else if(puedeVerHLDia&&modoToda&&!modoEnTurno&&!modoMismoTurno){
      coinciden.push({nombre:emp.nombre,horario:labelHLDia||'HL',e1:1440,s1:1440,e2:null,s2:null,categoria:emp.categoria||'General',disponibilidadNoConfirmada:false,noVieneInterrogacion:false,operativoAhora:false,overnight:false,futuraNoche:false,nocheReal:false,nocheDiaFin:false,origenDia:'actual',hlVisible:true,hlLabel:labelHLDia||'HL'});
    }
    // Turno de noche real empezado el día anterior y terminado en el día consultado.
    // Debe verse también en el día de salida, siempre marcado como noche.
    var fechaAyer=new Date(target.getFullYear(),target.getMonth(),target.getDate()-1);
    var monthKeyAyer=_GRUPO_MONTHS[fechaAyer.getMonth()];
    var dayAyer=fechaAyer.getDate();
    var diasAyer=(emp.meses&&emp.meses[monthKeyAyer])||emp.dias||{};
    var turnoAyer=diasAyer[dayAyer];
    turnoAyer=_turnoGrupoConCambioCompartido(emp,fechaAyer,turnoAyer);
    if(_turnoGrupoOperativo(turnoAyer)){
      var yE1=toMinG(turnoAyer.e1),yS1=toMinG(turnoAyer.s1);
      var yE2=turnoAyer.e2?toMinG(turnoAyer.e2):null,yS2=turnoAyer.s2?toMinG(turnoAyer.s2):null;
      // Fin del/los tramo(s) que de verdad cruzan medianoche (s<e). Cualquier
      // turno que cruce cuenta aquí, no solo los de "noche real" (22-24h →
      // 05-08h) — eso solo se usa más abajo para decidir el ESTILO (🌙/color).
      var _finCruce1=(yE1!==null&&yS1!==null&&yS1<yE1)?yS1:null;
      var _finCruce2=(yE2!==null&&yS2!==null&&yS2<yE2)?yS2:null;
      var _finCruceAyer=(_finCruce1===null)?_finCruce2:(_finCruce2===null?_finCruce1:Math.max(_finCruce1,_finCruce2));
      if(_finCruceAyer!==null){
        var _nocheRealAyer=_turnoTieneNocheReal(yE1,yS1,yE2,yS2); // solo para el estilo
        var _trabOvn=true;
        if(modoEnTurno){
          var dentro1=_finCruce1!==null&&minutoEnTramo(nowMinReal,0,_finCruce1);
          var dentro2=_finCruce2!==null&&minutoEnTramo(nowMinReal,0,_finCruce2);
          _trabOvn=!!(dentro1||dentro2);
        }
        if(_trabOvn&&(modoToda||turnosSeSuperponen(myE1,myS1,myE2,myS2,0,_finCruceAyer+1,null,null))){
          var alreadyIn=coinciden.some(function(c){return c.nombre===emp.nombre&&c.nocheDiaFin;});
          if(!alreadyIn){
            var hAyer='00:00→'+_tlFmtMin(_finCruceAyer);
            coinciden.push({nombre:emp.nombre,horario:hAyer,e1:0,s1:_finCruceAyer,e2:null,s2:null,categoria:emp.categoria||'General',disponibilidadNoConfirmada:false,noVieneInterrogacion:false,operativoAhora:(esDiaActual&&nowMinReal<_finCruceAyer),overnight:true,futuraNoche:false,nocheReal:_nocheRealAyer,nocheDiaFin:true,origenDia:'ayer'});
          }
        }
      }
    }
  });

  coinciden=_dedupeCompanerosDia(coinciden);

  if(!coinciden.length){
    panel.innerHTML=navHtml+'<div class="grupo-empty">'+(modoEnTurno?'No hay nadie en turno ahora':modoToda?'No hay nadie con turno ese día':'No coincides con nadie del grupo ese día')+'</div>';
    panel.classList.add('open');return;
  }

  // Sort by start time
  var _nowMin=(function(){var n=new Date();return n.getHours()*60+n.getMinutes();})();
  if(window._sortBySalida){
    function nextExit(c){
      var e1=c.e1,s1=c.s1,e2=c.e2||null,s2=c.s2||null;
      // Overnight T1: s1 is next day (e.g. 20:00→01:30, s1=90 < e1=1200)
      var overnight1=(e1!==null&&s1!==null&&s1<e1);
      var effS1=overnight1?s1+1440:s1;
      if(effS1!==null&&effS1>_nowMin)return effS1;
      // Overnight T2
      var overnight2=(e2!==null&&s2!==null&&s2<e2);
      var effS2=s2!==null?(overnight2?s2+1440:s2):null;
      if(effS2!==null&&effS2>_nowMin)return effS2;
      return null; // truly already left
    }
    var activos=coinciden.filter(function(c){return nextExit(c)!==null;});
    var yaSalieron=coinciden.filter(function(c){return nextExit(c)===null;});
    activos.sort(function(a,b){return nextExit(a)-nextExit(b);});
    yaSalieron.sort(function(a,b){
      var sa=a.s2||a.s1||0,sb=b.s2||b.s1||0;return sb-sa; // most recent exit first
    });
    coinciden=activos; // activos first in main array
    window._yaSalieron=yaSalieron;
  } else {
    coinciden.sort(function(a,b){return a.e1-b.e1;});
    window._yaSalieron=[];
  }

  var myHorario=(myDay&&myDay.e1)?(myDay.e1+'→'+myDay.s1+(myDay.e2?' / '+myDay.e2+'→'+myDay.s2:'')):'—';
  var html='<div class="grupo-header-sticky">'+navHtml;
  html+='<div class="grupo-title">👥 '+ctaCompScopeLabel()+' · '+coinciden.length+'</div>';
  if(myDay&&myDay.e1){
    html+='<div class="grupo-item" style="opacity:.6"><div class="grupo-solapamiento" style="background:var(--gold)"></div><div class="grupo-nombre" style="color:var(--gold);font-size:12px">Tú</div><div class="grupo-horario" style="color:var(--gold)">'+myHorario+'</div></div>';
  } else {
    html+='<div class="grupo-item" style="opacity:.6"><div class="grupo-solapamiento" style="background:var(--gray)"></div><div class="grupo-nombre" style="color:var(--gray);font-size:12px">Tú · Libre</div><div class="grupo-horario" style="color:var(--gray)">—</div></div>';
  }
  html+='</div>';

  function renderGrupoPersona(c, extraStyle){
    // Distintivo de noche:
    // - La persona se muestra tanto el día que empieza como el día que termina.
    // - El distintivo 🌙 solo se marca cuando el turno se está reflejando en el día que termina de madrugada.
    //   Así evitamos duplicados confusos tipo misma persona marcada dos veces el mismo día.
    var _esNocheMadrugada=!!c.nocheDiaFin;
    var _dot=c.hlVisible?'#c084fc':(_esNocheMadrugada?'#fb923c':'#60a5fa');
    var _nameExtra=_esNocheMadrugada?' 🌙':'';
    if(c.hlVisible)_nameExtra+=' <span class="grupo-hl-chip">'+escH(c.hlLabel||'HL')+'</span>';
    var _nameColor=c.hlVisible?'color:#c084fc;':(_esNocheMadrugada?'color:#fb923c;':'');
    var _nightStyle='';
    if(_esNocheMadrugada&&!c.operativoAhora){
      _nightStyle='background:rgba(251,146,60,.10);border:1px solid rgba(251,146,60,.35);border-radius:10px;padding:8px 10px;margin:4px 0;';
    }
    var _finalStyle=(extraStyle||'')+_nightStyle;
    var _hor=buildHorarioHtml(c);
    return '<div class="grupo-item'+(c.operativoAhora?' grupo-item-operativo':'')+(c.hlVisible?' grupo-hl-visible':'')+'" '+(_finalStyle?'style="'+_finalStyle+'"':'')+(c.futuraNoche?' data-futura-noche="1"':'')+'>'+ 
      '<div class="grupo-solapamiento" style="background:'+_dot+'"></div>'+
      '<div class="grupo-nombre'+((c.noVieneInterrogacion||c.disponibilidadNoConfirmada)?' grupo-no-viene':'')+'" style="'+_nameColor+'">'+c.nombre+_nameExtra+(c.disponibilidadNoConfirmada?'<span class="grupo-exclamacion grupo-clickable" onclick="showDisponibilidadCartel()">  !</span>':'')+'</div>'+ 
      '<div class="grupo-horario" style="'+_nameColor+'">'+_hor+'</div></div>';
  }

  if(window._sortBySalida){
    // When sorting by exit time, FD/FDS must be mixed with everyone else and ordered only by exit time.
    coinciden.forEach(function(c){ html+=renderGrupoPersona(c,''); });
  } else {
    // Normal view: group by category and keep FD/FDS separated at the end.
    var cats={};
    coinciden.forEach(function(c){
      var cat=normalizaCategoriaGrupo(c.categoria||'General');
      if(!cats[cat])cats[cat]=[];
      cats[cat].push(c);
    });
    var catKeys=Object.keys(cats).sort(function(a,b){
      var afd=normalizaCategoriaGrupo(a)==='FD';
      var bfd=normalizaCategoriaGrupo(b)==='FD';
      if(afd&&!bfd)return 1;
      if(!afd&&bfd)return -1;
      return a.localeCompare(b,'es');
    });
    catKeys.forEach(function(cat){
      if(cat==='FD'){
        html+='<div style="font-size:9px;letter-spacing:.8px;text-transform:uppercase;padding:7px 0 3px;border-top:2px dashed rgba(255,255,255,.1);margin-top:6px;display:flex;align-items:center;gap:6px"><span style="background:rgba(251,191,36,.15);border:1px solid rgba(251,191,36,.3);border-radius:6px;color:#fbbf24;font-size:8px;font-weight:700;padding:1px 6px">FD</span><span style="color:var(--gray)">Fijos Discontinuos</span></div>';
      } else if(cat!=='_all'){
        html+='<div style="font-size:9px;color:var(--gray);letter-spacing:.6px;text-transform:uppercase;padding:6px 0 2px;border-top:1px solid rgba(255,255,255,.05);margin-top:2px">'+cat+'</div>';
      }
      cats[cat].forEach(function(c){ html+=renderGrupoPersona(c,''); });
    });
  }
  // Add "Ya salieron" section if any
  if(window._sortBySalida&&window._yaSalieron&&window._yaSalieron.length>0){
    html+='<div style="font-size:9px;color:var(--gray);letter-spacing:.6px;text-transform:uppercase;padding:8px 0 4px;border-top:1px solid rgba(255,255,255,.08);margin-top:4px;opacity:.7">✓ Ya salieron · '+window._yaSalieron.length+'</div>';
    window._yaSalieron.forEach(function(c){
      var _dot=c.overnight?'#fb923c':'#8a93a8';
      var _hor=buildHorarioHtml(c);
      html+='<div class="grupo-item" style="opacity:.45">'+
        '<div class="grupo-solapamiento" style="background:'+_dot+'"></div>'+
        '<div class="grupo-nombre">'+c.nombre+'</div>'+
        '<div class="grupo-horario">'+_hor+'</div></div>';
    });
  }
  panel.innerHTML=html+'<div style="height:16px"></div>';
  panel.classList.add('open');
  setTimeout(checkExitBlinks,100);
};
window._buildCompanerosTimelineData = function _buildCompanerosTimelineData(offsetDias){
  var modoToda=!!window._grupoMostrarTodaPlantilla;
  var modoMismoTurno=!!_mismoTurnoMode;
  var modoEnTurno=!!_enTurnoMode;
  var ahoraReal=new Date();
  var nowMinReal=ahoraReal.getHours()*60+ahoraReal.getMinutes();

  var now=new Date();
  var target=new Date(now.getTime());
  target.setDate(target.getDate()+offsetDias);
  var monthKey=_GRUPO_MONTHS[target.getMonth()];
  var day=target.getDate();

  var nominaMapHoy=null;
  try{if(typeof _ctaPdfMapParaDia==='function')nominaMapHoy=_ctaPdfMapParaDia(target);}catch(e){}
  if(nominaMapHoy===null){nominaMapHoy={};try{nominaMapHoy=JSON.parse(CTAStorage.getItem(_GRUPO_KEY+'_map')||'{}')}catch(e){}}
  var empleados=[];
  for(var _nk in nominaMapHoy){
    if(nominaMapHoy.hasOwnProperty(_nk)){
      var _emp=nominaMapHoy[_nk];
      var _dias=(_emp.meses&&_emp.meses[monthKey])||null;
      if(_dias)empleados.push({nomina:_emp.nomina,nombre:_emp.nombre,categoria:_emp.categoria,dias:_dias,meses:_emp.meses||{},_pdf:_emp._pdf,nombreOficial:_emp.nombreOficial,_pdfAlias:_emp._pdfAlias,_pdfUniqueDisplay:_emp._pdfUniqueDisplay});
    }
  }
  var fechaISOGrupo=_fechaISOPlantilla(target);
  empleados=empleados.filter(function(emp){
    return ctaCompSectorCoincide(emp)&&!_estaExcluidoPlantilla(emp.nombre||emp.nomina,fechaISOGrupo);
  });

  if(!empleados.length) return {error:'no-excel'};

  var myData={};
  try{myData=JSON.parse(CTAStorage.getItem('cta_ed_'+target.getFullYear())||'{}')}catch(e){}
  var myDay=(myData[monthKey]||{})[day];
  // Si mi propio calendario tiene HL parcial, en vista por horas se usa solo el tramo real de trabajo.
  // No debe aparecer el tramo HL ni en la fila TÚ ni como fila propia dentro de la plantilla.
  var _miDiaLocalHLTimeline=(typeof _miCalendarioDiaLocal==='function')?_miCalendarioDiaLocal(target):null;
  var _myDayTimelineAjustado=(typeof _ajustarTurnoConHLPersonal==='function')?_ajustarTurnoConHLPersonal(myDay,_miDiaLocalHLTimeline):myDay;
  if(_myDayTimelineAjustado!==undefined)myDay=_myDayTimelineAjustado;
  var myE1=myDay&&myDay.e1?toMinG(myDay.e1):null;
  var myS1=myDay&&myDay.s1?toMinG(myDay.s1):null;
  var myE2=myDay&&myDay.e2?toMinG(myDay.e2):null;
  var myS2=myDay&&myDay.s2?toMinG(myDay.s2):null;
  if((!myDay||!myDay.e1)&&!modoToda) return {error:'no-turno'};

  var ahoraMin=now.getHours()*60+now.getMinutes();
  var esDiaActual=offsetDias===0;

  function _esTramoNocheReal(e,s){
    if(e===null||s===null||typeof e==='undefined'||typeof s==='undefined')return false;
    return (s<e && e>=22*60 && e<24*60 && s>=5*60 && s<8*60);
  }
  function _turnoTieneNocheReal(e1,s1,e2,s2){
    return _esTramoNocheReal(e1,s1)||_esTramoNocheReal(e2,s2);
  }

  var coinciden=[];
  empleados.forEach(function(emp){
    var turno=emp.dias[day];
    var cambioDia=(typeof _getCambioCompartidoEmpleado==='function')?_getCambioCompartidoEmpleado(emp,target):null;
    var esMiFilaGrupo=!!(typeof _esFilaPropiaParaHL==='function'&&_esFilaPropiaParaHL(emp,target));
    var puedeVerHLDia=!!(!esMiFilaGrupo&&cambioDia&&typeof _cambioCompartidoEsHL==='function'&&_cambioCompartidoEsHL(cambioDia)&&typeof _usuarioPuedeVerHLCompartido==='function'&&_usuarioPuedeVerHLCompartido());
    var labelHLDia=puedeVerHLDia?_labelHLCompartido(cambioDia):'';
    turno=_turnoGrupoConCambioCompartido(emp,target,turno);
    turno=_aplicarHLPersonalLocalAEmpleado(emp,target,turno);
    if(esMiFilaGrupo&&turno){turno=Object.assign({},turno,{hlVisible:false,hlLabel:'',etiquetaCambio:''});}
    if(_turnoGrupoOperativo(turno)){
      var grE1=toMinG(turno.e1),grS1=toMinG(turno.s1);
      var grE2=turno.e2?toMinG(turno.e2):null,grS2=turno.s2?toMinG(turno.s2):null;
      var solapa=turnosSeSuperponen(myE1,myS1,myE2,myS2,grE1,grS1,grE2,grS2);
      var mismoTurno=modoMismoTurno?(Math.abs(grE1-(myE1||0))<=30):true;
      var _t1ok=minutoEnTramo(nowMinReal,grE1,grS1);
      if(esDiaActual&&grE1!==null&&grS1!==null&&grS1<grE1)_t1ok=(nowMinReal>=grE1);
      var _t2ok=minutoEnTramo(nowMinReal,grE2,grS2);
      if(esDiaActual&&grE2!==null&&grS2!==null&&grS2<grE2)_t2ok=(nowMinReal>=grE2);
      var trabAhora=!modoEnTurno||(esDiaActual&&(_t1ok||_t2ok));
      var _esExcl=!!(turno&&(turno.noVieneInterrogacion||turno.disponibilidadNoConfirmada));
      if((modoToda||solapa)&&mismoTurno&&trabAhora&&(!_esExcl||window._showExcl)){
        var horario=turno.e1+'→'+turno.s1+(turno.e2&&turno.s2?' / '+turno.e2+'→'+turno.s2:'');
        if(puedeVerHLDia&&labelHLDia)horario+=' · '+labelHLDia;
        var enT1=minutoEnTramo(ahoraMin,grE1,grS1),enT2=minutoEnTramo(ahoraMin,grE2,grS2);
        if(esDiaActual&&grE1!==null&&grS1!==null&&grS1<grE1)enT1=(ahoraMin>=grE1);
        if(esDiaActual&&grE2!==null&&grS2!==null&&grS2<grE2)enT2=(ahoraMin>=grE2);
        var opAhora=esDiaActual&&(enT1||enT2)&&!turno.disponibilidadNoConfirmada&&!turno.noVieneInterrogacion;
        var _nocheReal=_turnoTieneNocheReal(grE1,grS1,grE2,grS2);
        var _futOvn=_nocheReal&&nowMinReal<grE1;
        coinciden.push({nombre:emp.nombre,horario:horario,e1:grE1,s1:grS1,e2:grE2,s2:grS2,categoria:emp.categoria||'General',disponibilidadNoConfirmada:!!turno.disponibilidadNoConfirmada,noVieneInterrogacion:!!turno.noVieneInterrogacion,operativoAhora:opAhora,overnight:false,futuraNoche:_futOvn,nocheReal:_nocheReal,nocheDiaFin:false,origenDia:'actual',hlVisible:puedeVerHLDia,hlLabel:labelHLDia});
      }
    }else if(puedeVerHLDia&&modoToda&&!modoEnTurno&&!modoMismoTurno){
      coinciden.push({nombre:emp.nombre,horario:labelHLDia||'HL',e1:null,s1:null,e2:null,s2:null,categoria:emp.categoria||'General',disponibilidadNoConfirmada:false,noVieneInterrogacion:false,operativoAhora:false,overnight:false,futuraNoche:false,nocheReal:false,nocheDiaFin:false,origenDia:'actual',hlVisible:true,hlLabel:labelHLDia||'HL'});
    }
    var fechaAyer=new Date(target.getFullYear(),target.getMonth(),target.getDate()-1);
    var monthKeyAyer=_GRUPO_MONTHS[fechaAyer.getMonth()];
    var dayAyer=fechaAyer.getDate();
    var diasAyer=(emp.meses&&emp.meses[monthKeyAyer])||emp.dias||{};
    var turnoAyer=diasAyer[dayAyer];
    turnoAyer=_turnoGrupoConCambioCompartido(emp,fechaAyer,turnoAyer);
    if(_turnoGrupoOperativo(turnoAyer)){
      var yE1=toMinG(turnoAyer.e1),yS1=toMinG(turnoAyer.s1);
      var yE2=turnoAyer.e2?toMinG(turnoAyer.e2):null,yS2=turnoAyer.s2?toMinG(turnoAyer.s2):null;
      // Fin del/los tramo(s) que de verdad cruzan medianoche (s<e). Cualquier
      // turno que cruce cuenta aquí, no solo los de "noche real" (22-24h →
      // 05-08h) — eso solo se usa más abajo para decidir el ESTILO (🌙/color).
      var _finCruce1=(yE1!==null&&yS1!==null&&yS1<yE1)?yS1:null;
      var _finCruce2=(yE2!==null&&yS2!==null&&yS2<yE2)?yS2:null;
      var _finCruceAyer=(_finCruce1===null)?_finCruce2:(_finCruce2===null?_finCruce1:Math.max(_finCruce1,_finCruce2));
      if(_finCruceAyer!==null){
        var _nocheRealAyer=_turnoTieneNocheReal(yE1,yS1,yE2,yS2); // solo para el estilo
        var _trabOvn=true;
        if(modoEnTurno){
          var dentro1=_finCruce1!==null&&minutoEnTramo(nowMinReal,0,_finCruce1);
          var dentro2=_finCruce2!==null&&minutoEnTramo(nowMinReal,0,_finCruce2);
          _trabOvn=!!(dentro1||dentro2);
        }
        if(_trabOvn&&(modoToda||turnosSeSuperponen(myE1,myS1,myE2,myS2,0,_finCruceAyer+1,null,null))){
          var alreadyIn=coinciden.some(function(c){return c.nombre===emp.nombre&&c.nocheDiaFin;});
          if(!alreadyIn){
            var hAyer='00:00→'+_tlFmtMin(_finCruceAyer);
            coinciden.push({nombre:emp.nombre,horario:hAyer,e1:0,s1:_finCruceAyer,e2:null,s2:null,categoria:emp.categoria||'General',disponibilidadNoConfirmada:false,noVieneInterrogacion:false,operativoAhora:(esDiaActual&&nowMinReal<_finCruceAyer),overnight:true,futuraNoche:false,nocheReal:_nocheRealAyer,nocheDiaFin:true,origenDia:'ayer'});
          }
        }
      }
    }
  });

  coinciden=_dedupeCompanerosDia(coinciden);

  if(!coinciden.length) return {error:'no-match',modoToda:modoToda};

  return {error:null,modoToda:modoToda,esDiaActual:esDiaActual,myDay:myDay,coinciden:coinciden};
};
window.renderCompanerosTimeline = function renderCompanerosTimeline(offsetDias,toggleIfOpen){
  ctaUpdateCompSector();
  var wrap=document.getElementById('grupo-timeline');
  var listPanel=document.getElementById('grupo-panel');
  if(listPanel)listPanel.classList.remove('open');
  if(toggleIfOpen&&wrap.classList.contains('open')){wrap.classList.remove('open');return;}

  // Clave del fix: si el panel YA estaba realmente visible justo antes de
  // este render (refresco de fondo mientras lo tienes abierto), mantenemos
  // el scroll donde estuviera. Si NO estaba visible (se acaba de abrir,
  // venías de la vista lista, o estaba cerrado), siempre centramos en
  // "ahora" — antes se comprobaba solo si el elemento existía en el DOM,
  // pero como queda ahí oculto tras cerrar (solo se le quita la clase
  // 'open'), recuperaba un scroll antiguo en vez de recentrar. Por eso a
  // veces no se abría donde tocaba.
  var _yaEstabaVisible=wrap.classList.contains('open');
  var _scPrevio=document.getElementById('grupo-tl-scroll');
  var _scrollLeftPrevio=(_yaEstabaVisible&&_scPrevio)?_scPrevio.scrollLeft:null;
  var _scrollTopPrevio=_yaEstabaVisible?wrap.scrollTop:null;

  var navHtml='<div class="grupo-nav"><button class="grupo-nav-btn" onclick="moverCompanerosDia(-1)">← Día anterior</button><div class="grupo-nav-date">'+formateaFechaGrupo(new Date(),offsetDias)+'</div><button class="grupo-nav-btn" onclick="moverCompanerosDia(1)">Día siguiente →</button></div>';

  var data=_buildCompanerosTimelineData(offsetDias);
  if(data.error==='no-excel'){wrap.innerHTML=navHtml+'<div class="grupo-empty">'+(typeof _ctaPdfEmptyMessage==='function'?escH(_ctaPdfEmptyMessage()):'📋 Importa el Excel del grupo primero')+'</div>';wrap.classList.add('open');return;}
  if(data.error==='no-turno'){wrap.innerHTML=navHtml+'<div class="grupo-empty">📅 No tienes turno ese día</div>';wrap.classList.add('open');return;}
  if(data.error==='no-match'){wrap.innerHTML=navHtml+'<div class="grupo-empty">'+(_enTurnoMode?'No hay nadie en turno ahora':data.modoToda?'No hay nadie con turno ese día':'No coincides con nadie del grupo ese día')+'</div>';wrap.classList.add('open');return;}

  var coinciden=data.coinciden.slice().sort(function(a,b){return (a.e1||0)-(b.e1||0);});
  var esDiaActual=data.esDiaActual;
  var nowMin=(function(){var n=new Date();return n.getHours()*60+n.getMinutes();})();
  var CELL=32,GRID_W=CELL*48;
  var nameColW=(function(){
    var nombres=['Llegadas · '+(liveProfile==='pax'?'PAX':'Rampa'),'Tú'].concat(coinciden.map(function(c){return c.nombre||'';}));
    var max=0;
    try{
      var canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
      ctx.font='600 11px Outfit, sans-serif';
      nombres.forEach(function(n){max=Math.max(max,ctx.measureText(String(n||'')).width);});
    }catch(e){
      nombres.forEach(function(n){max=Math.max(max,String(n||'').length*7);});
    }
    return Math.max(96,Math.min(280,Math.ceil(max)+24));
  })();

  var headerHtml='';
  for(var h=0;h<24;h++){headerHtml+='<div class="grupo-tl-hr">'+(h<10?'0':'')+h+'</div>';}

  // Carril de llegadas — datos reales para HOY, y para MAÑANA en cuanto el
  // backend de Railway empiece a incluir esos vuelos con esManana=true
  // (no hay ninguna hora fija comprobada aquí, sea cuando sea aparecerán).
  // De madrugada se añaden también las salidas "sin llegada" (avión que
  // durmió en ALC) en rojo — ver _tlSalidasTempranasDelDia.
  // TODO este bloque va en try/catch: si algo aquí falla, el resto del
  // panel (nombres, filas, navegación, el propio botón de abrir/cerrar
  // Llegadas) tiene que seguir funcionando igual.
  var llegadasConPista=[];
  var vuelosLabelHtml='';
  var vuelosRowHtml='';
  try{
    if(offsetDias===0||offsetDias===1){
      // Carga real desde aquí: no hace falta abrir antes "Vuelos en directo".
      // Mientras llega la respuesta, se pinta inmediatamente la memoria local del día.
      _tlCargarPerfil();
      var combinado=_tlLlegadasDelDia(offsetDias).concat(_tlSalidasTempranasDelDia(offsetDias));
      llegadasConPista=_tlAsignarPistasVuelos(combinado);
      if(offsetDias===1&&typeof _tlAsegurarDatosManana==='function'){
        _tlAsegurarDatosManana();
      }
    }
    window._tlLlegadasConPistaActual=llegadasConPista;
    if(window._tlMostrarLlegadas){
      llegadasConPista.forEach(function(v){
        var esSalida=v.tipo==='salida';
        var activo=esDiaActual&&nowMin>=v.start&&nowMin<v.end;
        var pasado=esDiaActual&&nowMin>=v.end;
        var durVisible=(v.end-v.start);
        var cls='grupo-tl-vuelo-bar'+(esSalida?' es-salida':'')+(v.recortado?' is-recortado':'')+(v.recortado&&durVisible<MIN_MINUTOS_CODIGO_DENTRO_TL?' is-corto':'')+(activo?' is-now':'')+(pasado?' is-past':'');
        var leftPct=(v.start/1440*100),widthPct=((v.end-v.start)/1440*100);
        var top=(v.pista*PISTA_LLEGADA_H+2);
        vuelosRowHtml+='<div class="'+cls+'" style="left:'+leftPct+'%;width:'+widthPct+'%;top:'+top+'px;height:'+(PISTA_LLEGADA_H-4)+'px" title="'+((esSalida?'Salida ':'Llegada ')+v.numero+' · '+v.cod+' · '+_tlFmtMin(v.start)+'–'+_tlFmtMin(v.end===1440?0:v.end)+(v.recortado?' · viene de ayer':''))+'" onclick="mostrarToastVuelo(event,\''+v.numero+'\',\''+v.cod+'\','+v.start+','+v.end+',\''+v.tipo+'\')"><span class="lbl">'+v.cod+'</span></div>';
      });
      // descansos (huecos largos entre vuelos / bloques solapados) — en dorado, dentro de la propia fila.
      // El hueco que contiene "ahora" se pinta aparte (_tlGapEnVivo), sin umbral mínimo.
      var gapVivo=esDiaActual?_tlGapEnVivo(llegadasConPista,nowMin):null;
      if(gapVivo&&(gapVivo.end-gapVivo.start)<UMBRAL_DESCANSO_MIN)gapVivo=null; // mismo umbral que entre vuelos: si quedan menos de 29min, no se muestra
      _tlCalcularDescansos(llegadasConPista,UMBRAL_DESCANSO_MIN).forEach(function(d){
        if(gapVivo&&d.end===gapVivo.end)return; // ese es el que pintamos "en vivo"
        vuelosRowHtml+='<div class="descanso-seg" style="left:'+(d.start/1440*100)+'%;width:'+((d.end-d.start)/1440*100)+'%"><div class="descanso-linea"></div><span class="descanso-flecha izq">‹</span><span class="descanso-flecha der">›</span><span class="descanso-lbl">'+_tlFmtDur(d.dur)+'</span></div>';
      });
      if(gapVivo){
        // sin umbral: aunque queden 5 minutos, se muestra — es justo lo que se quiere ver en directo
        var dLeftPct=(gapVivo.start/1440*100),dWidthPct=((gapVivo.end-gapVivo.start)/1440*100);
        vuelosRowHtml+='<div class="descanso-seg es-vivo" style="left:'+dLeftPct+'%;width:'+dWidthPct+'%"><div class="descanso-linea"></div><span class="descanso-flecha izq">‹</span><span class="descanso-flecha der">›</span><span class="descanso-lbl">'+_tlFmtDur(gapVivo.end-gapVivo.start)+' restantes</span></div>';
      }
    }
  }catch(_eVuelos){
    console.error('Error pintando el carril de llegadas (no debería bloquear el resto):',_eVuelos);
  }
  var altoVuelos=_tlAltoCarrilVuelos(llegadasConPista);
  vuelosLabelHtml='<div class="grupo-tl-vuelos-label'+(window._tlMostrarLlegadas?'':' collapsed')+'" id="grupoTlVuelosLabel" style="height:'+altoVuelos+'px" onclick="toggleLlegadasTimeline()"><span class="chev">▾</span> ✈️ Llegadas · '+(liveProfile==='pax'?'PAX':'Rampa')+'</div>';
  vuelosRowHtml='<div class="grupo-tl-vuelos-row" id="grupoTlVuelosRow" style="width:'+GRID_W+'px;height:'+altoVuelos+'px">'+vuelosRowHtml+'</div>';

  var headNamesHtml='<div class="grupo-tl-spacer"></div>'+vuelosLabelHtml;
  var namesHtml='';
  var rowsHtml='';
  if(data.myDay&&data.myDay.e1){
    var myE1=toMinG(data.myDay.e1),myS1=toMinG(data.myDay.s1);
    var myE2=data.myDay.e2?toMinG(data.myDay.e2):null,myS2=data.myDay.s2?toMinG(data.myDay.s2):null;
    var segsYo=_tlSegmentos({e1:myE1,s1:myS1,e2:myE2,s2:myS2,nocheDiaFin:false});
    var miHorario=data.myDay.e1+'→'+data.myDay.s1+(data.myDay.e2&&data.myDay.s2?' / '+data.myDay.e2+'→'+data.myDay.s2:'');
    namesHtml+='<div class="grupo-tl-name" style="color:var(--gold)"><span class="nm">Tú</span><span class="sch">'+miHorario+'</span></div>';
    rowsHtml+=_tlFilaHtml(segsYo,'is-you',false,nowMin); // siempre en dorado, sin resaltado "activo"
  } else {
    namesHtml+='<div class="grupo-tl-name" style="color:var(--gray)"><span class="nm">Tú</span><span class="sch">Libre</span></div>';
    rowsHtml+='<div class="grupo-tl-row"></div>';
  }

  // Misma agrupación por categoría que ya usa la vista lista (Agentes Jefe,
  // Supervisores, Operarios... alfabético, con FD siempre al final), con un
  // separador visual entre grupos. Dentro de cada categoría, se mantiene el
  // orden por hora de entrada de siempre.
  var catGroups={};
  coinciden.forEach(function(c){
    var cat=normalizaCategoriaGrupo(c.categoria||'General');
    if(!catGroups[cat])catGroups[cat]=[];
    catGroups[cat].push(c);
  });
  var catKeysOrdenadas=Object.keys(catGroups).sort(function(a,b){
    var afd=a==='FD',bfd=b==='FD';
    if(afd&&!bfd)return 1;
    if(!afd&&bfd)return -1;
    return a.localeCompare(b,'es');
  });
  catKeysOrdenadas.forEach(function(cat){
    var esFD=cat==='FD';
    namesHtml+='<div class="grupo-tl-cat-sep'+(esFD?' is-fd':'')+'">'+(esFD?'🟡 Fijos Discontinuos':cat)+'</div>';
    rowsHtml+='<div class="grupo-tl-cat-sep-row"></div>';
    catGroups[cat].slice().sort(function(a,b){return (a.e1||0)-(b.e1||0);}).forEach(function(c){
      var segs=_tlSegmentos(c);
      var activaFila=esDiaActual&&segs.some(function(seg){return _tlEstadoSegmento(seg,nowMin,true)==='active';});
      namesHtml+='<div class="grupo-tl-name'+(activaFila?' is-active':'')+(c.hlVisible?' is-hl':'')+'"><span class="nm">'+c.nombre+(c.nocheReal?' 🌙':'')+(c.hlVisible?' 🤝':'')+'</span><span class="sch">'+c.horario+'</span></div>';
      rowsHtml+=_tlFilaHtml(segs,c.nocheReal?'is-night':'',esDiaActual,nowMin);
    });
  });

  var nowOverlayHtml='';
  if(esDiaActual){
    var leftPx=Math.round((nowMin/1440)*GRID_W);
    nowOverlayHtml='<div class="grupo-tl-now-overlay" id="grupoTlNowOverlay" style="left:'+(nameColW+leftPx)+'px"><div class="grupo-tl-now" id="grupoTlNowLine"></div><div class="grupo-tl-now-dot" id="grupoTlNowDot"></div><div class="grupo-tl-now-lbl" id="grupoTlNowLbl">'+_tlFmtMin(nowMin)+'</div></div>';
  }

  var html=navHtml
    +'<div class="grupo-title">👥 '+ctaCompScopeLabel()+' · '+coinciden.length+'</div>'
    +'<div class="grupo-tl-hint">👉 Desliza para ver las 24h'+(esDiaActual?' · línea roja = ahora':'')+'</div>'
    +'<div class="grupo-tl-body" style="--tl-name-w:'+nameColW+'px">'
      +'<div class="grupo-tl-sticky-head">'
        +'<div class="grupo-tl-head-left">'+headNamesHtml+'</div>'
        +'<div class="grupo-tl-head-scroll" id="grupo-tl-head-scroll">'
          +'<div class="grupo-tl-grid" style="width:'+GRID_W+'px">'
          +'<div class="grupo-tl-header" style="width:'+GRID_W+'px">'+headerHtml+'</div>'
          +vuelosRowHtml
          +'</div>'
        +'</div>'
      +'</div>'
      +'<div class="grupo-tl-rows-wrap">'
        +'<div class="grupo-tl-names">'+namesHtml+'</div>'
        +'<div class="grupo-tl-scroll" id="grupo-tl-scroll">'
          +'<div class="grupo-tl-grid" style="width:'+GRID_W+'px">'
            +'<div style="width:'+GRID_W+'px">'+rowsHtml+'</div>'
          +'</div>'
        +'</div>'
      +'</div>'
      +nowOverlayHtml
    +'</div>';

  wrap.innerHTML=html+'<div style="height:16px"></div>';
  wrap.classList.add('open');
  if(_scrollTopPrevio!==null)wrap.scrollTop=_scrollTopPrevio;

  function _tlAfterRender(){
    var sc=document.getElementById('grupo-tl-scroll');
    var headSc=document.getElementById('grupo-tl-head-scroll');
    if(!sc)return;
    if(_scrollLeftPrevio!==null){
      sc.scrollLeft=_scrollLeftPrevio; // ya estaba VISIBLE de verdad: no recentramos, solo se actualizan los datos
    } else {
      var targetMin=esDiaActual?nowMin:360;
      sc.scrollLeft=Math.max(0,(targetMin/1440)*GRID_W-sc.clientWidth/2);
    }
    if(headSc)headSc.scrollLeft=sc.scrollLeft;
    if(headSc){
      var syncing=false;
      sc.addEventListener('scroll',function(){
        if(syncing)return;
        syncing=true;
        headSc.scrollLeft=sc.scrollLeft;
        _tlActualizarLineaAhora();
        syncing=false;
      });
      headSc.addEventListener('scroll',function(){
        if(syncing)return;
        syncing=true;
        sc.scrollLeft=headSc.scrollLeft;
        _tlActualizarLineaAhora();
        syncing=false;
      });
    }
    sc.addEventListener('scroll',actualizarAlturaVuelosCompaneros);
    wrap.onscroll=_tlActualizarLineaAhora;
    actualizarAlturaVuelosCompaneros();
    _tlActualizarLineaAhora();
    if(_scrollTopPrevio!==null)wrap.scrollTop=_scrollTopPrevio;
  }
  _tlAfterRender();
  requestAnimationFrame(function(){actualizarAlturaVuelosCompaneros();_tlActualizarLineaAhora();if(_scrollTopPrevio!==null)wrap.scrollTop=_scrollTopPrevio;});
};
window.refrescarCompanerosPanel = function refrescarCompanerosPanel(offsetDias,toggleIfOpen){
  if(window._grupoVistaHoras)renderCompanerosTimeline(offsetDias,toggleIfOpen);
  else renderCompanerosDia(offsetDias,toggleIfOpen);
  if(typeof _ctaPdfSyncForOffset==='function')_ctaPdfSyncForOffset(offsetDias,false);
};
window.filtrarEnTurno = function filtrarEnTurno(){ctaCompSetScope(_enTurnoMode?'day':'now');};
window.filtrarMismoTurno = function filtrarMismoTurno(){ctaCompSetScope(_mismoTurnoMode?'day':'same');};

if(typeof _CODIGOS_AUSENCIA_GRUPO!=='undefined'&&!_CODIGOS_AUSENCIA_GRUPO.includes('HV'))_CODIGOS_AUSENCIA_GRUPO=_CODIGOS_AUSENCIA_GRUPO.concat('HV');
function setBottom(){
 if(!window._ctaOwnerCompEligible())return;
 var nav=document.getElementById('bottom-nav');if(!nav)return;
 p.style.setProperty('--cta-comp-nav-height',(getComputedStyle(nav).display==='none'?0:Math.ceil(nav.getBoundingClientRect().height))+'px');
}
setBottom();if(window.ResizeObserver){const nav=document.getElementById('bottom-nav');if(nav)new ResizeObserver(setBottom).observe(nav);}
window.addEventListener('resize',setBottom,{passive:true});window.visualViewport&&window.visualViewport.addEventListener('resize',setBottom,{passive:true});
setInterval(function(){if(!window._ctaOwnerCompEligible()){try{window._ctaPrivateRosterClear?.();}catch(e){}p.classList.remove('show');group.replaceChildren();document.getElementById('grupo-timeline')?.replaceChildren();location.reload();return;}if(_enTurnoMode&&window._grupoOffsetDias===0&&p.classList.contains('show')){if(window._grupoVistaHoras)renderCompanerosTimeline(0,false);else renderCompanerosDia(0,false);}},1000*30);
window.addEventListener('storage',function(e){if(e.key==='cta_session'&&!window._ctaOwnerCompEligible()){try{window._ctaPrivateRosterClear?.();}catch(_){}p.classList.remove('show');group.replaceChildren();document.getElementById('grupo-timeline')?.replaceChildren();location.reload();}});
// Each synchronous render uses one identity lookup per date and one identity result per employee.
// Nothing is retained across renders; changing the personal calendar or shared shifts stays immediate.
let identityPass=null;
const lookupOwner=window._getMiEmpleadoGrupoActual, ownEmployee=window._empleadoEsUsuarioActual;
window._getMiEmpleadoGrupoActual=function(year,monthKey,day){
 if(!identityPass)return lookupOwner.apply(this,arguments);
 const key=year+'|'+monthKey+'|'+day;
 if(!identityPass.identities.has(key))identityPass.identities.set(key,lookupOwner.apply(this,arguments));
 return identityPass.identities.get(key);
};
if(typeof ownEmployee==='function')window._empleadoEsUsuarioActual=function(emp,date){
 if(!identityPass||!emp||!date)return ownEmployee.apply(this,arguments);
 const key=date.getFullYear()+'|'+date.getMonth()+'|'+date.getDate()+'|'+String(emp.nomina||'')+'|'+String(emp.nombre||emp.empleado||'');
 if(!identityPass.employees.has(key))identityPass.employees.set(key,ownEmployee.apply(this,arguments));
 return identityPass.employees.get(key);
};
for(const name of ['renderCompanerosDia','renderCompanerosTimeline','_buildCompanerosTimelineData']){
 const render=window[name];
 window[name]=function(){if(identityPass)return render.apply(this,arguments);identityPass={identities:new Map(),employees:new Map()};try{return render.apply(this,arguments);}finally{identityPass=null;}};
}
window._ctaOwnerViewMounted=true;
})();

/* Parsing and validation of group shifts; no network, no external stores. */
(function(root){
'use strict';
const MONTHS=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const ABBR=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const signature=s=>norm(s).split(/\s+/).sort().join(' ');
const allowed=new Set();
// Same exclusion set as CTA's _CODIGOS_AUSENCIA_GRUPO, _NOTA_TIPO and
// _turnoGrupoTieneMarcaNoOperativa, plus HV explicitly confirmed non-operative.
const NON_OPERATIONAL=new Set('v vac vacacion vacaciones ma fm fy exc baja b0 b1 b2 b4 b6 ac aci hl hlp hv festivo ft rm curso h6 hfun hfun8 hfuncion horasfuncion nh bp bl pp cp permiso al lf dt d0'.split(' '));
const OPERATIONAL_MARKS=new Set(['7b','7c','cce','da']);
function limitFor(){return[0,152]}
function parseCell(raw){
 const s=String(raw??'').trim(), ts=[...s.matchAll(/\b(\d{1,2}):(\d{2})\b/g)], arr=[];
 let bad='';
 for(const m of ts){let h=+m[1],mi=+m[2];if(h>23||mi>59||mi%15){bad='Hora inválida o no múltiplo de 15 min';break}let v=h*4+mi/15;if(arr.length&&v<arr.at(-1))v+=96;arr.push(v);}
 const note=norm(s.replace(/\b\d{1,2}:\d{2}\b/g,' ')), dl=/^(dl|libre|descanso|dia libre)$/.test(note),flag=/[!?]/.test(s);
 const tokens=note.split(/\s+/).filter(Boolean);
 const absence=tokens.some(t=>NON_OPERATIONAL.has(t)||/^b\d*$/.test(t)||/^hfun/.test(t));
 const knownNormal=!!tokens.length&&tokens.every(t=>OPERATIONAL_MARKS.has(t));
 const parts=[];if(ts.length&&![2,4].includes(arr.length))bad='Número de horas incorrecto';if(!bad)for(let i=0;i<arr.length;i+=2){if(arr[i+1]<=arr[i]||arr[i+1]>152){bad='Tramo inválido';break}parts.push([arr[i],arr[i+1]])}
 if(!s)return{raw,kind:'blank',parts:[],locked:true,dl:false};
 if(s==='SIN TURNO (CONFIRMADO)')return{raw,kind:'blank',parts:[],locked:true,dl:false,pdfConfirmed:true};
 if(dl||absence||flag){return{raw,kind:dl?'dl':absence?'absence':'flag',parts,locked:true,dl,bad};}
 if(bad||!parts.length||(note&&!knownNormal))return{raw,kind:'unknown',parts:[],locked:true,dl:false,bad:bad||'Celda no reconocida'};
 return{raw,kind:'work',parts,locked:false,dl:false};
}
const api={parseCell,limitFor,norm,allowed,signature};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CTAParser=api;
})(typeof self!=='undefined'?self:globalThis);

/* PDF roster import: coordinates and actual table row boxes, no OCR or guessing. */
(function(root){
'use strict';
const months=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const date=(y,m,d)=>{let t=new Date(Date.UTC(y,m,d));if(t.getUTCMonth()!==m||t.getUTCDate()!==d)throw Error('Fecha inválida: '+d+'/'+(m+1)+'/'+y);return {key:t.toISOString().slice(0,10),serial:t.getTime()/86400000,day:d}};
function parsePages(pages,P,filename){
 const allDates=new Map(), people=new Map(),notes=[],fdTypes=new Set();
 for(const {items,rects,pageNumber} of pages){
   const t=items.filter(x=>x.str?.trim()).map(x=>({s:x.str.trim(),x:x.transform[4],y:x.transform[5],w:x.width,h:x.height,cx:x.transform[4]+x.width/2,cy:x.transform[5]+x.height/2}));
   const distinct=(a)=>[...new Set(a)];
   const headers=t.filter(x=>norm(x.s)==='nomina').sort((a,b)=>b.y-a.y);
   if(!headers.length)throw Error('Página '+pageNumber+': no se encontró tabla Nómina/Empleado. Si es escaneada, exporta a PDF con texto o Excel.');
   for(let hi=0;hi<headers.length;hi++){
     const header=headers[hi],lower=hi+1<headers.length?headers[hi+1].y+headers[hi+1].h:0;
     const near=(a,b)=>Math.abs(a-b)<=Math.max(1.5,header.h*0.4);
     const nameHead=t.find(x=>norm(x.s)==='empleado'&&near(x.y,header.y)&&x.cx>header.cx);
     if(!nameHead)throw Error('Página '+pageNumber+': columna Empleado no identificada.');
     let cols=t.filter(x=>near(x.y,header.y)&&x.cx>nameHead.cx&&/^[LMXJVSD]\s*\d{1,2}$/i.test(x.s)).sort((a,b)=>a.cx-b.cx);
     let weekly=false, dates=[];
     if(cols.length){
       const titles=t.filter(x=>x.y>headers[0].y&&/calendario\s+(?:de\s+)?(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\s+20\d{2}/i.test(x.s));
       let period=distinct(titles.map(x=>norm(x.s).match(/calendario\s+(?:de\s+)?([a-z]+)\s+(20\d{2})/).slice(1).join(' ')));
       if(period.length!==1)throw Error('Página '+pageNumber+': mes y año no inequívocos.');
       let [m,y]=period[0].split(' '),month=months.indexOf(m);if(month<0)throw Error('Mes no reconocido.');
       dates=cols.map(x=>date(+y,month,+x.s.match(/\d+/)[0]));
     }else{
       weekly=true;
       cols=t.filter(x=>x.cx>nameHead.cx&&x.y<header.y&&x.y>header.y-header.h*4&&/^\d{2}\/\d{2}\/20\d{2}$/.test(x.s)).sort((a,b)=>a.cx-b.cx);
       dates=cols.map(x=>{let [d,m,y]=x.s.split('/').map(Number);return date(y,m-1,d)});
     }
     if(!cols.length||dates.some((d,i)=>i>0&&d.serial!==dates[i-1].serial+1))throw Error('Página '+pageNumber+': las fechas están ausentes, repetidas o no son consecutivas.');
     let gap=cols.length>1?Math.min(...cols.slice(1).map((x,i)=>x.cx-cols[i].cx)):0;
     if(!gap)throw Error('Página '+pageNumber+': no se puede delimitar una única columna.');
     const left=cols[0].cx-gap/2,right=cols.at(-1).cx+gap/2;
     const ids=t.filter(x=>x.y<header.y&&x.y>lower&&x.cx<nameHead.cx&&Math.abs(x.cx-header.cx)<header.w*0.55+5&&/^\d{4,9}$/.test(x.s)).sort((a,b)=>b.y-a.y);
     if(!ids.length)throw Error('Página '+pageNumber+': no se localizaron nóminas en el cuadrante.');
     const labels=t.filter(x=>x.y>ids[0].y&&x.y<header.y+header.h*5&&/\b(?:fd|ftp|fijis|fijos)\b/i.test(x.s));
     if(labels.some(x=>/\bFD\b/i.test(x.s)))fdTypes.add('fd');
     if(labels.some(x=>/\bFTP\b|\bFIJIS\b|\bFIJOS\b/i.test(x.s)))fdTypes.add('other');
     for(const d of dates)allDates.set(d.key,d);
     let boxes=[];
     for(let k=0;k<ids.length;k++){
       let id=ids[k],cand=rects.filter(a=>a.length===4&&a[0]<=id.x+0.5&&a[2]>=id.x+id.w-0.5&&a[1]<=id.y+0.2&&a[3]>=id.y+id.h-0.5&&a[3]-a[1]>=id.h&&a[3]-a[1]<Math.max(80,id.h*8)&&!ids.some(other=>other!==id&&other.cy>a[1]&&other.cy<a[3]));
       // The ID cell rectangle covers the actual row, including centred multi-line shifts.
       cand.sort((a,b)=>(a[2]-a[0])-(b[2]-b[0])||((b[3]-b[1])-(a[3]-a[1])));
       if(!cand.length)throw Error('Página '+pageNumber+': no se pudieron delimitar las filas con seguridad.');
       let [x0,bot,x1,top]=cand[0];
       if(boxes.some(b=>Math.min(top,b.top)-Math.max(bot,b.bot)>1.3))throw Error('Página '+pageNumber+': las filas se solapan en la extracción.');
       let nameItems=t.filter(x=>x.cy>bot&&x.cy<=top&&x.x>id.x+id.w-1&&x.x<left-1&&x.cx<left&&x!==id&&!/^\d+$/.test(x.s)).sort((a,b)=>b.y-a.y||a.x-b.x);
       if(!nameItems.length)throw Error('Página '+pageNumber+': falta el nombre de una nómina.');
       let name=nameItems.map(x=>x.s).join(' ');
       boxes.push({id:id.s,name,bot,top});
       let raw=cols.map(c=>[]);
       for(let x of t){
          if(x.cy<=bot||x.cy>top||x.cx<left||x.cx>=right)continue;
          let ci=cols.reduce((best,c,i)=>Math.abs(c.cx-x.cx)<Math.abs(cols[best].cx-x.cx)?i:best,0);
          raw[ci].push(x);
       }
       let cells=raw.map((rr,j)=>{
          rr.sort((a,b)=>b.y-a.y||a.x-b.x);
          let ss=rr.map(x=>x.s), rawText=ss.join('\n');
          if(weekly){
            // Weekly splits are printed in two miniature columns, read each top-to-bottom.
            let times=rr.filter(x=>/^\d{1,2}:\d{2}$/.test(x.s));
            if(times.length===4&&Math.max(...times.map(x=>x.cx))-Math.min(...times.map(x=>x.cx))>gap*0.25){
              times.sort((a,b)=>Math.abs(a.cx-b.cx)>gap*0.12?a.cx-b.cx:b.y-a.y);
              ss=times.map(x=>x.s).concat(rr.filter(x=>!times.includes(x)).map(x=>x.s));
              rawText=ss.join('\n');
            }
          }
          if(weekly){
            // Printed hour totals at bottom are not punches. Keep absence code, never invent a shift from a total.
            let times=ss.filter(s=>/\b\d{1,2}:\d{2}\b/.test(s)),summary=ss.filter(s=>/^\d+(?:[.,]\d+)?(?:\s*\([A-Za-z0-9, ]+\))?$/.test(s)),others=ss.filter(s=>!summary.includes(s));
            if(summary.length&&times.length){ss=others.concat(summary.flatMap(s=>s.match(/\([A-Za-z0-9, ]+\)/g)||[]));}
            else if(summary.length){ss=others.concat(summary.map(s=>s.replace(/^\d+(?:[.,]\d+)?\s*(?=\()/,'').trim()));}
          }
          let clean=ss.join('\n'),c=P.parseCell(clean);
          // Keep the PDF source text available even when printed hour totals are stripped.
          c.pdfRaw=rawText;c.pdfPage=pageNumber;
          if(weekly&&c.kind==='work'){
            const totals=rr.filter(x=>/^\d+(?:[.,]\d+)?$/.test(x.s)).map(x=>Number(x.s.replace(',','.')));
            const actual=c.parts.reduce((n,[a,b])=>n+(b-a)/4,0);
            if(totals.length===1&&Math.abs(totals[0]-actual)>0.01)c={...c,kind:'unknown',parts:[],locked:true,bad:'El total impreso no coincide con los tramos'};
          }
          // Empty printed cells are protected but not inferred as rest; deliberately keep ambiguity visible.
          if(!clean)c={raw:'',kind:'blank',parts:[],locked:true,dl:false,bad:'Sin horario impreso'};
          if(c.kind==='unknown'||c.bad)notes.push({page:pageNumber,id:id.s,date:dates[j].key,raw:rawText});
          return c;
       });
       let p=people.get(id.s);
       if(!p){p={id:id.s,name,extended:P.allowed.has(P.signature(name)),limit:P.limitFor(name),map:new Map()};people.set(id.s,p);}else if(P.signature(p.name)!==P.signature(name))throw Error('Identidad no coincide entre páginas.');
       dates.forEach((d,i)=>{if(p.map.has(d.key))throw Error('Nómina y fecha repetidas entre tablas; no se puede elegir automáticamente.');p.map.set(d.key,cells[i]);});
     }
     // Ensure every schedule token in the table has a row; a dropped punch is not silently allowed.
     const bottom=Math.min(...boxes.map(b=>b.bot)),top=Math.max(...boxes.map(b=>b.top));
     for(const x of t.filter(x=>x.cx>=left&&x.cx<right&&x.cy>=bottom&&x.cy<=top&&/^(?:\d{1,2}:\d{2}|DL|\([A-Z0-9]+\))$/i.test(x.s))){
       if(!boxes.some(b=>x.cy>b.bot&&x.cy<=b.top))throw Error('Página '+pageNumber+': hay horarios fuera de las filas identificadas.');
     }
   }
 }
 const dates=[...allDates.values()].sort((a,b)=>a.serial-b.serial).map((d,i)=>({...d,col:i+2}));
 if(!people.size||!dates.length)throw Error('No se han extraído turnos.');
 if(dates.some((d,i)=>i&&d.serial!==dates[i-1].serial+1))throw Error('El PDF contiene periodos no consecutivos; importa cada periodo por separado.');
 const employees=[...people.values()].map((p,i)=>{let {map,...e}=p;return {...e,row:i+2,sheet:'Cuadrante PDF',cells:dates.map(d=>map.get(d.key)||{raw:'',kind:'unknown',parts:[],locked:true,dl:false,bad:'Fecha no presente para esta nómina'})}});
 return {filename,sheet:'Cuadrante PDF',title:'Calendario '+months[new Date(dates[0].serial*86400000).getUTCMonth()]+' '+dates[0].key.slice(0,4),dates,employees,isFD:fdTypes.size===1&&fdTypes.has('fd'),pdf:true,pdfNotes:notes,pdfPages:pages.length};
}
async function loadPages(pdfjs,data){
 const task=pdfjs.getDocument({data:new Uint8Array(data),disableFontFace:true,useSystemFonts:false,isEvalSupported:false,enableXfa:false,stopAtErrors:true});
 let doc;
 try{doc=await task.promise;let out=[];
 if(doc.numPages>80)throw Error('PDF demasiado grande: divide el archivo por colectivos o periodos.');
 for(let pageNumber=1;pageNumber<=doc.numPages;pageNumber++){const page=await doc.getPage(pageNumber);const tc=await page.getTextContent(),op=await page.getOperatorList();const rects=[];let matrix=[1,0,0,1,0,0],stack=[];
 function mult(a,b){return [a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];}
 for(let i=0;i<op.fnArray.length;i++){let f=op.fnArray[i],a=op.argsArray[i];if(f===pdfjs.OPS.save)stack.push(matrix.slice());else if(f===pdfjs.OPS.restore)matrix=stack.pop()||[1,0,0,1,0,0];else if(f===pdfjs.OPS.transform&&a?.length===6)matrix=mult(matrix,a);else if(f===pdfjs.OPS.constructPath&&a?.[2]){let [x0,y0,x1,y1]=Array.from(a[2]),pts=[[x0,y0],[x0,y1],[x1,y0],[x1,y1]].map(([x,y])=>[matrix[0]*x+matrix[2]*y+matrix[4],matrix[1]*x+matrix[3]*y+matrix[5]]);rects.push([Math.min(...pts.map(p=>p[0])),Math.min(...pts.map(p=>p[1])),Math.max(...pts.map(p=>p[0])),Math.max(...pts.map(p=>p[1]))]);}}out.push({items:tc.items,rects,pageNumber});}
 return out;
 }finally{if(doc)await doc.destroy();else await task.destroy();}
}
const api={parsePages,loadPages};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CTAPDF=api;
})(typeof self!=='undefined'?self:globalThis);
/* CTA pruebas: read published schedules directly from the existing Drive folders.
   No persistent roster, no uploads, no writes to shared change service. */
(function(root){
'use strict';
const DAY=86400000,monthNames=['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
const MONTH_TTL=120000;
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/\s+/g,' ').trim();
const num=s=>String(s??'').trim().replace(/\.0+$/,'').replace(/^0+(?=\d)/,'');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const prev=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()-1);
const monthKey=d=>iso(d).slice(0,7);
const format=t=>String(Math.floor(((t%96)+96)%96/4)).padStart(2,'0')+':'+String(((t%4)+4)%4*15).padStart(2,'0');
const safeName=s=>typeof s==='string'&&s.length>2&&s.length<150&&/^[\p{L}\p{M}\s,.'’\-]+$/u.test(s);
function category(source,input){
 const n=norm(source.name),sector=source.sector==='PAX'?'PAX':'Rampa';
 let contract=source.contract==='FIJIS'?'FIJIS':source.contract==='FTP'?'FTP':'FD/Eventuales';
 if(source.contract==='FD'&&/\bFTP\b/.test(n)&&!/\bFD\b|\bFDS\b|EVENTUAL/.test(n))contract='FTP · Cambios';
 let role=/SUPERVIS|\bSUP\b/.test(n)?'Supervisores':/AGT(?:ES?)?\.?\s*JEFE|AGENTES?\s*JEFE/.test(n)?'Agentes jefe':/JEFES?\s+DE\s+SERVICIO|\bJS\b/.test(n)?'Jefes de servicio':/OPERARI|AGSAS/.test(n)?'Operarios':/AGENTES?|ADMVOS|ADMINISTRATIVOS/.test(n)?'Agentes':'';
 return sector+' · '+contract+(role?' · '+role:'');
}
function toTurno(cell){
 if(!cell)return {state:'unknown',reason:'Dato no publicado'};
 if(cell.kind==='dl'||cell.kind==='absence'||cell.kind==='flag')return {state:'ok',turn:{tipo:'libre',e1:'',s1:'',e2:'',s2:'',ausencia:true}};
 if(cell.kind==='blank')return {state:'ok',turn:{tipo:'libre',e1:'',s1:'',e2:'',s2:'',ausencia:true},blank:true};
 if(cell.bad||cell.kind==='unknown')return {state:'unknown',reason:'Horario o código no inequívoco'};
 let p=cell.parts||[];
 if(cell.kind==='flag'&&!p.length)return {state:'unknown',reason:'Marcación sin horas confirmadas'};
 // Dates/times are read from the PDF itself, not the filename or upload date.
 if(!p.length||p.length>2||p.some(([a,b])=>!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<=a||a>=96&&p[0][0]>=96||b>152)||p.length===2&&p[1][0]<p[0][1])return {state:'unknown',reason:'Tramos no interpretables'};
 let raw=String(cell.raw||'');
 let t={tipo:'trabajado',e1:format(p[0][0]),s1:format(p[0][1]),e2:p[1]?format(p[1][0]):'',s2:p[1]?format(p[1][1]):'',disponibilidadNoConfirmada:raw.includes('!'),noVieneInterrogacion:raw.includes('?')};
 // No reason for leave is published from the PDF, only the operational availability.
 return {state:'ok',turn:t};
}
const turnKey=t=>JSON.stringify([t.tipo,t.e1,t.s1,t.e2,t.s2,!!t.disponibilidadNoConfirmada,!!t.noVieneInterrogacion]);
function dayRecords(results,key){
 let map=new Map(),countFiles=0,groups=new Set(),mismatches=0;
 for(const f of results){
   const input=f.input;if(!input)continue;
   const d=input.dates.findIndex(x=>x.key===key);if(d<0)continue;
   countFiles++;groups.add(f.source.sector+' '+f.source.contract);
   for(const e of input.employees){
     if(!safeName(e.name)||!/^\d{4,9}$/.test(e.id)){mismatches++;continue;}
     const id=num(e.id),v=toTurno(e.cells[d]);
     const cell=e.cells[d]||{};const item={id,nomina:e.id,official:e.name,category:category(f.source,input),source:f.source,state:v.state,turn:v.turn,reason:v.reason,date:key,page:cell.pdfPage||null,printedTimes:(String(cell.pdfRaw||cell.raw||'').match(/\b\d{1,2}:\d{2}\b/g)||[]),references:[{source:f.source,page:cell.pdfPage||null}]};
     if(!map.has(id)){map.set(id,item);continue;}
     const old=map.get(id);
     if(norm(old.official)!==norm(item.official)){map.set(id,{...old,state:'unknown',turn:null,reason:'Identidad no coincide',identityConflict:true,references:[...old.references,...item.references]});continue;}
     if(old.identityConflict){map.set(id,{...old,references:[...old.references,...item.references]});continue;}
     if(old.state==='ok'&&item.state==='ok'&&turnKey(old.turn)===turnKey(item.turn))continue;
     // Distinct revisions in the same sector/contract: use the last published
     // schedule only when it is a later file covering the exact same date.
     // Different groups or equal timestamps are ambiguous, not guessed.
     const ot=Date.parse(old.source.modifiedTime||''),nt=Date.parse(item.source.modifiedTime||'');
     if(old.source.sector===item.source.sector&&old.source.contract===item.source.contract&&old.category===item.category&&Number.isFinite(ot)&&Number.isFinite(nt)&&ot!==nt){
       if(nt>ot)map.set(id,item);
       continue;
     }
     map.set(id,{...old,state:'unknown',turn:null,reason:'Distintos PDF con datos incompatibles',references:[...old.references,...item.references]});
   }
 }
 return {map,files:countFiles,groups:[...groups],mismatches};
}
function documentHint(source){
 const y=source.folderYear,m=source.folderMonth;
 if(!y||!m)return 'Fecha por verificar en el original';
 const months=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
 const n=norm(source.name),abbr=months[m-1].slice(0,3).toUpperCase();
 const found=n.match(/(?:^|[^0-9])([0-3]?\d)\s*(?:-|AL|A)\s*([0-3]?\d)\s*(?:DE\s+)?([A-Z]+)/);
 if(found&&found[3].startsWith(abbr)&&+found[1]>=1&&+found[2]>=+found[1]&&+found[2]<=new Date(y,m,0).getDate())return 'Nombre indica '+found[1]+'–'+found[2]+' '+months[m-1]+' '+y+' (sin verificar)';
 return 'Carpeta '+months[m-1]+' '+y+' · días por verificar';
}
function manualDocumentKey(source){return JSON.stringify([source.id,source.modifiedTime||'']);}
function makeManualRecord(source,values){
 const date=String(values.date||''),nomina=String(values.nomina||'').trim(),name=String(values.name||'').trim(),turn=reviewTurn(values.values,values.off===true);
 if(!/^20\d{2}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date))||new Date(date+'T00:00:00Z').toISOString().slice(0,10)!==date||!/^\d{4,9}$/.test(nomina)||!safeName(name)||!turn)return null;
 return {id:num(nomina),nomina,official:name,category:category(source,null),source,state:'ok',turn,date,page:null,reviewed:true,manuallyRead:true,references:[{source,page:null}]};
}
function applyManualRecords(day,docs,byDoc,date){
 if(!day)return day;const map=new Map(day.map);
 for(const d of docs||[]){if(d.input)continue;for(const value of byDoc[manualDocumentKey(d.source)]||[]){if(value.date!==date)continue;const r=makeManualRecord(d.source,value);if(!r)continue;const old=map.get(r.id);if(!old)map.set(r.id,r);else if(old.state!=='ok'&&!old.identityConflict&&norm(old.official)===norm(r.official))map.set(r.id,r);}}
 return {...day,map};
}
function reviewKey(r){
 return JSON.stringify([r.date,r.id,(r.references||[]).map(x=>[x.source.id,x.source.modifiedTime||'']).sort((a,b)=>a[0].localeCompare(b[0]))]);
}
function reviewTurn(values,off){
 if(off)return {tipo:'libre',e1:'',s1:'',e2:'',s2:'',ausencia:true};
 const v=(values||[]).map(s=>String(s||'').trim());
 if(v.length!==4||!v[0]||!v[1]||Boolean(v[2])!==Boolean(v[3])||v.filter(Boolean).some(x=>!/^([01]\d|2[0-3]):[0-5]\d$/.test(x)))return null;
 const n=s=>+s.slice(0,2)*60 + +s.slice(3);let a=n(v[0]),b=n(v[1]);if(b<a)b+=1440;if(b===a)return null;
 if(v[2]){let c=n(v[2]),d=n(v[3]);if(c<a)c+=1440;if(d<c)d+=1440;if(c<b||d<=c||d>2280||d-a>1440)return null;}
 return {tipo:'trabajado',e1:v[0],s1:v[1],e2:v[2],s2:v[3]};
}
function applyReviews(day,reviews){
 if(!day)return day;const map=new Map(day.map);
 for(const [id,r] of map){if(r.identityConflict||r.state!=='unknown')continue;const saved=reviews[reviewKey(r)];if(!saved)continue;
 const t=reviewTurn(saved.values,saved.off===true);if(t)map.set(id,{...r,state:'ok',turn:t,reviewed:true,originalState:r.state});}
 return {...day,map};
}
function createMap(day,oldDay,target,formatName){
 let map={},entries=new Map(),todayKey=monthNames[target.getMonth()],yesterday=prev(target),yesterdayKey=monthNames[yesterday.getMonth()];
 for(const [which,record,date] of [[1,day,target],[0,oldDay,yesterday]]){
  if(!record)continue;
  for(const [id,r] of record.map){
    let x=entries.get(id);
    if(!x){x={nomina:r.nomina,nombre:formatName(r.official),nombreOficial:r.official,categoria:r.category,meses:{},_pdf:true,esFIJI:r.category.includes('FIJIS')};x.meses[todayKey]={};if(yesterdayKey!==todayKey)x.meses[yesterdayKey]={};entries.set(id,x);}
    if(which){x.categoria=r.category;x.nombreOficial=r.official;}
    if(r.state==='ok')x.meses[monthNames[date.getMonth()]][date.getDate()]=r.turn;
    else if(r.state==='unknown')x.meses[monthNames[date.getMonth()]][date.getDate()]={tipo:'sin_dato',e1:'',s1:'',e2:'',s2:'',disponibilidadNoConfirmada:true};
  }
 }
 let count={};for(const x of entries.values()){let k=norm(x.nombre);count[k]=(count[k]||0)+1;}
 for(const [id,x] of entries){x._pdfAlias=x.nombre;x._pdfUniqueDisplay=count[norm(x.nombre)]===1;if(!x._pdfUniqueDisplay){let a=x.nombreOficial.split(',');x.nombre=a.length===2?a[1].trim()+' '+a[0].trim():x.nombreOficial;}map[id]=x;}
 return map;
}
function findChange(byDate,emp){
 if(!byDate||!emp)return null;
 const match=Object.keys(byDate).filter(k=>k.startsWith('NOMINA:')&&num(k.slice(7))===num(emp.nomina));
 const unique=a=>[...new Set(a)];
 let hits=unique(match.map(k=>byDate[k]));
 if(hits.length===1)return hits[0];if(hits.length>1)return null;
 const name=emp.nombreOficial||'',p=name.split(','),full=p.length===2?p[1].trim()+' '+p[0].trim():name;
 const allowed=new Set([norm(name),norm(full),norm(emp.nombre)].filter(Boolean));
 if(emp._pdfUniqueDisplay&&emp._pdfAlias)allowed.add(norm(emp._pdfAlias));
 const candidates=Object.keys(byDate).filter(k=>k.startsWith('NOMBRE:')&&allowed.has(norm(k.slice(7)))).map(k=>byDate[k]).filter(c=>!c.nomina||!/^\d+$/.test(num(c.nomina))||num(c.nomina)===num(emp.nomina));
 hits=unique(candidates);return hits.length===1?hits[0]:null;
}
const SNAPSHOT_MAX_AGE=48*60*60*1000;
// Parsed data must match the current interpretation of absent codes.
const PARSER_REVISION='20270101-LF-DT-D0';
function minimalSnapshot(value){
 return {parserRevision:PARSER_REVISION,checked:value.checked,errors:[],sources:value.sources,results:value.results.map(r=>({
  source:Object.fromEntries(['id','name','mimeType','modifiedTime','folderYear','folderMonth','sector','contract'].map(k=>[k,r.source[k]])),
  input:r.input?{dates:r.input.dates.map(d=>({key:d.key,day:d.day,serial:d.serial})),employees:r.input.employees.map(e=>({id:e.id,name:e.name,cells:e.cells.map(c=>c?{kind:c.kind,parts:c.parts||[],bad:c.bad||'',pdfPage:c.pdfPage||null,pdfRaw:(String(c.pdfRaw||c.raw||'').match(/\b\d{1,2}:\d{2}\b/g)||[]).join(' ')}:null)}))}:null
 }))};
}
function validSnapshot(v,key,now=Date.now()){
 return !!(v&&v.parserRevision===PARSER_REVISION&&Number.isFinite(v.checked)&&v.checked<=now+60000&&now-v.checked<SNAPSHOT_MAX_AGE&&Array.isArray(v.results)&&v.results.length&&v.results.every(r=>r?.source?.id&&r.input&&Array.isArray(r.input.dates)&&Array.isArray(r.input.employees))&&v.results.some(r=>r.input.dates.some(d=>d.key.slice(0,7)===key)));
}
function validateImportedSnapshot(v,key){
 if(!validSnapshot(v,key)||v.results.length>200||v.results.length!==v.sources)return false;
 const ids=new Set(),safeName=s=>typeof s==='string'&&s.length>0&&s.length<=250&&!/[<>\u0000-\u001f]/.test(s);
 for(const r of v.results){
  const s=r.source,i=r.input;
  if(!/^[A-Za-z0-9_-]{10,100}$/.test(s.id)||ids.has(s.id)||!safeName(s.name)||!Number.isFinite(Date.parse(s.modifiedTime))||!['Rampa','PAX'].includes(s.sector)||!['FIJIS','FTP','FD'].includes(s.contract)||s.mimeType!=='application/pdf')return false;
  ids.add(s.id);
  if(!i.dates.length||i.dates.length>65||i.dates.some(d=>!/^20\d\d-\d\d-\d\d$/.test(d.key)||!Number.isFinite(d.day)||!Number.isFinite(d.serial))||i.employees.length>2000)return false;
  for(const e of i.employees){
   if(!/^\d{1,15}$/.test(String(e.id))||!safeName(e.name)||!/^[\p{L}\p{M}\p{N} .,'’()\-]+$/u.test(e.name)||!Array.isArray(e.cells)||e.cells.length!==i.dates.length)return false;
   for(const c of e.cells){if(!c)continue;if(!['work','split','unknown','locked','free','off','blank','absence','dl','continuous','protected','libre','flag'].includes(c.kind)||!Array.isArray(c.parts)||c.parts.length>2||c.parts.some(p=>!Array.isArray(p)||p.length!==2||!p.every(Number.isFinite)||p[0]<0||p[1]>192||p[0]>=p[1])||!safeName(c.bad||' ')||typeof c.pdfRaw!=='string'||!/^[\d: ]*$/.test(c.pdfRaw))return false;}
  }
 }
 return true;
}
function buildLoader({list,read,parse,rootId,monthIndex,yearIndex,persistent=null,remote=null,hasRemote=()=>false,privateOnly=false,onProgress=()=>{}}){
 let cache=new Map(),filesCache=new Map(),requests=new Map(),fileRequests=new Map(),hydrating=new Map(),progress=new Map(),account='',generation=0;
 let downloadBlockedUntil=0; const BLOCK_MS=300000;
 // A snapshot is immutable once published. Reuse its derived daily records.
 let dailyResults=new WeakMap();
 const mark=(key,value,g)=>{if(g===generation){progress.set(key,value);try{onProgress(key,value);}catch(e){}}};
 const stampOf=s=>s.id+'|'+(s.modifiedTime||'');
 function clear(){generation++;downloadBlockedUntil=0;dailyResults=new WeakMap();cache.clear();filesCache.clear();requests.clear();fileRequests.clear();hydrating.clear();progress.clear();}
 function useAccount(next){next=String(next||'');if(next===account)return;const previous=account;clear();account=next;if(previous&&!next&&persistent?.removeAccount)Promise.resolve(persistent.removeAccount(previous)).catch(()=>{});}
 async function hydrate(target){const k=monthKey(target);if(cache.has(k)||!persistent||!account)return day(target);if(hydrating.has(k))return hydrating.get(k);const g=generation,a=account;const p=(async()=>{try{const v=await persistent.load(a,k);if(g!==generation||!validSnapshot(v,k)||cache.has(k)||(v.privateCache&&!hasRemote()))return day(target);cache.set(k,{...v,cached:true});for(const r of v.results)if(r.source.modifiedTime)filesCache.set(stampOf(r.source),r.input);return day(target);}catch(e){return day(target);}})();hydrating.set(k,p);try{return await p;}finally{if(hydrating.get(k)===p)hydrating.delete(k);}}
 const listWithTimeout=(...args)=>{let timer;return Promise.race([list(...args),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Tiempo agotado consultando carpeta')),15000);})]).finally(()=>clearTimeout(timer));};
 async function month(target,force=false){
   const k=monthKey(target),g=generation,a=account;let old=cache.get(k);
   if(requests.has(k))return requests.get(k);
   const remoteActive=!!(remote&&hasRemote()&&k>='2027-01');
   if(!remoteActive&&old?.privateCache){cache.delete(k);for(const r of old.results)filesCache.delete(stampOf(r.source));old=null;}
   if(old&&old.privateCache&&remoteActive&&!old.cached&&!old.stale&&!force&&Date.now()-(old.retrieved||0)<MONTH_TTL)return old;
   if(!remoteActive&&old&&old.errors?.length&&Date.now()<downloadBlockedUntil)return old;
   if(!remoteActive&&old&&!old.privateCache&&!old.cached&&!old.stale&&!old.errors?.length&&!force&&Date.now()-old.checked<MONTH_TTL)return old;
   const req=(async()=>{
    if(remoteActive){
      mark(k,{phase:'private',done:0,total:0},g);
      try{
       const reply=await remote(k,a);
       if(g!==generation)return null;
       if(reply&&reply.ok&&validateImportedSnapshot(reply.snapshot,k)&&!reply.stale){
        const value={...minimalSnapshot(reply.snapshot),privateCache:true,retrieved:Date.now(),cached:false,stale:false};
        cache.set(k,value);for(const r of value.results)filesCache.set(stampOf(r.source),r.input);
        mark(k,{phase:'done',done:value.results.length,total:value.results.length},g);
        if(persistent&&a)try{await persistent.save(a,k,{...minimalSnapshot(value),privateCache:true});}catch(e){}
        return value;
       }
       if(reply&&reply.ok)throw Error('La copia privada requiere renovación.');
      }catch(e){
       if(g!==generation)return null;
       if(old&&old.privateCache&&hasRemote()&&Date.now()-old.checked<SNAPSHOT_MAX_AGE){const v={...old,cached:true,stale:true,errors:['Servicio privado no disponible'],retryAfter:0};cache.set(k,v);return v;}
      }
    }
    if(g!==generation)return null;
    if(privateOnly){const value={checked:Date.now(),results:[],errors:[hasRemote()?'No hay copia privada disponible para este mes.':'Vincula tu cuenta Google para consultar los turnos.'],sources:0,cached:false,stale:false};cache.set(k,value);mark(k,{phase:'error',done:0,total:0},g);return value;}
    let errors=[],sources=[];mark(k,{phase:'folders',done:0,total:0},g);
    try{
     const roots=await listWithTimeout(rootId,'application/vnd.google-apps.folder');
     const collect=async(sector,hint)=>{
       const group=roots.find(x=>norm(x.name).includes(hint));if(!group){errors.push(sector+': carpeta no encontrada');return;}
       const types=await listWithTimeout(group.id,'application/vnd.google-apps.folder');
       await Promise.all(['FIJIS','FTP','FD'].map(async contract=>{
        try{
         const folder=types.find(x=>contract==='FD'?/\bFD\b|EVENTUAL/.test(norm(x.name)):norm(x.name)===contract);
         if(!folder){errors.push(sector+' '+contract+': carpeta no encontrada');return;}
         const top=await listWithTimeout(folder.id);
         const nearby=contract==='FD'?[-1,0,1].map(n=>new Date(target.getFullYear(),target.getMonth()+n,1)).filter(d=>d.getFullYear()>=2027||d.getFullYear()===target.getFullYear()):[new Date(target.getFullYear(),target.getMonth(),1)];
         const years=top.filter(x=>x.mimeType==='application/vnd.google-apps.folder'&&nearby.some(d=>String(x.name).trim()===String(d.getFullYear())));
         let pdfs=[];
         for(const y of years){let children=await listWithTimeout(y.id);let months=children.filter(x=>x.mimeType==='application/vnd.google-apps.folder'&&nearby.some(d=>String(y.name).trim()===String(d.getFullYear())&&monthIndex(x.name)===d.getMonth()+1));for(const m of months)pdfs.push(...(await listWithTimeout(m.id,'application/pdf')).map(f=>({...f,folderYear:Number(y.name),folderMonth:monthIndex(m.name)})));
           pdfs.push(...children.filter(x=>x.mimeType==='application/pdf').map(f=>({...f,folderYear:Number(y.name),folderMonth:monthIndex(f.name)||null}))); // Direct year PDFs may use abbreviated names; actual dates decide.
         }
         pdfs.push(...top.filter(x=>x.mimeType==='application/pdf'&&(!yearIndex(x.name)||nearby.some(d=>yearIndex(x.name)===d.getFullYear()))));
         const seen=new Set();for(const f of pdfs){if(f.mimeType!=='application/pdf'||seen.has(f.id))continue;seen.add(f.id);sources.push({...f,sector,contract});}
        }catch(e){errors.push(sector+' '+contract+': no se pudo consultar la carpeta');}
       }));
     };
     await Promise.all([collect('Rampa','RAMPA'),collect('PAX','ADMINISTRATIV')]);
    }catch(e){errors.push('No se pudo consultar Drive');}
    if(g!==generation)return null;
    let results=[],idx=0,done=0,blocked=Date.now()<downloadBlockedUntil;mark(k,{phase:'pdf',done,total:sources.length},g);
    async function worker(){for(;;){let i=idx++;if(i>=sources.length||g!==generation)return;let source=sources[i];try{let stamp=stampOf(source);let input=filesCache.get(stamp);if(!input){if(blocked||Date.now()<downloadBlockedUntil)throw Error('Drive: descarga aplazada por rechazo temporal');if(!fileRequests.has(stamp))fileRequests.set(stamp,(async()=>{const data=await read(source);let timer;try{const v=await Promise.race([parse(data,source),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Tiempo agotado leyendo PDF')),25000);})]);if(g===generation)filesCache.set(stamp,v);return v;}finally{clearTimeout(timer);}})().finally(()=>{if(g===generation)fileRequests.delete(stamp);}));input=await fileRequests.get(stamp);}
        results[i]={source,input};
      }catch(e){if(e?.driveBlocked){blocked=true;downloadBlockedUntil=Date.now()+BLOCK_MS;}if(!source.folderMonth||source.folderYear===target.getFullYear()&&source.folderMonth===target.getMonth()+1)errors.push(source.sector+' '+source.contract+': '+source.name+' (PDF no interpretable)');results[i]={source,input:null,error:String(e?.message||'No interpretable').slice(0,200)};}finally{done++;mark(k,{phase:'pdf',done,total:sources.length},g);}
    }}
    await worker(); // Serial downloads avoid overloading Google's media endpoint; stop on a common rejection.
    const relevant=results.filter(r=>r.input?r.input.dates.some(d=>d.key.slice(0,7)===k):!r.source.folderMonth||r.source.folderYear===target.getFullYear()&&r.source.folderMonth===target.getMonth()+1);
    if(g!==generation)return null;
    const value={checked:Date.now(),results:relevant,errors,sources:relevant.length,cached:false,stale:false,retryAfter:blocked?downloadBlockedUntil:0};
    // Keep a previously verified snapshot when a transient error prevents complete revalidation.
    // It is explicitly shown as cached/stale, not as newly verified data.
    if(errors.length&&old&&old.results.length&&(old.cached||!old.errors?.length)&&Date.now()-old.checked<SNAPSHOT_MAX_AGE&&old.results.every(r=>r.input)){const fallback={...old,cached:true,stale:true,errors:[...errors],lastAttempt:Date.now(),retryAfter:blocked?downloadBlockedUntil:0};cache.set(k,fallback);mark(k,{phase:'error',done,total:sources.length},g);return fallback;}
    cache.set(k,value);mark(k,{phase:errors.length?'error':'done',done,total:sources.length},g);
    if(persistent&&a&&!errors.length&&relevant.length&&relevant.every(r=>r.input))try{await persistent.save(a,k,minimalSnapshot(value));}catch(e){}
    if(g!==generation)return null;
    // Bound the in-memory working window.
    if(cache.size>5){for(const key of cache.keys())if(key!==k&&cache.size>5)cache.delete(key);}
    if(filesCache.size>100){const retained=new Set([...cache.values()].flatMap(x=>x.results.map(r=>r.source.id+'|'+(r.source.modifiedTime||''))));for(const key of filesCache.keys())if(!retained.has(key))filesCache.delete(key);}
    return value;
   })();requests.set(k,req);try{return await req;}finally{if(requests.get(k)===req)requests.delete(k);}
 }
 async function seed(target,v){
 const k=monthKey(target);
 if(!account||!validateImportedSnapshot(v,k))throw Error('Copia de turnos inválida o caducada.');
 const d=day(target),actual=d?.documents||[];
 if(!actual.length||actual.length!==v.results.length)throw Error('No coincide con el listado actual de PDF publicados.');
 const expected=new Map(actual.map(r=>[r.source.id,r.source]));
 for(const r of v.results){const s=expected.get(r.source.id);if(!s||Date.parse(s.modifiedTime)!==Date.parse(r.source.modifiedTime)||s.sector!==r.source.sector||s.contract!==r.source.contract)throw Error('Los PDF han cambiado desde que se preparó la copia.');}
 const a=account;clear();const value=minimalSnapshot(v);cache.set(k,{...value,cached:true,stale:false});
 for(const r of value.results){filesCache.set(stampOf(expected.get(r.source.id)),r.input);}
 if(persistent)await persistent.save(a,k,value);return day(target);
 }
 function day(target){
  const x=cache.get(monthKey(target));if(!x||(x.privateCache&&!hasRemote()))return null;
  let days=dailyResults.get(x);if(!days){days=new Map();dailyResults.set(x,days);}
  const key=iso(target);if(!days.has(key))days.set(key,{...dayRecords(x.results,key),errors:x.errors,checked:x.checked,sources:x.sources,documents:x.results,cached:!!x.cached,stale:!!x.stale,lastAttempt:x.lastAttempt,retryAfter:x.retryAfter||0,privateCache:!!x.privateCache});
  return days.get(key);
 }
 function fresh(target){
  const key=monthKey(target),x=cache.get(key);
  // A genuinely checked private snapshot can be used without unnecessary async repaint.
  return !!(x&&x.privateCache&&hasRemote()&&!x.cached&&!x.stale&&!x.errors?.length&&Date.now()-(x.retrieved||0)<MONTH_TTL);
 }
 async function ensure(target,force=false,includePrior=true){let y=prev(target);await month(target,force);if(includePrior&&monthKey(y)!==monthKey(target))await month(y,force);return day(target);}
 async function ensurePrior(target,force=false){const y=prev(target);if(monthKey(y)!==monthKey(target)&&(Date.now()>=downloadBlockedUntil||(hasRemote()&&monthKey(y)>='2027-01')))await month(y,force);return day(y);}
 return {ensure,ensurePrior,day,fresh,hydrate,seed,useAccount,progress:d=>progress.get(monthKey(d)),loading:d=>requests.has(monthKey(d)),clear};
}
const api={category,toTurno,dayRecords,createMap,findChange,createLoader:buildLoader,iso,prev,monthKey,reviewKey,reviewTurn,applyReviews,documentHint,manualDocumentKey,makeManualRecord,applyManualRecords,minimalSnapshot,validSnapshot};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CTAPublishedRoster=api;
})(typeof self!=='undefined'?self:globalThis);
/* Bridge to CTA's existing read-only document API and shared-change overlay.
   The original import and personal calendar remain untouched. */
(function(root){
'use strict';
const base=new URL('./',document.currentScript.src),R=root.CTAPublishedRoster;
function makePersistentStore(){
 let dbPromise=null;
 function open(){if(!root.indexedDB)return Promise.reject(Error('Cache no disponible'));if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{let r=root.indexedDB.open('cta-published-roster-v10',1);r.onupgradeneeded=()=>{let db=r.result;if(!db.objectStoreNames.contains('months'))db.createObjectStore('months',{keyPath:'key'});};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Cache bloqueada'));}).catch(e=>{dbPromise=null;throw e;});return dbPromise;}
 const key=(a,k)=>a+'|'+k;
 const bounded=p=>{let timer;return Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Cache no disponible')),1500);})]).finally(()=>clearTimeout(timer));};
 async function run(mode,fn){let db=await open();return new Promise((resolve,reject)=>{let tx=db.transaction('months',mode),store=tx.objectStore('months'),result;try{fn(store,x=>result=x);}catch(e){reject(e);return;}tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
 return {
  load:(a,k)=>bounded(run('readonly',(s,set)=>{let r=s.get(key(a,k));r.onsuccess=()=>set(r.result?.value||null);})),
  save:(a,k,value)=>bounded(run('readwrite',s=>{s.put({key:key(a,k),account:a,month:k,checked:value.checked,value});let req=s.getAll();req.onsuccess=()=>{let rows=req.result.filter(x=>x.account===a).sort((a,b)=>b.checked-a.checked);rows.forEach((row,n)=>{if(n>=3||Date.now()-row.checked>48*3600000)s.delete(row.key);});};})),
  removeAccount:a=>bounded(run('readwrite',s=>{let req=s.getAll();req.onsuccess=()=>{for(const r of req.result)if(r.account===a)s.delete(r.key);};}))
 };
}
function init(){
const PRIVATE_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwLvJGnyrwTUa9g9v2uaTJcmxhx6VX0U1iz3QPW7AL4MydgIPvYqYuWPxobC1Gedve7Aw/exec';
const TOKEN_KEY='cta_roster_private_token_v1', BUTTON_STATE='cta-roster-private-v1';
function currentEmail(){try{return root._ctaOwnerCompEligible()?String(_ctaSession()?.email||'').trim().toLowerCase():'';}catch(e){return '';}}
function clearGrant(){try{localStorage.removeItem(TOKEN_KEY);}catch(e){}}
function getGrant(){try{const x=JSON.parse(localStorage.getItem(TOKEN_KEY)||'null'),email=currentEmail();if(!x||!email||x.email!==email||!x.token||x.until<=Date.now()){if(x)clearGrant();return null;}return x;}catch(e){return null;}}
async function postPrivate(body){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),18000);
 try{const r=await fetch(PRIVATE_ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(body),cache:'no-store',signal:ctrl.signal});if(!r.ok)throw Error('Servicio privado no disponible');return await r.json();}finally{clearTimeout(timer);}
}
async function privateRead(month,account){
 const grant=getGrant();if(!grant||grant.email!==String(account).toLowerCase())return null;
 const r=await postPrivate({action:'read',token:grant.token,month});
 if(r.code==='AUTH'){clearGrant();return null;}if(!r.ok&&r.code!=='NOT_PUBLISHED')throw Error('Servicio privado no disponible');return r;
}
let engine;
function getEngine(){return engine??=(async()=>{
  const lib=await import(new URL('pdf.min.mjs',base).href);
  lib.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.min.mjs',base).href;
  return lib;
})().catch(err=>{engine=null;throw err;});}
let loader=R.createLoader({
 rootId:ROOT_ID,persistent:makePersistentStore(),remote:privateRead,hasRemote:()=>!!getGrant(),privateOnly:true,onProgress:(key,value)=>{if(!isOpen()||manual)return;const d=targetDate(root._grupoOffsetDias||0);if(R.monthKey(d)===key&&!loader.day(d))updateBar(d,true);},
 list:(id,mime)=>turnoChildren(id,mime),
 monthIndex:turnoMonthIndex,yearIndex:turnoYear,
 read:async source=>{
   const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),30000);
   try{let r;try{r=await fetch(DRIVE_API+'/files/'+encodeURIComponent(source.id)+'?alt=media&key='+encodeURIComponent(API_KEY),{cache:'default',signal:ctrl.signal});}catch(cause){const e=Error('Drive no entregó la descarga (red o acceso bloqueado)');e.driveBlocked=true;throw e;}if(!r.ok){const e=Error('HTTP '+r.status);e.driveBlocked=[401,403,429,500,502,503,504].includes(r.status);throw e;}const data=await r.arrayBuffer();if(data.byteLength>15000000)throw Error('PDF demasiado grande');const head=new Uint8Array(data.slice(0,5));if(String.fromCharCode(...head)!=='%PDF-')throw Error('Archivo no PDF');return data;}finally{clearTimeout(timeout);}
 },
 parse:async (data,source)=>CTAPDF.parsePages(await CTAPDF.loadPages(await getEngine(),data),CTAParser,source.name)
});
let manual=false,loadSeq=0,busy=false,activeSession='',reviewScope='day',reviewEditing=false,reviewContext='',prewarmed='',detailData=null,detailKey='';
function permittedSession(){
 let session;try{session=_ctaSession();}catch(e){session=null;}
 const email=currentEmail();
 if(email!==activeSession){if(activeSession&&email!==activeSession)clearGrant();if(loader.useAccount)loader.useAccount(email);else loader.clear();activeSession=email;prewarmed='';}
 return !!email;
}
function reviewStorage(){return 'cta_pdf_review_v1:'+encodeURIComponent(activeSession);}
function loadReviews(){try{return JSON.parse(localStorage.getItem(reviewStorage())||'{}')||{};}catch(e){return {};}}
function storeReview(key,value){if(!permittedSession())return false;try{const rows=loadReviews();if(value)rows[key]=value;else delete rows[key];localStorage.setItem(reviewStorage(),JSON.stringify(rows));return true;}catch(e){return false;}}
function manualStorage(){return 'cta_pdf_manual_v1:'+encodeURIComponent(activeSession);}
function loadManual(){try{return JSON.parse(localStorage.getItem(manualStorage())||'{}')||{};}catch(e){return {};}}
function storeManual(key,rows){if(!permittedSession())return false;try{const all=loadManual();if(rows.length)all[key]=rows;else delete all[key];localStorage.setItem(manualStorage(),JSON.stringify(all));return true;}catch(e){return false;}}
function effectiveDay(d,target){return R.applyManualRecords(R.applyReviews(d,loadReviews()),d?.documents,loadManual(),R.iso(target));}
function targetDate(offset){const now=new Date();now.setDate(now.getDate()+(Number(offset)||0));return now;}
function isOpen(){const panel=document.getElementById('calc-panel');return panel&&panel.classList.contains('show');}
function make(tag,text,css){
 const x=document.createElement(tag);if(text!=null)x.textContent=text;if(css)x.style.cssText=css;return x;
}
function makeButton(text,fn){
 const b=make('button',text,'font-size:11px;padding:5px 8px;line-height:1.25;white-space:normal');b.type='button';b.className='calc-small-btn';b.addEventListener('click',fn);return b;
}
const prettyDate=k=>k.split('-').reverse().join('/');
function matchingSector(r){return typeof _ctaCompSector==='undefined'||_ctaCompSector==='AMBOS'||r.source.sector.toUpperCase()===_ctaCompSector;}
function sourceLink(r){
 const a=make('a','Abrir PDF · '+r.source.name+(r.page?' (pág. '+r.page+')':''),'display:block;color:#93c5fd;overflow-wrap:anywhere;line-height:1.4;margin:3px 0');
 a.href='https://drive.google.com/file/d/'+encodeURIComponent(r.source.id)+'/view'+(r.page?'#page='+r.page:'');a.target='_blank';a.rel='noopener noreferrer';return a;
}
function showReviewEditor(card,r,target){
 if(!permittedSession()||r.identityConflict||card.querySelector('form'))return;
 reviewEditing=true;
 const form=make('form',null,'border:1px solid rgba(148,163,184,.35);padding:8px;margin-top:8px;border-radius:8px');
 let fields=[];const rows=make('div',null,'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px');
 const saved=loadReviews()[R.reviewKey(r)];
 ['Entrada 1','Salida 1','Entrada 2','Salida 2'].forEach((label,i)=>{
   const wrap=make('label',label,'display:flex;flex-direction:column;gap:3px');const field=make('input',null,'width:100%;min-width:0;background:#17243a;color:white;border:1px solid #53667c;padding:5px;border-radius:5px');field.type='time';field.value=(saved?.values||r.printedTimes||[])[i]||'';wrap.appendChild(field);rows.appendChild(wrap);fields.push(field);
 });
 form.appendChild(rows);const box=make('label',' Confirmo que no hay turno de trabajo','display:block;margin:7px 0');const cb=make('input');cb.type='checkbox';cb.checked=saved?.off===true;box.prepend(cb);form.appendChild(box);
 const msg=make('div','Comprueba el PDF antes de guardar. La corrección solo se aplica en este navegador; no modifica el turno oficial ni los cambios compartidos.','color:#fbbf24;font-size:11px;margin:6px 0');form.appendChild(msg);
 const b=make('button','Guardar corrección local','font-size:11px;padding:6px 8px');b.type='submit';b.className='calc-small-btn';form.appendChild(b);
 form.appendChild(makeButton('Cancelar',()=>{reviewEditing=false;form.remove();}));
 form.addEventListener('submit',e=>{e.preventDefault();const values=fields.map(f=>f.value);if(!R.reviewTurn(values,cb.checked)){msg.textContent='Introduce dos horas válidas, o cuatro sin solapamientos, o confirma que no hay turno.';return;}if(!storeReview(R.reviewKey(r),{values,off:cb.checked})){msg.textContent='No se ha podido guardar la corrección local.';return;}reviewEditing=false;updateBar(target);renderCurrent(root._grupoOffsetDias||0);});
 card.appendChild(form);
}
function manualDocReview(container,f,target){
 const key=R.manualDocumentKey(f.source),existing=loadManual()[key]||[];
 const label=make('div',R.documentHint(f.source),'color:#fbbf24;font-size:10px');container.appendChild(label);
 if(f.error){const http=String(f.error).match(/HTTP (\d{3})/);const reason=http?'Drive no ha entregado el PDF (HTTP '+http[1]+'). Puedes abrir el original y reintentar.':/Drive no entregó|descarga aplazada/i.test(f.error)?'Drive ha rechazado o aplazado la descarga automática; el original se puede consultar desde el enlace.':/abort|tiempo agotado|failed to fetch|network/i.test(f.error)?'No se pudo completar la descarga o lectura a tiempo.':'No se pudo interpretar con seguridad.';container.appendChild(make('div',f.error.includes('escaneada')?'No se ha encontrado texto legible en el cuadrante.':reason,'color:#fbbf24'));}
 for(const v of existing){
   const line=make('div',prettyDate(v.date)+' · '+v.name+' · '+(v.off?'Sin turno':v.values.filter(Boolean).join(' – ')), 'margin:5px 0;color:#a7f3d0');
   line.appendChild(makeButton('Quitar corrección local',()=>{if(storeManual(key,existing.filter(x=>x!==v))){reviewEditing=false;updateBar(target);renderCurrent(root._grupoOffsetDias||0);}}));container.appendChild(line);
 }
 container.appendChild(makeButton('Añadir horario verificado del PDF',()=>{
   if(!permittedSession()||container.querySelector('form'))return;reviewEditing=true;
   const form=make('form',null,'border:1px solid rgba(148,163,184,.35);padding:8px;margin-top:8px;border-radius:8px');
   const input=(name,type,value='')=>{let label=make('label',name,'display:block;margin:4px 0');const el=make('input',null,'display:block;width:100%;min-width:0;background:#17243a;color:white;border:1px solid #53667c;padding:5px;border-radius:5px');el.type=type;el.value=value;label.appendChild(el);form.appendChild(label);return el;};
   const date=input('Fecha real impresa','date',R.iso(target)),nomina=input('Nómina tal como figura en PDF','text'),name=input('Nombre completo impreso','text');
   nomina.inputMode='numeric';
   const times=['Entrada 1','Salida 1','Entrada 2','Salida 2'].map(n=>input(n,'time'));
   const lb=make('label',' Confirmo que no hay turno de trabajo','display:block;margin:5px 0');const cb=make('input');cb.type='checkbox';lb.prepend(cb);form.appendChild(lb);
   const msg=make('div','Comprueba el PDF original. Solo se añade a este navegador, no al cuadrante oficial ni a turnos compartidos.','color:#fbbf24;margin:6px 0');form.appendChild(msg);
   const save=make('button','Guardar horario local','font-size:11px;padding:6px');save.type='submit';save.className='calc-small-btn';form.appendChild(save);form.appendChild(makeButton('Cancelar',()=>{reviewEditing=false;form.remove();}));
   form.addEventListener('submit',e=>{e.preventDefault();const record={date:date.value,nomina:nomina.value.trim(),name:name.value.trim(),values:times.map(x=>x.value),off:cb.checked};const v=R.makeManualRecord(f.source,record);if(!v){msg.textContent='Verifica fecha, nómina, nombre y horas antes de guardar.';return;}if(v.date.slice(0,7)!==R.monthKey(target)){msg.textContent='Navega al mes exacto de la fecha para introducirla.';return;}const orig=loader.day(new Date(v.date+'T12:00:00'))?.map.get(v.id);if(orig&&(orig.identityConflict||orig.state==='ok'||orig.official.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toUpperCase()!==v.official.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toUpperCase())){msg.textContent='Ya existe un registro identificado. Usa una incidencia concreta; no se sustituye un turno confirmado.';return;}const rows=loadManual()[key]||[];if(!storeManual(key,[...rows.filter(x=>!(x.date===record.date&&x.nomina.replace(/^0+(?=\d)/,'')===v.id)),record])){msg.textContent='No se ha podido guardar.';return;}reviewEditing=false;updateBar(target);renderCurrent(root._grupoOffsetDias||0);});
   container.appendChild(form);
 }));
}
function updateBar(target,pending=false){
 const el=document.getElementById('cta-pdf-roster-status'),badge=document.getElementById('cta-pdf-roster-badge'),toggle=document.getElementById('cta-pdf-roster-mode'),refresh=document.getElementById('cta-pdf-roster-refresh'),errors=document.getElementById('cta-pdf-roster-errors');
 if(!el)return;
 const badgeSet=(text,color,title)=>{if(badge){badge.textContent=text;badge.style.color=color;badge.title=title||text;}};
 toggle.textContent=manual?'📄 Usar PDF automáticos':'📥 Usar Excel manual';
 refresh.disabled=manual||pending||((loader.day(target)?.retryAfter||0)>Date.now());toggle.setAttribute('aria-pressed',String(manual));
 if(manual){errors.hidden=true;errors.textContent='';el.textContent='Excel importado manualmente · conserva la información local';el.style.color='var(--gray)';badgeSet('Excel','var(--gray)','Modo Excel manual');return;}
 if(!getGrant()){errors.hidden=true;errors.textContent='';el.textContent='Vincula tu cuenta de Google una vez para consultar los turnos privados.';el.style.color='#fbbf24';badgeSet('🔒 Vincular','#fbbf24',el.textContent);return;}
 const d=loader.day(target);
 if(!d){errors.hidden=true;errors.textContent='';const p=loader.progress?.(target);el.textContent=p?.phase==='private'?'Cargando turnos privados…':p?.phase==='pdf'&&p.total?'Leyendo '+p.done+'/'+p.total+' PDF publicados…':pending?'Buscando PDF publicados en Drive…':'Buscando PDF para la fecha seleccionada…';el.style.color='var(--gray)';badgeSet(p?.total?'PDF '+p.done+'/'+p.total:'PDF…','var(--gray)',el.textContent);return;}
 const context=R.iso(target)+'|'+(typeof _ctaCompSector!=='undefined'?_ctaCompSector:'AMBOS');if(context!==reviewContext){reviewEditing=false;reviewContext=context;}
 const reviews=loadReviews(),effective=effectiveDay(d,target),vals=[...effective.map.values()],verified=vals.filter(x=>x.state==='ok').length,doubts=vals.filter(x=>x.state==='unknown').length;
 const todayGroups=d.groups.length;
 const planned=sector=>vals.filter(x=>x.source.sector===sector&&x.state==='ok'&&x.turn?.e1&&!x.turn.disponibilidadNoConfirmada&&!x.turn.noVieneInterrogacion).length;
 let parts=[prettyDate(R.iso(target)),...(d.privateCache?['Turnos privados']:[]),d.files+' PDF del día · '+todayGroups+'/6 colectivos',planned('Rampa')+' con horario Rampa · '+planned('PAX')+' con horario PAX'];
 if(doubts+d.mismatches)parts.push((doubts+d.mismatches)+' por revisar');
 const localCount=vals.filter(x=>x.reviewed).length;if(localCount)parts.push(localCount+' corregidos localmente');
 if(d.errors.length)parts.push(d.errors.length+' PDF/carpetas sin leer');
 if(d.retryAfter>Date.now())parts.push('Drive no permite descargar ahora · reintento desde '+new Date(d.retryAfter).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'}));
 if(R.monthKey(R.prev(target))!==R.monthKey(target)&&!loader.day(R.prev(target)))parts.push('madrugada anterior pendiente');
 if(d.cached)parts.push('Guardado '+new Date(d.checked).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'})+(d.stale?' · no se pudo actualizar':d.privateCache?' · verificando servicio privado':' · verificando Drive'));else if(d.privateCache)parts.push('Copia comprobada '+new Date(d.checked).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'}));
 if(pending&&!d.cached&&!(d.retryAfter>Date.now()))parts.push('actualizando…');
 el.textContent=parts.join(' · ');el.style.color=d.errors.length||doubts||d.mismatches||todayGroups<6?'#fbbf24':'#4ade80';
 const pdfRead=d.documents.filter(x=>x.input).length,pdfTotal=d.documents.length,issueCount=doubts+d.mismatches+d.errors.length;
 if(d.stale)badgeSet('⚠ Guardado','#fbbf24',el.textContent);else if(d.cached)badgeSet('↻ Guardado','#93c5fd',el.textContent);else if(d.errors.length&&!pdfRead)badgeSet(getGrant()?'⚠ Reintentar':'🔒 Vincular','#fbbf24',el.textContent);else badgeSet((issueCount?'⚠ ':'✓ ')+pdfRead+'/'+pdfTotal+' PDF'+(issueCount?' · '+issueCount:''),el.style.color,el.textContent);
 if(reviewEditing)return;
 errors.hidden=false;
 if(!errors.querySelector('summary'))errors.appendChild(make('summary','Comprobar documentos e incidencias','cursor:pointer;font-size:11px;padding:5px 0;color:#93c5fd'));
 if(!errors.open||document.getElementById('cta-comp-extras')?.hidden)return; // Closed panels stay out of the hot path.
 const nextDetailKey=context+'|'+reviewScope+'|'+JSON.stringify(reviews)+'|'+JSON.stringify(loadManual());
 if(detailData===d&&detailKey===nextDetailKey&&errors.querySelector('details'))return;
 detailData=d;detailKey=nextDetailKey;
 let docsOpen=errors.querySelector('details')?.open||false;
 while(errors.children.length>1)errors.lastElementChild.remove();
 const detail=make('div',null,'font-size:11px;line-height:1.35;padding:3px;color:#cbd5e1');
 const docDetails=make('details');docDetails.open=docsOpen;docDetails.appendChild(make('summary','PDF leídos ('+d.documents.filter(x=>x.input).length+'/'+d.documents.length+')','cursor:pointer;color:#a5b4fc;margin:3px 0'));
 for(const f of d.documents){if(!matchingSector(f))continue;const line=make('div',null,'padding:4px 0;border-bottom:1px solid rgba(148,163,184,.15)');line.appendChild(sourceLink({source:f.source}));if(f.input){const ds=f.input.dates;line.appendChild(make('div',prettyDate(ds[0].key)+' a '+prettyDate(ds.at(-1).key)+' · '+f.input.employees.length+' empleados'+(ds.some(x=>x.key===R.iso(target))?' · incluye este día':'')));}else manualDocReview(line,f,target);docDetails.appendChild(line);}
 detail.appendChild(docDetails);
 detail.appendChild(make('div','Los recuentos anteriores son horarios del PDF antes de aplicar cambios de turno y filtros. Las celdas vacías son no operativas; las incidencias tampoco cuentan como presencia.','font-size:10px;color:var(--gray);margin:5px 0'));
 let scope=make('div',null,'display:flex;gap:5px;margin:5px 0');for(const [v,label] of [['day','Este día'],['month','Todo el mes']]){let b=makeButton(label,()=>{reviewScope=v;updateBar(target);});b.classList.toggle('active',reviewScope===v);scope.appendChild(b);}detail.appendChild(scope);
 let rows=[];
 const dates=reviewScope==='month'?Array.from({length:new Date(target.getFullYear(),target.getMonth()+1,0).getDate()},(_,i)=>new Date(target.getFullYear(),target.getMonth(),i+1)):[target];
 for(let date of dates){const day=loader.day(date);if(!day)continue;for(let r of day.map.values()){if(r.state==='unknown'&&matchingSector(r))rows.push(r);}}
 let pendingRows=rows.filter(r=>!reviews[R.reviewKey(r)]).length;
 detail.appendChild(make('div',rows.length?pendingRows+' incidencias pendientes · '+(rows.length-pendingRows)+' revisadas':d.errors.length?'Hay PDF sin leer; aún no se pueden evaluar todas las celdas':'Sin incidencias en este alcance','font-weight:600;margin:6px 0;color:'+(pendingRows||d.errors.length?'#fbbf24':'#4ade80')));
 if(d.errors.length){const folderErrors=d.errors.filter(x=>!String(x).includes('(PDF no interpretable)'));for(const err of folderErrors)detail.appendChild(make('div',err,'color:#fbbf24'));if(d.documents.some(x=>!x.input))detail.appendChild(make('div','Hay archivos no interpretados: comprueba la lista PDF leídos. No se asignan fechas inventadas.','color:#fbbf24'));}
 const list=make('div',null,'max-height:360px;overflow:auto;overscroll-behavior:contain');
 for(const r of rows){
   const key=R.reviewKey(r),saved=reviews[key],card=make('div',null,'padding:7px;border-radius:8px;margin:4px 0;background:rgba(148,163,184,.08);border:1px solid rgba(148,163,184,.15)');
   card.appendChild(make('div',prettyDate(r.date)+' · '+r.category,'font-size:10px;color:#93c5fd'));
   card.appendChild(make('div',r.official,'font-size:12px;font-weight:600'));
   card.appendChild(make('div',saved?'✓ Revisado en este dispositivo':r.reason||'Horario sin confirmar','color:'+(saved?'#4ade80':'#fbbf24')));
   if(r.printedTimes?.length)card.appendChild(make('div','Horas impresas: '+r.printedTimes.join(' · ')));
   for(const ref of r.references||[])card.appendChild(sourceLink(ref));
   if(r.date!==R.iso(target))card.appendChild(makeButton('Ir a este día',()=>{reviewEditing=false;reviewScope='day';let x=new Date(r.date+'T12:00:00');root._grupoOffsetDias=Math.round((x-new Date(new Date().getFullYear(),new Date().getMonth(),new Date().getDate(),12))/86400000);refrescarCompanerosPanel(root._grupoOffsetDias,false);}));
   if(!r.identityConflict){card.appendChild(makeButton(saved?'Editar corrección local':'Revisar / corregir',()=>showReviewEditor(card,r,target)));if(saved)card.appendChild(makeButton('Deshacer',()=>{if(storeReview(key,null)){reviewEditing=false;updateBar(target);renderCurrent(root._grupoOffsetDias||0);}}));}
   list.appendChild(card);
 }
 detail.appendChild(list);errors.appendChild(detail);
}
function renderCurrent(offset){
 if(!isOpen()||Number(root._grupoOffsetDias||0)!==Number(offset||0))return;
 if(root._grupoVistaHoras)renderCompanerosTimeline(offset,false);else renderCompanerosDia(offset,false);
}
async function syncOffset(offset,force=false){
 const target=targetDate(offset);
 if(reviewEditing&&force)reviewEditing=false;
 if(manual){updateBar(target);return;}
 if(!isOpen())return;
 // No new reads on the sign-in screen; use the existing authorised CTA session.
 if(!permittedSession()){const el=document.getElementById('cta-pdf-roster-status'),b=document.getElementById('cta-pdf-roster-badge');if(el)el.textContent='Inicia sesión para consultar turnos publicados.';if(b){b.textContent='Inicia sesión';b.style.color='#fbbf24';}return;}
 if(!getGrant()){loader.clear();updateBar(target);renderCurrent(offset);return;}
 const prior=R.prev(target),priorNeeded=R.monthKey(prior)!==R.monthKey(target)&&R.monthKey(prior)>='2027-01';
 // The button already rendered the current date/filter synchronously. Do not fetch or repaint it again while fresh.
 const ready=loader.fresh(target)&&(!priorNeeded||loader.fresh(prior));
 if(!force&&ready){updateBar(target,false);return;}
 const seq=++loadSeq;busy=true;updateBar(target,true);
 const active=()=>seq===loadSeq&&Number(root._grupoOffsetDias||0)===Number(offset||0);
 let shown=loader.day(target),shownPrior=loader.day(prior);
 const paintIfChanged=()=>{
  if(!active())return;
  const now=loader.day(target),prevDay=loader.day(prior);
  if(now!==shown||prevDay!==shownPrior){shown=now;shownPrior=prevDay;renderCurrent(offset);}
 };
 try{
  // Hydrate only missing data. A disk cache may be shown immediately while verifying the remote.
  if(!shown||priorNeeded&&!shownPrior){await Promise.all([!shown?loader.hydrate(target):Promise.resolve(),...(priorNeeded&&!shownPrior?[loader.hydrate(prior)]:[])]);paintIfChanged();}
  if(typeof cargarCambiosTurnosCompartidos==='function'){cargarCambiosTurnosCompartidos(target.getFullYear(),false);if(priorNeeded&&prior.getFullYear()!==target.getFullYear())cargarCambiosTurnosCompartidos(prior.getFullYear(),false);}
  await loader.ensure(target,force,false);
  paintIfChanged();
  if(priorNeeded){await loader.ensurePrior(target,force);paintIfChanged();}
 }catch(e){console.warn('Lectura de PDF de CTA no disponible');}
 finally{if(seq===loadSeq){busy=false;if(active())updateBar(target,false);}}
}
root._ctaPdfMapParaDia=function(target,identity=false){
 if(manual)return null;
 if(!permittedSession()||!getGrant())return identity?null:{};
 let day=effectiveDay(loader.day(target),target),old=effectiveDay(loader.day(R.prev(target)),R.prev(target));
 // For the view, never silently pull a different year's month from the legacy import.
 if(!day)return identity?null:{}; // Never show only yesterday's overnight shift while today's PDFs are loading.
 if(identity&&!(day?.map.size||old?.map.size))return null;
 return R.createMap(day,old,target,formatNombre);
};
root._ctaPdfSyncForOffset=syncOffset;
root._ctaPdfUsaManual=()=>manual;
root._ctaPdfToggleManual=function(){reviewEditing=false;manual=!manual;let o=root._grupoOffsetDias||0;loadSeq++;busy=false;updateBar(targetDate(o));renderCurrent(o);if(!manual)syncOffset(o,false);};
let linkButton=null,authBox=null,authStatus=null,googleHolder=null;
 function refreshLink(){if(linkButton)linkButton.textContent=getGrant()?'🔒 Turnos privados conectados':'🔒 Vincular turnos privados';}
 function openPrivate(){
  if(!permittedSession()||!authBox)return;
  ctaCompToggleExtras(true);authBox.hidden=false;
  if(getGrant()){authStatus.textContent='Conectado. Se consultará la copia privada actualizada.';return;}
  authStatus.textContent='Confirma tu cuenta Google una sola vez en este dispositivo.';
  let tries=0;
  function showGoogle(){
   if(root.google?.accounts?.id&&typeof initGoogle==='function'){
    initGoogle();googleHolder.replaceChildren();root.google.accounts.id.renderButton(googleHolder,{theme:'outline',size:'medium',text:'signin_with',width:230,state:BUTTON_STATE});
   }else if(++tries<30)setTimeout(showGoogle,200);else authStatus.textContent='Google no está disponible. Recarga la página y vuelve a intentarlo.';
  }
  showGoogle();
 }
 root._ctaPrivateRosterCredential=function(response){
  if(response?.state!==BUTTON_STATE)return false;
  (async()=>{
   if(!permittedSession()||!response.credential)return;
   try{
    authStatus.textContent='Verificando acceso privado…';
    const result=await postPrivate({action:'authorize',credential:response.credential});
    if(!result.ok||!result.token||String(result.email||'').toLowerCase()!==currentEmail())throw Error('Cuenta no autorizada para las pruebas.');
    localStorage.setItem(TOKEN_KEY,JSON.stringify({email:currentEmail(),token:result.token,until:Date.now()+Math.min(Number(result.expiresIn)||0,604800)*1000-60000}));
    refreshLink();authBox.hidden=true;loader.clear();loadSeq++;busy=false;manual=false;prewarmed='';syncOffset(root._grupoOffsetDias||0,true);
   }catch(e){authStatus.textContent='No se ha podido vincular. Comprueba que has elegido la cuenta autorizada.';}
  })();
  return true;
 };
 root._ctaPrivateRosterClear=function(){clearGrant();loader.useAccount('');};
 root._ctaPdfForceRefresh=function(){const d=loader.day(targetDate(root._grupoOffsetDias||0));if(!getGrant()){openPrivate();return;}syncOffset(root._grupoOffsetDias||0,true);};
 const extra=document.querySelector('#cta-comp-extras .cta-comp-extra-grid');
 if(extra){
  linkButton=makeButton('🔒 Vincular turnos privados',openPrivate);linkButton.id='cta-private-connect';extra.appendChild(linkButton);
  authBox=make('div',null,'padding:6px;border:1px solid rgba(148,163,184,.3);border-radius:8px;margin:6px 0');authBox.hidden=true;
  authStatus=make('div','Confirma tu cuenta Google.','font-size:11px;color:#93c5fd;margin-bottom:5px');authBox.appendChild(authStatus);googleHolder=make('div');authBox.appendChild(googleHolder);
  authBox.appendChild(makeButton('Cerrar',()=>{authBox.hidden=true;}));extra.after(authBox);refreshLink();
 }
const issuePanel=document.getElementById('cta-pdf-roster-errors');
if(issuePanel)issuePanel.addEventListener('toggle',()=>{if(issuePanel.open&&isOpen())updateBar(targetDate(root._grupoOffsetDias||0));});
root._ctaPdfRefreshStatus=()=>{if(isOpen())updateBar(targetDate(root._grupoOffsetDias||0));};
root._ctaPdfFindCambio=R.findChange;
root._ctaPdfEmptyMessage=function(){if(manual)return '📋 Importa el Excel del grupo primero';if(!getGrant())return '🔒 Vincula tus turnos privados pulsando el botón Vincular.';const date=targetDate(root._grupoOffsetDias||0),d=loader.day(date);if(d&&d.errors.length&&!d.files)return !getGrant()?'🔒 Vincula los turnos privados con Google (solo una vez).':'⚠ No se han podido actualizar los turnos. Consulta Más.';if(d&&!d.files)return '📄 No hay PDF publicados para esta fecha.';return '📄 Cargando turnos publicados. Se mostrarán en cuanto estén leídos.';};
async function prewarm(){if(manual||!permittedSession()||!getGrant())return;const date=targetDate(0),key=activeSession+'|'+R.monthKey(date);if(prewarmed===key)return;prewarmed=key;try{if(loader.hydrate)await loader.hydrate(date);await loader.ensure(date,false,false);if(isOpen()&&Number(root._grupoOffsetDias||0)===0){updateBar(date);renderCurrent(0);}}catch(e){}}
 setTimeout(prewarm,100);setInterval(prewarm,15000);
 setInterval(()=>{if(isOpen()&&!manual&&!busy&&!reviewEditing)syncOffset(root._grupoOffsetDias||0,false);},120000);
}
let attempts=0,started=false,timer=null;
function start(){if(started)return;if(root.__ctaStorageBooted&&typeof ROOT_ID!=='undefined'&&typeof turnoChildren==='function'){started=true;init();if(document.getElementById('calc-panel')?.classList.contains('show'))root._ctaPdfSyncForOffset(root._grupoOffsetDias||0,false);return;}if(++attempts<600){if(!timer)timer=setTimeout(()=>{timer=null;start();},100);}else{const el=document.getElementById('cta-pdf-roster-status'),b=document.getElementById('cta-pdf-roster-badge');if(el)el.textContent='No se ha podido iniciar la lectura automática. Pulsa Reintentar.';if(b){b.textContent='⚠ Reintentar';b.style.color='#fbbf24';}}}
root._ctaPdfForceRefresh=()=>{attempts=0;start();};start();
})(window);


}
