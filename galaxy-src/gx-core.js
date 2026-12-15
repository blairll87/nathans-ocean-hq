// ═══════════════════════════════════════════════════════════
// GALAXY HQ — CORE GAME LOGIC
// All Galaxy state lives in S.gx (saved with the rest of progress).
// ═══════════════════════════════════════════════════════════
function gxToday(){return getDateKey(new Date());}
function gxG(){ if(!S.gx)S.gx={}; return S.gx; }
function gxInit(){
  var g=gxG();
  var d={v:1,at:-1,claimed:{},fuel:0,samples:0,mined:{},minedDay:'',pets:{},extraSlots:0,
         up:{warp:0,scanner:0,drill:0},introSeen:false,hw:{},factDay:'',wordDay:'',gameDay:'',
         mystery:{found:[],pending:null},crew:{},storyBeats:{},tripsMade:0};
  Object.keys(d).forEach(function(k){ if(g[k]===undefined||g[k]===null)g[k]=d[k]; });
  ['warp','scanner','drill'].forEach(function(k){ if(!g.up[k])g.up[k]=0; });
  if(!g.mystery)g.mystery={found:[],pending:null};
  if(!g.mystery.found)g.mystery.found=[];
}
function gxPlanetAt(){ var g=gxG(); return g.at>=0?GX_ALL[g.at]:null; }
function gxNextDest(){ return GX_ALL[gxG().at+1]||null; }
function gxTravelCost(p){
  var g=gxG(); var save=GX_CONFIG.warpSave[g.up.warp||0]||0;
  return Math.max(1,Math.round(p.cost*(1-save)));
}
function gxFindMat(id){
  for(var i=0;i<GX_ALL.length;i++){var m=GX_ALL[i].mats.filter(function(x){return x.id===id;})[0];if(m)return m;}
  var mm=gxG().mystery.found.filter(function(x){return x.mat&&x.mat.id===id;})[0];
  return mm?mm.mat:null;
}
function gxFindPetDef(id){
  for(var i=0;i<GX_ALL.length;i++){var m=GX_ALL[i].pets.filter(function(x){return x.id===id;})[0];if(m)return m;}
  var mm=gxG().mystery.found.filter(function(x){return x.pet&&x.pet.id===id;})[0];
  return mm?mm.pet:null;
}
function gxSlotsTotal(){ var g=gxG(); return GX_CONFIG.startSlots+(g.extraSlots||0); }
function gxPetsHoused(){ var g=gxG(); return Object.keys(g.pets).filter(function(k){return !g.pets[k].parked;}).length; }
function gxPetsParked(){ var g=gxG(); return Object.keys(g.pets).filter(function(k){return g.pets[k].parked;}); }

// ── currencies ──
function gxAddFuel(n){
  var g=gxG(); g.fuel=Math.max(0,(g.fuel||0)+n); save(); renderStarsBar(); if(window.gxRenderAll)gxRenderAll();
}
function gxAddSamples(n){
  var g=gxG(); g.samples=Math.max(0,(g.samples||0)+n); save(); renderStarsBar();
}
function gxFuelToast(n,why){ if(n>0)showToast('⚡ +'+n+' fuel'+(why?' · '+why:'')); }

// ── modal helper (one overlay for all pop-ups) ──
function gxModal(html,opts){
  opts=opts||{};
  gxCloseModal();
  var ov=document.createElement('div');
  ov.id='gxOverlay';
  ov.style.cssText='position:fixed;inset:0;background:rgba(5,3,26,.82);z-index:9000;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;';
  ov.innerHTML='<div class="gx-modal'+(opts.wide?' gx-wide':'')+'">'+html+'</div>';
  if(opts.dismiss)ov.addEventListener('click',function(e){if(e.target===ov)gxCloseModal();});
  document.body.appendChild(ov);
  return ov;
}
function gxCloseModal(){ var o=document.getElementById('gxOverlay'); if(o)o.remove(); }
function gxEsc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

// story pages (array of strings) shown one after another, with Orcalus or Director Chen as speaker
function gxStory(pages,speaker,onDone,title){
  pages=pages.map(gxTxt);
  var i=0;
  function show(){
    var last=i>=pages.length-1;
    var who=speaker==='chen'?'🧑‍✈️ Director Chen':'🐋 Orcalus';
    gxModal('<div class="gx-story-head">'+(title?gxEsc(title):'📡 INCOMING TRANSMISSION')+'</div>'
      +'<div class="gx-story-who">'+who+'</div>'
      +'<div class="gx-story-text">'+gxEsc(pages[i])+'</div>'
      +'<div class="gx-story-dots">'+pages.map(function(_,j){return '<span class="'+(j===i?'on':'')+'"></span>';}).join('')+'</div>'
      +'<button class="gx-btn" onclick="window._gxStoryNext()">'+(last?'Got it!':'Next ▶')+'</button>');
  }
  window._gxStoryNext=function(){ i++; if(i>=pages.length){gxCloseModal(); if(onDone)onDone();} else show(); };
  show();
}
// ── space theme per planet ──
function applyPlanetTheme(){
  var p=gxPlanetAt();
  var root=document.body;
  var c=p?p.c:'#a78bfa', rgb=p?p.rgb:'167,139,250';
  root.style.setProperty('--accent',c);
  root.style.setProperty('--accent-rgb',rgb);
  root.style.setProperty('--glow',c);
  root.style.setProperty('--bg',p?p.bg:'#0d0a2e');
  root.style.setProperty('--header2',p?gxShade(c,-.62):'#2d1b6e');
  root.style.setProperty('--header3',p?gxShade(c,-.35):'#5b3fb5');
}

