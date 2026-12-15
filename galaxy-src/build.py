#!/usr/bin/env python3
"""Builds galaxy.html from galaxy-src/base.html + the gx-*.js modules.
Run from the repo root:  python3 galaxy-src/build.py
"""
import re,sys,os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=os.path.join(root,'galaxy-src')
def rd(n): return open(os.path.join(src,n),encoding='utf-8').read()
s=rd('base.html')
def rep(old,new,count=1,must=True):
    global s
    if old not in s:
        if must: sys.exit('PATCH FAILED: '+old[:80])
        return
    s=s.replace(old,new,count)
def rename_fn(name):
    global s
    m=re.search(r'(^|\n)(async )?function '+name+r'\(',s)
    if not m: sys.exit('no fn '+name)
    s=s[:m.start()]+m.group(0).replace('function '+name+'(','function ocean_'+name+'(')+s[m.end():]

# 1. progress keys + data/svg modules
rep("'challengeDone','gameStarsToday',\n];","'challengeDone','gameStarsToday','gx',\n];")
rep("const PROGRESS_KEYS = [", rd('gx-data.js')+'\n'+rd('gx-svg.js')+'\nconst PROGRESS_KEYS = [')
# 2. ranks
a=s.index('const OCEAN_RANKS = ['); b=s.index('];',a)+2
s=s[:a]+'const OCEAN_RANKS = GX_RANKS;'+s[b:]
# 3. rename replaced originals
for n in ['renderStarsBar','renderFactCard','renderOrcalusMessage','showPanel','getOrcalusSvg']:
    rename_fn(n)
rep('function getOrcalusSvg(','function getOrcalusSvg(',must=False)
s+= ''  # no-op
# 4. core + ui modules before STARTUP
rep('// ═══════════════════════════════════════\n// STARTUP', rd('gx-core.js')+'\n'+rd('gx-ui.js')+'\nfunction getOrcalusSvg(s){return getOrcalusSuitSvg(s);}\n\n// ═══════════════════════════════════════\n// STARTUP')
# 5. css
rep('</style>\n</head>', rd('gx.css')+'\n</style>\n</head>')
# 6. header chips
rep('''    <div class="progress-track"><div class="progress-fill" id="progressFill" style="width:0%"></div></div>
  </div>
</div>''','''    <div class="progress-track"><div class="progress-fill" id="progressFill" style="width:0%"></div></div>
    <div id="gxChips"></div>
  </div>
</div>''')
# 7. save sanitising + safe snapshot handling
rep("PROGRESS_KEYS.forEach(function(k){if(S[k]!==undefined)data[k]=S[k];});\n    setDoc(",
    "PROGRESS_KEYS.forEach(function(k){if(S[k]!==undefined)data[k]=S[k];});\n    if(data.gx)data.gx=JSON.parse(JSON.stringify(data.gx));\n    _saveTimeout=null;\n    setDoc(")
rep("  onSnapshot(doc(db,'nathanhq','progress'),function(snap){\n    if(snap.exists()){",
    "  onSnapshot(doc(db,'nathanhq','progress'),function(snap){\n    // Galaxy: ignore echoes of our own writes and never overwrite newer unsaved changes\n    if(_cloudLoaded&&(_saveTimeout||snap.metadata.hasPendingWrites))return;\n    if(snap.exists()){")
