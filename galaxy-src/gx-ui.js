// ═══════════════════════════════════════════════════════════
// GALAXY HQ — SCREENS
// ═══════════════════════════════════════════════════════════
function renderStarsBar(){
  var spendable=S.stars||0;
  var total=Math.max(S.totalStarsEarned||0,spendable);
  var goal=S.weeklyStarGoal||100;
  var weeklyEarned=getWeeklyStars();
  var pct=Math.min(100,Math.round(weeklyEarned/goal*100));
  var rank=getOceanRank(total);
  var el=document.getElementById('starsCount');
  if(el)el.innerHTML='⭐ '+spendable+'<span style="font-size:.7rem;font-weight:600;opacity:.65;margin-left:6px">to spend</span>';
  var meta=document.getElementById('starsMeta');
  if(meta)meta.innerHTML=weeklyEarned+' / '+goal+' this week<br>'+rank.badge+' '+rank.title+'<br><span style="opacity:.6;font-size:.62rem">'+total+' earned total</span>';
  var fill=document.getElementById('progressFill');
  if(fill)fill.style.width=pct+'%';
  var g=gxG(),p=gxPlanetAt();
  var chips=document.getElementById('gxChips');
  if(chips)chips.innerHTML='<span class="gx-chip-stat">⚡ '+(g.fuel||0)+'</span><span class="gx-chip-stat">🧪 '+(g.samples||0)+'</span><span class="gx-chip-stat">📍 '+(p?gxEsc(p.name):'Earth')+'</span>';
}

// ── Home: Mission Control ──
function gxRenderHome(){
  var el=document.getElementById('gxHomeCard'); if(!el)return;
  var g=gxG(),p=gxPlanetAt(),n=gxNextDest(),h='';
  if(!g.introSeen){
    el.innerHTML='<div class="gx-card gx-hero" onclick="gxMaybeIntro()" style="cursor:pointer"><div class="gx-arrive-badge">📡 INCOMING TRANSMISSION</div><div style="font-size:.85rem;margin-top:8px">Director Chen has a message for you. Tap to open!</div></div>';
    return;
  }
  h+='<div class="gx-card gx-hero">';
  h+='<div class="gx-hero-top">'+(p?gxPlanetSvg(p,64):'<div style="font-size:3rem">🌍</div>')
    +'<div style="flex:1"><div class="gx-hero-label">YOU ARE ON</div><div class="gx-hero-name">'+(p?gxEsc(p.name):'Earth')+'</div>'
    +'<div style="font-size:.7rem;color:var(--dim)">'+(p?gxEsc(p.blurb):'Ready for launch!')+'</div></div></div>';
  if(g.mystery.pending){
    h+='<button class="gx-btn" style="background:linear-gradient(135deg,#f472b6,#a78bfa)" onclick="gxMysteryForm()">📡 Unknown planet waiting! Investigate</button>';
  }
  if(p){
    var pr=gxHatchProgress(p),need=GX_CONFIG.hatchNeed,pet2=p.pets[1];
    var hatched=pet2&&g.pets[pet2.id];
    h+='<div class="gx-prog-title">'+(pet2?(hatched?'🥚 '+gxEsc(pet2.name)+' hatched!':'🥚 Mine both materials to hatch a second pet'):'')+'</div>';
    if(pet2&&!hatched){
      h+=p.mats.map(function(m,i){var v=pr[i];return '<div class="gx-bar-row"><span>'+m.emoji+' '+gxEsc(m.name)+'</span><div class="gx-bar"><i style="width:'+Math.round(v/need*100)+'%"></i></div><b>'+v+'/'+need+'</b></div>';}).join('');
    }
    h+='<div class="gx-actions">';
    var canMine=gxCanMine();
    h+='<button class="gx-act'+(canMine?'':' off')+'" onclick="gxMineOpen()"><span>⛏️</span><b>'+(canMine?'Mine! (+'+gxMineAmount()+' 🧪)':'Mined today ✓')+'</b></button>';
    h+='<button class="gx-act" onclick="gxPlayGame()"><span>🎮</span><b>'+gxEsc(p.gameName)+'</b></button>';
    h+='</div>';
  }
  if(n){
    var cost=gxTravelCost(n),have=g.fuel||0,pct=Math.min(100,Math.round(have/cost*100));
    h+='<div class="gx-prog-title">🚀 Next stop: <b>'+gxEsc(n.name)+'</b> · '+cost+' ⚡</div>'
      +'<div class="gx-bar-row"><span>⚡ Fuel</span><div class="gx-bar gx-bar-fuel"><i style="width:'+pct+'%"></i></div><b>'+have+'/'+cost+'</b></div>'
      +'<button class="gx-btn'+(have>=cost?'':' gx-btn-off')+'" onclick="gxTravel()">'+(have>=cost?'🚀 Launch to '+gxEsc(n.name)+'!':'Need '+(cost-have)+' more ⚡')+'</button>';
  } else {
    h+='<div class="gx-prog-title" style="color:var(--gold)">🏆 You explored the whole route! Season 2 is coming at spring break.</div>';
  }
  h+='</div>';
  el.innerHTML=h;
}