// ── daily check-offs and earning ──
function gxHomeworkDone(){ return !!gxG().hw[gxToday()]; }
function gxToggleHomework(){
  var g=gxG(),k=gxToday();
  if(g.hw[k]){
    g.hw[k]=null; addStars(-GX_CONFIG.homeworkStars); save(); updateStars(); renderTimeContent();
    return;
  }
  g.hw[k]=true; addStars(GX_CONFIG.homeworkStars);
  confetti(); confetti(); showToast('🚀 Mission schedule complete! +'+GX_CONFIG.homeworkStars+' ⭐');
  save(); updateStars(); renderTimeContent();
}
function gxFactToday(){
  var d=new Date(); var i=(d.getFullYear()*372+d.getMonth()*31+d.getDate())%GX_FACTS.length;
  return GX_FACTS[i];
}
function gxWordToday(){
  var d=new Date(); var i=(d.getFullYear()*372+d.getMonth()*31+d.getDate())%GX_WORDS.length;
  return GX_WORDS[i];
}
function gxLogFact(isNew){
  var g=gxG(),k=gxToday();
  if(g.factDay===k){showToast('You already told Orcalus about today\'s fact!');return;}
  g.factDay=k;
  if(isNew){
    S.oceanFactsLearned=(S.oceanFactsLearned||0)+1;
    addStars(GX_CONFIG.factStarsNew);
    showToast('🤯 +'+GX_CONFIG.factStarsNew+' ⭐ New space fact!'); confetti();
  } else {
    addStars(GX_CONFIG.factStarsKnew);
    showToast('👍 +'+GX_CONFIG.factStarsKnew+' ⭐ You already knew it!');
  }
  g.factNew=isNew; save(); updateStars(); renderFactCard();
}
function gxAddWord(){
  var g=gxG(),k=gxToday(),w=gxWordToday();
  if(g.wordDay===k){showToast('Already in your dictionary today!');return;}
  g.wordDay=k;
  if(!S.dictionary)S.dictionary={english:[],spanish:[]};
  if(!S.dictionary.spanish)S.dictionary.spanish=[];
  var exists=S.dictionary.spanish.some(function(x){return x.word&&x.word.toLowerCase()===w.es.toLowerCase();});
  if(!exists){
    S.dictionary.spanish.push({word:w.es,definition:w.en,example:w.ex,ts:Date.now(),date:new Date().toDateString()});
  }
  gxAddFuel(GX_CONFIG.fuel.vocab); showToast('🇪🇸 Added to your dictionary! +'+GX_CONFIG.fuel.vocab+' ⚡');
  confetti(); save(); renderDictCollection&&renderDictCollection(); renderGoalsTab(); renderWordCard();
}

// ── travel ──
function gxCanTravel(){
  var n=gxNextDest(); if(!n)return {ok:false,why:'You have explored the whole route!'};
  var c=gxTravelCost(n),g=gxG();
  if((g.fuel||0)<c)return {ok:false,why:'Need '+(c-(g.fuel||0))+' more ⚡ fuel',need:c-(g.fuel||0)};
  return {ok:true,cost:c};
}
function gxTravel(){
  var g=gxG(),n=gxNextDest();
  if(g.mystery.pending){ gxMysteryForm(); return; }
  var chk=gxCanTravel();
  if(!chk.ok){ showToast(chk.why); return; }
  gxModal('<div class="gx-ptitle">Travel to '+gxEsc(n.name)+'?</div><div style="text-align:center;margin:8px 0">'+gxPlanetSvg(n,110)+'</div>'
    +'<div style="text-align:center;font-size:.8rem;color:var(--dim);margin-bottom:12px">This trip uses <b style="color:var(--gold)">'+chk.cost+' ⚡</b>. You have '+(g.fuel||0)+' ⚡.</div>'
    +'<button class="gx-btn" onclick="gxLaunch()">🚀 Launch!</button><button class="gx-btn gx-btn2" onclick="gxCloseModal()">Not yet</button>');
}
function gxLaunch(){
  var g=gxG(),n=gxNextDest(),chk=gxCanTravel();
  if(!chk.ok||!n){gxCloseModal();return;}
  g.fuel=(g.fuel||0)-chk.cost; g.tripsMade=(g.tripsMade||0)+1; g.travelTo=g.at+1;
  var chance=GX_CONFIG.mysteryBase+GX_CONFIG.mysteryPerScanner*(g.up.scanner||0);
  var mystery=(g.at>=0)&&Math.random()<chance&&!g.mystery.pending;
  if(mystery) g.mystery.pending={to:g.at+1,ts:Date.now()};
  save(); renderStarsBar();
  gxModal('<div class="gx-travel"><div class="gx-ship" id="gxShipAnim">'+gxShipSvg(70)+'</div><div class="gx-ptitle" style="margin-top:12px">Flying to '+gxEsc(n.name)+'...</div>'
    +'<div style="font-size:.78rem;color:var(--dim)">Hold on tight, Space Warrior! 🚀</div></div>');
  setTimeout(function(){
    if(mystery){ gxMysteryOffer(); } else { gxArrive(g.at+1); }
  },2600);
}