# 8. onLoad
a=s.index('function onLoad(){'); b=s.index('function initState(){')
s=s[:a]+'''function onLoad(){
  initState();
  gxInit();
  setTheme();
  buildBackground();
  applyPlanetTheme();
  setGreeting();
  renderStarsBar();
  renderStats();
  renderOrcalusMessage();
  renderTimeContent();
  renderFactCard();
  renderWordCard();
  renderReminderCards();
  renderPodTab();
  renderFoodGrid();
  renderHuntingJournal();
  renderRewards();
  renderRewardLog();
  renderReadingTab();
  renderGoalsTab();
  gxRenderHome();
  checkOrcalusWelcome();
  startMidnightCheck();
  startThemeCheck();
  checkFridayEmail();
  gxMaybeIntro();
  gxResume();
  gxWatchStory();
}

'''+s[b:]
# 9. Mission Log (replace day-specific tasks)
a=s.index('  // Day-specific tasks\n  if(dow===1){'); b=s.index('  el.innerHTML=html;\n}',a)
s=s[:a]+'''  // Whole-schedule check-off, then the learning tasks (each earns stars + fuel)
  var hwDone=gxHomeworkDone();
  html+='<div class="slabel">✅ Mission Schedule</div>'
    +'<div class="task-pill'+(hwDone?' done':'')+'" onclick="gxToggleHomework()">'
    +'<div class="task-check">'+(hwDone?'✓':'')+'</div><div class="task-emoji">🚀</div>'
    +'<div class="task-name">I finished my whole schedule!</div>'
    +'<div class="task-stars">+'+GX_CONFIG.homeworkStars+'⭐</div></div>';
  if(dow>=1&&dow<=5){
    html+='<div class="slabel">📏 JiJi</div>';
    html+=renderJiJiCard(today);
  }
  if(dow!==2&&dow!==0||dow===0){
    // Spanish workbook every day except Tuesday
    if(dow!==2)html+=renderSpanishWorkbookTask(today);
  }
  if(dow===5){
    html+=renderExtraCreditSection(_extraCreditCollapsed);
  } else if(dow===6||dow===0){
    html+=renderExtraCreditSection(_extraCreditCollapsed&&_extraCreditEverToggled);
  }

'''+s[b:]
rep("html+='<div class=\"slabel\">📅 Today\\'s Plan</div>';","html+='<div class=\"slabel\">📅 Today\\'s Mission Log</div>';")
# labels
rep("+'<div class=\"task-name\">Spanish workbook (15 min)</div>'\n    +'<div class=\"task-stars\">+5⭐</div>'","+'<div class=\"task-name\">Spanish workbook (15 min)</div>'\n    +'<div class=\"task-stars\">+5⭐ +1⚡</div>'")
rep("(done?'✅ JiJi done today! Great work!':'📏 I did JiJi today! (30 min)')","(done?'✅ JiJi done today! Great work!':'📏 I did JiJi today! (+5⭐ +2⚡)')")
# 10. fuel hooks
rep("  var totalStars=5+selfStars+aiStars;\n  addStars(totalStars);","  var totalStars=5+selfStars+aiStars;\n  addStars(totalStars);\n  gxAddFuel(GX_CONFIG.fuel.reading);")
rep("textContent='🌟 +'+totalStars+' stars earned!';","textContent='🌟 +'+totalStars+' stars and +'+GX_CONFIG.fuel.reading+' ⚡ fuel earned!';")
rep("showToast('📚 \"'+parsed.word+'\" added to your dictionary!');confetti();","showToast('📚 \"'+parsed.word+'\" added! +'+GX_CONFIG.fuel.vocab+' ⚡');confetti();gxAddFuel(GX_CONFIG.fuel.vocab);")
rep("  addStars(5);\n  save();updateStars();renderTimeContent();renderGoalsTab();\n  confetti();confetti();showToast('📏 +5 ⭐ JiJi session logged! Keep it up!');",
    "  addStars(5);\n  gxAddFuel(GX_CONFIG.fuel.jiji);\n  save();updateStars();renderTimeContent();renderGoalsTab();renderJijiHost();\n  confetti();confetti();showToast('📏 +5 ⭐ +'+GX_CONFIG.fuel.jiji+' ⚡ JiJi session logged!');")
