(()=>{'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const api=()=>window.AeroOS,desk=()=>window.AeroOSDesktop;
const motion=()=>!!api()?.preferences.get('motion',false);
const soundOn=()=>api()?.preferences.get('sounds',true)!==false;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let audioUnlocked=false,startupPlayed=false;
function playStartup(){if(startupPlayed||!soundOn())return;startupPlayed=true;try{const a=new Audio('assets/sounds/startup.mp3');a.volume=.35;a.play().catch(()=>{startupPlayed=false})}catch{startupPlayed=false}}
window.addEventListener('load',playStartup,{once:true});
document.addEventListener('pointerdown',()=>{audioUnlocked=true;playStartup()},{once:true});
document.addEventListener('keydown',()=>{audioUnlocked=true;playStartup()},{once:true});
function tone(freq=620,duration=.075){
 if(!soundOn()||!audioUnlocked)return;
 try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const ctx=new C(),osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.045,ctx.currentTime+.012);gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+duration);osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+duration+.02);osc.onended=()=>ctx.close()}catch{}
}
const transition=document.createElement('div');transition.id='aeroos-session-transition';transition.innerHTML='<img src="assets/misc/Logo.png" alt=""><p>Signing out…</p>';document.body.append(transition);
window.addEventListener('aeroos:session-ending',e=>{const reason=e.detail?.reason||'logout';transition.querySelector('p').textContent=reason==='restart'?'Restarting aeroOS…':reason==='shutdown'?'Shutting down…':'Signing out…';transition.classList.add('open');tone(430,.16)});
function layer(){return $('#window-layer')}
const snapClasses=['is-snapped-left','is-snapped-right','is-snapped-top-left','is-snapped-top-right','is-snapped-bottom-left','is-snapped-bottom-right'];
function saveBounds(w){if(w.dataset.restoreBounds)return;const r=w.getBoundingClientRect(),l=layer().getBoundingClientRect();w.dataset.restoreBounds=JSON.stringify({left:r.left-l.left,top:r.top-l.top,width:r.width,height:r.height})}
function restore(w){
 if(!w.classList.contains('is-maximized')&&!snapClasses.some(c=>w.classList.contains(c)))return;
 let b;try{b=JSON.parse(w.dataset.restoreBounds||'null')}catch{}
 w.classList.remove('is-maximized',...snapClasses);
 if(b){w.style.left=b.left+'px';w.style.top=b.top+'px';w.style.width=b.width+'px';w.style.height=b.height+'px';w.style.transform='none'}
 delete w.dataset.restoreBounds;
}
function maximize(w){if(w.classList.contains('is-maximized')||snapClasses.some(c=>w.classList.contains(c))){restore(w);return}saveBounds(w);w.classList.remove(...snapClasses);w.classList.add('is-maximized');w.style.left='0';w.style.top='0';w.style.width='100%';w.style.height='100%';w.style.transform='none';desk()?.focusWindow(w)}
function zoneAt(x,y){const m=26,top=34,bottom=window.innerHeight-26;if(x<m&&y<top)return 'is-snapped-top-left';if(x>innerWidth-m&&y<top)return 'is-snapped-top-right';if(x<m&&y>bottom)return 'is-snapped-bottom-left';if(x>innerWidth-m&&y>bottom)return 'is-snapped-bottom-right';if(y<top)return 'max';if(x<m)return 'is-snapped-left';if(x>innerWidth-m)return 'is-snapped-right';return ''}
const preview=document.createElement('div');preview.id='aeroos-snap-preview';document.body.append(preview);
function previewZone(zone){if(!zone){preview.style.display='none';return}const r=layer().getBoundingClientRect();let x=r.left,y=r.top,w=r.width,h=r.height;if(zone==='is-snapped-left')w/=2;else if(zone==='is-snapped-right'){x+=r.width/2;w/=2}else if(zone==='is-snapped-top-left'){w/=2;h/=2}else if(zone==='is-snapped-top-right'){x+=r.width/2;w/=2;h/=2}else if(zone==='is-snapped-bottom-left'){y+=r.height/2;w/=2;h/=2}else if(zone==='is-snapped-bottom-right'){x+=r.width/2;y+=r.height/2;w/=2;h/=2}preview.style.display='block';preview.style.left=x+'px';preview.style.top=y+'px';preview.style.width=w+'px';preview.style.height=h+'px'}
function snap(w,zone){if(!zone)return;if(zone==='max'){maximize(w);tone(760);return}saveBounds(w);w.classList.remove('is-maximized',...snapClasses);w.classList.add(zone);w.style.transform='none';w.style.left=zone.includes('right')?'50%':'0';w.style.top=zone.includes('bottom')?'50%':'0';w.style.width='50%';w.style.height='50%';if(zone==='is-snapped-left'||zone==='is-snapped-right')w.style.height='100%';desk()?.focusWindow(w);tone(760)}
function bindResize(w){
 if(w.querySelector('.aero-resize-handle'))return;
 const h=document.createElement('div');h.className='aero-resize-handle';h.setAttribute('role','separator');h.setAttribute('aria-label','Resize window');w.append(h);
 h.addEventListener('pointerdown',e=>{if(e.button!==0||w.classList.contains('is-maximized'))return;e.preventDefault();e.stopPropagation();desk()?.focusWindow(w);const r=w.getBoundingClientRect(),startX=e.clientX,startY=e.clientY,startW=r.width,startH=r.height;h.setPointerCapture?.(e.pointerId);const move=ev=>{w.style.width=Math.max(280,startW+ev.clientX-startX)+'px';w.style.height=Math.max(190,startH+ev.clientY-startY)+'px'};const stop=()=>{h.removeEventListener('pointermove',move);h.removeEventListener('pointerup',stop);h.removeEventListener('pointercancel',stop)};h.addEventListener('pointermove',move);h.addEventListener('pointerup',stop,{once:true});h.addEventListener('pointercancel',stop,{once:true})});
}
function bindWindow(w){
 if(w.dataset.stage2Bound)return;w.dataset.stage2Bound='1';
 const bar=w.querySelector('.aero-titlebar');if(!bar)return;
 bar.onmousedown=null;bar.ondblclick=e=>{if(e.target.closest('.aero-window-controls'))return;maximize(w)};
 bar.addEventListener('pointerdown',e=>{
  if(e.button!==0||e.target.closest('.aero-window-controls'))return;
  desk()?.focusWindow(w);
  if(w.classList.contains('is-maximized')||snapClasses.some(c=>w.classList.contains(c))){
   restore(w);const rr=w.getBoundingClientRect(),lr=layer().getBoundingClientRect();w.style.left=Math.max(0,e.clientX-lr.left-rr.width/2)+'px';w.style.top=Math.max(0,e.clientY-lr.top-14)+'px';
  }
  const r=w.getBoundingClientRect(),lr=layer().getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
  let zone='';w.classList.add('is-dragging');bar.setPointerCapture?.(e.pointerId);
  const move=ev=>{const x=Math.max(-r.width+90,Math.min(lr.width-90,ev.clientX-lr.left-dx)),y=Math.max(0,Math.min(lr.height-30,ev.clientY-lr.top-dy));w.style.left=x+'px';w.style.top=y+'px';w.style.transform='none';zone=zoneAt(ev.clientX,ev.clientY);previewZone(zone)};
  const stop=ev=>{bar.removeEventListener('pointermove',move);bar.removeEventListener('pointerup',stop);bar.removeEventListener('pointercancel',stop);w.classList.remove('is-dragging');previewZone('');if(zone)snap(w,zone)};
  bar.addEventListener('pointermove',move);bar.addEventListener('pointerup',stop,{once:true});bar.addEventListener('pointercancel',stop,{once:true});
 });
 bindResize(w);
 if(!w.dataset.positioned){const count=all('.aero-window').indexOf(w),lr=layer().getBoundingClientRect();if(!w.style.left||w.style.transform.includes('translateX')){const width=Math.min(900,lr.width-24);w.style.left=Math.max(12,(lr.width-width)/2+count*26)+'px';w.style.top=Math.max(12,28+count*24)+'px';w.style.transform='none'}w.dataset.positioned='1'}
}
function refreshDock(){
 const windows=desk()?.getWindows()||[];
 all('#dock li[data-title]').forEach(li=>{const name=li.dataset.title;li.classList.toggle('is-running',windows.some(w=>w.dataset.app===name))});
}
const mission=document.createElement('section');mission.id='aeroos-mission-control';mission.setAttribute('aria-hidden','true');mission.innerHTML='<div class="mc-shell"><div class="mc-heading"><h2>Mission Control</h2><button class="mc-close" type="button">Done</button></div><div class="mc-grid"></div></div>';document.body.append(mission);
const mcGrid=mission.querySelector('.mc-grid');
function showMissionControl(force){const open=typeof force==='boolean'?force:!mission.classList.contains('open');if(!open){mission.classList.remove('open');mission.setAttribute('aria-hidden','true');return}const windows=desk()?.getWindows()||[];mcGrid.replaceChildren();if(!windows.length){const empty=document.createElement('div');empty.className='mc-empty';empty.textContent='No open windows. Open an app to see it here.';mcGrid.append(empty)}windows.forEach(w=>{const card=document.createElement('div');card.className='mc-card';card.setAttribute('role','button');card.tabIndex=0;const app=w.dataset.app||'Application',previewBox=document.createElement('div');previewBox.className='mc-preview';const img=document.createElement('img');img.src='assets/img/apps/'+app+'.png';img.alt='';img.onerror=()=>{img.onerror=null;img.src='assets/img/apps/Finder.png'};const name=document.createElement('span');name.textContent=app;previewBox.append(img,name);const meta=document.createElement('div');meta.className='mc-meta';const title=document.createElement('span');title.textContent=app;const state=document.createElement('small');state.textContent=w.classList.contains('is-minimized')?'Minimized':w.classList.contains('is-maximized')?'Full screen':'Open';meta.append(title,state);card.append(previewBox,meta);const close=document.createElement('button');close.type='button';close.className='mc-x';close.textContent='×';close.setAttribute('aria-label','Close '+app);close.addEventListener('click',e=>{e.stopPropagation();desk()?.closeWindow(w);showMissionControl(true)});card.append(close);card.addEventListener('click',()=>{desk()?.focusWindow(w);showMissionControl(false)});card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();desk()?.focusWindow(w);showMissionControl(false)}});mcGrid.append(card)});mission.classList.add('open');mission.setAttribute('aria-hidden','false')}
mission.querySelector('.mc-close').addEventListener('click',()=>showMissionControl(false));mission.addEventListener('click',e=>{if(e.target===mission)showMissionControl(false)});
const widgets=document.createElement('aside');widgets.id='desktop-widgets';document.body.append(widgets);
function widgetButton(label,action){const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',action);return b}
function renderCalendarCard(card){const d=new Date(),grid=document.createElement('div');grid.className='widget-calendar';const first=new Date(d.getFullYear(),d.getMonth(),1).getDay(),count=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();['S','M','T','W','T','F','S'].forEach(x=>{const el=document.createElement('span');el.textContent=x;el.style.fontWeight='700';grid.append(el)});for(let i=0;i<first;i++)grid.append(document.createElement('span'));for(let n=1;n<=count;n++){const el=document.createElement('span');el.textContent=n;if(n===d.getDate())el.className='today';grid.append(el)}card.append(grid,widgetButton('Open Calendar',()=>desk()?.openApp('Calendar')))}
function renderWidgets(){const list=api()?.preferences.get('desktopWidgets',[])||[];widgets.replaceChildren();widgets.hidden=!list.length&&!api()?.preferences.get('widgets',false);if(!list.length){if(!widgets.hidden){const empty=document.createElement('div');empty.className='widget-card';empty.textContent='No widgets yet. Right-click the desktop and choose Add Widget.';widgets.append(empty)}return}list.forEach(type=>{const card=document.createElement('section');card.className='widget-card';const head=document.createElement('div');head.className='widget-head';const name=document.createElement('strong');name.textContent=({clock:'Clock',weather:'Weather',calendar:'Calendar',notes:'Notes',music:'Music'}[type]||type);const remove=widgetButton('×',()=>removeWidget(type));remove.className='widget-remove';remove.setAttribute('aria-label','Remove '+name.textContent+' widget');head.append(name,remove);card.append(head);if(type==='clock'){const time=document.createElement('div');time.className='widget-time';time.dataset.widgetClock='';const date=document.createElement('div');date.className='widget-date';date.dataset.widgetDate='';card.append(time,date)}if(type==='calendar')renderCalendarCard(card);if(type==='weather'){const status=document.createElement('div');status.className='widget-weather';status.textContent='Weather needs your location.';card.append(status,widgetButton('Open Weather',()=>desk()?.openApp('Weather')));if(navigator.geolocation)navigator.geolocation.getCurrentPosition(async pos=>{try{const u='https://api.open-meteo.com/v1/forecast?latitude='+pos.coords.latitude+'&longitude='+pos.coords.longitude+'&current=temperature_2m,weather_code&timezone=auto',r=await fetch(u);if(!r.ok)throw Error();const j=await r.json();status.textContent=Math.round(j.current.temperature_2m)+'° · '+weatherLabel(j.current.weather_code)}catch{status.textContent='Weather data is unavailable right now.'}},()=>{status.textContent='Allow location access to show local weather.'},{maximumAge:900000,timeout:8000})}if(type==='notes'){const note=document.createElement('textarea');note.className='widget-notes';note.placeholder='Quick note…';note.value=api()?.storage.get('widgetNotes','')||'';note.addEventListener('input',()=>api()?.storage.set('widgetNotes',note.value));card.append(note)}if(type==='music')card.append(widgetButton('Open Music',()=>desk()?.openApp('Music')));widgets.append(card)});renderWidgetClock()}
function weatherLabel(code){if(code===0)return'Clear';if([1,2,3].includes(code))return'Cloudy';if([45,48].includes(code))return'Fog';if([51,53,55,61,63,65,80,81,82].includes(code))return'Rain';if([71,73,75,85,86].includes(code))return'Snow';if([95,96,99].includes(code))return'Thunderstorms';return'Current conditions'}
function renderWidgetClock(){const d=new Date();widgets.querySelectorAll('[data-widget-clock]').forEach(x=>x.textContent=d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}));widgets.querySelectorAll('[data-widget-date]').forEach(x=>x.textContent=d.toLocaleDateString([],{weekday:'long',month:'long',day:'numeric'}))}
function addWidget(type){const allowed=['clock','weather','calendar','notes','music'];if(!allowed.includes(type))return false;const list=api()?.preferences.get('desktopWidgets',[])||[];if(!list.includes(type))api()?.preferences.set('desktopWidgets',[...list,type]);api()?.preferences.set('widgets',true);renderWidgets();return true}
function removeWidget(type){api()?.preferences.set('desktopWidgets',(api()?.preferences.get('desktopWidgets',[])||[]).filter(x=>x!==type));renderWidgets()}
function toggleWidgets(force){const visible=typeof force==='boolean'?force:widgets.hidden;api()?.preferences.set('widgets',visible);widgets.hidden=!visible;if(visible&&!widgets.children.length){const empty=document.createElement('div');empty.className='widget-card';empty.textContent='No widgets yet. Right-click the desktop and choose Add Widget.';widgets.append(empty)}}
function init(){
 const layerEl=layer();if(!layerEl||!desk())return;
 all('.aero-window').forEach(bindWindow);refreshDock();
 const stateObserver=new MutationObserver(refreshDock);all('.aero-window').forEach(w=>stateObserver.observe(w,{attributes:true,attributeFilter:['class']}));
 const observer=new MutationObserver(records=>{for(const rec of records)rec.addedNodes.forEach(n=>{if(n.nodeType===1&&n.matches?.('.aero-window')){bindWindow(n);stateObserver.observe(n,{attributes:true,attributeFilter:['class']})}if(n.nodeType===1)n.querySelectorAll?.('.aero-window').forEach(w=>{bindWindow(w);stateObserver.observe(w,{attributes:true,attributeFilter:['class']})})});refreshDock()});
 observer.observe(layerEl,{childList:true,subtree:true});
 const originalFocus=desk().focusWindow;desk().focusWindow=w=>{const out=originalFocus(w);refreshDock();return out};
 const originalClose=desk().closeWindow;desk().closeWindow=w=>{const out=originalClose(w);refreshDock();return out};
 const originalMin=desk().minimizeWindow;desk().minimizeWindow=w=>{const out=originalMin(w);refreshDock();return out};
 const originalMax=desk().maximizeActive;desk().maximizeActive=()=>{const w=desk().getActiveWindow();if(w)maximize(w);refreshDock()};
 desk().showMissionControl=showMissionControl;window.AeroOSStage2={showMissionControl,toggleWidgets,addWidget,removeWidget,refreshDock};
 const saved=api()?.preferences.get('widgets',false);widgets.hidden=saved===false;renderWidgets();setInterval(renderWidgetClock,30000);api()?.subscribe('preferences-changed',detail=>{if(detail.key==='widgets'){widgets.hidden=!detail.value;if(detail.value&&!widgets.children.length)renderWidgets()}if(detail.key==='desktopWidgets')renderWidgets()});
 document.addEventListener('keydown',e=>{
  if(e.key==='F3'||((e.ctrlKey||e.metaKey)&&e.key==='ArrowUp')){e.preventDefault();showMissionControl();return}
  if(e.key==='F4'){e.preventDefault();toggleWidgets();return}
  if(e.key==='Escape'&&mission.classList.contains('open')){showMissionControl(false);return}
 });
 document.addEventListener('click',e=>{const b=e.target.closest('.aero-window-control[data-a="max"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const w=b.closest('.aero-window');if(w)maximize(w)},{capture:true});
 const dock=$('#dock'),dockImgs=all('#dock li img,#dock .dock-downloads img');
 dock?.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||document.body.classList.contains('no-dock-magnify'))return;dockImgs.forEach(img=>{const r=img.getBoundingClientRect(),dist=Math.abs(e.clientX-(r.left+r.width/2)),scale=dist>100?1:1+(.34*(1-dist/100));img.style.transform='scale('+scale.toFixed(3)+')';img.style.transformOrigin='bottom center'})});
 dock?.addEventListener('pointerleave',()=>dockImgs.forEach(img=>{img.style.transform='';}));
}
if(document.readyState==='complete')init();else window.addEventListener('load',init,{once:true});
})();