// ── arrival ──
function gxDefaultPetName(def){ return def.name; }
function gxGivePet(def,fromPlanet,done){
  var g=gxG();
  if(g.pets[def.id]){ if(done)done(); return; }
  var housed=gxPetsHoused()<gxSlotsTotal();
  var inputId='gxPetNameIn';
  gxModal('<div class="gx-ptitle">🎉 A new alien friend!</div><div style="text-align:center;margin:6px 0">'+gxPetSvg(def,110)+'</div>'
    +'<div style="text-align:center;font-family:\'Fredoka One\',cursive;color:var(--accent);font-size:1rem">'+gxEsc(def.name)+'</div>'
    +'<div class="gx-why">💡 '+gxEsc(def.why)+'</div>'
    +(housed?'':'<div class="gx-warn">🏠 Your habitats are full, so this pet will wait in the cargo bay until you build a Habitat Pod (🧪 '+GX_CONFIG.podCost+').</div>')
    +'<div style="font-size:.74rem;color:var(--dim);margin:8px 0 4px">Give them a name:</div>'
    +'<input id="'+inputId+'" class="gx-input" type="text" maxlength="18" value="'+gxEsc(def.name)+'">'
    +'<button class="gx-btn" onclick="gxConfirmPet(\''+def.id+'\','+(housed?'false':'true')+')">Welcome aboard! 🐾</button>');
  window._gxPetDone=done;
  window._gxPetFrom=fromPlanet;
}
function gxConfirmPet(id,parked){
  var g=gxG(),def=gxFindPetDef(id);
  var nm=(document.getElementById('gxPetNameIn').value||'').trim()||(def?def.name:'Pet');
  g.pets[id]={name:nm,species:id,parked:!!parked,hunger:80,happiness:90,health:100,level:1,xp:0,
              planet:window._gxPetFrom||'',bornAt:Date.now(),lastFed:''};
  save(); gxCloseModal(); confetti();
  if(window.gxRenderAll)gxRenderAll();
  var d=window._gxPetDone; window._gxPetDone=null; if(d)setTimeout(d,250);
}
function gxArrive(idx){
  var g=gxG(),p=GX_ALL[idx]; if(!p)return;
  g.at=idx; g.claimed[p.id]=Date.now(); g.travelTo=null;
  applyPlanetTheme(); save(); renderStarsBar();
  if(window.gxRenderAll)gxRenderAll();
  var hasFact=p.facts&&p.facts.length;
  gxModal('<div class="gx-arrive-badge">🌍 NEW DESTINATION</div>'
    +'<div style="text-align:center;margin:6px 0">'+gxPlanetSvg(p,130)+'</div>'
    +'<div class="gx-ptitle" style="margin-top:0">'+gxEsc(p.name)+'</div>'
    +'<div class="gx-chen">🧑‍✈️ '+gxEsc(gxTxt(p.chen))+'</div>'
    +'<div class="gx-unlock-list">'
      +'<div>🗺️ Planet card added to your Star Map</div>'
      +'<div>🐾 A new alien pet to meet</div>'
      +'<div>🧪 Two new materials to mine: <b>'+p.mats.map(function(m){return gxEsc(m.name);}).join(' & ')+'</b></div>'
      +'<div>🎮 Mini-game: <b>'+gxEsc(p.gameName)+'</b></div></div>'
    +'<button class="gx-btn" onclick="gxAfterArrive('+idx+')">Land on '+gxEsc(p.name)+' ▶</button>');
}
function gxAfterArrive(idx){
  var p=GX_ALL[idx];
  gxCloseModal();
  gxGivePet(p.pets[0],p.id,function(){
    // story beats after Pluto and at the very end
    if(p.id==='pluto'&&!gxG().storyBeats.cure){
      gxG().storyBeats.cure=true; save();
      gxStory([GX_STORY.cure,GX_STORY.escape],'chen',function(){ gxGamePopup(p); },'📡 MESSAGE FROM DIRECTOR CHEN');
    } else if(p.id==='sgra'&&!gxG().storyBeats.finale){
      gxG().storyBeats.finale=true; save();
      gxStory([GX_STORY.finale],'chen',function(){ gxGamePopup(p); },'🎉 MISSION COMPLETE');
    } else gxGamePopup(p);
  });
}
function gxGamePopup(p){
  gxModal('<div class="gx-ptitle">🎮 Mini-game unlocked!</div><div style="text-align:center;font-size:2.4rem;margin:6px 0">'+p.emoji+'</div>'
    +'<div style="text-align:center;font-family:\'Fredoka One\',cursive;color:var(--gold)">'+gxEsc(p.gameName)+'</div>'
    +'<div style="text-align:center;font-size:.78rem;color:var(--dim);margin:6px 0 4px">You can play it while you are on '+gxEsc(p.name)+'. It locks when you fly away. Your first game each day wins a surprise reward!</div>'
    +'<button class="gx-btn" onclick="gxPlayGame()">▶ Play now</button><button class="gx-btn gx-btn2" onclick="gxCloseModal()">Later</button>');
}