rep("  addStars(5);\n  save();updateStars();renderGoalsTab();\n  status.style.color='#66bb6a';","  addStars(5);\n  gxAddFuel(GX_CONFIG.fuel.jiji);\n  save();updateStars();renderGoalsTab();\n  status.style.color='#66bb6a';")
rep("    addStars(5,'Spanish workbook ✓');","    addStars(5,'Spanish workbook ✓');\n    gxAddFuel(GX_CONFIG.fuel.spanish);")
rep("    addStars(-5,'Spanish workbook undone');","    addStars(-5,'Spanish workbook undone');\n    gxAddFuel(-GX_CONFIG.fuel.spanish);")
# 11. ocean pet card: feed only
a=s.index("      +'<div class=\"pet-act-btn\" onclick=\"petPlay('"); b=s.index("    +'</div>';\n}",a)
s=s[:a]+s[b:].replace("    +'</div>';\n}","    +'</div>';\n}",1)
rep("'<div class=\"pet-actions-grid\">'","'<div class=\"pet-actions-grid\" style=\"grid-template-columns:1fr\">'")
# 12. misc text
rep("var msgs=['Orcalus loves story time! 📖','Tell Orcalus what you\\'re reading! 🐋','Reading makes your brain as powerful as an orca! 🌊','What adventures did you read about? Tell Orcalus!'];",
    "var msgs=['Orcalus wants to hear your story! 📖','Tell Orcalus what you\\'re reading! 🐋','Reading makes your brain as powerful as a rocket! 🚀','What adventures did you read about? Tell Orcalus!'];")
rep("hintText='🔒 Something is waiting in the deep...';","hintText='🔒 Something is waiting in the cargo bay...';")
rep("hintText='🌊 You can almost hear splashing! '+diff+' stars away...';","hintText='🌊 You can almost hear splashing! '+diff+' stars away...';")
# 13. preview guards
rep("function checkFridayEmail(){","function checkFridayEmail(){\n  if(GX_PREVIEW&&!window.GX_LIVE)return; // never send real emails from a preview")
# midnight refresh
rep("      renderStats();\n    }\n    // Also check time block change","      renderStats();\n      gxRenderAll();\n    }\n    // Also check time block change")
# 14. window exports
names=['gxLogFact','gxAddWord','gxSpeak','gxToggleHomework','gxMaybeIntro','gxMineOpen','gxMineSlide','gxMineGo','gxPlayGame','gxTravel','gxLaunch','gxMysteryForm','gxMysteryLater','gxMyPick','gxMyFinish','gxMyPet','gxPlanetCard','gxMyCard','gxFeedAlien','gxBuildPod','gxRenamePet','gxBuyUpgrade','gxCloseModal','gxConfirmPet','gxAfterArrive','gxTrainTab','gxGivePet','gxRenderAll','getOrcalusSuitSvg','gxResume']
rep("window.removeBonusPet=removeBonusPet;","window.removeBonusPet=removeBonusPet;\n"+'\n'.join('window.%s=%s;'%(n,n) for n in names))

# 15. Parent Mode: Galaxy tab, drop ocean theme preview, email fields
a=s.index('        <div class="admin-section">\n          <div class="admin-section-title">Preview Theme</div>')
b=s.index('        <div class="admin-section">\n          <div class="admin-section-title">Weekly Star Goal</div>')
s=s[:a]+s[b:]
rep('<div class="admin-tab" onclick="showAdminTab(\'jiji\',this)">📏 JiJi</div>','<div class="admin-tab" onclick="showAdminTab(\'galaxy\',this)">🌌 Galaxy</div>\n        <div class="admin-tab" onclick="showAdminTab(\'jiji\',this)">📏 JiJi</div>')
rep('      <!-- JiJi -->\n      <div class="admin-panel" id="ap-jiji">','      <!-- Galaxy -->\n      <div class="admin-panel" id="ap-galaxy">\n        <div class="admin-section">\n          <div class="admin-section-title">Galaxy HQ</div>\n          <div id="gxAdminBody"></div>\n        </div>\n      </div>\n\n      <!-- JiJi -->\n      <div class="admin-panel" id="ap-jiji">')
rep("  if(name==='pets')renderFixTool();\n}","  if(name==='pets')renderFixTool();\n  if(name==='galaxy')gxRenderAdmin();\n}")
rep("    hunt_facts:(S.huntingJournal||[]).length,","    hunt_facts:Object.keys((S.gx&&S.gx.pets)||{}).length,\n    galaxy_summary:gxEmailSummary(),")
rep("    streak:getStreak(),","    streak:getJiJiStreak(),")
rep("window.gxRenderAll=gxRenderAll;","window.gxRenderAll=gxRenderAll;\n"+'\n'.join('window.%s=%s;'%(n,n) for n in ['gxAdminAdjust','gxAdminRename','gxAdminCrewAgain','gxCrewDone','gxAdminIntroAgain','gxAdminResetPreview','gxRenderAdmin']))

