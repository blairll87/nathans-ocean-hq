// ═══════════════════════════════════════════════════════════
// GALAXY HQ — SVG art drawn in code
// Orcalus in a spacesuit, alien pets (one function per body shape), planets, ship
// ═══════════════════════════════════════════════════════════
function gxShade(hex,amt){ // amt -1..1 (negative darkens)
  var h=hex.replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c;}).join('');
  var n=[0,2,4].map(function(i){return parseInt(h.substr(i,2),16);});
  n=n.map(function(v){return Math.max(0,Math.min(255,Math.round(amt<0?v*(1+amt):v+(255-v)*amt)));});
  return '#'+n.map(function(v){return ('0'+v.toString(16)).slice(-2);}).join('');
}
function gxEyes(x1,y1,x2,y2,r){
  r=r||3.2;
  return '<circle cx="'+x1+'" cy="'+y1+'" r="'+r+'" fill="#1b1340"/><circle cx="'+x2+'" cy="'+y2+'" r="'+r+'" fill="#1b1340"/>'
    +'<circle cx="'+(x1+r*.35)+'" cy="'+(y1-r*.35)+'" r="'+(r*.35)+'" fill="#fff"/><circle cx="'+(x2+r*.35)+'" cy="'+(y2-r*.35)+'" r="'+(r*.35)+'" fill="#fff"/>';
}
function gxCheeks(x1,x2,y){return '<circle cx="'+x1+'" cy="'+y+'" r="3" fill="#f9a8d4" opacity=".55"/><circle cx="'+x2+'" cy="'+y+'" r="3" fill="#f9a8d4" opacity=".55"/>';}
function gxSmile(x,y,w){w=w||5;return '<path d="M'+(x-w)+','+y+' Q'+x+','+(y+4)+' '+(x+w)+','+y+'" stroke="#1b1340" stroke-width="1.4" fill="none" stroke-linecap="round"/>';}