// ── mining + hatching ──
function gxMineAmount(){ return GX_CONFIG.mineBase+(gxG().up.drill||0); }
function gxCanMine(){ var g=gxG(); return !!gxPlanetAt()&&g.minedDay!==gxToday(); }
function gxMineOpen(){
  var p=gxPlanetAt(); if(!p){showToast('Fly to a planet first!');return;}
  if(!gxCanMine()){showToast('Already mined today. Come back tomorrow! ⛏️');return;}
  var n=gxMineAmount();
  var m=p.mats;
  gxModal('<div class="gx-ptitle">⛏️ Mine '+gxEsc(p.name)+'</div>'
    +'<div style="text-align:center;font-size:.8rem;color:var(--dim);margin-bottom:10px">You can collect <b style="color:var(--gold)">'+n+' 🧪 samples</b> today. Slide to choose how many of each!</div>'
    +'<div class="gx-mine-row"><span>'+m[0].emoji+' '+gxEsc(m[0].name)+'</span><b id="gxMA">'+Math.ceil(n/2)+'</b></div>'
    +'<input id="gxMineSlider" type="range" min="0" max="'+n+'" value="'+Math.ceil(n/2)+'" oninput="gxMineSlide('+n+')" style="width:100%;margin:6px 0">'
    +'<div class="gx-mine-row"><span>'+m[1].emoji+' '+gxEsc(m[1].name)+'</span><b id="gxMB">'+(n-Math.ceil(n/2))+'</b></div>'
    +'<div class="gx-why" style="margin-top:10px">Mine both materials to hatch the second alien pet on this planet!</div>'
    +'<button class="gx-btn" onclick="gxMineGo('+n+')">⛏️ Mine!</button><button class="gx-btn gx-btn2" onclick="gxCloseModal()">Cancel</button>',{dismiss:true});
}
function gxMineSlide(n){
  var a=+document.getElementById('gxMineSlider').value;
  document.getElementById('gxMA').textContent=a; document.getElementById('gxMB').textContent=n-a;
}
function gxMineGo(n){
  var g=gxG(),p=gxPlanetAt(); if(!p||!gxCanMine()){gxCloseModal();return;}
  var a=+document.getElementById('gxMineSlider').value, b=n-a;
  g.mined[p.mats[0].id]=(g.mined[p.mats[0].id]||0)+a;
  g.mined[p.mats[1].id]=(g.mined[p.mats[1].id]||0)+b;
  g.samples=(g.samples||0)+n; g.minedDay=gxToday();
  save(); renderStarsBar(); gxCloseModal(); confetti();
  showToast('⛏️ +'+n+' 🧪 samples collected!');
  gxCheckHatch(p);
  if(window.gxRenderAll)gxRenderAll();
}
function gxHatchProgress(p){
  var g=gxG(),need=GX_CONFIG.hatchNeed;
  return p.mats.map(function(m){return Math.min(need,g.mined[m.id]||0);});
}
function gxCheckHatch(p){
  var g=gxG(); if(p.pets.length<2)return;
  var pet2=p.pets[1];
  if(g.pets[pet2.id])return;
  var pr=gxHatchProgress(p);
  if(pr[0]>=GX_CONFIG.hatchNeed&&pr[1]>=GX_CONFIG.hatchNeed){
    setTimeout(function(){
      gxModal('<div class="gx-ptitle">🥚 Something is hatching!</div><div style="text-align:center;font-size:3rem;margin:10px 0;animation:float 1.2s ease-in-out infinite">🥚</div><div style="text-align:center;color:var(--dim);font-size:.8rem">Your mining woke up a second alien pet on '+gxEsc(p.name)+'!</div>'
        +'<button class="gx-btn" onclick="gxCloseModal();gxGivePet(gxHatchDef,\''+p.id+'\')">See who it is! ✨</button>');
      window.gxHatchDef=pet2;
    },500);
  }
}

// ── feeding + slots ──
function gxFeedAlien(id){
  var g=gxG(),pet=g.pets[id],def=gxFindPetDef(id);
  if(!pet||pet.parked)return;
  if((g.samples||0)<GX_CONFIG.foodCost){showToast('You need '+GX_CONFIG.foodCost+' 🧪 sample to make food. Go mining!');return;}
  g.samples-=GX_CONFIG.foodCost;
  pet.hunger=Math.min(100,(pet.hunger||70)+35);
  pet.happiness=Math.min(100,(pet.happiness||80)+5);
  pet.xp=(pet.xp||0)+10; pet.lastFed=new Date().toDateString();
  checkLevelUp(pet);
  save(); renderStarsBar(); if(window.gxRenderAll)gxRenderAll();
  confetti(); showToast('😋 '+pet.name+' loved the '+(def?def.food:'food')+'!');
}
function gxBuildPod(){
  var g=gxG();
  if((g.samples||0)<GX_CONFIG.podCost){showToast('A Habitat Pod costs '+GX_CONFIG.podCost+' 🧪 samples.');return;}
  g.samples-=GX_CONFIG.podCost; g.extraSlots=(g.extraSlots||0)+1;
  var parked=gxPetsParked();
  if(parked.length){ g.pets[parked[0]].parked=false; showToast('🏠 Pod built! '+g.pets[parked[0]].name+' moved in.'); }
  else showToast('🏠 Habitat Pod built! You have '+gxSlotsTotal()+' alien pet slots.');
  save(); renderStarsBar(); confetti(); if(window.gxRenderAll)gxRenderAll();
}
function gxRenamePet(id){
  var g=gxG(),pet=g.pets[id]; if(!pet)return;
  var n=prompt('New name for '+pet.name+'?',pet.name); if(n&&n.trim()){pet.name=n.trim().slice(0,18);save();if(window.gxRenderAll)gxRenderAll();}
}