rep("addStars(5+selfStars);save();updateStars();renderReadingHistory();return;}","addStars(5+selfStars);gxAddFuel(GX_CONFIG.fuel.reading);save();updateStars();renderReadingHistory();return;}")
rep("var S = {};","var S = {};\nif(typeof GX_PREVIEW!=='undefined'&&GX_PREVIEW)window.__S=S; // test hook (preview only)")
open(os.path.join(root,'galaxy.html'),'w',encoding='utf-8').write(s)
print('built galaxy.html',len(s))

# ── pet + planet gallery page for review ──
gal='''<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Galaxy HQ art gallery</title>
<style>body{margin:0;background:#0d0a2e;color:#ece9ff;font-family:Nunito,Arial,sans-serif;padding:14px;max-width:760px;margin:0 auto}
h1{font-size:1.3rem;margin:6px 0}h2{font-size:1rem;color:#fbbf24;margin:22px 0 8px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.c{background:#1b1650;border:1.5px solid rgba(167,139,250,.3);border-radius:14px;padding:10px;text-align:center}
.c b{display:block;font-size:.86rem}.c i{display:block;font-style:normal;font-size:.68rem;color:#8f88c4;margin-top:2px}.c p{font-size:.65rem;color:#c4bdf0;margin:5px 0 0;line-height:1.35}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}</style></head><body>
<h1>Galaxy HQ art gallery</h1><div style="font-size:.8rem;color:#c4bdf0">Every alien pet, Orcalus in his spacesuit and each planet. Tell me the number or name of anything you want changed.</div>
<script>
'''+rd('gx-data.js')+'\n'+rd('gx-svg.js')+'''
var n=0;
function card(art,title,sub,why){n++;return '<div class="c">'+art+'<b>'+n+'. '+title+'</b><i>'+sub+'</i>'+(why?'<p>'+why+'</p>':'')+'</div>';}
var h='<h2>Orcalus in his spacesuit</h2><div class="grid">'+'<div class="c">'+getOrcalusSuitSvg(150)+'<b>Orcalus</b></div></div>';
h+='<h2>Planets and Milky Way stops</h2><div class="grid">';
GX_ALL.forEach(function(p){h+='<div class="c">'+gxPlanetSvg(p,96)+'<b>'+p.name+'</b><i>'+p.cost+' fuel</i></div>';});
h+='</div><h2>Alien pets</h2><div class="grid">';
GX_ALL.forEach(function(p){p.pets.forEach(function(pt,i){h+=card(gxPetSvg(pt,96),pt.name,p.name+' · pet '+(i+1)+' · eats '+pt.food,pt.why);});});
h+='</div>';
document.body.insertAdjacentHTML('beforeend',h);
</script></body></html>'''
open(os.path.join(root,'galaxy-gallery.html'),'w',encoding='utf-8').write(gal)
print('built galaxy-gallery.html')

# post-launch wording for the Mission Control card (Galaxy is live once this page is open)
s=open(os.path.join(root,'galaxy.html'),encoding='utf-8').read()
a="sub='Orcalus says something big launches after winter break. You earned it! 🚀';"
b="sub='Story Quest decoded the signal, and Galaxy HQ is your mission now! Finish more worlds to bring your crew along. 🚀';"
assert a in s; s=s.replace(a,b)
open(os.path.join(root,'galaxy.html'),'w',encoding='utf-8').write(s)