// Each body returns inner SVG for a 64x64 box. c = main colour, d = darker, l = lighter
var GX_BODIES = {
 bunny:function(c,d,l){return '<ellipse cx="22" cy="14" rx="5" ry="13" fill="'+c+'"/><ellipse cx="42" cy="14" rx="5" ry="13" fill="'+c+'"/><ellipse cx="22" cy="15" rx="2.4" ry="9" fill="#f9a8d4"/><ellipse cx="42" cy="15" rx="2.4" ry="9" fill="#f9a8d4"/>'
   +'<ellipse cx="32" cy="42" rx="19" ry="17" fill="'+c+'"/><ellipse cx="32" cy="46" rx="11" ry="9" fill="'+l+'"/><circle cx="32" cy="29" r="14" fill="'+c+'"/><circle cx="50" cy="48" r="5" fill="'+l+'"/>'+gxEyes(26,28,38,28)+'<ellipse cx="32" cy="33" rx="2" ry="1.4" fill="#f472b6"/>'+gxSmile(32,34,3)+gxCheeks(22,42,33);},
 fox:function(c,d,l){return '<path d="M16,6 L26,22 L12,24 Z" fill="'+c+'"/><path d="M48,6 L38,22 L52,24 Z" fill="'+c+'"/><path d="M18,10 L24,20 L16,21 Z" fill="'+d+'"/><path d="M46,10 L40,20 L48,21 Z" fill="'+d+'"/>'
   +'<path d="M54,38 Q64,44 58,58 Q50,52 50,46 Z" fill="'+c+'"/><path d="M58,58 Q52,56 52,52 Q58,52 60,48 Q62,54 58,58 Z" fill="#fff"/><ellipse cx="32" cy="46" rx="18" ry="14" fill="'+c+'"/><ellipse cx="32" cy="50" rx="9" ry="8" fill="#fff"/>'
   +'<ellipse cx="32" cy="29" rx="17" ry="14" fill="'+c+'"/><path d="M20,32 Q32,48 44,32 Q32,38 20,32 Z" fill="#fff"/>'+gxEyes(25,27,39,27)+'<ellipse cx="32" cy="34" rx="2.2" ry="1.6" fill="#1b1340"/>'+gxCheeks(21,43,32);},
 crab:function(c,d,l){return '<circle cx="10" cy="22" r="7" fill="'+c+'"/><circle cx="54" cy="22" r="7" fill="'+c+'"/><path d="M6,18 L10,12 L14,18 Z" fill="'+d+'"/><path d="M50,18 L54,12 L58,18 Z" fill="'+d+'"/>'
   +'<path d="M16,50 L8,58 M24,52 L20,62 M40,52 L44,62 M48,50 L56,58" stroke="'+d+'" stroke-width="3" stroke-linecap="round"/><path d="M14,28 L22,36 M50,28 L42,36" stroke="'+d+'" stroke-width="3" stroke-linecap="round"/>'
   +'<ellipse cx="32" cy="40" rx="20" ry="14" fill="'+c+'"/><ellipse cx="32" cy="43" rx="12" ry="8" fill="'+l+'"/><line x1="24" y1="24" x2="24" y2="30" stroke="'+d+'" stroke-width="2.5"/><line x1="40" y1="24" x2="40" y2="30" stroke="'+d+'" stroke-width="2.5"/><circle cx="24" cy="22" r="4.5" fill="#fff"/><circle cx="40" cy="22" r="4.5" fill="#fff"/><circle cx="24.5" cy="22.5" r="2.2" fill="#1b1340"/><circle cx="40.5" cy="22.5" r="2.2" fill="#1b1340"/>'+gxSmile(32,42,4)+gxCheeks(21,43,40);},
 armadillo:function(c,d,l){return '<path d="M8,40 Q4,52 14,52" stroke="'+d+'" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="38" rx="22" ry="16" fill="'+d+'"/><path d="M14,38 Q32,18 50,38" fill="'+c+'"/><path d="M20,34 L22,42 M28,30 L29,42 M36,30 L36,42 M44,34 L42,42" stroke="'+d+'" stroke-width="1.8"/>'
   +'<ellipse cx="50" cy="42" rx="11" ry="9" fill="'+l+'"/><path d="M44,32 L48,24 L52,34 Z" fill="'+l+'"/><path d="M52,31 L57,25 L58,35 Z" fill="'+l+'"/>'+gxEyes(52,40,57,41,2.6)+'<circle cx="60" cy="46" r="2" fill="#1b1340"/><rect x="18" y="50" width="6" height="8" rx="3" fill="'+d+'"/><rect x="38" y="50" width="6" height="8" rx="3" fill="'+d+'"/>';},
 cloud:function(c,d,l){return '<circle cx="20" cy="36" r="13" fill="'+c+'"/><circle cx="34" cy="28" r="15" fill="'+c+'"/><circle cx="46" cy="38" r="12" fill="'+c+'"/><rect x="14" y="36" width="38" height="14" rx="7" fill="'+c+'"/><ellipse cx="32" cy="46" rx="18" ry="5" fill="'+l+'" opacity=".6"/>'
   +'<path d="M24,52 Q22,60 26,58 M32,52 Q31,60 35,58 M40,52 Q39,60 43,58" stroke="'+d+'" stroke-width="2" fill="none" stroke-linecap="round"/>'+gxEyes(26,36,40,36)+gxSmile(33,42,4)+gxCheeks(21,45,41);},
 gecko:function(c,d,l){return '<path d="M52,44 Q62,46 58,58 Q54,52 46,50 Z" fill="'+c+'"/><ellipse cx="30" cy="44" rx="20" ry="11" fill="'+c+'"/><ellipse cx="30" cy="47" rx="12" ry="6" fill="'+l+'"/><path d="M14,52 L8,58 M26,54 L24,62 M40,54 L44,62" stroke="'+d+'" stroke-width="3.2" stroke-linecap="round"/><circle cx="9" cy="58" r="2.4" fill="'+d+'"/><circle cx="24" cy="62" r="2.4" fill="'+d+'"/><circle cx="44" cy="62" r="2.4" fill="'+d+'"/>'
   +'<ellipse cx="18" cy="30" rx="14" ry="12" fill="'+c+'"/><circle cx="11" cy="22" r="4.5" fill="'+l+'"/><circle cx="25" cy="22" r="4.5" fill="'+l+'"/>'+gxEyes(11,22,25,22,2.4)+'<circle cx="38" cy="40" r="2" fill="'+d+'"/><circle cx="30" cy="38" r="2" fill="'+d+'"/><circle cx="22" cy="42" r="2" fill="'+d+'"/>'+gxSmile(18,33,4);},
 mole:function(c,d,l){return '<ellipse cx="32" cy="44" rx="20" ry="16" fill="'+c+'"/><ellipse cx="32" cy="48" rx="11" ry="9" fill="'+l+'"/><circle cx="32" cy="28" r="14" fill="'+c+'"/><circle cx="19" cy="17" r="5" fill="'+c+'"/><circle cx="45" cy="17" r="5" fill="'+c+'"/><ellipse cx="32" cy="33" rx="6.5" ry="5" fill="#f9a8d4"/><circle cx="29.5" cy="33" r="1.1" fill="#1b1340"/><circle cx="34.5" cy="33" r="1.1" fill="#1b1340"/>'
   +'<circle cx="25" cy="25" r="2.2" fill="#1b1340"/><circle cx="39" cy="25" r="2.2" fill="#1b1340"/><circle cx="25.7" cy="24.3" r=".8" fill="#fff"/><circle cx="39.7" cy="24.3" r=".8" fill="#fff"/><path d="M12,50 L6,56 M12,52 L8,58 M14,54 L12,60" stroke="'+d+'" stroke-width="2.6" stroke-linecap="round"/><path d="M52,50 L58,56 M52,52 L56,58 M50,54 L52,60" stroke="'+d+'" stroke-width="2.6" stroke-linecap="round"/>';},
 surfer:function(c,d,l){return '<path d="M4,52 Q32,60 60,52 L56,58 Q32,66 8,58 Z" fill="'+d+'"/><path d="M8,50 Q32,42 56,50 Q32,56 8,50 Z" fill="'+l+'"/><path d="M10,56 Q18,50 26,56 T42,56" stroke="#fff" stroke-width="1.8" fill="none" opacity=".7"/>'
   +'<ellipse cx="32" cy="34" rx="14" ry="14" fill="'+c+'"/><ellipse cx="32" cy="38" rx="8" ry="8" fill="'+l+'"/><path d="M18,32 Q10,24 8,30" stroke="'+c+'" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M46,32 Q54,24 56,30" stroke="'+c+'" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M20,14 L26,24 L32,10 L38,24 L44,14 L42,26 L22,26 Z" fill="'+d+'"/>'+gxEyes(26,32,38,32)+gxSmile(32,38,3.5)+gxCheeks(22,42,37);},
 eel:function(c,d,l){return '<path d="M8,44 Q18,20 30,38 T52,26 Q58,24 58,32" stroke="'+c+'" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M8,44 Q18,20 30,38 T52,26" stroke="'+l+'" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/><path d="M6,48 L2,54 M10,50 L8,58" stroke="'+d+'" stroke-width="3" stroke-linecap="round"/>'
   +'<circle cx="54" cy="29" r="9" fill="'+c+'"/><circle cx="52" cy="26" r="2.8" fill="#fff"/><circle cx="52.6" cy="26.4" r="1.5" fill="#1b1340"/><path d="M52,34 Q56,36 60,33" stroke="#1b1340" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="20" cy="30" r="1.6" fill="'+d+'"/><circle cx="36" cy="34" r="1.6" fill="'+d+'"/><circle cx="46" cy="32" r="1.6" fill="'+d+'"/>';},
 frog:function(c,d,l){return '<ellipse cx="32" cy="44" rx="22" ry="14" fill="'+c+'"/><ellipse cx="32" cy="48" rx="13" ry="8" fill="'+l+'"/><path d="M8,52 Q4,58 12,58 L18,54 Z" fill="'+c+'"/><path d="M56,52 Q60,58 52,58 L46,54 Z" fill="'+c+'"/><circle cx="21" cy="28" r="9" fill="'+c+'"/><circle cx="43" cy="28" r="9" fill="'+c+'"/><circle cx="21" cy="28" r="5.5" fill="#fff"/><circle cx="43" cy="28" r="5.5" fill="#fff"/><circle cx="22" cy="28.5" r="3" fill="#1b1340"/><circle cx="44" cy="28.5" r="3" fill="#1b1340"/>'
   +'<path d="M18,40 Q32,50 46,40" stroke="#1b1340" stroke-width="1.8" fill="none" stroke-linecap="round"/>'+gxCheeks(14,50,44)+'<circle cx="24" cy="50" r="1.6" fill="'+d+'"/><circle cx="40" cy="50" r="1.6" fill="'+d+'"/>';},
 tadpole:function(c,d,l){return '<path d="M40,34 Q56,24 62,38 Q54,40 44,42 Z" fill="'+c+'"/><circle cx="24" cy="34" r="19" fill="'+c+'"/><ellipse cx="24" cy="42" rx="12" ry="8" fill="'+l+'"/>'+gxEyes(17,30,31,30,3.6)+gxSmile(24,40,4)+gxCheeks(11,37,38)+'<path d="M2,24 Q6,18 10,22 M38,22 Q42,18 46,24" stroke="'+d+'" stroke-width="0" fill="none"/><circle cx="52" cy="34" r="1.6" fill="'+d+'"/>';},
 sloth:function(c,d,l){return '<path d="M14,8 L50,8" stroke="'+d+'" stroke-width="3" stroke-linecap="round"/><path d="M18,8 L20,24 M46,8 L44,24" stroke="'+d+'" stroke-width="4" stroke-linecap="round"/><ellipse cx="32" cy="44" rx="18" ry="14" fill="'+c+'"/><ellipse cx="32" cy="48" rx="10" ry="8" fill="'+l+'"/><circle cx="32" cy="28" r="15" fill="'+l+'"/><ellipse cx="24" cy="28" rx="6" ry="5.5" fill="'+d+'" transform="rotate(-20 24 28)"/><ellipse cx="40" cy="28" rx="6" ry="5.5" fill="'+d+'" transform="rotate(20 40 28)"/>'
   +'<circle cx="24" cy="28" r="2.4" fill="#1b1340"/><circle cx="40" cy="28" r="2.4" fill="#1b1340"/><circle cx="24.7" cy="27.3" r=".8" fill="#fff"/><circle cx="40.7" cy="27.3" r=".8" fill="#fff"/><ellipse cx="32" cy="33" rx="2" ry="1.5" fill="#1b1340"/>'+gxSmile(32,36,4)+'<path d="M14,52 L10,60 M20,54 L18,62 M44,54 L46,62 M50,52 L54,60" stroke="'+d+'" stroke-width="3" stroke-linecap="round"/>';},
 jelly:function(c,d,l){return '<path d="M12,34 Q12,8 32,8 Q52,8 52,34 Z" fill="'+c+'" opacity=".92"/><path d="M18,28 Q20,16 30,14" stroke="'+l+'" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>'
   +'<path d="M16,34 Q14,46 18,56 M24,34 Q22,48 26,60 M32,34 Q32,48 32,62 M40,34 Q42,48 38,60 M48,34 Q50,46 46,56" stroke="'+c+'" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>'+gxEyes(24,26,40,26,3)+gxSmile(32,32,4)+gxCheeks(18,46,31)+'<circle cx="26" cy="16" r="1.4" fill="'+l+'"/><circle cx="38" cy="14" r="1.2" fill="'+l+'"/>';},
 bird:function(c,d,l){return '<path d="M8,30 Q2,18 12,16 Q14,28 24,32 Z" fill="'+d+'"/><path d="M56,30 Q62,18 52,16 Q50,28 40,32 Z" fill="'+d+'"/><path d="M26,52 L22,60 M38,52 L42,60" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/><ellipse cx="32" cy="42" rx="14" ry="16" fill="'+c+'"/><ellipse cx="32" cy="46" rx="8" ry="10" fill="'+l+'"/><circle cx="32" cy="24" r="12" fill="'+c+'"/><path d="M28,26 L36,26 L32,34 Z" fill="#fbbf24"/><path d="M22,14 L26,8 L28,16 M42,14 L38,8 L36,16" stroke="'+d+'" stroke-width="3" fill="none" stroke-linecap="round"/>'+gxEyes(26,22,38,22,3)+gxCheeks(21,43,28);},
 ray:function(c,d,l){return '<path d="M32,4 Q58,18 62,34 Q46,34 32,50 Q18,34 2,34 Q6,18 32,4 Z" fill="'+c+'"/><path d="M32,12 Q48,22 52,32 Q42,32 32,42 Q22,32 12,32 Q16,22 32,12 Z" fill="'+l+'" opacity=".6"/><path d="M32,50 Q30,58 34,62" stroke="'+d+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
   +gxEyes(25,28,39,28,3)+gxSmile(32,36,3.5)+gxCheeks(20,44,34)+'<path d="M32,6 L33.2,9 L36,9.4 L34,11.4 L34.5,14.2 L32,12.8 L29.5,14.2 L30,11.4 L28,9.4 L30.8,9 Z" fill="#fff" opacity=".9"/>';},
 pup:function(c,d,l){return '<path d="M12,10 Q4,20 10,32 L22,24 Z" fill="'+d+'"/><path d="M52,10 Q60,20 54,32 L42,24 Z" fill="'+d+'"/><path d="M52,46 Q62,42 60,54" stroke="'+c+'" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="46" rx="17" ry="14" fill="'+c+'"/><ellipse cx="32" cy="50" rx="9" ry="8" fill="'+l+'"/><circle cx="32" cy="29" r="15" fill="'+c+'"/><ellipse cx="32" cy="35" rx="8" ry="6" fill="'+l+'"/>'
   +gxEyes(25,27,39,27)+'<ellipse cx="32" cy="32.5" rx="2.6" ry="2" fill="#1b1340"/>'+gxSmile(32,36,3.4)+'<path d="M32,43 c-3,-3 -6,0 -3,3 l3,3 l3,-3 c3,-3 0,-6 -3,-3 z" fill="#f472b6"/>'+gxCheeks(20,44,33);},
 bear:function(c,d,l){return '<circle cx="18" cy="16" r="7" fill="'+c+'"/><circle cx="46" cy="16" r="7" fill="'+c+'"/><circle cx="18" cy="16" r="3.4" fill="'+l+'"/><circle cx="46" cy="16" r="3.4" fill="'+l+'"/><ellipse cx="32" cy="46" rx="19" ry="15" fill="'+c+'"/><ellipse cx="32" cy="50" rx="10" ry="8" fill="'+l+'"/><circle cx="32" cy="29" r="15" fill="'+c+'"/><ellipse cx="32" cy="35" rx="8" ry="6" fill="'+l+'"/>'
   +gxEyes(25,27,39,27)+'<ellipse cx="32" cy="32.5" rx="2.6" ry="2" fill="#1b1340"/>'+gxSmile(32,36,3.4)+gxCheeks(20,44,33)+'<circle cx="50" cy="52" r="5" fill="'+c+'"/><path d="M28,45 l1.2,2.4 l2.6,.4 l-1.9,1.8 l.4,2.6 l-2.3,-1.2 l-2.3,1.2 l.4,-2.6 l-1.9,-1.8 l2.6,-.4 z" fill="#fde68a"/>';},
 moth:function(c,d,l){return '<path d="M30,28 Q6,6 6,30 Q8,46 30,38 Z" fill="'+c+'"/><path d="M34,28 Q58,6 58,30 Q56,46 34,38 Z" fill="'+c+'"/><path d="M30,38 Q14,44 14,56 Q26,54 31,42 Z" fill="'+d+'"/><path d="M34,38 Q50,44 50,56 Q38,54 33,42 Z" fill="'+d+'"/><circle cx="16" cy="26" r="5" fill="'+l+'" opacity=".8"/><circle cx="48" cy="26" r="5" fill="'+l+'" opacity=".8"/><circle cx="14" cy="38" r="3" fill="'+l+'" opacity=".7"/><circle cx="50" cy="38" r="3" fill="'+l+'" opacity=".7"/>'
   +'<ellipse cx="32" cy="36" rx="5.5" ry="14" fill="#6b4f8e"/><circle cx="32" cy="20" r="7.5" fill="#6b4f8e"/><path d="M28,14 Q24,6 20,8 M36,14 Q40,6 44,8" stroke="#6b4f8e" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="20" cy="8" r="1.6" fill="'+l+'"/><circle cx="44" cy="8" r="1.6" fill="'+l+'"/>'+gxEyes(29,19,35,19,2.2);},
 kitten:function(c,d,l){return '<path d="M16,6 L26,20 L12,24 Z" fill="'+c+'"/><path d="M48,6 L38,20 L52,24 Z" fill="'+c+'"/><path d="M17,11 L23,19 L15,21 Z" fill="'+l+'"/><path d="M47,11 L41,19 L49,21 Z" fill="'+l+'"/><path d="M52,48 Q64,44 58,32 Q64,36 62,48 Q60,56 52,52 Z" fill="'+c+'"/><ellipse cx="32" cy="46" rx="17" ry="14" fill="'+c+'"/><circle cx="32" cy="29" r="15" fill="'+c+'"/>'
   +'<ellipse cx="25" cy="27" rx="3.6" ry="4" fill="#facc15"/><ellipse cx="39" cy="27" rx="3.6" ry="4" fill="#facc15"/><ellipse cx="25" cy="27" rx="1.3" ry="3.4" fill="#1b1340"/><ellipse cx="39" cy="27" rx="1.3" ry="3.4" fill="#1b1340"/><path d="M30,33 L34,33 L32,35.4 Z" fill="#f472b6"/><path d="M14,32 L22,33 M14,36 L22,35 M50,32 L42,33 M50,36 L42,35" stroke="'+l+'" stroke-width="1" opacity=".8"/>'+gxSmile(32,38,3)
   +'<circle cx="32" cy="48" r="7" fill="'+d+'" opacity=".5"/><ellipse cx="32" cy="48" rx="12" ry="3.4" fill="none" stroke="#e9d5ff" stroke-width="1" opacity=".8"/>';},
 blob:function(c,d,l){return '<path d="M32,8 Q58,10 58,38 Q56,58 32,58 Q8,58 6,38 Q6,10 32,8 Z" fill="'+c+'"/><ellipse cx="32" cy="46" rx="16" ry="9" fill="'+l+'" opacity=".6"/><path d="M18,10 Q14,2 10,6 M46,10 Q50,2 54,6" stroke="'+d+'" stroke-width="3" fill="none" stroke-linecap="round"/>'+gxEyes(24,32,40,32,3.4)+gxSmile(32,40,4)+gxCheeks(18,46,38);}
};