// ── ship upgrades ──
function gxBuyUpgrade(k){
  var g=gxG(),u=GX_CONFIG.upgrades[k],lv=g.up[k]||0;
  if(lv>=u.costs.length){showToast('Already maxed out!');return;}
  var cost=u.costs[lv];
  if((S.stars||0)<cost){showToast('Need '+cost+' ⭐ (you have '+(S.stars||0)+')');return;}
  if(!confirm('Upgrade '+u.name+' to level '+(lv+1)+' for '+cost+' ⭐?'))return;
  S.stars=Math.max(0,(S.stars||0)-cost); g.up[k]=lv+1;
  save(); updateStars(); confetti(); confetti(); showToast(u.icon+' '+u.name+' is now level '+(lv+1)+'!');
  if(window.gxRenderAll)gxRenderAll();
}

// ── mystery planets ──
function gxMysteryOffer(){
  var g=gxG(),n=GX_ALL[g.mystery.pending.to];
  if(!n)return;
  gxModal('<div class="gx-arrive-badge" style="background:#f472b6">📡 ALERT</div><div style="text-align:center;font-size:3.2rem;margin:8px 0;animation:float 1.6s ease-in-out infinite">🪐❓</div>'
    +'<div class="gx-ptitle">Unknown planet detected!</div><div style="text-align:center;font-size:.8rem;color:var(--dim);margin-bottom:10px">On the way to '+gxEsc(n.name)+', your scanner found a planet nobody has ever seen. You get to name it and decide what it is like!</div>'
    +'<button class="gx-btn" onclick="gxMysteryForm()">🔭 Investigate!</button><button class="gx-btn gx-btn2" onclick="gxMysteryLater()">Land on '+gxEsc(n.name)+' first</button>');
}
function gxMysteryLater(){ var g=gxG(); var to=g.mystery.pending.to; gxCloseModal(); gxArrive(to); showToast('📡 The unknown planet is still waiting. Tap Star Map to investigate!'); }
window._gxMy={};
function gxMysteryForm(){
  _gxMy={name:'',type:'',moons:'',mineral:'',grows:'',rain:''};
  function chips(key,items,labelFn){
    return '<div class="gx-chips">'+items.map(function(it){
      var v=(typeof it==='object')?it.id:it, lab=labelFn?labelFn(it):it;
      return '<button class="gx-chip" data-k="'+key+'" data-v="'+gxEsc(v)+'" onclick="gxMyPick(this)">'+gxEsc(lab)+'</button>';
    }).join('')+'</div>';
  }
  gxModal('<div class="gx-ptitle">🪐 Your New Planet</div>'
    +'<div class="gx-q">What is it called?</div><input id="gxMyName" class="gx-input" maxlength="16" placeholder="Planet name" oninput="_gxMy.name=this.value">'
    +'<div class="gx-q">What kind of planet is it?</div>'+chips('type',GX_MYSTERY.types,function(t){return t.emoji+' '+t.label;})
    +'<div class="gx-q">How many moons?</div>'+chips('moons',GX_MYSTERY.moons,function(m){return String(m);})
    +'<div class="gx-q">What special mineral is there?</div>'+chips('mineral',GX_MYSTERY.minerals)
    +'<div class="gx-q">What grows there?</div>'+chips('grows',GX_MYSTERY.grows)
    +'<div class="gx-q">What falls from the sky when it rains?</div>'+chips('rain',GX_MYSTERY.rains)
    +'<button class="gx-btn" style="margin-top:12px" onclick="gxMyFinish()">✨ Create my planet!</button>',{wide:true});
}
function gxMyPick(el){
  var k=el.getAttribute('data-k'); _gxMy[k]=el.getAttribute('data-v');
  Array.prototype.forEach.call(document.querySelectorAll('.gx-chip[data-k="'+k+'"]'),function(b){b.classList.remove('on');});
  el.classList.add('on');
}
function gxHash(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;}
function gxMyFinish(){
  var m=_gxMy;
  if(!m.name.trim()||!m.type||m.moons===''||!m.mineral||!m.grows||!m.rain){showToast('Answer every question first! 🧑‍🚀');return;}
  var g=gxG(),t=GX_MYSTERY.types.filter(function(x){return x.id===m.type;})[0];
  var shapes={rocky:['mole','armadillo','crab'],gas:['cloud','bird','jelly'],ice:['bunny','bear','pup'],water:['tadpole','eel','ray','frog'],jungle:['sloth','gecko','frog','moth'],lava:['gecko','fox','kitten']};
  var h=gxHash(m.name+m.mineral+m.grows+m.rain);
  var shape=shapes[m.type][h%shapes[m.type].length];
  var color=gxShade(t.color,((h%5)-2)*.08);
  var id='my_'+Date.now();
  var animal={mole:'Digger',armadillo:'Armadillo',crab:'Scuttler',cloud:'Floater',bird:'Glider',jelly:'Jelly',bunny:'Hopper',bear:'Cub',pup:'Pup',tadpole:'Tadpole',eel:'Eel',ray:'Ray',frog:'Hopper',sloth:'Sloth',gecko:'Gecko',moth:'Moth',fox:'Fox',kitten:'Kitten'}[shape]||'Pal';
  var petName=m.name.trim()+' '+animal;
  var matEmoji={rocky:'🪨',gas:'🫧',ice:'🧊',water:'💧',jungle:'🍃',lava:'🔥'}[m.type]||'💎';
  var rec={id:id,ts:Date.now(),name:m.name.trim(),type:m.type,moons:m.moons,mineral:m.mineral,grows:m.grows,rain:m.rain,
    mat:{id:id+'_mat',name:m.mineral,emoji:matEmoji,why:'Found by you on '+m.name.trim()+'!'},
    pet:{id:id+'_pet',name:petName,emoji:'🐾',food:m.mineral+' Bits',color:color,shape:shape,
      why:'It lives on '+m.name.trim()+', a '+t.label.toLowerCase()+' planet where it rains '+m.rain.toLowerCase()+'. You invented this planet!'}};
  g.mystery.found.push(rec);
  g.mined[rec.mat.id]=3; g.samples=(g.samples||0)+3;
  var to=g.mystery.pending?g.mystery.pending.to:g.at+1;
  g.mystery.pending=null; save(); renderStarsBar(); gxCloseModal(); confetti(); confetti();
  gxModal('<div class="gx-arrive-badge" style="background:#f472b6">🌟 DISCOVERY</div><div style="text-align:center;margin:6px 0">'+gxPlanetSvg({id:'my',c:t.color,milky:false},110)+'</div>'
    +'<div class="gx-ptitle">'+gxEsc(rec.name)+'</div>'
    +'<div style="text-align:center;font-size:.8rem;color:var(--dim)">'+gxEsc(t.label)+' planet · '+gxEsc(rec.moons)+' moon'+(rec.moons==='1'?'':'s')+' · '+gxEsc(rec.grows)+' · rains '+gxEsc(rec.rain.toLowerCase())+'</div>'
    +'<div class="gx-unlock-list"><div>💎 New material: <b>'+gxEsc(rec.mat.name)+'</b> (+3 collected)</div><div>🐾 New alien pet is waiting for you!</div></div>'
    +'<button class="gx-btn" onclick="gxMyPet(\''+id+'\','+to+')">Meet your new pet ▶</button>');
}
function gxMyPet(id,to){
  var rec=gxG().mystery.found.filter(function(x){return x.id===id;})[0];
  gxCloseModal();
  gxGivePet(rec.pet,rec.id,function(){ if(gxG().at<to)gxArrive(to); else if(window.gxRenderAll)gxRenderAll(); });
}