// ── Daily Space Fact ──
function renderFactCard(){
  var f=gxFactToday(), g=gxG(), done=g.factDay===gxToday();
  var ft=document.getElementById('factText');if(ft)ft.textContent=f.t;
  var fs=document.getElementById('factSource');if(fs)fs.textContent=f.s;
  Array.prototype.forEach.call(document.querySelectorAll('#factCard .fact-btn'),function(b){b.disabled=done;b.style.opacity=done?'.4':'1';});
  var fi=document.getElementById('factInstr'); if(fi)fi.textContent=done?'Thanks for telling Orcalus! A new fact comes tomorrow.':'Did you learn something new? Tap the one that\'s true for you!';
}
// ── Daily Spanish Space Word ──
function renderWordCard(){
  var el=document.getElementById('wordCard'); if(!el)return;
  var w=gxWordToday(), done=gxG().wordDay===gxToday();
  el.innerHTML='<div class="gx-card gx-word"><div class="fact-eyebrow">🇪🇸 Today\'s Spanish Space Word</div>'
    +'<div class="gx-word-es">'+gxEsc(w.es)+'</div><div class="gx-word-en">'+gxEsc(w.en)+'</div>'
    +'<div class="gx-word-ex">“'+gxEsc(w.ex)+'”</div>'
    +'<div style="display:flex;gap:8px;margin-top:10px"><button class="gx-btn gx-btn2" style="margin:0;flex:1" onclick="gxSpeak(\''+gxEsc(w.es).replace(/'/g,'')+'\')">🔊 Hear it</button>'
    +'<button class="gx-btn'+(done?' gx-btn-off':'')+'" style="margin:0;flex:2" onclick="gxAddWord()">'+(done?'✓ In your dictionary':'➕ Add to dictionary (+1 ⚡)')+'</button></div></div>';
}
function gxSpeak(t){
  try{var u=new SpeechSynthesisUtterance(t);u.lang='es-ES';u.rate=.85;window.speechSynthesis.cancel();window.speechSynthesis.speak(u);}catch(e){showToast('Sound is not available here.');}
}
// ── Orcalus daily message ──
function renderOrcalusMessage(){
  var el=document.getElementById('orcalusMessage'); if(!el)return;
  var m=GX_ORCALUS[Math.floor(Date.now()/86400000)%GX_ORCALUS.length];
  el.innerHTML='<div class="gx-card gx-orc"><div style="flex-shrink:0">'+getOrcalusSuitSvg(52)+'</div>'
    +'<div><div style="font-family:\'Fredoka One\',cursive;font-size:.78rem;color:var(--accent);margin-bottom:3px">Orcalus says...</div>'
    +'<div style="font-size:.8rem;color:var(--text);line-height:1.5">'+gxEsc(m)+'</div></div></div>';
}

// ── Star Map ──
function gxRenderMap(){
  var el=document.getElementById('gxMap'); if(!el)return;
  var g=gxG(),h='<div class="gx-title">🗺️ Star Map</div><div class="gx-sub">Tap a planet to see its card.</div>';
  if(g.mystery.pending)h+='<button class="gx-btn" style="background:linear-gradient(135deg,#f472b6,#a78bfa);margin:0 0 10px" onclick="gxMysteryForm()">📡 Unknown planet waiting! Investigate</button>';
  h+='<div class="gx-route">';
  GX_ALL.forEach(function(p,i){
    if(i===GX_ROUTE.length)h+='<div class="gx-route-div">🌌 The Milky Way chase</div>';
    var state=i<g.at?'done':i===g.at?'here':i===g.at+1?'next':'locked';
    var known=state!=='locked'||i===g.at+1;
    h+='<div class="gx-node '+state+'" onclick="gxPlanetCard('+i+')">'
      +'<div class="gx-node-art">'+(state==='locked'?'<div style="font-size:1.6rem;opacity:.5">🔒</div>':gxPlanetSvg(p,50))+'</div>'
      +'<div class="gx-node-info"><div class="gx-node-name">'+(state==='locked'?'???':gxEsc(p.name))+'</div>'
      +'<div class="gx-node-sub">'+(state==='here'?'📍 You are here':state==='done'?'✓ Visited':state==='next'?'Next stop · '+gxTravelCost(p)+' ⚡':(i===GX_ROUTE.length?'After Pluto':'Locked'))+'</div></div>'
      +'<div class="gx-node-go">'+(state==='next'?'▶':'')+'</div></div>';
  });
  h+='</div>';
  var my=g.mystery.found;
  if(my.length){
    h+='<div class="gx-title" style="margin-top:16px;font-size:1rem">🪐 Planets you discovered</div>';
    my.forEach(function(r,i){var t=GX_MYSTERY.types.filter(function(x){return x.id===r.type;})[0]||{};
      h+='<div class="gx-node done" onclick="gxMyCard('+i+')"><div class="gx-node-art">'+gxPlanetSvg({id:'my'+i,c:t.color||'#a78bfa',milky:false},50)+'</div><div class="gx-node-info"><div class="gx-node-name">'+gxEsc(r.name)+'</div><div class="gx-node-sub">'+gxEsc((t.label||'')+' · '+r.moons+' moon'+(r.moons==='1'?'':'s'))+'</div></div></div>';});
  }
  el.innerHTML=h;
}
function gxPlanetCard(i){
  var g=gxG(),p=GX_ALL[i]; if(!p)return;
  var visited=i<=g.at;
  var h='<div style="text-align:center">'+gxPlanetSvg(p,110)+'</div><div class="gx-ptitle" style="margin-top:4px">'+(visited?gxEsc(p.name):i===g.at+1?gxEsc(p.name):'???')+'</div>';
  if(!visited){
    h+='<div style="text-align:center;font-size:.8rem;color:var(--dim);margin:8px 0">'+(i===g.at+1?'Fly here to unlock the planet card, a new alien pet, two materials and a mini-game.<br><b style="color:var(--gold)">'+gxTravelCost(p)+' ⚡</b> needed.':'Keep exploring to unlock this one!')+'</div>';
    if(i===g.at+1)h+='<button class="gx-btn" onclick="gxCloseModal();gxTravel()">🚀 Travel here</button>';
  } else {
    h+='<div style="text-align:center;font-size:.8rem;color:var(--dim);margin-bottom:8px">'+gxEsc(p.blurb)+'</div>';
    h+='<div class="gx-sec">Fun facts</div><ul class="gx-facts">'+p.facts.map(function(f){return '<li>'+gxEsc(f)+'</li>';}).join('')+'</ul>';
    h+='<div class="gx-sec">Materials</div>'+p.mats.map(function(m){return '<div class="gx-mrow"><span>'+m.emoji+' <b>'+gxEsc(m.name)+'</b> · mined '+(g.mined[m.id]||0)+'</span><em>'+gxEsc(m.why)+'</em></div>';}).join('');
    h+='<div class="gx-sec">Alien pets</div>'+p.pets.map(function(pt){var own=g.pets[pt.id];
      return '<div class="gx-mrow"><span>'+(own?'':'🥚 ')+'<b>'+(own?gxEsc(own.name):'???')+'</b>'+(own?' · '+gxEsc(pt.name):'')+'</span><em>'+(own?gxEsc(pt.why):'Not hatched yet.')+'</em></div>';}).join('');
    h+='<div class="gx-sec">Message from Director Chen</div><div class="gx-chen">🧑‍✈️ '+gxEsc(gxTxt(p.chen))+'</div>';
    h+='<div class="gx-sec">Mini-game</div><div class="gx-mrow"><span>🎮 <b>'+gxEsc(p.gameName)+'</b></span><em>'+(i===g.at?'Playable now!':'Locked, you left this planet.')+'</em></div>';
  }
  h+='<button class="gx-btn gx-btn2" onclick="gxCloseModal()">Close</button>';
  gxModal(h,{dismiss:true,wide:true});
}
function gxMyCard(i){
  var r=gxG().mystery.found[i]; if(!r)return;
  var t=GX_MYSTERY.types.filter(function(x){return x.id===r.type;})[0]||{};
  gxModal('<div style="text-align:center">'+gxPlanetSvg({id:'myc',c:t.color||'#a78bfa',milky:false},110)+'</div><div class="gx-ptitle">'+gxEsc(r.name)+'</div>'
    +'<div class="gx-mrow"><span>🌍 <b>Type</b> · '+gxEsc(t.label||'')+'</span></div><div class="gx-mrow"><span>🌙 <b>Moons</b> · '+gxEsc(r.moons)+'</span></div>'
    +'<div class="gx-mrow"><span>💎 <b>Mineral</b> · '+gxEsc(r.mineral)+'</span></div><div class="gx-mrow"><span>🌱 <b>Grows</b> · '+gxEsc(r.grows)+'</span></div><div class="gx-mrow"><span>🌧️ <b>Rains</b> · '+gxEsc(r.rain)+'</span></div>'
    +'<button class="gx-btn gx-btn2" onclick="gxCloseModal()">Close</button>',{dismiss:true});
}

// ── Crew: alien pets ──
function gxRenderCrew(){
  var el=document.getElementById('gxCrew'); if(!el)return;
  var g=gxG(),ids=Object.keys(g.pets);
  var housed=ids.filter(function(k){return !g.pets[k].parked;}),parked=ids.filter(function(k){return g.pets[k].parked;});
  var h='<div class="gx-title">🐾 Alien Crew</div><div class="gx-sub">Habitats: <b>'+housed.length+' / '+gxSlotsTotal()+'</b> · Meals cost '+GX_CONFIG.foodCost+' 🧪 · You have '+(g.samples||0)+' 🧪</div>';
  if(!ids.length)h+='<div class="gx-card" style="text-align:center;color:var(--dim);font-size:.82rem">Land on your first planet to meet your first alien friend! 🐾</div>';
  housed.forEach(function(id){
    var pet=g.pets[id],def=gxFindPetDef(id)||{shape:'blob',color:'#a78bfa',food:'Space Snack',why:''};
    h+='<div class="gx-card gx-pet"><div class="gx-pet-art">'+gxPetSvg(def,76)+'</div><div class="gx-pet-info">'
      +'<div class="gx-pet-name">'+gxEsc(pet.name)+' <span onclick="gxRenamePet(\''+id+'\')" style="cursor:pointer;font-size:.8rem">✏️</span></div>'
      +'<div style="font-size:.66rem;color:var(--dim)">Level '+(pet.level||1)+' · '+gxEsc(def.name||'Mystery pet')+'</div>'
      +'<div class="gx-bar-row" style="margin:6px 0 2px"><span style="width:44px">Hunger</span><div class="gx-bar"><i style="width:'+Math.max(0,Math.min(100,pet.hunger||70))+'%"></i></div></div>'
      +'<div style="font-size:.66rem;color:var(--dim);margin-bottom:6px">'+gxEsc(def.why||'')+'</div>'
      +'<button class="gx-feed" onclick="gxFeedAlien(\''+id+'\')">🍽️ Feed '+gxEsc(def.food||'snack')+' ('+GX_CONFIG.foodCost+' 🧪)</button></div></div>';
  });
  var crew=g.crew||{},sq=[['hero','🦸','Hero'],['sidekick','🤝','Sidekick']].filter(function(x){return crew[x[0]];});
  if(sq.length){
    h+='<div class="gx-sec">⭐ Story Quest Crew</div>';
    sq.forEach(function(x){var c=crew[x[0]];
      h+='<div class="gx-card gx-pet"><div class="gx-pet-art" style="font-size:3.2rem;line-height:76px;width:76px;text-align:center">'+x[1]+'</div><div class="gx-pet-info"><div class="gx-pet-name">'+gxEsc(c.name)+'</div><div style="font-size:.68rem;color:var(--dim)">'+x[2]+(c.desc?' · '+gxEsc(c.desc):'')+'</div><div style="font-size:.7rem;color:var(--text2);margin-top:6px">A special crew member you invented in Story Quest! 🌟</div></div></div>';});
  }
  if(parked.length){
    h+='<div class="gx-sec">📦 Waiting in the cargo bay</div>';
    parked.forEach(function(id){var pet=g.pets[id],def=gxFindPetDef(id)||{shape:'blob',color:'#a78bfa'};
      h+='<div class="gx-card gx-pet" style="opacity:.8"><div class="gx-pet-art">'+gxPetSvg(def,56,{still:true})+'</div><div class="gx-pet-info"><div class="gx-pet-name">'+gxEsc(pet.name)+'</div><div style="font-size:.7rem;color:var(--dim)">No habitat free yet</div></div></div>';});
  }
  h+='<button class="gx-btn" onclick="gxBuildPod()">🏠 Build Habitat Pod ('+GX_CONFIG.podCost+' 🧪)</button>';
  el.innerHTML=h;
}

// ── Ship ──
function gxRenderShip(){
  var el=document.getElementById('gxShip'); if(!el)return;
  var g=gxG(),h='<div class="gx-title">🚀 Your Ship</div>';
  h+='<div class="gx-card" style="display:flex;align-items:center;gap:12px">'+getOrcalusSuitSvg(70)+'<div style="flex:1;font-size:.8rem"><div>⚡ Fuel: <b>'+(g.fuel||0)+'</b></div><div>🧪 Samples: <b>'+(g.samples||0)+'</b></div><div>🏠 Alien slots: <b>'+gxSlotsTotal()+'</b></div></div></div>';
  h+='<div class="gx-sec">Upgrades (bought with ⭐ stars)</div>';
  Object.keys(GX_CONFIG.upgrades).forEach(function(k){
    var u=GX_CONFIG.upgrades[k],lv=g.up[k]||0,max=u.costs.length,cost=u.costs[lv];
    var eff=k==='warp'?'Saves '+Math.round(GX_CONFIG.warpSave[lv]*100)+'% fuel now':k==='scanner'?'Mystery planet chance: '+Math.round((GX_CONFIG.mysteryBase+GX_CONFIG.mysteryPerScanner*lv)*100)+'%':'+'+lv+' sample'+(lv===1?'':'s')+' per mine';
    h+='<div class="gx-card gx-up"><div style="font-size:1.7rem">'+u.icon+'</div><div style="flex:1"><div style="font-family:\'Fredoka One\',cursive;color:var(--accent)">'+u.name+'</div>'
      +'<div style="font-size:.66rem;color:var(--dim)">'+u.desc+' · '+eff+'</div><div class="gx-pips">'+u.costs.map(function(_,i){return '<i class="'+(i<lv?'on':'')+'"></i>';}).join('')+'</div></div>'
      +(lv>=max?'<span style="color:var(--green);font-weight:800;font-size:.75rem">MAX ✓</span>':'<button class="gx-feed" style="width:auto" onclick="gxBuyUpgrade(\''+k+'\')">'+cost+' ⭐</button>')+'</div>';
  });
  var matIds=Object.keys(g.mined).filter(function(k){return g.mined[k]>0;});
  h+='<div class="gx-sec">🧪 Materials for the lab</div>';
  if(!matIds.length)h+='<div style="font-size:.78rem;color:var(--dim)">Mine a planet to start collecting!</div>';
  else h+='<div class="gx-mats">'+matIds.map(function(k){var m=gxFindMat(k)||{name:k,emoji:'💎',why:''};return '<div class="gx-mat" title="'+gxEsc(m.why)+'">'+m.emoji+' '+gxEsc(m.name)+' <b>×'+g.mined[k]+'</b></div>';}).join('')+'</div>';
  el.innerHTML=h;
}

// ── Training: inner tabs ──
function gxTrainTab(name){
  ['reading','vocab','jiji'].forEach(function(t){
    var p=document.getElementById('train-'+t),b=document.getElementById('gxst-'+t);
    if(p)p.style.display=t===name?'block':'none'; if(b)b.classList.toggle('active',t===name);
  });
  if(name==='jiji')renderJijiHost();
}
function renderJijiHost(){
  var el=document.getElementById('jijiCardHost'); if(el)el.innerHTML=renderJiJiCard(new Date().toDateString());
}

function showPanel(name,navEl){
  var panels=['home','map','pod','reading','rewards'];
  panels.forEach(function(p){var el=document.getElementById('panel-'+p);if(el)el.style.display=p===name?'block':'none';});
  document.querySelectorAll('.nav-item').forEach(function(n){n.classList.remove('active');});
  if(navEl)navEl.classList.add('active');
  _activePanel=name;
  document.getElementById('mainScroll').scrollTop=0;
  if(name==='pod'){renderPodTab();gxRenderCrew();}
  if(name==='reading'){renderReadingTab();renderJijiHost();}
  if(name==='map'){gxRenderMap();}
  if(name==='rewards'){renderRewards();renderRewardLog();gxRenderShip();}
  if(name==='home'){gxRenderHome();}
}

function gxRenderAll(){
  renderStarsBar(); gxRenderHome(); renderWordCard(); renderFactCard(); renderOrcalusMessage();
  if(_activePanel==='map')gxRenderMap();
  if(_activePanel==='pod')gxRenderCrew();
  if(_activePanel==='rewards')gxRenderShip();
  if(_activePanel==='reading')renderJijiHost();
  renderTimeContent();
}

// ── Parent Mode: Galaxy tab ──
function gxRenderAdmin(){
  var el=document.getElementById('gxAdminBody'); if(!el)return;
  var g=gxG(),p=gxPlanetAt(),ids=Object.keys(g.pets),prev=GX_PREVIEW&&!window.GX_LIVE;
  var h='';
  if(prev)h+='<div class="gx-warn" style="margin:0 0 10px">👀 PREVIEW MODE: nothing here touches Nathan\'s real progress.</div>';
  h+='<div style="font-size:.78rem;line-height:1.8;margin-bottom:10px">📍 <b>'+(p?gxEsc(p.name):'Earth')+'</b> · stop '+(g.at+1)+' of '+GX_ALL.length
    +'<br>⚡ Fuel <b>'+(g.fuel||0)+'</b> · 🧪 Samples <b>'+(g.samples||0)+'</b> · 🏠 Slots '+gxPetsHoused()+'/'+gxSlotsTotal()
    +'<br>🚀 Warp '+(g.up.warp||0)+' · 📡 Scanner '+(g.up.scanner||0)+' · ⛏️ Drill '+(g.up.drill||0)
    +'<br>🪐 Discovered planets: '+g.mystery.found.length+(g.mystery.pending?' (one is waiting)':'')+'</div>';
  h+='<div style="font-size:.78rem;font-weight:800;margin-bottom:4px">Fix fuel or samples</div>'
    +'<input class="admin-input" type="number" id="gxAdmAmt" min="1" placeholder="Amount">'
    +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">'
    +'<button class="admin-btn" onclick="gxAdminAdjust(\'fuel\',1)">+ Give ⚡</button><button class="admin-btn admin-btn-secondary" onclick="gxAdminAdjust(\'fuel\',-1)">− Take ⚡</button>'
    +'<button class="admin-btn" onclick="gxAdminAdjust(\'samples\',1)">+ Give 🧪</button><button class="admin-btn admin-btn-secondary" onclick="gxAdminAdjust(\'samples\',-1)">− Take 🧪</button></div>';
  if(ids.length){
    h+='<div style="font-size:.78rem;font-weight:800;margin:14px 0 4px">Alien pet names</div>';
    ids.forEach(function(id){h+='<input class="admin-input" value="'+gxEsc(g.pets[id].name)+'" onchange="gxAdminRename(\''+id+'\',this.value)">';});
  }
  h+='<div style="font-size:.78rem;font-weight:800;margin:14px 0 4px">Story</div>'
    +'<button class="admin-btn admin-btn-secondary" onclick="gxAdminIntroAgain()">Show Director Chen\'s first message again</button>'
    +'<button class="admin-btn admin-btn-secondary" onclick="gxAdminCrewAgain()" style="margin-top:6px">Ask about the Story Quest crew again</button>';
  if(prev)h+='<div style="font-size:.78rem;font-weight:800;margin:14px 0 4px">Preview data</div><button class="admin-btn admin-btn-secondary" onclick="gxAdminResetPreview()">🗑️ Reset my preview data</button>';
  h+='<div style="font-size:.66rem;color:var(--dim);margin-top:12px;line-height:1.5">All balance numbers (fuel costs, mining, upgrade prices, rewards) are in the GX_CONFIG block at the top of the Galaxy code. Ask Claude to retune them any time.</div>';
  el.innerHTML=h;
}
function gxAdminAdjust(k,sign){
  var n=parseInt(document.getElementById('gxAdmAmt').value,10);
  if(!n||n<1){showToast('Enter an amount first.');return;}
  var g=gxG(); g[k]=Math.max(0,(g[k]||0)+sign*n); save(); renderStarsBar(); gxRenderAdmin(); gxRenderAll();
  showToast((sign>0?'Gave ':'Took back ')+n+(k==='fuel'?' ⚡':' 🧪'));
}
function gxAdminRename(id,v){ var g=gxG(); if(g.pets[id]&&v.trim()){g.pets[id].name=v.trim().slice(0,18);save();gxRenderAll();} }
function gxAdminIntroAgain(){ gxG().introSeen=false; save(); closeParentMode(); gxRenderAll(); gxMaybeIntro(); }
function gxAdminResetPreview(){
  if(!confirm('Erase ALL your Galaxy preview progress and start fresh? (Nathan\'s real data is not touched.)'))return;
  setDoc(doc(db,'nathanhq','galaxyPreview'),{}).then(function(){location.reload();}).catch(function(e){showToast('Could not reset: '+e.message);});
}

function gxAdminCrewAgain(){ var g=gxG(); g.crew={offered:{},asked:false,hero:null,sidekick:null,villain:null}; save(); closeParentMode(); gxRenderAll(); setTimeout(gxCheckCrew,300); }