// Draw an alien pet: pet is a pet def {shape,color}, s = pixel size
function gxPetSvg(pet,s,opt){
  var fn=GX_BODIES[(pet&&pet.shape)||'blob']||GX_BODIES.blob;
  var c=(pet&&pet.color)||'#a78bfa';
  var body=fn(c,gxShade(c,-.28),gxShade(c,.5));
  var bob=(opt&&opt.still)?'':'animation:float 3s ease-in-out infinite;';
  return '<svg viewBox="0 0 64 64" style="width:'+s+'px;height:'+s+'px;'+bob+'filter:drop-shadow(0 3px 6px rgba(0,0,0,.4))">'+body+'</svg>';
}

// Orcalus in a spacesuit: helmet bubble, suit collar, antenna, backpack, star patch
function getOrcalusSuitSvg(s){
  return'<svg viewBox="0 0 110 100" style="width:'+s+'px;height:'+s+'px;animation:float 3s ease-in-out infinite;filter:drop-shadow(0 3px 8px rgba(0,0,0,.4))">'
    +'<rect x="22" y="38" width="12" height="22" rx="4" fill="#cbd5e1"/><rect x="24" y="42" width="8" height="3" rx="1.5" fill="#22d3ee"/><rect x="24" y="48" width="8" height="3" rx="1.5" fill="#f472b6"/>'
    +'<ellipse cx="55" cy="56" rx="38" ry="24" fill="#1a1a2e"/>'
    +'<ellipse cx="55" cy="64" rx="26" ry="16" fill="#f0f4f8"/>'
    +'<path d="M55,32 L65,50 L45,50 Z" fill="#1a1a2e"/>'
    +'<path d="M20,56 Q10,44 6,50 Q10,60 20,62 Z" fill="#1a1a2e"/><path d="M20,56 Q10,63 6,59 Q10,51 20,54 Z" fill="#1a1a2e"/>'
    +'<path d="M40,64 Q28,75 24,70 Q32,62 40,62 Z" fill="#1a1a2e"/>'
    +'<rect x="50" y="50" width="12" height="26" rx="5" fill="#e2e8f0" transform="rotate(-8 56 63)"/>'
    +'<rect x="38" y="52" width="22" height="9" rx="4" fill="#e2e8f0" opacity=".95"/>'
    +'<path d="M46,63 l1.6,3.2 l3.6,.5 l-2.6,2.5 l.6,3.6 l-3.2,-1.7 l-3.2,1.7 l.6,-3.6 l-2.6,-2.5 l3.6,-.5 z" fill="#fbbf24"/>'
    +'<ellipse cx="76" cy="47" rx="11" ry="8" fill="#f0f4f8"/>'
    +'<circle cx="78" cy="47" r="3.5" fill="#1a1a2e"/><circle cx="79" cy="46" r="1.2" fill="white"/>'
    +'<path d="M60,61 Q65,64 70,61" stroke="#555" stroke-width="1.5" fill="none" stroke-linecap="round"/>'
    +'<circle cx="75" cy="46" r="23" fill="#bae6fd" fill-opacity=".16" stroke="#e0f2fe" stroke-width="2.4"/>'
    +'<path d="M62,36 Q68,28 78,27" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/>'
    +'<rect x="52" y="56" width="14" height="5" rx="2.5" fill="#cbd5e1" stroke="#94a3b8" stroke-width=".8"/>'
    +'<line x1="62" y1="25" x2="60" y2="14" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/><circle cx="60" cy="13" r="3" fill="#f472b6"/>'
    +'</svg>';
}