// ── mini-games ──
var _gxGame=null;
function gxCanPlayGame(){ return !!gxPlanetAt(); }
function gxPlayGame(){
  var p=gxPlanetAt(); if(!p){showToast('Land on a planet first!');return;}
  gxCloseModal();
  var kind=p.game;
  _gxGame={p:p,kind:kind,done:false};
  if(kind==='tap')gxGameTap();
  else if(kind==='memory')gxGameMemory();
  else gxGameScramble();
}
function gxGameEnd(won,msg){
  var g=gxG(),first=g.gameDay!==gxToday();
  var html='<div class="gx-ptitle">'+(won?'🏆 Nice job!':'🎮 Good try!')+'</div><div style="text-align:center;font-size:.85rem;color:var(--text);margin:6px 0">'+gxEsc(msg||'')+'</div>';
  if(first){
    var r=GX_CONFIG.gameRewards[Math.floor(Math.random()*GX_CONFIG.gameRewards.length)];
    var amt=r.amt[Math.floor(Math.random()*r.amt.length)];
    g.gameDay=gxToday();
    if(r.t==='stars'){addStars(amt);updateStars();}
    else if(r.t==='samples'){g.samples=(g.samples||0)+amt;}
    else {g.fuel=(g.fuel||0)+amt;}
    save(); renderStarsBar();
    var lab=r.t==='stars'?'⭐ stars':r.t==='samples'?'🧪 samples':'⚡ fuel';
    html+='<div class="gx-reward">🎁 Daily surprise: <b>+'+amt+' '+lab+'</b></div>';
    confetti(); confetti();
  } else html+='<div style="text-align:center;font-size:.75rem;color:var(--dim)">Your surprise reward is already collected today. Play as much as you like for fun!</div>';
  html+='<button class="gx-btn" onclick="gxPlayGame()">▶ Play again</button><button class="gx-btn gx-btn2" onclick="gxCloseModal();gxRenderAll()">Done</button>';
  gxModal(html);
}
function gxGameTap(){
  var p=_gxGame.p, st={score:0,time:20,over:false};
  var good=p.emoji, bad='☄️';
  gxModal('<div class="gx-ptitle">'+gxEsc(p.gameName)+'</div><div style="text-align:center;font-size:.74rem;color:var(--dim)">'+gxEsc(p.gameHint)+'</div>'
    +'<div style="display:flex;justify-content:space-between;font-family:\'Fredoka One\',cursive;margin:6px 4px"><span>⭐ <span id="gxTs">0</span></span><span>⏱️ <span id="gxTt">20</span></span></div>'
    +'<div id="gxArena" class="gx-arena"></div>',{wide:true});
  var arena=document.getElementById('gxArena');
  function spawn(){
    if(st.over)return;
    var isBad=Math.random()<.22;
    var b=document.createElement('button');
    b.className='gx-target'; b.textContent=isBad?bad:good;
    b.style.left=(5+Math.random()*80)+'%'; b.style.top=(5+Math.random()*78)+'%';
    b.onclick=function(){ if(st.over)return; st.score=Math.max(0,st.score+(isBad?-2:1)); document.getElementById('gxTs').textContent=st.score; b.remove(); };
    arena.appendChild(b);
    setTimeout(function(){b.remove();},1100);
    setTimeout(spawn,420+Math.random()*320);
  }
  spawn();
  var tm=setInterval(function(){
    st.time--; var el=document.getElementById('gxTt'); if(el)el.textContent=st.time;
    if(st.time<=0||!document.getElementById('gxArena')){clearInterval(tm);st.over=true;if(document.getElementById('gxArena'))gxGameEnd(st.score>=8,'You scored '+st.score+'!');}
  },1000);
}
function gxGameMemory(){
  var p=_gxGame.p;
  var set=['🌟','🚀','🪐','☄️','👽','🛸'];
  var cards=set.slice(0,6).concat(set.slice(0,6));
  for(var i=cards.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=cards[i];cards[i]=cards[j];cards[j]=t;}
  var st={open:[],matched:0,tries:0,lock:false};
  gxModal('<div class="gx-ptitle">'+gxEsc(p.gameName)+'</div><div style="text-align:center;font-size:.74rem;color:var(--dim)">'+gxEsc(p.gameHint)+'</div>'
    +'<div id="gxMem" class="gx-mem">'+cards.map(function(c,i){return '<button class="gx-mcard" data-i="'+i+'"><span class="gx-cb">'+p.emoji+'</span><span class="gx-cf">'+c+'</span></button>';}).join('')+'</div>'
    +'<div style="text-align:center;font-size:.75rem;color:var(--dim)">Tries: <span id="gxMt">0</span></div>',{wide:true});
  Array.prototype.forEach.call(document.querySelectorAll(".gx-mcard"),function(btn){
    btn.onclick=function(){
      if(st.lock||btn.classList.contains('up')||btn.classList.contains('ok'))return;
      btn.classList.add('up'); st.open.push(btn);
      if(st.open.length===2){
        st.tries++; document.getElementById('gxMt').textContent=st.tries; st.lock=true;
        var a=st.open[0],b=st.open[1];
        if(cards[+a.dataset.i]===cards[+b.dataset.i]){
          a.classList.add('ok');b.classList.add('ok'); st.matched++; st.open=[]; st.lock=false;
          if(st.matched===6)setTimeout(function(){gxGameEnd(true,'You matched them all in '+st.tries+' tries!');},500);
        } else setTimeout(function(){a.classList.remove('up');b.classList.remove('up');st.open=[];st.lock=false;},700);
      }
    };
  });
}
function gxGameScramble(){
  var p=_gxGame.p;
  var words=['ROCKET','PLANET','COMET','GALAXY','ORBIT','ASTEROID','GRAVITY','METEOR','NEBULA','SATELLITE','TELESCOPE','ASTRONAUT','CRATER','ECLIPSE','UNIVERSE'];
  var pick=[];while(pick.length<3){var w=words[Math.floor(Math.random()*words.length)];if(pick.indexOf(w)<0)pick.push(w);}
  var st={i:0,ok:0};
  function scr(w){var a=w.split(''),t;for(var tries=0;tries<10;tries++){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t;}if(a.join('')!==w)break;}return a.join('');}
  function show(){
    var w=pick[st.i]; st.cur=w;
    gxModal('<div class="gx-ptitle">'+gxEsc(p.gameName)+' ('+(st.i+1)+'/3)</div><div style="text-align:center;font-size:.74rem;color:var(--dim)">'+gxEsc(p.gameHint)+'</div>'
      +'<div class="gx-scr">'+scr(w).split('').join(' ')+'</div>'
      +'<input id="gxScrIn" class="gx-input" style="text-align:center;text-transform:uppercase" autocomplete="off" placeholder="Type the word">'
      +'<button class="gx-btn" onclick="window._gxScrCheck()">Check ✓</button><button class="gx-btn gx-btn2" onclick="window._gxScrSkip()">Skip</button>');
  }
  window._gxScrCheck=function(){
    var v=(document.getElementById('gxScrIn').value||'').trim().toUpperCase();
    if(v===st.cur){st.ok++;confetti();showToast('✅ Correct!');next();} else showToast('Not quite, try again!');
  };
  window._gxScrSkip=function(){showToast('It was '+st.cur+'!');next();};
  function next(){st.i++;if(st.i>=3)gxGameEnd(st.ok>=2,'You solved '+st.ok+' of 3!');else show();}
  show();
}

// ── first-open intro + Orcalus crew question ──
function gxMaybeIntro(){
  var g=gxG();
  if(!g.introSeen){
    setTimeout(function(){
      gxStory(GX_STORY.intro,'chen',function(){ g.introSeen=true; save(); gxRenderAll(); setTimeout(gxCheckCrew,700); },'📡 INCOMING TRANSMISSION');
    },600);
  }
}

function gxResume(){
  var g=gxG();
  if(g.travelTo!=null&&g.travelTo>g.at){
    if(g.mystery.pending&&g.mystery.pending.to===g.travelTo)gxMysteryOffer(); else gxArrive(g.travelTo);
  }
}

// one-line summary for the weekly parent email
function gxEmailSummary(){
  var g=gxG(),p=gxPlanetAt(),pets=Object.keys(g.pets||{}).length;
  return 'Location: '+(p?p.name:'Earth')+' (stop '+((g.at||-1)+1)+' of '+GX_ALL.length+') | Fuel '+(g.fuel||0)+' | Samples '+(g.samples||0)
    +' | Alien pets '+pets+' | Discovered planets '+((g.mystery&&g.mystery.found.length)||0)+' | Ship upgrades '
    +((g.up&&(g.up.warp+g.up.scanner+g.up.drill))||0)+'/9';
}