// Planet drawn as a coloured ball with bands/rings, used on the Star Map and travel screen
function gxPlanetSvg(p,s){
  var c=p.c,d=gxShade(c,-.35),l=gxShade(c,.35),id='pg'+p.id.replace(/[^a-z]/gi,'');
  var extra='';
  if(p.id==='saturn')extra='<ellipse cx="50" cy="52" rx="46" ry="12" fill="none" stroke="'+l+'" stroke-width="5" opacity=".85" transform="rotate(-18 50 52)"/>';
  if(p.id==='jupiter')extra='<path d="M18,38 Q50,30 82,38 M16,50 Q50,44 84,50 M20,62 Q50,70 80,62" stroke="'+d+'" stroke-width="4" fill="none" opacity=".55"/><ellipse cx="62" cy="55" rx="8" ry="5" fill="#ef4444" opacity=".7"/>';
  if(p.id==='mars')extra='<ellipse cx="50" cy="16" rx="14" ry="5" fill="#fff" opacity=".75"/><circle cx="36" cy="48" r="5" fill="'+d+'" opacity=".5"/><circle cx="62" cy="62" r="7" fill="'+d+'" opacity=".4"/>';
  if(p.id==='moon'||p.id==='mercury')extra='<circle cx="36" cy="40" r="7" fill="'+d+'" opacity=".45"/><circle cx="62" cy="58" r="9" fill="'+d+'" opacity=".4"/><circle cx="64" cy="32" r="4" fill="'+d+'" opacity=".45"/>';
  if(p.id==='venus')extra='<path d="M16,40 Q50,30 84,44 M18,58 Q50,70 82,56" stroke="#fff" stroke-width="5" fill="none" opacity=".25"/>';
  if(p.id==='uranus')extra='<ellipse cx="50" cy="50" rx="10" ry="46" fill="none" stroke="'+l+'" stroke-width="2.4" opacity=".7" transform="rotate(8 50 50)"/>';
  if(p.id==='neptune')extra='<path d="M18,44 Q50,38 82,46" stroke="#fff" stroke-width="3" fill="none" opacity=".3"/><ellipse cx="38" cy="38" rx="8" ry="5" fill="'+d+'" opacity=".6"/>';
  if(p.id==='pluto')extra='<path d="M44,56 c-9,-10 -4,-18 3,-12 c4,-7 14,1 4,12 l-3,5 z" fill="#fff" opacity=".7"/>';
  if(p.milky){ // nebula / belt / black hole stops are not round planets
    if(p.id==='sgra')return '<svg viewBox="0 0 100 100" style="width:'+s+'px;height:'+s+'px"><defs><radialGradient id="'+id+'"><stop offset="0" stop-color="#000"/><stop offset=".45" stop-color="#000"/><stop offset=".55" stop-color="'+c+'"/><stop offset="1" stop-color="transparent"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="url(#'+id+')"/><ellipse cx="50" cy="50" rx="46" ry="12" fill="none" stroke="#fbbf24" stroke-width="3" opacity=".8" transform="rotate(-20 50 50)"/><circle cx="50" cy="50" r="17" fill="#000"/></svg>';
    return '<svg viewBox="0 0 100 100" style="width:'+s+'px;height:'+s+'px"><defs><radialGradient id="'+id+'"><stop offset="0" stop-color="'+l+'"/><stop offset=".5" stop-color="'+c+'" stop-opacity=".7"/><stop offset="1" stop-color="'+d+'" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="url(#'+id+')"/><circle cx="34" cy="38" r="2" fill="#fff"/><circle cx="64" cy="58" r="2.4" fill="#fff"/><circle cx="52" cy="28" r="1.4" fill="#fff"/><circle cx="42" cy="66" r="1.6" fill="#fff"/><circle cx="70" cy="40" r="1.6" fill="#fff"/></svg>';
  }
  return '<svg viewBox="0 0 100 100" style="width:'+s+'px;height:'+s+'px;overflow:visible"><defs><radialGradient id="'+id+'" cx=".36" cy=".32" r=".9"><stop offset="0" stop-color="'+l+'"/><stop offset=".55" stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></radialGradient><clipPath id="'+id+'c"><circle cx="50" cy="50" r="38"/></clipPath></defs>'
    +'<circle cx="50" cy="50" r="38" fill="url(#'+id+')"/><g clip-path="url(#'+id+'c)">'+(p.id==='saturn'?'':extra)+'</g>'+(p.id==='saturn'?extra:'')+'</svg>';
}

// Little ship for the travel animation
function gxShipSvg(s){
  return '<svg viewBox="0 0 80 80" style="width:'+s+'px;height:'+s+'px"><path d="M40,6 Q54,24 54,52 L40,60 L26,52 Q26,24 40,6 Z" fill="#e2e8f0"/><circle cx="40" cy="30" r="7" fill="#22d3ee"/><circle cx="38" cy="28" r="2" fill="#fff" opacity=".8"/><path d="M26,44 L12,58 L26,56 Z" fill="#a78bfa"/><path d="M54,44 L68,58 L54,56 Z" fill="#a78bfa"/><path d="M34,60 Q40,78 46,60 Z" fill="#fb923c"/><path d="M37,60 Q40,70 43,60 Z" fill="#fde68a"/></svg>';
}