// ═══ Story Quest crew: his hero, sidekick and villain can join the mission ═══
window._gxSQ={a:{},done:{}};
function gxChar(txt){
  var parts=String(txt||'').split(/[,—]/);
  return {name:parts[0].trim().slice(0,24),desc:parts.slice(1).join(',').trim().slice(0,70)};
}
function gxVillainName(){ var c=gxG().crew||{}; return (c.villain&&c.villain.name)||'Zorblax'; }
function gxTxt(s){ return String(s).replace(/Zorblax/g,gxVillainName()); }
function gxSQReady(){
  var sq=window._gxSQ,r={};
  if(sq.done[1]&&sq.a.name&&gxChar(sq.a.name).name)r.hero=gxChar(sq.a.name);
  if(sq.done[6]&&sq.a.sk&&gxChar(sq.a.sk).name)r.sidekick=gxChar(sq.a.sk);
  if(sq.done[7]&&sq.a.vname&&gxChar(sq.a.vname).name)r.villain=gxChar(sq.a.vname);
  return r;
}
function gxWatchStory(){
  try{
    var s=localStorage.getItem('storyQuestV2');
    if(s){var j=JSON.parse(s);window._gxSQ={a:j.a||{},done:j.done||{}};}
  }catch(e){}
  try{
    onSnapshot(doc(db,'nathanhq','storyQuest'),function(snap){
      if(snap.exists()&&snap.data().json){
        try{var j=JSON.parse(snap.data().json);window._gxSQ={a:j.a||{},done:j.done||{}};}catch(e){}
      }
      setTimeout(gxCheckCrew,800);
    },function(){});
  }catch(e){}
  setTimeout(gxCheckCrew,2500);
}
function gxCheckCrew(){
  var g=gxG(); if(!g.introSeen||document.getElementById('gxOverlay'))return;
  if(!g.crew)g.crew={}; if(!g.crew.offered)g.crew.offered={};
  var ready=gxSQReady(),fresh=Object.keys(ready).filter(function(k){return !g.crew.offered[k];});
  if(!fresh.length)return;
  var allBuilt=!!window._gxSQ.done[8];
  // first time: offer whatever exists. later: wait until the character chapters (1-8) are finished.
  if(g.crew.asked&&!allBuilt)return;
  gxOfferCrew(fresh,ready);
}
function gxOfferCrew(keys,ready){
  var label={hero:'🦸 Hero',sidekick:'🤝 Sidekick',villain:'👾 Villain'};
  var h='<div class="gx-story-head">🐋 ORCALUS HAS A QUESTION</div><div class="gx-ptitle" style="margin-bottom:4px">Bring your Story Quest crew?</div>'
    +'<div style="text-align:center;font-size:.8rem;color:var(--dim);margin-bottom:8px">Want to bring the characters you invented on this mission? Tap to pick. A villain you bring takes the place of Zorblax!</div>'
    +'<div class="gx-chips" style="flex-direction:column;gap:8px">'
    +keys.map(function(k){var c=ready[k];return '<button class="gx-chip on" style="text-align:left;border-radius:14px;padding:10px 14px" data-crew="'+k+'" onclick="this.classList.toggle(\'on\')"><b>'+label[k]+'</b> · '+gxEsc(c.name)+(c.desc?'<br><span style="font-weight:600;font-size:.68rem;opacity:.8">'+gxEsc(c.desc)+'</span>':'')+'</button>';}).join('')
    +'</div><button class="gx-btn" onclick="gxCrewDone(true)">✅ Bring them!</button><button class="gx-btn gx-btn2" onclick="gxCrewDone(false)">No thanks'+(keys.indexOf('villain')>=0?', keep Zorblax':'')+'</button>';
  window._gxCrewKeys=keys; window._gxCrewReady=ready;
  gxModal(h);
}
function gxCrewDone(bring){
  var g=gxG(),keys=window._gxCrewKeys||[],ready=window._gxCrewReady||{};
  var picked=bring?Array.prototype.map.call(document.querySelectorAll('.gx-chip[data-crew].on'),function(b){return b.getAttribute('data-crew');}):[];
  keys.forEach(function(k){g.crew.offered[k]=true;});
  picked.forEach(function(k){g.crew[k]=ready[k];});
  g.crew.asked=true; save(); gxCloseModal();
  if(picked.length){ confetti(); confetti(); showToast('🚀 Your Story Quest crew is on board!'); }
  if(picked.indexOf('villain')>=0)setTimeout(function(){gxStory(['Director Chen here. Our scanners show a NEW enemy: '+ready.villain.name+'! '+ready.villain.name+' is the one who released the Galactic Sneezing Plague. Keep going, Nathan!'],'chen',function(){gxRenderAll();},'📡 BREAKING NEWS');},500);
  gxRenderAll();
}
