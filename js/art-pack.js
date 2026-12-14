/* Maths Lab: subject art. Loaded after art.js. The cast of Pebblewick Harbour, its places and props.
   Cast: dot (Keeper Dot), pip, juno, nibs (a puffin, small), orla (guest). People are built with ART.person; a person may change outfit per
   world (ART.ctx.world is set by the engine before every stage draw; unknown world = the base outfit).
   Scenes (800 x 340, feet at y 334, keep x 120..640 / y 120..334 free): workshop (home), quay, lamproom, lamplit. Each ends with o.inner.
   o = {sky:'dusk'|'night'|undefined, world, scene, inner}. Props are 100 x 100 boxes: hold props, world crates, gadgets. */
(function(){
'use strict';
if(!ART.ctx)ART.ctx={world:null,scene:null};

/* ---------- people (a base outfit, plus a rain-gear outfit for World 1) ---------- */
var SUNHAT='<ellipse cx="60" cy="31" rx="40" ry="8" fill="#e8c76a"/><path d="M38 31 Q38 6 60 6 Q82 6 82 31Z" fill="#f0d680"/><rect x="38" y="24" width="44" height="6" fill="#d94b3d"/>';
var OUT={
  dot:{
    base:{skin:'#8d5a3b',hair:'bun',hairCol:'#d9d9d9',glasses:true,top:'#2b3a67',bottom:'#3b4a6b',shoes:'#5a3a22',
      extra:'<path d="M38 96 Q60 108 82 96 L82 106 Q60 118 38 106Z" fill="#e0a526"/><path d="M84 47 L93 37" stroke="#d9a21f" stroke-width="3" stroke-linecap="round"/>'},
    number:{skin:'#8d5a3b',hair:'bun',hairCol:'#d9d9d9',glasses:true,top:'#f2c230',bottom:'#3b4a6b',shoes:'#2d6a4f',
      extra:'<path d="M38 96 Q60 108 82 96 L82 106 Q60 118 38 106Z" fill="#e0a526"/><path d="M84 47 L93 37" stroke="#d9a21f" stroke-width="3" stroke-linecap="round"/>'}
    ,market:{skin:'#8d5a3b',hair:'bun',hairCol:'#d9d9d9',glasses:true,top:'#9fd3e6',bottom:'#3b4a6b',shoes:'#5a3a22',
      extra:'<path d="M38 96 Q60 108 82 96 L82 106 Q60 118 38 106Z" fill="#e0a526"/>'+SUNHAT},
    measure:{skin:'#8d5a3b',hair:'bun',hairCol:'#d9d9d9',glasses:true,top:'#9fd3e6',bottom:'#3b4a6b',shoes:'#5a3a22',
      extra:'<path d="M38 96 Q60 108 82 96 L82 106 Q60 118 38 106Z" fill="#e0a526"/>'+SUNHAT.replace(/<ellipse cx="60" cy="31" rx="40" ry="8"/,'<ellipse cx="60" cy="31" rx="46" ry="9"/>')},
    fair:{skin:'#8d5a3b',hair:'bun',hairCol:'#d9d9d9',glasses:true,top:'#e98aa6',bottom:'#3b4a6b',shoes:'#5a3a22',
      extra:'<path d="M38 96 Q60 108 82 96 L82 106 Q60 118 38 106Z" fill="#e0a526"/><g fill="#fff"><circle cx="54" cy="12" r="4"/><circle cx="66" cy="12" r="4"/><circle cx="60" cy="6" r="4"/><circle cx="60" cy="18" r="4"/></g><circle cx="60" cy="12" r="3" fill="#f2c230"/>'}
  },
  pip:{
    base:{skin:'#f1c7a1',hair:'cap',capCol:'#d94b3d',top:'#2a9d8f',bottom:'#34507b',shoes:'#7a4a2a'},
    number:{skin:'#f1c7a1',hair:'cap',capCol:'#d94b3d',top:'#2f80c9',bottom:'#34507b',shoes:'#e8b22a'},
    market:{skin:'#f1c7a1',hair:'cap',capCol:'#d94b3d',top:'#f2c230',bottom:'#34507b',shoes:'#7a4a2a'},
    measure:{skin:'#f1c7a1',hair:'cap',capCol:'#d94b3d',top:'#f2c230',bottom:'#d9c08a',shoes:'#7a4a2a'},
    fair:{skin:'#f1c7a1',hair:'cap',capCol:'#d94b3d',top:'#f2b134',bottom:'#34507b',shoes:'#7a4a2a',
      extra:'<g fill="#fff"><circle cx="46" cy="116" r="3.5"/><circle cx="66" cy="124" r="3.5"/><circle cx="52" cy="140" r="3.5"/><circle cx="74" cy="144" r="3.5"/><circle cx="40" cy="132" r="3.5"/></g>'}
  },
  juno:{
    base:{skin:'#5b3a29',hair:'hijab',scarf:'#7b4bb3',top:'#f2b134',bottom:'#3b3560',shoes:'#4a2a5a'},
    number:{skin:'#5b3a29',hair:'hijab',scarf:'#7b4bb3',top:'#e8742a',bottom:'#3b3560',shoes:'#7b4bb3'},
    market:{skin:'#5b3a29',hair:'hijab',scarf:'#7b4bb3',top:'#9bd68a',bottom:'#3b3560',shoes:'#4a2a5a'},
    measure:{skin:'#5b3a29',hair:'hijab',scarf:'#2a9d8f',top:'#ffffff',bottom:'#7b4bb3',shoes:'#4a2a5a'},
    fair:{skin:'#5b3a29',hair:'hijab',scarf:'#7b4bb3',top:'#2a9d8f',bottom:'#3b3560',shoes:'#4a2a5a'}
  },
  plum:{
    base:{skin:'#c98e66',hair:'short',hairCol:'#c98e66',top:'#ffffff',bottom:'#6b4a2e',shoes:'#3b2a1d',
      extra:'<circle cx="43" cy="68" r="5" fill="#f0a0a0" opacity=".75"/><circle cx="77" cy="68" r="5" fill="#f0a0a0" opacity=".75"/><path d="M38 106 H82 L88 156 H32Z" fill="#4a9d4a"/><path d="M48 104 V110 M72 104 V110" stroke="#4a9d4a" stroke-width="4"/><rect x="48" y="126" width="24" height="14" rx="3" fill="#3d8a3d"/>'}
  },
  hector:{
    base:{skin:'#c98e64',hair:'cap',capCol:'#ffffff',top:'#ffffff',bottom:'#22305a',shoes:'#c9a46a',
      extra:'<g fill="#3f6fb0"><rect x="30" y="112" width="60" height="6"/><rect x="29" y="126" width="62" height="6"/><rect x="28" y="140" width="64" height="6"/></g><path d="M48 71 Q60 66 72 71 Q70 78 60 74 Q50 78 48 71Z" fill="#a9a9a9"/><path d="M52 100 Q60 130 72 108" stroke="#d94b3d" stroke-width="2.5" fill="none"/><rect x="68" y="106" width="14" height="8" rx="3" fill="#cfd5db"/>'}
  },
  fortunato:{
    base:{skin:'#c68642',hair:'short',hairCol:'#111111',top:'#5a1f4a',bottom:'#1d1d2b',shoes:'#111111',
      extra:'<path d="M26 98 Q10 150 22 176 L40 150 L40 108Z M94 98 Q110 150 98 176 L80 150 L80 108Z" fill="#14141e"/><path d="M26 100 Q16 150 24 172 L30 150Z M94 100 Q104 150 96 172 L90 150Z" fill="#c8302e"/><path d="M42 72 Q50 66 60 72 Q70 66 78 72 Q80 80 74 78 Q66 74 60 76 Q54 74 46 78 Q40 80 42 72Z" fill="#111"/><rect x="34" y="14" width="52" height="7" rx="3" fill="#111"/><rect x="42" y="0" width="36" height="17" rx="3" fill="#111"/><rect x="42" y="9" width="36" height="5" fill="#e0a526"/><path d="M70 112 l2 5 l5 0 l-4 3 l1.5 5 l-4.5 -3 l-4.5 3 l1.5 -5 l-4 -3 l5 0z" fill="#e0a526"/>'}
  },
  orla:{
    base:{skin:'#e0a982',hair:'cap',capCol:'#22305a',top:'#f2c230',bottom:'#22305a',shoes:'#2d4a6b',
      extra:'<g fill="#c8442a"><circle cx="32" cy="62" r="6"/><circle cx="29" cy="72" r="5"/><circle cx="88" cy="62" r="6"/><circle cx="91" cy="72" r="5"/></g><path d="M84 96 L90 106" stroke="#22305a" stroke-width="3"/>'}
  }
};
/* ---------- Worlds 5 to 7: outfits (balloon, recipe, kites) ---------- */
(function(){
  var NECK=function(c){return '<path d="M38 96 Q60 108 82 96 L82 106 Q60 118 38 106Z" fill="'+c+'"/>';};
  var APRON='<path d="M40 112 H80 L86 156 H34Z" fill="#fff" stroke="#e3dccd" stroke-width="1.5"/><path d="M48 112 L60 100 L72 112" fill="none" stroke="#e3dccd" stroke-width="2"/><rect x="50" y="130" width="20" height="12" rx="2" fill="#f4efe4" stroke="#e3dccd" stroke-width="1.5"/>';
  var MITT=function(c){return '<circle cx="26" cy="147" r="8.5" fill="'+c+'"/><circle cx="94" cy="147" r="8.5" fill="'+c+'"/>';};
  var D=OUT.dot,P=OUT.pip,J=OUT.juno;
  D.balloon={skin:'#8d5a3b',hair:'bun',hairCol:'#d9d9d9',glasses:true,top:'#2e5e4e',bottom:'#3b4a6b',shoes:'#5a3a22',
    extra:NECK('#d94b3d')+'<path d="M80 104 Q96 112 92 134 L84 132 Q86 118 76 110Z" fill="#d94b3d"/><path d="M84 118 H92 M83 124 H91" stroke="#fff" stroke-width="1.6"/>'};
  D.recipe={skin:'#8d5a3b',hair:'bun',hairCol:'#d9d9d9',glasses:true,top:'#c8553d',bottom:'#3b4a6b',shoes:'#5a3a22',extra:NECK('#e0a526')+APRON};
  D.kites={skin:'#8d5a3b',hair:'bun',hairCol:'#d9d9d9',glasses:true,top:'#3a7d5c',bottom:'#3b4a6b',shoes:'#5a3a22',
    extra:'<path d="M60 108 V154" stroke="#cfe8d8" stroke-width="2"/><rect x="57" y="106" width="6" height="8" rx="1.5" fill="#cfe8d8"/>'+NECK('#e0a526')};
  P.balloon={skin:'#f1c7a1',hair:'cap',capCol:'#d94b3d',top:'#8bc34a',bottom:'#34507b',shoes:'#7a4a2a',extra:'<path d="M34 100 Q60 90 86 100 L88 106 Q60 98 32 106Z" fill="#6fa336"/><path d="M60 100 V156" stroke="#6fa336" stroke-width="2"/>'};
  P.recipe={skin:'#f1c7a1',hair:'cap',capCol:'#5fa84f',top:'#3f87c9',bottom:'#34507b',shoes:'#7a4a2a',extra:APRON+'<circle cx="60" cy="14" r="7" fill="#fff"/>'};
  P.kites={skin:'#f1c7a1',hair:'cap',capCol:'#d94b3d',top:'#5bc0eb',bottom:'#34507b',shoes:'#7a4a2a',extra:'<path d="M60 102 V156" stroke="#fff" stroke-width="2.2"/><rect x="57" y="104" width="6" height="8" rx="1.5" fill="#fff"/>'};
  J.balloon={skin:'#5b3a29',hair:'hijab',scarf:'#7b4bb3',top:'#22305a',bottom:'#3b3560',shoes:'#4a2a5a',extra:'<g fill="#c9a46a"><rect x="56" y="112" width="8" height="4" rx="2"/><rect x="56" y="124" width="8" height="4" rx="2"/><rect x="56" y="136" width="8" height="4" rx="2"/></g><path d="M60 100 V156" stroke="#161f3d" stroke-width="2"/>'};
  J.recipe={skin:'#5b3a29',hair:'hijab',scarf:'#7b4bb3',top:'#f2c230',bottom:'#3b3560',shoes:'#4a2a5a',extra:APRON+MITT('#e2574c')};
  J.kites={skin:'#5b3a29',hair:'hijab',scarf:'#7b4bb3',top:'#d94b3d',bottom:'#3b3560',shoes:'#4a2a5a',extra:'<path d="M60 102 V156" stroke="#f3c4bd" stroke-width="2.2"/><rect x="57" y="104" width="6" height="8" rx="1.5" fill="#f3c4bd"/>'};
})();
/* ---------- Worlds 5 to 7: guests (Professor Gale, Madame Crumb, Ottoline) ---------- */
ART.cast.gale={fn:ART.person({skin:'#f3d2b8',hair:'short',hairCol:'#d8602b',top:'#d9a441',bottom:'#4a5a3a',shoes:'#6b3a1a',
  extra:'<g fill="#c98a5a" opacity=".8"><circle cx="46" cy="68" r="1.4"/><circle cx="51" cy="71" r="1.4"/><circle cx="43" cy="72" r="1.4"/><circle cx="74" cy="68" r="1.4"/><circle cx="69" cy="71" r="1.4"/><circle cx="77" cy="72" r="1.4"/></g>'
  +'<path d="M30 48 Q60 20 90 48" fill="none" stroke="#6b3a1a" stroke-width="3"/><g><circle cx="48" cy="30" r="9" fill="#e9d27a" stroke="#6b3a1a" stroke-width="3"/><circle cx="72" cy="30" r="9" fill="#e9d27a" stroke="#6b3a1a" stroke-width="3"/><circle cx="45" cy="27" r="2.5" fill="#fff" opacity=".8"/><circle cx="69" cy="27" r="2.5" fill="#fff" opacity=".8"/></g>'
  +'<path d="M34 98 Q60 112 86 98 L88 108 Q60 122 32 108Z" fill="#d94b3d"/><path d="M84 102 Q104 98 118 108 L116 120 Q102 112 86 114Z" fill="#fff"/><g stroke="#d94b3d" stroke-width="5"><path d="M92 102 L94 116 M102 102 L104 118 M112 106 L112 120"/></g>'
  +'<ellipse cx="46" cy="124" rx="8" ry="5" fill="#fff"/><circle cx="42" cy="122" r="4" fill="#fff"/><circle cx="50" cy="121" r="4.5" fill="#fff"/><path d="M38 126 H54" stroke="#cfe8f7" stroke-width="1.4"/>'})};
ART.cast.crumb={fn:ART.person({skin:'#f3c9a6',hair:'bun',hairCol:'#a8a8a8',glasses:true,top:'#c8302e',bottom:'#c8302e',shoes:'#3b2a1d',
  extra:'<circle cx="43" cy="70" r="5" fill="#f0a0a0" opacity=".75"/><circle cx="77" cy="70" r="5" fill="#f0a0a0" opacity=".75"/><g fill="#fff"><circle cx="45" cy="56" r="1.6"/><circle cx="52" cy="62" r="1.4"/><circle cx="74" cy="56" r="1.6"/><circle cx="68" cy="63" r="1.4"/></g>'
  +'<path d="M36 112 H84 L90 170 H30Z" fill="#fff" stroke="#e3dccd" stroke-width="1.5"/><path d="M46 112 L60 100 L74 112" fill="none" stroke="#e3dccd" stroke-width="2"/><rect x="48" y="136" width="24" height="16" rx="3" fill="#f4efe4" stroke="#e3dccd" stroke-width="1.5"/>'
  +'<path d="M38 22 Q32 2 46 2 Q52 -6 60 0 Q70 -6 76 2 Q90 2 82 22Z" fill="#fff" stroke="#e3dccd" stroke-width="1.5"/><rect x="38" y="18" width="44" height="7" rx="2" fill="#fff" stroke="#e3dccd" stroke-width="1.5"/>'})};
ART.cast.ottoline={fn:ART.person({skin:'#e8b894',hair:'long',hairCol:'#d9dde3',glasses:true,top:'#e0a526',bottom:'#3b5a7a',shoes:'#6b4426',
  extra:'<rect x="40" y="116" width="14" height="14" fill="#e2574c"/><rect x="54" y="116" width="14" height="14" fill="#3f87c9"/><rect x="40" y="130" width="14" height="14" fill="#5fa84f"/><rect x="54" y="130" width="14" height="14" fill="#7b4bb3"/><rect x="68" y="130" width="12" height="14" fill="#e2574c"/><rect x="68" y="116" width="12" height="14" fill="#5fa84f"/><path d="M40 130 H80 M54 116 V144 M68 116 V144" stroke="#fff6dc" stroke-width="1.4" stroke-dasharray="3 2"/>'
  +'<path d="M78 104 L84 98 L90 104 L84 112Z" fill="#e2574c"/><path d="M84 112 Q80 118 85 122 Q90 126 86 130" fill="none" stroke="#3f87c9" stroke-width="2"/>'})};
function outfitted(key){
  var cache={};
  return {fn:function(f,h){
    var w=(ART.ctx&&ART.ctx.world)||'',set=OUT[key],o=set[w]||set.base,k=set[w]?w:'base';
    return (cache[k]||(cache[k]=ART.person(o)))(f,h);
  }};
}
ART.cast.dot=outfitted('dot');
ART.cast.pip=outfitted('pip');
ART.cast.juno=outfitted('juno');
ART.cast.orla=outfitted('orla');
ART.cast.plum=outfitted('plum');
ART.cast.hector=outfitted('hector');
ART.cast.fortunato=outfitted('fortunato');

/* ---------- Nibs the puffin (100 x 100, small): faces happy cheer wow think smug worry ---------- */
function puffin(f){
  f=f||'happy';
  var K='#24242c',W='#fbf7ef',O='#f28a2e',OD='#d96a1b',eyes,extra='',mouth='';
  var eye=function(x,y,r,dx,dy){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+K+'"/><circle cx="'+(x+1+(dx||0))+'" cy="'+(y-1.2+(dy||0))+'" r="'+(r*.32)+'" fill="#fff"/>';};
  if(f==='cheer'){
    eyes='<path d="M33 40 Q38 33 43 40 M57 40 Q62 33 67 40" fill="none" stroke="'+K+'" stroke-width="2.8" stroke-linecap="round"/>';
    mouth='<path d="M43 56 Q50 66 57 56 Q50 59 43 56Z" fill="#7a2a14"/>';
  }else if(f==='wow'){
    eyes=eye(38,38,4.6)+eye(62,38,4.6);
    mouth='<ellipse cx="50" cy="58" rx="4.2" ry="5.2" fill="#7a2a14"/>';
  }else if(f==='think'){
    eyes=eye(38,38,3.8,-1.6,-1.4)+eye(62,38,3.8,-1.6,-1.4);
    extra='<path d="M32 29 L44 32" stroke="'+K+'" stroke-width="2.6" stroke-linecap="round"/>';
  }else if(f==='smug'){
    eyes='<path d="M34 40 A4.4 4.4 0 0 0 42 40Z" fill="'+K+'"/><path d="M58 40 A4.4 4.4 0 0 0 66 40Z" fill="'+K+'"/><path d="M33 40 H43 M57 40 H67" stroke="'+K+'" stroke-width="2.2" stroke-linecap="round"/>';
    mouth='<path d="M56 57 Q62 58 64 54" fill="none" stroke="'+OD+'" stroke-width="2" stroke-linecap="round"/>';
  }else if(f==='worry'){
    eyes=eye(38,39,3.8)+eye(62,39,3.8);
    extra='<path d="M33 31 L43 35 M67 31 L57 35" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/><path d="M76 30 Q80 38 76 42 Q72 38 76 30Z" fill="#8fd0f5"/>';
    mouth='<path d="M44 58 Q47 55 50 58 Q53 61 56 58" fill="none" stroke="'+OD+'" stroke-width="2" stroke-linecap="round"/>';
  }else{
    eyes=eye(38,38,3.8)+eye(62,38,3.8);
  }
  return '<g class="ch nibs"><ellipse cx="50" cy="96" rx="28" ry="4" fill="rgba(60,40,20,.2)"/>'
    +'<path d="M27 95 Q28 86 40 88 L45 95 L39 92 L37 97 L33 93 L28 97Z" fill="'+O+'"/><path d="M73 95 Q72 86 60 88 L55 95 L61 92 L63 97 L67 93 L72 97Z" fill="'+O+'"/>'
    +'<ellipse cx="50" cy="66" rx="27" ry="28" fill="'+K+'"/><ellipse cx="50" cy="72" rx="17" ry="21" fill="'+W+'"/>'
    +'<path d="M24 56 Q12 72 24 86 Q31 72 31 58Z" fill="'+K+'"/><path d="M76 56 Q88 72 76 86 Q69 72 69 58Z" fill="'+K+'"/>'
    +'<circle cx="50" cy="42" r="23" fill="'+K+'"/><ellipse cx="50" cy="47" rx="19" ry="15" fill="'+W+'"/>'
    +'<g class="eye" style="transform-box:fill-box;transform-origin:center">'+eyes+'</g>'+extra
    +((ART.ctx&&ART.ctx.world==='measure')?'<g fill="#2b3a4a" opacity=".9"><circle cx="38" cy="39" r="7"/><circle cx="62" cy="39" r="7"/></g><path d="M45 39 H55 M31 38 L27 36 M69 38 L73 36" stroke="#2b3a4a" stroke-width="2"/>':'')
    +'<path d="M38 47 Q50 33 62 47 Q60 63 50 64 Q40 63 38 47Z" fill="'+O+'"/><path d="M38 47 Q50 33 62 47 L60 52 Q50 42 40 52Z" fill="#f6c453"/>'
    +'<path d="M45 51 L44 60 M50 49 L50 62 M55 51 L56 60" stroke="'+OD+'" stroke-width="1.8" stroke-linecap="round"/>'+mouth
    +'<path d="M29 31 Q30 9 50 9 Q70 9 71 31 Q50 25 29 31Z" fill="#d94b3d"/><rect x="28" y="27" width="44" height="8" rx="4" fill="#b83a30"/>'
    +'<path d="M34 28 V34 M40 28 V34 M46 28 V34 M52 28 V34 M58 28 V34 M64 28 V34" stroke="#8f2a22" stroke-width="1.4"/><circle cx="50" cy="9" r="5.5" fill="#f6e3d0"/></g>';
}
ART.cast.nibs={fn:puffin,small:true};

/* ---------- small helpers for the scenes ---------- */
function rain(n,seed){var s='<g stroke="#dbe9ff" stroke-width="1.6" stroke-linecap="round" opacity=".5">',x,y;
  for(var i=0;i<n;i++){x=(i*97+seed*31)%820;y=(i*53+seed*17)%300;s+='<path d="M'+x+' '+y+' l-6 15"/>';}
  return s+'</g>';}
function stars(list){var s='<g fill="#fff8d6">';list.forEach(function(p,i){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(i%3===0?2:1.4)+'"/>';});return s+'</g>';}
function gear(cx,cy,r,col){return '<g><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="'+(r*.34)+'" stroke-dasharray="'+(r*.2)+' '+(r*.2)+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r*.82)+'" fill="'+col+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r*.58)+'" fill="#7a5a1a"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r*.2)+'" fill="'+col+'"/></g>';}
var STARS=[[40,24],[96,70],[150,30],[210,92],[262,40],[318,78],[372,20],[430,64],[488,102],[540,34],[596,86],[700,26],[752,70],[780,104]];

/* ---------- the window of the workshop: the weather changes with the world ---------- */
function windowArt(world,sky){
  var sk='#8fd0f5',sea='#3f8fc9',extra='';
  if(sky==='night'){sk='#12183a';sea='#1c2a5a';extra=stars([[610,70],[640,60],[668,84],[622,100],[656,110]]);}
  else if(world==='number'){sk='#59608f';sea='#2f4470';extra=rain(18,3);}
  else if(world==='fair'){sk='#f2a266';sea='#7a5aa8';extra='<circle cx="650" cy="124" r="14" fill="#ffd27a"/>';}
  else if(world==='recipe'){sk='#d8e4ef';sea='#e8eef4';extra='<path d="M590 118 L616 96 L642 118Z M628 122 L660 92 L692 122Z" fill="#fff"/><path d="M590 118 H692 V130 H590Z" fill="#cfd9e4"/><g fill="#fff"><circle cx="610" cy="70" r="2"/><circle cx="640" cy="88" r="2.4"/><circle cx="662" cy="66" r="2"/><circle cx="628" cy="108" r="2"/><circle cx="668" cy="100" r="2.4"/><circle cx="600" cy="94" r="1.6"/><circle cx="680" cy="80" r="1.6"/></g><rect x="590" y="140" width="100" height="14" fill="#fff"/>';}
  else if(world==='kites'){sk='#8fd0f5';sea='#3f8fc9';extra='<path d="M656 78 L668 92 L656 108 L644 92Z" fill="#e2574c"/><path d="M656 78 L668 92 H656Z M656 108 L644 92 H656Z" fill="#f2c230"/><path d="M656 108 Q648 124 658 134 Q668 144 660 154" fill="none" stroke="#fff" stroke-width="1.4"/>';}
  else if(world==='balloon'){sk='#a6d3f0';extra='<g fill="#fff"><ellipse cx="620" cy="76" rx="18" ry="7"/><ellipse cx="662" cy="96" rx="14" ry="6"/></g>';}
  else{extra='<circle cx="660" cy="74" r="12" fill="#fff3b0"/>';}
  return '<clipPath id="mlwin"><circle cx="640" cy="104" r="46"/></clipPath><circle cx="640" cy="104" r="54" fill="#8a5a34"/><g clip-path="url(#mlwin)"><rect x="590" y="54" width="100" height="100" fill="'+sk+'"/><rect x="590" y="108" width="100" height="50" fill="'+sea+'"/>'+extra+'</g>'
    +'<circle cx="640" cy="104" r="46" fill="none" stroke="#6b4426" stroke-width="5"/><path d="M640 58 V150 M594 104 H686" stroke="#6b4426" stroke-width="4"/>';
}

/* ---------- the workshop (home): the round room at the foot of the lighthouse ---------- */
ART.scenes.workshop=function(o){
  var jars='',cols=['#9aa5ad','#c9b79a','#8f7f6a','#b8c4cc','#a8896a'],i;
  for(i=0;i<2;i++){var jx=480+i*44;
    jars+='<rect x="'+jx+'" y="62" width="34" height="42" rx="7" fill="#d8eef2" opacity=".75" stroke="#7aa6b0" stroke-width="2"/><rect x="'+(jx+4)+'" y="56" width="26" height="8" rx="3" fill="#a9763f"/>'
      +'<g fill="'+cols[i]+'"><circle cx="'+(jx+10)+'" cy="96" r="6"/><circle cx="'+(jx+22)+'" cy="96" r="6"/><circle cx="'+(jx+16)+'" cy="86" r="6"/><circle cx="'+(jx+26)+'" cy="85" r="5"/><circle cx="'+(jx+8)+'" cy="85" r="5"/></g>';}
  return '<rect width="800" height="340" fill="#c99a6b"/>'
    +'<g stroke="#b8885a" stroke-width="2" opacity=".7"><path d="M120 0 V266 M240 0 V266 M360 0 V266 M480 0 V266 M600 0 V266 M720 0 V266"/></g>'
    +'<rect x="0" y="0" width="70" height="266" fill="#3b2a1d" opacity=".14"/><rect x="730" y="0" width="70" height="266" fill="#3b2a1d" opacity=".14"/>'
    +'<rect x="0" y="34" width="800" height="12" fill="#8a5a34"/><rect x="0" y="108" width="800" height="8" fill="#8a5a34" opacity=".0"/>'
    +'<rect x="470" y="104" width="100" height="9" rx="3" fill="#8a5a34"/>'+jars
    +'<g transform="translate(209 23) scale(.75)"><rect x="36" y="76" width="160" height="114" rx="7" fill="#3c5a4a" stroke="#8a5a34" stroke-width="9"/>'
    +'<g fill="#f3f1e6" font-family="Quicksand,sans-serif" font-weight="700"><text x="54" y="106" font-size="22">1 2 3 4 5</text><text x="54" y="134" font-size="22">6 × 7 = 42</text></g>'
    +'<path d="M150 178 L158 156 L166 178Z M152 178 H164" fill="none" stroke="#f3f1e6" stroke-width="2.4" stroke-linejoin="round"/><path d="M158 156 V150 M150 152 L144 150 M166 152 L172 150" stroke="#f3f1e6" stroke-width="2.4" stroke-linecap="round"/></g>'
    +'<g transform="translate(-230 -12)">'+windowArt(o.world,o.sky)+'</g>'
    +'<g transform="translate(-116 0)"><rect x="706" y="146" width="84" height="104" rx="6" fill="#b98a5c" stroke="#8a5a34" stroke-width="5"/><g fill="#6b4426"><circle cx="724" cy="166" r="3"/><circle cx="752" cy="166" r="3"/><circle cx="778" cy="166" r="3"/><circle cx="724" cy="200" r="3"/><circle cx="752" cy="200" r="3"/><circle cx="778" cy="200" r="3"/></g></g>'
    +'<g transform="translate(98 0)"><rect x="14" y="228" width="120" height="14" rx="4" fill="#8a5a34"/><rect x="26" y="242" width="10" height="26" fill="#6b4426"/><rect x="112" y="242" width="10" height="26" fill="#6b4426"/>'
    +'<g fill="#a8b2ba"><circle cx="60" cy="220" r="8"/><circle cx="76" cy="222" r="6"/><circle cx="48" cy="223" r="5"/></g></g>'
    +'<rect x="0" y="266" width="800" height="74" fill="#9a6b43"/><g stroke="#85592f" stroke-width="2"><path d="M0 290 H800 M0 316 H800"/><path d="M90 266 v24 M250 266 v24 M410 266 v24 M570 266 v24 M730 266 v24 M170 290 v26 M330 290 v26 M490 290 v26 M650 290 v26 M60 316 v24 M260 316 v24 M460 316 v24 M660 316 v24"/></g>'
    +'<g transform="translate(-130 0)"><path d="M760 252 L746 296 M760 252 L774 296 M760 252 L760 298" stroke="#6b4426" stroke-width="4" stroke-linecap="round"/><g transform="rotate(-24 760 246)"><rect x="728" y="236" width="52" height="14" rx="4" fill="#c9962a"/><rect x="772" y="233" width="14" height="20" rx="4" fill="#a67b1c"/></g></g>'
    +(o.inner||'');
};

/* ---------- the quay: harbour wall, the lighthouse door with its lock panel, the tide pole ---------- */
function quayScene(o,lit){
  var s=o.sky||((!o.world||o.world==='number')?'dusk':'day'),stormy=(!o.world||o.world==='number');
  var g=s==='night'?'<stop offset="0" stop-color="#070b24"/><stop offset="1" stop-color="#2b3a6e"/>'
       :(s==='dusk'?'<stop offset="0" stop-color="#4a4f86"/><stop offset=".6" stop-color="#d9876a"/><stop offset="1" stop-color="#ffc27a"/>'
       :'<stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#e6f4fb"/>');
  var sea=s==='night'?'#16224f':(s==='dusk'?'#35487a':'#3f8fc9'),h='',i,y;
  h+='<defs><linearGradient id="mlq'+s+'" x1="0" y1="0" x2="0" y2="1">'+g+'</linearGradient></defs><rect width="800" height="240" fill="url(#mlq'+s+')"/>'
    +(s==='night'?stars(STARS):(s==='dusk'?'<circle cx="560" cy="190" r="26" fill="#ffd27a" opacity=".8"/>':'<circle cx="640" cy="60" r="26" fill="#fff3b0"/>'))
    +'<g fill="#fff" opacity="'+(s==='night'?.12:.5)+'"><ellipse cx="260" cy="60" rx="52" ry="14"/><ellipse cx="300" cy="50" rx="30" ry="11"/><ellipse cx="520" cy="86" rx="46" ry="12"/></g>'
    +'<rect y="170" width="800" height="80" fill="'+sea+'"/><g stroke="#fff" stroke-width="2" opacity=".25" fill="none"><path d="M200 190 q20 -6 40 0 t40 0"/><path d="M420 204 q20 -6 40 0 t40 0"/><path d="M620 188 q20 -6 40 0 t40 0"/></g>'
    +(lit?'<g transform="translate(46 34) scale(.7)">':'<g transform="translate(225 89) scale(.4)">')+'<path d="M508 226 Q516 244 540 244 L596 244 Q612 244 618 226Z" fill="#2a4d8f"/><rect x="540" y="206" width="36" height="22" rx="4" fill="#f4f1e8"/><rect x="546" y="212" width="8" height="8" fill="#2b3a6e"/><rect x="560" y="212" width="8" height="8" fill="#2b3a6e"/><rect x="574" y="190" width="4" height="18" fill="#6b7480"/><circle cx="576" cy="188" r="4" fill="#ffd27a"/><circle cx="576" cy="188" r="16" fill="#ffd27a" opacity=".25"/></g>'
    +(lit?'<path d="M275 22 L800 70 L800 200Z" fill="#fff3b0" opacity=".28"/><circle cx="255" cy="22" r="46" fill="#ffe27a" opacity=".45"/>':'')+'<rect y="236" width="800" height="30" fill="#8f8a84"/><g stroke="#76716b" stroke-width="2"><path d="M0 250 H800"/><path d="M60 236 v14 M150 236 v14 M240 236 v14 M330 236 v14 M420 236 v14 M510 236 v14 M600 236 v14 M690 236 v14 M105 250 v16 M195 250 v16 M285 250 v16 M375 250 v16 M465 250 v16 M555 250 v16 M645 250 v16 M735 250 v16"/></g><rect y="232" width="800" height="7" fill="#a39e97"/>'
    +'<rect y="266" width="800" height="74" fill="#6f6a66"/><g stroke="#5c5753" stroke-width="2" fill="none"><path d="M0 290 H800 M0 316 H800"/><path d="M70 266 v24 M200 266 v24 M340 266 v24 M480 266 v24 M620 266 v24 M760 266 v24 M130 290 v26 M270 290 v26 M410 290 v26 M550 290 v26 M690 290 v26"/></g>'
    +'<g transform="translate(185 0)"><path d="M30 266 L46 40 H94 L110 266Z" fill="#f2efe6"/><path d="M34 226 L38 184 H102 L106 226Z M41 150 L44 112 H96 L99 150Z M47 84 L49 60 H91 L93 84Z" fill="#d94b3d"/><rect x="36" y="32" width="68" height="10" rx="3" fill="#3b3f4a"/><rect x="50" y="10" width="40" height="24" rx="3" fill="'+(lit?'#fff3b0':'#2b2f4a')+'" stroke="#c9962a" stroke-width="3"/><path d="M46 12 L70 -4 L94 12Z" fill="#3b3f4a"/><rect x="56" y="214" width="28" height="52" rx="14" fill="#6b4426"/><rect x="88" y="218" width="22" height="30" rx="3" fill="#c9962a"/><g fill="#3b2a1d"><circle cx="94" cy="226" r="3"/><circle cx="104" cy="226" r="3"/><circle cx="94" cy="234" r="3"/><circle cx="104" cy="234" r="3"/><circle cx="94" cy="242" r="3"/><circle cx="104" cy="242" r="3"/></g></g>'
    +'<g><rect x="124" y="130" width="6" height="136" fill="#3b3f4a"/><rect x="118" y="122" width="18" height="12" rx="3" fill="#ffd27a"/><circle cx="127" cy="128" r="22" fill="#ffd27a" opacity=".22"/><rect x="646" y="130" width="6" height="136" fill="#3b3f4a"/><rect x="640" y="122" width="18" height="12" rx="3" fill="#ffd27a"/><circle cx="649" cy="128" r="22" fill="#ffd27a" opacity=".22"/></g>'
    +'<g transform="translate(-154 0)"><rect x="702" y="44" width="14" height="222" rx="4" fill="#7a5a3a"/><rect x="702" y="146" width="14" height="8" fill="#e2574c"/>';
  for(i=-5;i<=5;i++){y=150-i*18;h+='<path d="M696 '+y+' H702" stroke="#3b2a1d" stroke-width="2"/>';}
  h+='<g fill="#f6efe0" font-family="Quicksand,sans-serif" font-weight="700" font-size="11" text-anchor="end"><text x="690" y="54">5</text><text x="690" y="154">0</text><text x="690" y="238">-5</text></g></g>'
    +(stormy?'<g fill="#7aa9d4" opacity=".4"><ellipse cx="300" cy="300" rx="38" ry="5"/><ellipse cx="520" cy="322" rx="46" ry="5"/><ellipse cx="170" cy="318" rx="30" ry="4"/></g>'+rain(34,5):'')
    +(o.inner||'');
  return h;
}
ART.scenes.quay=function(o){return quayScene(o,false);};
ART.scenes.quaylit=function(o){return quayScene(o,true);};

/* ---------- the lamp room at the top of the lighthouse (lit = the lamp is on) ---------- */
function lampRoom(o,lit){
  var h='<rect width="800" height="340" fill="#2a2f4d"/><g stroke="#232744" stroke-width="2"><path d="M0 60 H800 M0 140 H800 M0 220 H800"/><path d="M90 0 V266 M270 0 V266 M450 0 V266 M630 0 V266 M170 60 V140 M360 140 V220 M540 60 V140 M720 140 V220"/></g>'
    +'<rect x="0" y="0" width="70" height="266" fill="#000" opacity=".2"/><rect x="730" y="0" width="70" height="266" fill="#000" opacity=".2"/>';
  [[160,96],[640,96]].forEach(function(p){h+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="40" fill="#c9962a"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="33" fill="#0e1330"/>'+stars([[p[0]-14,p[1]-12],[p[0]+10,p[1]-18],[p[0]+16,p[1]+6],[p[0]-8,p[1]+16]])+'<path d="M'+(p[0]-33)+' '+(p[1]+14)+' H'+(p[0]+33)+'" stroke="#1d2a5e" stroke-width="12"/>';});
  h+='<g><rect x="234" y="64" width="96" height="82" rx="6" fill="#5a3a22" stroke="#c9962a" stroke-width="4"/>';
  for(var i=0;i<6;i++){var cx=258+(i%3)*29,cy=88+Math.floor(i/3)*34;h+='<circle cx="'+cx+'" cy="'+cy+'" r="10" fill="'+(lit||i<5?'#ffd27a':'#3b2a1d')+'" stroke="#c9962a" stroke-width="3"/>';}
  h+='</g>'+gear(522,118,34,'#c9962a')+gear(572,84,22,'#b88620')
    +'<rect x="0" y="266" width="800" height="74" fill="#6b4a2a"/><g stroke="#5a3a22" stroke-width="2"><path d="M0 290 H800 M0 316 H800"/><path d="M110 266 v24 M300 266 v24 M500 266 v24 M690 266 v24 M200 290 v26 M400 290 v26 M600 290 v26"/></g>';
  var glass=lit?'#fff3b0':'#cfd8e3';
  h+='<g><rect x="350" y="112" width="100" height="14" rx="4" fill="#c9962a"/><rect x="340" y="124" width="120" height="10" rx="3" fill="#a67b1c"/>'
    +'<path d="M356 112 Q352 40 400 22 Q448 40 444 112Z" fill="'+glass+'" opacity="'+(lit?1:.55)+'" stroke="#c9962a" stroke-width="4"/>'
    +'<g fill="none" stroke="'+(lit?'#f2c230':'#9fb0c4')+'" stroke-width="2"><path d="M362 100 Q400 88 438 100 M360 82 Q400 68 440 82 M362 64 Q400 50 438 64 M368 46 Q400 34 432 46"/></g>'
    +'<circle cx="400" cy="68" r="12" fill="'+(lit?'#fff':'#9fb0c4')+'"/><path d="M394 16 L400 6 L406 16Z" fill="#c9962a"/></g>';
  if(lit)h+='<defs><radialGradient id="mlglow"><stop offset="0" stop-color="#ffe27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient></defs><circle cx="400" cy="70" r="190" fill="url(#mlglow)"/><path d="M400 70 L0 20 L0 120Z M400 70 L800 20 L800 120Z" fill="#fff3b0" opacity=".16"/>';
  return h+(o.inner||'');
}
ART.scenes.lamproom=function(o){return lampRoom(o,false);};
ART.scenes.lamplit=function(o){return lampRoom(o,true);};

/* ---------- props: hold props (compass, bucket, notebook) and world crates ---------- */
ART.props.compass='<circle cx="50" cy="54" r="36" fill="#c9962a"/><circle cx="50" cy="54" r="29" fill="#fff6dc"/><circle cx="50" cy="16" r="6" fill="#c9962a"/><path d="M50 30 L57 54 L50 78 L43 54Z" fill="#e2574c"/><path d="M50 78 L43 54 L57 54Z" fill="#3b4a6b"/><circle cx="50" cy="54" r="4" fill="#c9962a"/><g stroke="#3b2a1d" stroke-width="2.5" stroke-linecap="round"><path d="M50 28 V32 M50 76 V80 M24 54 H28 M72 54 H76"/></g>';
ART.props.bucket='<g fill="#e2574c"><ellipse cx="50" cy="64" rx="34" ry="24"/><circle cx="14" cy="40" r="11"/><circle cx="86" cy="40" r="11"/></g><path d="M8 34 L14 40 L8 44 M92 34 L86 40 L92 44" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linejoin="round"/><path d="M38 44 L38 34 M62 44 L62 34" stroke="#c43a30" stroke-width="5" stroke-linecap="round"/><circle cx="38" cy="32" r="6" fill="#fff"/><circle cx="62" cy="32" r="6" fill="#fff"/><circle cx="38" cy="33" r="3" fill="#24242c"/><circle cx="62" cy="33" r="3" fill="#24242c"/><g fill="#a8b2ba"><circle cx="40" cy="62" r="7"/><circle cx="56" cy="64" r="8"/><circle cx="48" cy="52" r="6"/></g>';
ART.props.notebook='<rect x="18" y="12" width="64" height="80" rx="7" fill="#7b4bb3"/><rect x="26" y="12" width="56" height="80" rx="6" fill="#9467cc"/><g fill="#fff6dc"><circle cx="22" cy="26" r="3.5"/><circle cx="22" cy="44" r="3.5"/><circle cx="22" cy="62" r="3.5"/><circle cx="22" cy="80" r="3.5"/></g><path d="M40 36 h34 M40 50 h34 M40 64 h22" stroke="#fff6dc" stroke-width="3.5" stroke-linecap="round"/><path d="M80 66 L90 40" stroke="#e8b22a" stroke-width="6" stroke-linecap="round"/><path d="M80 66 L78 74" stroke="#3b2a1d" stroke-width="3" stroke-linecap="round"/>';
ART.props.lighthouse='<path d="M32 92 L40 28 H60 L68 92Z" fill="#f2efe6"/><path d="M34 76 L36 62 H64 L66 76Z M38 50 L39 40 H61 L62 50Z" fill="#d94b3d"/><rect x="36" y="22" width="28" height="7" rx="2" fill="#3b3f4a"/><rect x="42" y="8" width="16" height="15" rx="2" fill="#ffe27a" stroke="#c9962a" stroke-width="2.5"/><path d="M40 9 L50 0 L60 9Z" fill="#3b3f4a"/><rect x="44" y="76" width="12" height="16" rx="6" fill="#6b4426"/><path d="M12 14 L36 18 M88 14 L64 18" stroke="#ffe27a" stroke-width="3" stroke-linecap="round" opacity=".8"/>';
ART.props.basket='<path d="M14 46 Q50 18 86 46 L80 88 Q50 96 20 88Z" fill="#c98a45"/><path d="M20 58 Q50 68 80 58 M22 72 Q50 82 78 72" fill="none" stroke="#a96a2a" stroke-width="3"/><path d="M26 46 Q50 -2 74 46" fill="none" stroke="#a96a2a" stroke-width="5"/><circle cx="38" cy="40" r="10" fill="#e2574c"/><circle cx="56" cy="36" r="10" fill="#f2b134"/><circle cx="68" cy="44" r="9" fill="#5fa84f"/>';
ART.props.sandcastle='<path d="M10 92 H90 V50 H80 V38 H70 V50 H60 V38 H50 V28 H40 V38 H30 V50 H20 V38 H10Z" fill="#e8c27a"/><path d="M42 92 V70 Q50 60 58 70 V92Z" fill="#c99a45"/><path d="M50 28 V8" stroke="#6b4a2a" stroke-width="3"/><path d="M50 8 L70 14 L50 20Z" fill="#e2574c"/><path d="M14 66 h8 M72 66 h10 M30 80 h10" stroke="#c99a45" stroke-width="3" stroke-linecap="round"/>';
ART.props.spinner='<circle cx="50" cy="52" r="40" fill="#fff6dc" stroke="#3b2a1d" stroke-width="4"/><path d="M50 52 L50 12 A40 40 0 0 1 90 52Z" fill="#e2574c"/><path d="M50 52 L90 52 A40 40 0 0 1 50 92Z" fill="#f2b134"/><path d="M50 52 L50 92 A40 40 0 0 1 10 52Z" fill="#3f87c9"/><path d="M50 52 L10 52 A40 40 0 0 1 50 12Z" fill="#5fa84f"/><path d="M50 52 L70 30" stroke="#3b2a1d" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="52" r="6" fill="#3b2a1d"/>';
ART.props.balloon='<path d="M50 6 Q86 8 84 40 Q82 62 50 76 Q18 62 16 40 Q14 8 50 6Z" fill="#e2574c"/><path d="M34 14 Q24 24 26 40" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/><path d="M42 76 L46 86 M58 76 L54 86" stroke="#6b4a2a" stroke-width="2.5"/><rect x="42" y="86" width="16" height="10" rx="2" fill="#a96a2a"/>';
ART.props.bun='<ellipse cx="50" cy="66" rx="40" ry="24" fill="#d99a52"/><path d="M14 60 Q16 28 50 26 Q84 28 86 60 Q50 46 14 60Z" fill="#e8b46a"/><path d="M30 54 Q50 36 70 54 M38 46 Q50 38 62 46" fill="none" stroke="#a96a2a" stroke-width="4" stroke-linecap="round"/><g fill="#fff6dc"><circle cx="34" cy="66" r="2.6"/><circle cx="52" cy="72" r="2.6"/><circle cx="68" cy="64" r="2.6"/></g>';
/* ---------- World 1 gadgets (hang on the gadget wall) ---------- */
(function(){
  var i,r,c,h;
  h='<rect x="2" y="50" width="10" height="12" rx="3" fill="#8a5a34"/><rect x="88" y="50" width="10" height="12" rx="3" fill="#8a5a34"/><rect x="6" y="28" width="88" height="56" rx="8" fill="#a9763f"/><rect x="10" y="32" width="80" height="48" rx="5" fill="#c99a62"/>';
  for(r=0;r<2;r++)for(c=0;c<5;c++)h+='<circle cx="'+(21+c*15.5)+'" cy="'+(46+r*22)+'" r="7" fill="#fff6dc" stroke="#8a5a34" stroke-width="2"/><circle cx="'+(21+c*15.5)+'" cy="'+(47+r*22)+'" r="3.2" fill="'+(c%2?'#9aa5ad':'#b8a58a')+'"/>';
  ART.props['ten-cup-tray']=h;
  h='<rect x="6" y="24" width="88" height="62" rx="8" fill="#a9763f"/><rect x="10" y="28" width="80" height="54" rx="5" fill="#c99a62"/>';
  for(r=0;r<3;r++)for(c=0;c<4;c++)h+='<rect x="'+(17+c*17)+'" y="'+(33+r*16)+'" width="15" height="14" rx="2" fill="'+((r+c)%2?'#3f87c9':'#5fa84f')+'" stroke="#fff" stroke-width="1.5"/>';
  ART.props['tile-tray']=h+'<rect x="78" y="68" width="10" height="10" rx="2" fill="#e2574c" transform="rotate(14 83 73)"/>';
  h='';
  for(r=0;r<3;r++)for(c=0;c<3;c++)h+='<rect x="'+(6+c*12)+'" y="'+(46+r*12)+'" width="11" height="11" rx="1.5" fill="#f2b134" stroke="#c98a22" stroke-width="1.4"/>';
  ART.props['square-cube-blocks']=h+'<path d="M72 28 L94 38 L72 48 L50 38Z" fill="#8fd0f5"/><path d="M50 38 L72 48 L72 82 L50 72Z" fill="#3f87c9"/><path d="M94 38 L72 48 L72 82 L94 72Z" fill="#2e6ea8"/><path d="M50 38 L72 48 L94 38 M72 48 V82" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/>';
  ART.props['twin-flash-timer']='<rect x="12" y="22" width="76" height="68" rx="10" fill="#6b7480"/><rect x="18" y="28" width="64" height="56" rx="7" fill="#4a5360"/><circle cx="34" cy="46" r="11" fill="#ffd27a"/><circle cx="66" cy="46" r="11" fill="#e2574c"/><circle cx="34" cy="46" r="18" fill="#ffd27a" opacity=".2"/><circle cx="66" cy="46" r="18" fill="#e2574c" opacity=".2"/><circle cx="50" cy="72" r="10" fill="#fff6dc"/><path d="M50 72 L50 65 M50 72 L56 75" stroke="#3b2a1d" stroke-width="2.4" stroke-linecap="round"/><rect x="38" y="10" width="24" height="14" rx="4" fill="#c9962a"/>';
  h='<rect x="42" y="6" width="16" height="88" rx="5" fill="#7a5a3a"/><rect x="26" y="52" width="48" height="42" fill="#3f8fc9" opacity=".55"/><path d="M26 52 q6 -5 12 0 t12 0 t12 0 t12 0" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><rect x="42" y="36" width="16" height="7" fill="#e2574c"/>';
  for(i=0;i<6;i++)h+='<path d="M36 '+(14+i*14)+' H42" stroke="#3b2a1d" stroke-width="2.4"/>';
  ART.props['tide-pole']=h+'<path d="M62 40 H76" stroke="#e2574c" stroke-width="2.4"/><text x="80" y="44" font-size="14" font-weight="700" fill="#3b2a1d" font-family="Quicksand,sans-serif">0</text>';
  ART.props['brass-bracket-key']='<path d="M24 26 Q6 50 24 74" fill="none" stroke="#c9962a" stroke-width="9" stroke-linecap="round"/><path d="M48 26 Q66 50 48 74" fill="none" stroke="#c9962a" stroke-width="9" stroke-linecap="round"/><rect x="48" y="45" width="46" height="9" rx="3" fill="#c9962a"/><rect x="76" y="54" width="8" height="12" rx="2" fill="#c9962a"/><rect x="87" y="54" width="7" height="16" rx="2" fill="#c9962a"/><circle cx="36" cy="50" r="3" fill="#a67b1c"/>';
})();

/* ======================= Worlds 2 to 4: shared scene helpers ======================= */
function skyBox(id,o,day,dusk,night,h){
  var s=o.sky==='night'?night:(o.sky==='dusk'?dusk:day);
  return '<defs><linearGradient id="'+id+(o.sky||'d')+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+s[0]+'"/><stop offset="1" stop-color="'+s[1]+'"/></linearGradient></defs><rect width="800" height="'+(h||240)+'" fill="url(#'+id+(o.sky||'d')+')"/>'
    +(o.sky==='night'?stars(STARS):'');
}
function bunting(y,cols,x0,x1){
  var h='<path d="M'+x0+' '+y+' Q'+((x0+x1)/2)+' '+(y+34)+' '+x1+' '+y+'" fill="none" stroke="#6b4426" stroke-width="2"/>',n=14,i,t,x,yy;
  for(i=0;i<n;i++){t=(i+.5)/n;x=x0+(x1-x0)*t;yy=y+34*2*t*(1-t)+2;
    h+='<path d="M'+(x-9)+' '+(yy-1)+' L'+(x+9)+' '+(yy-1)+' L'+x+' '+(yy+18)+'Z" fill="'+cols[i%cols.length]+'"/>';}
  return h;
}
function awning(x,y,w,c1,c2,n){
  var h='',i,sw=w/n;
  for(i=0;i<n;i++)h+='<path d="M'+(x+i*sw)+' '+y+' h'+sw+' v26 q'+(-sw/2)+' 10 '+(-sw)+' 0Z" fill="'+(i%2?c2:c1)+'"/>';
  return h+'<rect x="'+x+'" y="'+(y-6)+'" width="'+w+'" height="7" rx="2" fill="#6b4426"/>';
}
function seaStrip(y,h,col,wcol){
  return '<rect y="'+y+'" width="800" height="'+h+'" fill="'+col+'"/><g stroke="'+(wcol||'#fff')+'" stroke-width="2" opacity=".3" fill="none"><path d="M120 '+(y+12)+' q15 -6 30 0 t30 0"/><path d="M330 '+(y+24)+' q15 -6 30 0 t30 0"/><path d="M560 '+(y+10)+' q15 -6 30 0 t30 0"/><path d="M700 '+(y+26)+' q15 -6 30 0 t30 0"/></g>';
}
function floorPlanks(y,c,l){
  return '<rect y="'+y+'" width="800" height="'+(340-y)+'" fill="'+c+'"/><g stroke="'+l+'" stroke-width="2"><path d="M0 '+(y+24)+' H800 M0 '+(y+50)+' H800"/><path d="M90 '+y+' v24 M250 '+y+' v24 M410 '+y+' v24 M570 '+y+' v24 M730 '+y+' v24 M170 '+(y+24)+' v26 M330 '+(y+24)+' v26 M490 '+(y+24)+' v26 M650 '+(y+24)+' v26"/></g>';
}
function crateOf(x,y,w,h,items){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="#b98a5c" stroke="#8a5a34" stroke-width="3"/>'+(items||'');}
function dots(x,y,n,gap,r,col){var s='',i;for(i=0;i<n;i++)s+='<circle cx="'+(x+i*gap)+'" cy="'+(y+(i%2)*4)+'" r="'+r+'" fill="'+col+'"/>';return s;}
function tag(x,y,t){return '<path d="M'+x+' '+y+' v-22" stroke="#6b4426" stroke-width="2"/><rect x="'+(x-13)+'" y="'+(y-34)+'" width="26" height="14" rx="3" fill="#fff6dc" stroke="#8a5a34" stroke-width="1.5"/><text x="'+x+'" y="'+(y-23)+'" font-size="9" font-weight="700" text-anchor="middle" fill="#3b2a1d" font-family="Quicksand,sans-serif">'+t+'</text>';}

/* ---------- World 2: the harbour market ---------- */
ART.scenes.market=function(o){
  var h=skyBox('mlmk',o,['#8fd0f5','#e6f4fb'],['#e98a6a','#ffd9a0'],['#12183a','#2b3a6e'],200)
    +(o.sky?'':'<circle cx="690" cy="56" r="24" fill="#fff3b0"/>')
    +seaStrip(120,60,o.sky==='night'?'#16224f':'#3f8fc9')
    +'<rect y="176" width="800" height="90" fill="#d8c9a8"/><rect y="170" width="800" height="8" fill="#b7a684"/>'
    +'<path d="M0 266 H800" stroke="#b7a684" stroke-width="2"/><rect y="266" width="800" height="74" fill="#c4b390"/><g stroke="#a8977a" stroke-width="2"><path d="M0 292 H800 M0 318 H800 M80 266 v26 M240 266 v26 M400 266 v26 M560 266 v26 M720 266 v26 M160 292 v26 M320 292 v26 M480 292 v26 M640 292 v26"/></g>'
    +bunting(8,['#e2574c','#f2c230','#3f87c9','#5fa84f'],-10,810)
    /* left stalls */
    +awning(20,92,170,'#e2574c','#fff6dc',6)+'<rect x="26" y="128" width="158" height="46" fill="#a9763f"/>'+dots(44,124,6,22,8,'#e2574c')+dots(50,114,5,22,7,'#f2b134')+tag(120,170,'£2')
    +awning(210,92,150,'#5fa84f','#fff6dc',6)+'<rect x="214" y="128" width="142" height="46" fill="#a9763f"/><g fill="#9fb6c9"><ellipse cx="250" cy="146" rx="20" ry="7"/><ellipse cx="300" cy="150" rx="20" ry="7"/></g><rect x="224" y="158" width="124" height="12" fill="#e8f4fb"/>'
    /* shell stall */
    +awning(380,92,130,'#3f87c9','#fff6dc',5)+'<rect x="384" y="128" width="122" height="46" fill="#a9763f"/><g fill="#f4c9b0"><circle cx="410" cy="148" r="9"/><circle cx="440" cy="150" r="8"/><circle cx="470" cy="148" r="9"/></g>'+tag(446,170,'5p')
    /* Plum's stall */
    +awning(560,86,230,'#4a9d4a','#fff6dc',8)+'<rect x="566" y="124" width="218" height="52" fill="#a9763f"/>'
    +'<g><circle cx="690" cy="138" r="17" fill="#fff6dc" stroke="#6b7480" stroke-width="4"/><path d="M690 138 L698 128" stroke="#c43a30" stroke-width="2.5" stroke-linecap="round"/><rect x="684" y="154" width="12" height="18" fill="#6b7480"/></g>'
    +'<rect x="726" y="150" width="26" height="22" rx="3" fill="#3b4a6b"/><rect x="730" y="154" width="18" height="7" fill="#9fd3a0"/><ellipse cx="600" cy="168" rx="20" ry="5" fill="#c9962a"/>'+dots(590,160,4,10,5,'#e8c76a')
    +crateOf(740,176,40,28,'<circle cx="752" cy="184" r="7" fill="#8b3a8f"/><circle cx="768" cy="184" r="7" fill="#8b3a8f"/>')
    +'<rect x="40" y="176" width="46" height="30" rx="3" fill="#b98a5c" stroke="#8a5a34" stroke-width="3"/>';
  return h+(o.inner||'');
};
ART.scenes.cafe=function(o){
  var h=skyBox('mlcf',o,['#8fd0f5','#e6f4fb'],['#e98a6a','#ffd9a0'],['#12183a','#2b3a6e'],150)
    +(o.sky?'':'<circle cx="640" cy="50" r="22" fill="#fff3b0"/>')
    +seaStrip(96,86,o.sky==='night'?'#16224f':'#3f8fc9')
    +'<g><path d="M200 112 L240 112 L220 80Z" fill="#fff6dc"/><path d="M180 112 H260 L250 122 H190Z" fill="#e2574c"/><path d="M220 80 V60 M220 62 L238 68 L220 74Z" stroke="#6b4426" fill="#f2c230"/></g>'
    +'<g><path d="M520 112 L552 112 L540 88Z" fill="#fff6dc"/><path d="M506 112 H566 L558 120 H514Z" fill="#3f87c9"/></g>'
    +'<rect y="170" width="800" height="22" fill="#e8dcc8"/><rect y="164" width="800" height="9" fill="#f6efe0"/><g stroke="#cbbba0" stroke-width="2"><path d="M60 170 v22 M200 170 v22 M340 170 v22 M480 170 v22 M620 170 v22 M760 170 v22"/></g>'
    +floorPlanks(192,'#c99a6b','#b8885a').replace('height="148"','height="148"')
    /* umbrella */
    +'<g><path d="M392 134 V200" stroke="#6b4426" stroke-width="5"/><path d="M300 120 Q400 50 500 120Z" fill="#e2574c"/><path d="M300 120 Q330 76 400 74 Q356 84 350 120Z M500 120 Q470 76 400 74 Q444 84 450 120Z" fill="#fff6dc"/><path d="M300 120 q25 12 50 0 q25 12 50 0 q25 12 50 0 q25 12 50 0" fill="#e2574c"/></g>'
    /* chalkboard menu */
    +'<g><path d="M120 214 L110 266 M170 214 L180 266" stroke="#6b4426" stroke-width="5" stroke-linecap="round"/><rect x="110" y="170" width="70" height="52" rx="4" fill="#2f5d4a" stroke="#8a5a34" stroke-width="5"/><g stroke="#f3f1e6" stroke-width="2.4" stroke-linecap="round"><path d="M120 184 h40 M120 196 h50 M120 208 h30"/></g></g>'
    /* table with food */
    +'<g><ellipse cx="640" cy="214" rx="74" ry="14" fill="#f2efe6" stroke="#b8a888" stroke-width="3"/><rect x="636" y="226" width="8" height="40" fill="#8f8a84"/><ellipse cx="640" cy="268" rx="26" ry="5" fill="#8f8a84"/>'
    +'<ellipse cx="610" cy="206" rx="22" ry="7" fill="#e0a526" stroke="#c98a22" stroke-width="2"/><path d="M602 206 q8 -5 16 0 q-8 5 -16 0Z" fill="#fff6dc"/>'
    +'<rect x="640" y="196" width="40" height="16" rx="2" fill="#a9763f"/><g stroke="#fff6dc" stroke-width="1.6"><path d="M653 196 v16 M666 196 v16 M640 204 h40"/></g>'
    +'<rect x="690" y="188" width="18" height="24" rx="4" fill="#d8eef2" opacity=".85" stroke="#7aa6b0" stroke-width="2"/><g fill="#f4c9b0"><circle cx="696" cy="206" r="3"/><circle cx="703" cy="204" r="3"/><circle cx="699" cy="198" r="3"/></g>'
    +'<path d="M594 198 h-10 v-12 h16 v12Z" fill="#cfd5db" stroke="#6b7480" stroke-width="2"/><rect x="580" y="204" width="24" height="6" rx="2" fill="#6b7480"/><rect x="584" y="196" width="16" height="6" fill="#9fd3a0"/></g>';
  return h+(o.inner||'');
};

/* ---------- World 3: beach and boatyard ---------- */
ART.scenes.sandbeach=function(o){
  var h=skyBox('mlsb',o,['#7ec8f2','#d9eefa'],['#e0775a','#ffc27a'],['#12183a','#2b3a6e'],150)
    +(o.sky==='dusk'?'<circle cx="640" cy="130" r="30" fill="#ffd27a" opacity=".9"/>':(o.sky==='night'?'':'<circle cx="690" cy="52" r="30" fill="#fff3a0"/><circle cx="690" cy="52" r="42" fill="#fff3a0" opacity=".25"/>'))
    +'<g fill="#fff" opacity=".6"><ellipse cx="200" cy="46" rx="44" ry="11"/><ellipse cx="236" cy="38" rx="26" ry="9"/></g>'
    +seaStrip(112,52,o.sky==='dusk'?'#7a5aa8':(o.sky==='night'?'#16224f':'#3f9fd0'))
    +'<path d="M440 120 Q500 108 560 124 L560 134 H440Z" fill="#8a9a5a"/><g><path d="M492 112 L496 80 H506 L510 112Z" fill="#f2efe6"/><rect x="494" y="92" width="14" height="5" fill="#d94b3d"/><rect x="493" y="74" width="16" height="7" fill="#ffe27a"/><path d="M491 74 L501 66 L511 74Z" fill="#3b3f4a"/></g>'
    +'<rect y="160" width="800" height="180" fill="'+(o.sky==='night'?'#8a7a5e':'#f0dca8')+'"/><path d="M0 160 q40 8 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V166 H0Z" fill="#fff" opacity=".6"/>'
    +'<g stroke="#c9a96a" stroke-width="1.6" stroke-dasharray="6 5" opacity=".7"><path d="M0 230 H800 M0 290 H800 M120 170 L60 340 M300 170 L270 340 M480 170 L480 340 M660 170 L690 340"/></g>'
    /* beach huts */
    +'<g><rect x="30" y="106" width="52" height="54" fill="#fff6dc"/><path d="M24 106 L56 84 L88 106Z" fill="#e2574c"/><rect x="46" y="124" width="20" height="36" fill="#3f87c9"/></g>'
    +'<g><rect x="96" y="112" width="46" height="48" fill="#f2c230"/><path d="M90 112 L119 92 L148 112Z" fill="#3f87c9"/><rect x="108" y="128" width="18" height="32" fill="#fff6dc"/></g>'
    /* dune steps */
    +'<path d="M150 160 H240 L240 150 H210 L210 142 H180 L180 134 H150Z" fill="#e3cb92"/>'
    /* Starfish tower in fence (left) */
    +'<g><rect x="150" y="214" width="120" height="54" rx="2" fill="none" stroke="#8a5a34" stroke-width="3" stroke-dasharray="10 4"/><rect x="190" y="176" width="40" height="72" fill="#e8c27a"/><path d="M190 176 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 Z" fill="#e8c27a"/><path d="M210 168 V148" stroke="#6b4a2a" stroke-width="3"/><path d="M210 148 L228 154 L210 160Z" fill="#e2574c"/><g fill="#8a5a34"><rect x="148" y="212" width="6" height="12"/><rect x="266" y="212" width="6" height="12"/><rect x="148" y="262" width="6" height="12"/><rect x="266" y="262" width="6" height="12"/></g></g>'
    /* Limpet long low fort (right) */
    +'<g><rect x="500" y="244" width="230" height="22" rx="2" fill="none" stroke="#8a5a34" stroke-width="3" stroke-dasharray="10 4"/><path d="M510 252 V226 H530 V234 H550 V226 H570 V234 H590 V226 H610 V234 H630 V226 H650 V234 H670 V226 H690 V252Z" fill="#dcb86a"/><path d="M690 226 V208" stroke="#6b4a2a" stroke-width="3"/><path d="M690 208 L706 214 L690 220Z" fill="#3f87c9"/></g>'
    /* judges' table: tape measure and towels */
    +'<g><rect x="340" y="196" width="120" height="10" rx="2" fill="#8a5a34"/><path d="M346 206 L338 250 M454 206 L462 250" stroke="#6b4426" stroke-width="5"/><circle cx="364" cy="190" r="11" fill="#f2c230" stroke="#c98a22" stroke-width="2"/><path d="M375 192 H400 V188 H375" fill="#fff6dc" stroke="#6b7480" stroke-width="1"/><g><rect x="416" y="190" width="26" height="7" fill="#fff6dc" stroke="#3f87c9" stroke-width="1.5"/><rect x="418" y="183" width="26" height="7" fill="#fff6dc" stroke="#e2574c" stroke-width="1.5"/><rect x="415" y="176" width="26" height="7" fill="#fff6dc" stroke="#3f87c9" stroke-width="1.5"/></g></g>';
  return h+(o.inner||'');
};
ART.scenes.boatyard=function(o){
  var h='<rect width="800" height="340" fill="#d9c49a"/><g stroke="#c4ad7e" stroke-width="2"><path d="M60 0 V266 M150 0 V266 M240 0 V266 M330 0 V266 M420 0 V266 M510 0 V266 M600 0 V266 M690 0 V266 M780 0 V266"/></g>'
    +'<path d="M0 40 H800 V0 H0Z" fill="#8a5a34"/><path d="M0 40 H800" stroke="#6b4426" stroke-width="6"/><g stroke="#6b4426" stroke-width="3"><path d="M100 0 V40 M300 0 V40 M500 0 V40 M700 0 V40"/></g>'
    /* tools on the wall */
    +'<g stroke="#6b4426" stroke-width="3" stroke-linecap="round"><path d="M240 56 V96"/><path d="M230 52 H250"/><path d="M340 54 L340 100 M330 54 H350"/><rect x="394" y="58" width="12" height="34" fill="#8a5a34" stroke="none"/><path d="M386 58 h28" /></g><rect x="530" y="56" width="50" height="12" rx="3" fill="#cfd5db"/><path d="M552 68 V92" stroke="#8a5a34" stroke-width="6"/>'
    /* boats on stands */
    +'<g><path d="M60 150 Q120 190 200 150Z" fill="#3f87c9"/><path d="M60 150 H200" stroke="#fff6dc" stroke-width="5"/><path d="M130 150 V100 L168 140Z" fill="#fff6dc"/><path d="M92 176 L84 206 M170 176 L178 206" stroke="#6b4426" stroke-width="6"/></g>'
    +'<g><path d="M570 150 Q640 192 720 150Z" fill="#e2574c"/><path d="M570 150 H720" stroke="#fff6dc" stroke-width="5"/><path d="M646 150 V104 L682 142Z" fill="#f2c230"/><path d="M604 176 L596 206 M694 176 L702 206" stroke="#6b4426" stroke-width="6"/></g>'
    +'<rect y="236" width="800" height="104" fill="#a07a4a"/><g stroke="#85632f" stroke-width="2"><path d="M0 262 H800 M0 290 H800 M0 316 H800 M120 236 v26 M300 236 v26 M480 236 v26 M660 236 v26 M210 262 v28 M390 262 v28 M570 262 v28"/></g>'
    /* bench with card and cubes */
    +'<g><rect x="250" y="206" width="200" height="12" rx="3" fill="#8a5a34"/><path d="M262 218 V250 M438 218 V250" stroke="#6b4426" stroke-width="6"/><rect x="270" y="196" width="60" height="8" fill="#fff6dc" stroke="#cbbba0"/><rect x="274" y="190" width="60" height="8" fill="#f6e3a0" stroke="#cbbba0"/>'
    +crateOf(360,180,70,28,'<rect x="368" y="170" width="12" height="12" fill="#e2574c"/><rect x="384" y="170" width="12" height="12" fill="#3f87c9"/><rect x="400" y="170" width="12" height="12" fill="#5fa84f"/><rect x="376" y="158" width="12" height="12" fill="#f2c230"/><rect x="392" y="158" width="12" height="12" fill="#e2574c"/>')+'</g>'
    /* water tank, ropes */
    +'<g><rect x="30" y="196" width="76" height="60" rx="6" fill="#bfe0f0" opacity=".85" stroke="#6b7480" stroke-width="4"/><rect x="34" y="214" width="68" height="38" fill="#3f8fc9" opacity=".6"/></g>'
    +'<g fill="none" stroke="#b8905a" stroke-width="5"><ellipse cx="620" cy="238" rx="26" ry="9"/><ellipse cx="620" cy="228" rx="24" ry="8"/><ellipse cx="620" cy="218" rx="22" ry="7"/></g>';
  return h+(o.inner||'');
};

/* ---------- World 4: the summer fair ---------- */
function fairLights(y,n,x0,x1,on){
  var h='<path d="M'+x0+' '+y+' Q'+((x0+x1)/2)+' '+(y+30)+' '+x1+' '+y+'" fill="none" stroke="#3b2a1d" stroke-width="2"/>',i,t,x,yy,c=['#ffd27a','#ff9fb2','#9fe0ff','#b6f2a0'];
  for(i=0;i<n;i++){t=(i+.5)/n;x=x0+(x1-x0)*t;yy=y+30*2*t*(1-t)+4;
    h+=(on?'<circle cx="'+x+'" cy="'+yy+'" r="9" fill="'+c[i%4]+'" opacity=".3"/>':'')+'<circle cx="'+x+'" cy="'+yy+'" r="4.5" fill="'+c[i%4]+'"/>';}
  return h;
}
ART.scenes.fair=function(o){
  var night=o.sky==='night',h=skyBox('mlfa',o,['#f2a266','#ffd9a0'],['#f2a266','#ffc9a0'],['#0c1030','#2b3a6e'],150)
    +(o.sky==='night'||o.sky==='dusk'||!o.sky?'':'')
    +'<rect y="96" width="800" height="60" fill="'+(night?'#1c2a5a':'#7a5aa8')+'"/>'
    +(night?'':'<circle cx="400" cy="100" r="26" fill="#ffd27a" opacity=".8"/>')
    +'<rect y="150" width="800" height="14" fill="#7a5a3a"/><g stroke="#5a3a22" stroke-width="3"><path d="M0 132 H800"/><path d="M40 132 V158 M120 132 V158 M200 132 V158 M280 132 V158 M360 132 V158 M440 132 V158 M520 132 V158 M600 132 V158 M680 132 V158 M760 132 V158"/></g>'
    +floorPlanks(164,'#b58a5a','#9a7248')+'<path d="M0 164 H800" stroke="#8a5a34" stroke-width="4"/>'
    +bunting(6,['#e2574c','#f2c230','#3f87c9'],-10,810)+fairLights(48,14,0,800,night)
    /* tombola stall (left) */
    +'<g><rect x="40" y="110" width="140" height="70" fill="#a9763f"/>'+awning(30,86,160,'#e2574c','#fff6dc',8)+'<g transform="translate(110 138)"><rect x="-22" y="-16" width="44" height="32" rx="6" fill="#f2c230" stroke="#c98a22" stroke-width="3"/><path d="M-22 -8 H22 M-22 4 H22" stroke="#e2574c" stroke-width="3"/><path d="M26 0 h12" stroke="#6b7480" stroke-width="4" stroke-linecap="round"/></g></g>'
    /* Fortunato's stall with spinner wheel */
    +'<g><rect x="480" y="112" width="170" height="68" fill="#5a1f4a"/>'+awning(470,86,190,'#3f87c9','#e2574c',8)+'<g transform="translate(565 142) scale(.5) translate(-50 -52)">'+ART.props.spinner+'</g><path d="M540 168 h50" stroke="#e0a526" stroke-width="3"/></g>'
    /* duck tub, hoopla pegs */
    +'<g><ellipse cx="260" cy="190" rx="44" ry="14" fill="#3f87c9" stroke="#2e6ea8" stroke-width="4"/><g fill="#f2c230"><circle cx="244" cy="184" r="8"/><circle cx="262" cy="186" r="8"/><circle cx="280" cy="184" r="7"/></g><g fill="#f29a4a"><path d="M236 184 l-6 2 l6 2Z M254 186 l-6 2 l6 2Z"/></g></g>'
    +'<g stroke="#8a5a34" stroke-width="5" stroke-linecap="round"><path d="M360 186 v-14 M386 186 v-14 M412 186 v-14"/></g>'
    /* Wish Wall */
    +'<g><rect x="680" y="100" width="100" height="82" rx="4" fill="#a9763f" stroke="#6b4426" stroke-width="4"/><g><rect x="690" y="110" width="20" height="14" fill="#fff6dc"/><rect x="716" y="108" width="20" height="14" fill="#ffd1dc" transform="rotate(4 726 115)"/><rect x="742" y="112" width="20" height="14" fill="#cfe9ff"/><rect x="692" y="132" width="20" height="14" fill="#cfe9ff"/><rect x="718" y="130" width="20" height="14" fill="#fff6dc"/><rect x="744" y="132" width="20" height="14" fill="#ffe9a8"/><rect x="700" y="152" width="20" height="14" fill="#ffd1dc"/><rect x="728" y="152" width="20" height="14" fill="#fff6dc"/></g></g>';
  return h+(o.inner||'');
};
ART.scenes.prizetent=function(o){
  var h='<rect width="800" height="340" fill="#f3ead8"/>';
  for(var i=0;i<10;i++)h+='<path d="M'+(i*80)+' 0 h80 v266 h-80Z" fill="'+(i%2?'#fff6dc':'#e2574c')+'" opacity=".85"/>';
  h+='<path d="M0 0 H800 V30 Q750 50 700 30 Q650 50 600 30 Q550 50 500 30 Q450 50 400 30 Q350 50 300 30 Q250 50 200 30 Q150 50 100 30 Q50 50 0 30Z" fill="#c43a30"/>'
    +'<rect y="266" width="800" height="74" fill="#c9a46a"/><g stroke="#b08a52" stroke-width="2"><path d="M0 292 H800 M0 318 H800"/></g>'
    /* stage with curtain + gold star backdrop */
    +'<g><rect x="280" y="90" width="240" height="116" fill="#3a2a6e"/><path d="M400 100 l9 22 l24 2 l-18 16 l6 24 l-21 -13 l-21 13 l6 -24 l-18 -16 l24 -2Z" fill="#f2c230"/><path d="M280 90 H336 Q320 150 332 206 H280Z M520 90 H464 Q480 150 468 206 H520Z" fill="#c8302e"/><rect x="270" y="206" width="260" height="14" fill="#8a5a34"/></g>'
    /* tally board, bar chart, scoreboard (left) */
    +'<g><rect x="40" y="92" width="96" height="76" rx="4" fill="#2f5d4a" stroke="#8a5a34" stroke-width="5"/><g stroke="#f3f1e6" stroke-width="2.4" stroke-linecap="round"><path d="M56 110 v18 M62 110 v18 M68 110 v18 M74 110 v18 M52 120 l28 -4 M96 110 v18 M102 110 v18"/><path d="M56 144 v14 M62 144 v14 M68 144 v14"/></g></g>'
    +'<g><rect x="150" y="96" width="96" height="76" rx="3" fill="#fff6dc" stroke="#8a5a34" stroke-width="4"/><path d="M164 160 H232" stroke="#3b2a1d" stroke-width="2"/><rect x="170" y="130" width="14" height="30" fill="#e2574c"/><rect x="190" y="112" width="14" height="48" fill="#3f87c9"/><rect x="210" y="122" width="14" height="38" fill="#5fa84f"/></g>'
    +'<g><rect x="560" y="96" width="96" height="76" rx="4" fill="#2f5d4a" stroke="#8a5a34" stroke-width="5"/><g fill="#f3f1e6" font-family="Quicksand,sans-serif" font-weight="700" font-size="14"><text x="572" y="122">Reds 12</text><text x="572" y="146">Blues 9</text></g></g>'
    /* prize table */
    +'<g><rect x="600" y="214" width="150" height="10" rx="3" fill="#8a5a34"/><path d="M610 224 v40 M740 224 v40" stroke="#6b4426" stroke-width="6"/><g><circle cx="630" cy="204" r="9" fill="#c98a45"/><circle cx="630" cy="190" r="6" fill="#c98a45"/><circle cx="670" cy="204" r="9" fill="#5fa84f"/><rect x="694" y="198" width="14" height="16" rx="3" fill="#a9d8f0"/><circle cx="728" cy="206" r="8" fill="#e2574c"/><rect x="654" y="210" width="14" height="4" fill="#f2c230"/></g></g>';
  return h+(o.inner||'');
};

/* ---------- Worlds 2 to 4: gadgets and props (100 x 100) ---------- */
(function(){
  var P=ART.props,i,h,T='font-family="Quicksand,sans-serif" font-weight="700"';
  /* World 2 */
  h='<circle cx="50" cy="54" r="38" fill="#cfd5db" stroke="#6b7480" stroke-width="4"/><circle cx="50" cy="54" r="32" fill="#eef2f5"/>';
  for(i=0;i<8;i++)h+='<path d="M50 54 L'+(50+32*Math.cos(i*Math.PI/4))+' '+(54+32*Math.sin(i*Math.PI/4))+'" stroke="#8a97a3" stroke-width="2"/>';
  P['pie-cutter']=h+'<circle cx="50" cy="54" r="6" fill="#6b7480"/><rect x="43" y="4" width="14" height="20" rx="6" fill="#a9763f"/><rect x="46" y="20" width="8" height="12" fill="#6b7480"/>';
  h='';[['#fff2c8',10,2],['#fff7a8',38,4],['#bfe3f4',66,8]].forEach(function(r){
    h+='<rect x="8" y="'+r[1]+'" width="84" height="22" rx="3" fill="'+r[0]+'" stroke="#c9b98a" stroke-width="1.5"/><rect x="8" y="'+r[1]+'" width="'+(84/r[2]*1)+'" height="22" fill="#f29a4a" opacity=".85"/>';
    for(var k=1;k<r[2];k++)h+='<path d="M'+(8+84*k/r[2])+' '+r[1]+' v22" stroke="#8a6a4a" stroke-width="1.4" stroke-dasharray="3 2"/>';});
  P['folding-strips']=h;
  P['coin-splitter']='<path d="M20 34 H80 L56 62 H44Z" fill="#c9962a" stroke="#a67b1c" stroke-width="3"/><circle cx="50" cy="20" r="14" fill="#f2c230" stroke="#c98a22" stroke-width="3"/><text x="50" y="25" font-size="13" text-anchor="middle" fill="#8a5a1a" '+T+'>£1</text><rect x="46" y="60" width="8" height="8" fill="#a67b1c"/><g fill="#d5dbe1" stroke="#9aa5ad" stroke-width="1.5"><circle cx="14" cy="88" r="7"/><circle cx="29" cy="84" r="7"/><circle cx="42" cy="82" r="7"/><circle cx="58" cy="82" r="7"/><circle cx="71" cy="84" r="7"/><circle cx="86" cy="88" r="7"/></g><g fill="#d5dbe1" stroke="#9aa5ad" stroke-width="1.5"><circle cx="28" cy="94" r="5"/><circle cx="50" cy="92" r="5"/><circle cx="72" cy="94" r="5"/><circle cx="50" cy="72" r="5"/></g>';
  P['half-way-board']='<rect x="8" y="22" width="84" height="60" rx="6" fill="#c99a62" stroke="#8a5a34" stroke-width="4"/><path d="M50 22 V82" stroke="#e2574c" stroke-width="6"/><text x="29" y="62" font-size="32" text-anchor="middle" fill="#3b2a1d" '+T+'>&lt;</text><text x="71" y="62" font-size="32" text-anchor="middle" fill="#3b2a1d" '+T+'>&gt;</text>';
  h='<rect x="10" y="10" width="80" height="80" fill="#fff" stroke="#3b2a1d" stroke-width="2"/><rect x="10" y="10" width="80" height="40" fill="#5fc4b8"/><rect x="10" y="10" width="40" height="40" fill="#2a8f85"/><g stroke="#3b2a1d" stroke-width="1" opacity=".7">';
  for(i=1;i<10;i++)h+='<path d="M'+(10+i*8)+' 10 V90 M10 '+(10+i*8)+' H90"/>';
  P['hundred-square-grid']=h+'</g>';
  P['honest-scales']='<rect x="12" y="60" width="76" height="28" rx="8" fill="#e8ecef" stroke="#9aa5ad" stroke-width="3"/><rect x="26" y="64" width="48" height="18" rx="3" fill="#2f5d4a"/><text x="50" y="78" font-size="14" text-anchor="middle" fill="#8ff0a0" '+T+'>496</text><text x="50" y="87" font-size="7" text-anchor="middle" fill="#6b7480" '+T+'>500</text><rect x="46" y="44" width="8" height="16" fill="#9aa5ad"/><ellipse cx="50" cy="42" rx="38" ry="8" fill="#cfd5db" stroke="#9aa5ad" stroke-width="3"/>';
  P['complaints-book']='<rect x="14" y="16" width="72" height="68" rx="5" fill="#c43a30"/><path d="M50 16 V84" stroke="#8f2a22" stroke-width="3"/><rect x="20" y="22" width="60" height="56" fill="#fff6dc"/><path d="M26 34 h20 M26 46 h20 M26 58 h20 M26 70 h20 M56 34 h20 M56 46 h20 M56 58 h20" stroke="#c9b98a" stroke-width="3"/><path d="M27 30 l3 3 l5 -6 M27 42 l3 3 l5 -6 M27 54 l3 3 l5 -6" fill="none" stroke="#5fa84f" stroke-width="2.4"/>';
  P.plum='<ellipse cx="50" cy="58" rx="30" ry="30" fill="#7a3a8f"/><path d="M34 44 Q38 34 48 32" fill="none" stroke="#b97ac9" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M50 30 Q50 20 56 12" stroke="#6b4a2a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M54 18 Q70 6 80 18 Q66 28 54 18Z" fill="#5fa84f"/>';
  P['fish-pie']='<ellipse cx="50" cy="56" rx="42" ry="34" fill="#d9a04a" stroke="#a96a2a" stroke-width="3"/><ellipse cx="50" cy="56" rx="32" ry="25" fill="#e8b860"/><path d="M32 56 Q46 42 62 56 Q46 70 32 56Z M62 56 L74 46 V66Z" fill="#c98a45"/><circle cx="42" cy="54" r="2.4" fill="#3b2a1d"/>';
  P.cherries='<path d="M30 40 Q36 14 52 10 Q66 12 70 40" fill="none" stroke="#5fa84f" stroke-width="3"/><circle cx="32" cy="48" r="11" fill="#c8222e"/><circle cx="68" cy="48" r="11" fill="#c8222e"/><path d="M28 44 q3 -3 6 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><path d="M12 56 H88 L82 92 H18Z" fill="#e8d9b0" stroke="#c9b98a" stroke-width="2"/><text x="50" y="80" font-size="14" text-anchor="middle" fill="#6b4426" '+T+'>500 g</text>';
  P.melon='<path d="M8 54 A38 38 0 0 0 84 54Z" fill="#5fa84f"/><path d="M14 54 A32 32 0 0 0 78 54Z" fill="#f4b27a"/><g fill="#3b2a1d"><ellipse cx="32" cy="62" rx="2" ry="3"/><ellipse cx="46" cy="68" rx="2" ry="3"/><ellipse cx="60" cy="62" rx="2" ry="3"/></g><path d="M60 36 L92 36 L84 54 L66 54Z" fill="#f4b27a" stroke="#5fa84f" stroke-width="3"/>';
  /* World 3 gadgets */
  h='<circle cx="34" cy="38" r="26" fill="#f2c230" stroke="#c98a22" stroke-width="4"/><circle cx="34" cy="38" r="12" fill="#fff3b0"/><path d="M58 38 H94 V52 H46" fill="#fff6dc" stroke="#c98a22" stroke-width="2"/>';
  for(i=0;i<9;i++)h+='<path d="M'+(54+i*4.4)+' 52 v-'+(i%5?4:7)+'" stroke="#3b2a1d" stroke-width="1.2"/>';
  P['tape-measure']=h+'<text x="52" y="72" font-size="9" fill="#6b4426" '+T+'>0   5  10 cm</text>';
  P['rope-fence']='<path d="M20 22 H80 V82 H20Z" fill="none" stroke="#c9a46a" stroke-width="5" stroke-dasharray="9 3"/><g fill="#8a5a34"><rect x="14" y="16" width="12" height="14" rx="3"/><rect x="74" y="16" width="12" height="14" rx="3"/><rect x="14" y="76" width="12" height="14" rx="3"/><rect x="74" y="76" width="12" height="14" rx="3"/></g><rect x="34" y="42" width="32" height="18" rx="4" fill="#fff6dc" stroke="#8a5a34" stroke-width="2"/><text x="50" y="55" font-size="11" text-anchor="middle" fill="#3b2a1d" '+T+'>12 m</text>';
  P['square-towel']='<rect x="14" y="14" width="72" height="72" rx="3" fill="#fff6dc" stroke="#3f87c9" stroke-width="3"/><g fill="#3f87c9"><rect x="14" y="30" width="72" height="9"/><rect x="14" y="52" width="72" height="9"/><rect x="14" y="74" width="72" height="9"/></g><path d="M78 14 L86 22 L78 22Z" fill="#cfe9ff"/><rect x="52" y="62" width="30" height="16" rx="3" fill="#fff" stroke="#8a5a34" stroke-width="1.5"/><text x="67" y="74" font-size="11" text-anchor="middle" fill="#3b2a1d" '+T+'>1 m</text>';
  h='<circle cx="50" cy="52" r="40" fill="#c9962a" stroke="#a67b1c" stroke-width="4"/><circle cx="50" cy="52" r="32" fill="#fff6dc"/>';
  [[50,24],[78,52],[50,80],[22,52]].forEach(function(p){h+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="#3b2a1d"/>';});
  P['quarter-turn-dial']=h+'<path d="M50 52 L50 28" stroke="#e2574c" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="52" r="5" fill="#a67b1c"/><path d="M50 52 H64 V38" fill="none" stroke="#3f87c9" stroke-width="2.4"/><rect x="56" y="44" width="5" height="5" fill="#3f87c9"/>';
  P['pocket-mirror']='<path d="M6 78 H94" stroke="#3b2a1d" stroke-width="2.5" stroke-dasharray="6 4"/><path d="M50 8 V78" stroke="#c9d3dc" stroke-width="0"/><g><rect x="46" y="62" width="8" height="30" fill="#8a5a34"/><rect x="30" y="88" width="40" height="6" rx="2" fill="#6b4426"/><circle cx="50" cy="38" r="26" fill="#c9962a"/><circle cx="50" cy="38" r="21" fill="#d9eef8"/><path d="M38 30 Q44 22 54 24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/></g><circle cx="16" cy="70" r="5" fill="#e2574c"/><circle cx="84" cy="70" r="5" fill="#e2574c" opacity=".4"/>';
  h='';[[34,6],[10,32],[34,32],[58,32],[34,58],[34,84]].forEach(function(p,k){h+='<rect x="'+(p[0]+6)+'" y="'+p[1]+'" width="24" height="24" fill="'+(k===2?'#f2b134':'#fff6dc')+'" stroke="#8a5a34" stroke-width="2"/>';});
  P['folding-card']=h+'<path d="M40 6 L66 -4 L66 22 L40 30Z" fill="#e6d8b0" stroke="#8a5a34" stroke-width="1" opacity="0"/><path d="M82 38 L94 24 L94 50 L82 56Z" fill="#cfe9ff" stroke="#8a5a34" stroke-width="2"/><path d="M82 64 L94 52" stroke="#8a5a34" stroke-width="2"/>';
  h='<path d="M10 40 H90 V90 H10Z" fill="#c99a62" stroke="#8a5a34" stroke-width="3"/><path d="M10 40 L20 28 H80 L90 40" fill="#a9763f" stroke="#8a5a34" stroke-width="3"/>';
  var cc=['#e2574c','#3f87c9','#5fa84f','#f2c230'];
  for(i=0;i<5;i++)h+='<rect x="'+(18+i*13)+'" y="30" width="12" height="12" fill="'+cc[i%4]+'" stroke="#fff" stroke-width="1"/><rect x="'+(18+i*13)+'" y="46" width="12" height="12" fill="'+cc[(i+1)%4]+'" stroke="#fff" stroke-width="1"/>';
  P['cube-crate']=h+'<rect x="10" y="60" width="80" height="30" fill="#c99a62" stroke="#8a5a34" stroke-width="3"/><path d="M10 75 H90" stroke="#8a5a34" stroke-width="2"/>';
  /* World 3 story props */
  P['rule-card']='<rect x="18" y="8" width="64" height="86" rx="5" fill="#8a5a34"/><rect x="40" y="3" width="20" height="10" rx="3" fill="#cfd5db"/><rect x="24" y="16" width="52" height="72" fill="#fff6dc"/><path d="M30 30 h40 M30 42 h40 M30 54 h40 M30 66 h30 M30 78 h20" stroke="#8a97a3" stroke-width="2.4"/><text x="29" y="28" font-size="9" fill="#e2574c" '+T+'>1 2 3 4 5</text><path d="M60 80 Q72 72 76 84 Q66 92 56 88Z" fill="#9fcfe6" opacity=".8"/>';
  P.whistle='<path d="M14 20 Q50 -6 86 20" fill="none" stroke="#d94b3d" stroke-width="3"/><rect x="26" y="40" width="46" height="26" rx="12" fill="#cfd5db" stroke="#8a97a3" stroke-width="3"/><circle cx="62" cy="53" r="14" fill="#cfd5db" stroke="#8a97a3" stroke-width="3"/><rect x="56" y="49" width="12" height="5" rx="2" fill="#6b7480"/><rect x="8" y="48" width="22" height="10" rx="3" fill="#aab4bd"/>';
  P['fish-mould']='<path d="M10 52 Q34 22 66 40 L90 24 V80 L66 64 Q34 82 10 52Z" fill="#f2c230" stroke="#c98a22" stroke-width="3"/><circle cx="26" cy="48" r="3" fill="#3b2a1d"/><path d="M40 40 Q44 52 40 64 M52 42 Q56 52 52 62" stroke="#c98a22" stroke-width="2.4" fill="none"/>';
  P['beach-windmill']='<path d="M50 50 L50 96" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/><path d="M50 50 L20 24 L40 12Z" fill="#e2574c"/><path d="M50 50 L76 20 L88 40Z" fill="#f2c230"/><path d="M50 50 L82 76 L62 88Z" fill="#3f87c9"/><path d="M50 50 L24 80 L12 60Z" fill="#5fa84f"/><circle cx="50" cy="50" r="5" fill="#fff"/>';
  h='';for(i=0;i<5;i++){var a=(-90+i*72)*Math.PI/180,b=a+.63,c2=a-.63;h+='<path d="M'+(50+10*Math.cos(c2))+' '+(54+10*Math.sin(c2))+' L'+(50+42*Math.cos(a))+' '+(54+42*Math.sin(a))+' L'+(50+10*Math.cos(b))+' '+(54+10*Math.sin(b))+'Z" fill="#f28a2e" stroke="#d96a1b" stroke-width="2" stroke-linejoin="round"/>';}
  P.starfish=h+'<circle cx="50" cy="54" r="12" fill="#f29a4a"/><g fill="#fbe3c4"><circle cx="50" cy="40" r="2"/><circle cx="62" cy="52" r="2"/><circle cx="38" cy="52" r="2"/><circle cx="56" cy="66" r="2"/><circle cx="44" cy="66" r="2"/></g>';
  P['mould-red']='<path d="M14 36 L50 22 L86 36 V80 L50 94 L14 80Z" fill="#e2574c"/><path d="M14 36 L50 50 L86 36 L50 22Z" fill="#7a2a22"/><path d="M50 50 V94" stroke="#b83a30" stroke-width="2"/><path d="M14 36 L50 50 V94 L14 80Z" fill="#c43a30" opacity=".5"/>';
  P['mould-blue']=P['mould-red'].replace(/#e2574c/g,'#3f87c9').replace(/#7a2a22/g,'#1f4a7a').replace(/#b83a30/g,'#2e6ea8').replace(/#c43a30/g,'#2e6ea8');
  P['gold-bucket']='<path d="M24 36 L30 90 H70 L76 36Z" fill="#f2c230" stroke="#c98a22" stroke-width="3"/><ellipse cx="50" cy="36" rx="26" ry="7" fill="#ffe27a" stroke="#c98a22" stroke-width="3"/><path d="M24 36 Q50 -8 76 36" fill="none" stroke="#c98a22" stroke-width="4"/><path d="M36 44 L40 84" stroke="#fff3b0" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M50 60 l-10 -8 l-6 12 l16 2Z M50 60 l10 -8 l6 12 l-16 2Z" fill="#e2574c"/><circle cx="50" cy="62" r="4" fill="#c43a30"/>';
  P.spade='<path d="M50 6 V58" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/><path d="M40 6 H60" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/><path d="M30 56 H70 Q72 86 50 94 Q28 86 30 56Z" fill="#e2574c" stroke="#b83a30" stroke-width="3"/><path d="M42 62 V80" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>';
  /* World 4 props */
  P['tally-board']='<rect x="8" y="12" width="84" height="76" rx="6" fill="#2f5d4a" stroke="#8a5a34" stroke-width="5"/><g stroke="#f3f1e6" stroke-width="3" stroke-linecap="round"><path d="M22 30 v26 M32 30 v26 M42 30 v26 M52 30 v26 M16 50 L58 36"/><path d="M26 66 v14 M36 66 v14"/></g><rect x="62" y="74" width="22" height="7" rx="2" fill="#f2f0e6" transform="rotate(-12 73 77)"/>';
  P['venn-hoops']='<circle cx="38" cy="50" r="30" fill="none" stroke="#e2574c" stroke-width="7"/><circle cx="62" cy="50" r="30" fill="none" stroke="#3f87c9" stroke-width="7"/><rect x="42" y="42" width="16" height="16" rx="2" fill="#fff6dc" stroke="#8a5a34" stroke-width="1.5"/><path d="M45 48 h10 M45 53 h7" stroke="#8a97a3" stroke-width="1.5"/>';
  P['chance-ladder']='<path d="M30 6 V94 M70 6 V94" stroke="#a9763f" stroke-width="7" stroke-linecap="round"/><g stroke="#c99a62" stroke-width="5" stroke-linecap="round"><path d="M30 20 H70 M30 38 H70 M30 56 H70 M30 74 H70"/></g><circle cx="50" cy="47" r="7" fill="#f2c230" stroke="#c98a22" stroke-width="2"/><text x="82" y="90" font-size="13" fill="#3b2a1d" '+T+'>0</text><text x="82" y="18" font-size="13" fill="#3b2a1d" '+T+'>1</text>';
  P['duck-counter']='<path d="M20 54 Q18 30 40 28 Q52 12 62 26 Q70 22 80 30 Q68 34 70 46 Q82 62 62 78 Q34 86 20 54Z" fill="#f2c230" transform="rotate(180 50 52)"/><path d="M20 72 L8 74 L20 80Z" fill="#f29a4a"/><circle cx="50" cy="46" r="13" fill="#ffe27a" stroke="#c98a22" stroke-width="2"/><path d="M50 38 l3 7 l7 .5 l-5.5 4.5 l2 7 l-6.5 -4 l-6.5 4 l2 -7 l-5.5 -4.5 l7 -.5Z" fill="#c98a22"/><rect x="62" y="70" width="32" height="18" rx="4" fill="#fff6dc" stroke="#8a5a34" stroke-width="2"/><text x="78" y="83" font-size="11" text-anchor="middle" fill="#3b2a1d" '+T+'>3/10</text>';
  h='';[[10,3],[40,3],[70,3]].forEach(function(c){for(var k=0;k<3;k++)h+='<rect x="'+c[0]+'" y="'+(56-k*14)+'" width="22" height="14" fill="'+['#e2574c','#3f87c9','#f2c230'][k]+'" stroke="#fff" stroke-width="1.5"/>';});
  P['levelling-towers']=h+'<path d="M4 14 H96" stroke="#3b2a1d" stroke-width="2.4" stroke-dasharray="6 4"/><rect x="4" y="70" width="92" height="8" fill="#a9763f"/>';
  P['tally-clicker']='<rect x="22" y="38" width="56" height="52" rx="14" fill="#cfd5db" stroke="#8a97a3" stroke-width="4"/><rect x="30" y="46" width="40" height="18" rx="3" fill="#2f5d4a"/><text x="50" y="60" font-size="14" text-anchor="middle" fill="#8ff0a0" '+T+'>600</text><circle cx="50" cy="26" r="12" fill="#e2574c" stroke="#b83a30" stroke-width="3"/><circle cx="50" cy="78" r="6" fill="#8a97a3"/>';
  P.tombola='<g stroke="#6b4426" stroke-width="5" stroke-linecap="round"><path d="M28 92 L40 66 M72 92 L60 66"/></g><rect x="14" y="20" width="72" height="48" rx="14" fill="#f2c230" stroke="#c98a22" stroke-width="3"/><path d="M14 36 H86 M14 52 H86" stroke="#e2574c" stroke-width="6"/><path d="M86 44 H96 V34" fill="none" stroke="#6b7480" stroke-width="4" stroke-linecap="round"/><rect x="38" y="62" width="14" height="22" rx="2" fill="#fff6dc" stroke="#c9b98a" stroke-width="1.5" transform="rotate(-8 45 73)"/>';
  P.duck='<path d="M0 74 H100 V100 H0Z" fill="#3f87c9"/><path d="M6 78 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M18 64 Q14 40 36 40 Q40 20 56 22 Q70 24 66 40 Q86 44 82 62 Q74 78 40 78 Q22 76 18 64Z" fill="#f2c230"/><path d="M66 30 L88 34 L66 40Z" fill="#f29a4a"/><circle cx="58" cy="30" r="3" fill="#3b2a1d"/><path d="M34 58 Q48 52 60 62 Q46 72 34 58Z" fill="#e0a526"/>';
  var dice='<g><path d="M26 40 L56 26 L86 40 L56 54Z" fill="#ffe27a"/><path d="M26 40 L56 54 V90 L26 76Z" fill="#e0a526"/><path d="M86 40 L56 54 V90 L86 76Z" fill="#c98a22"/></g>';
  function spots(o,u,v,list,col){var r='<g fill="'+col+'">';list.forEach(function(q){r+='<circle cx="'+(o[0]+q[0]*u[0]+q[1]*v[0]).toFixed(1)+'" cy="'+(o[1]+q[0]*u[1]+q[1]*v[1]).toFixed(1)+'" r="2.6"/>';});return r+'</g>';}
  var six=[[.25,.2],[.25,.5],[.25,.8],[.75,.2],[.75,.5],[.75,.8]];
  P.golddice=dice+spots([26,40],[30,-14],[30,14],six,'#5a3a10')+spots([26,40],[30,14],[0,36],[[.25,.25],[.5,.5],[.75,.75]],'#5a3a10')+spots([56,54],[30,-14],[0,36],[[.3,.3],[.7,.7]],'#5a3a10');
  P['lopsided-dice']='<path d="M26 40 L56 26 L86 40 L56 54Z" fill="#d9b070"/><path d="M26 40 L56 54 V90 L26 76Z" fill="#b98a52"/><path d="M86 40 L56 54 V90 L86 76Z" fill="#a67844"/><path d="M26 40 L40 34 L30 52Z" fill="#8a6a3a" opacity=".6"/>'+spots([26,40],[30,-14],[30,14],six,'#3b2a1d')+'';
  P.envelope='<rect x="10" y="26" width="80" height="54" rx="4" fill="#f2c230" stroke="#c98a22" stroke-width="3"/><path d="M10 28 L50 58 L90 28" fill="none" stroke="#c98a22" stroke-width="3"/><circle cx="50" cy="56" r="11" fill="#c8302e"/><path d="M50 49 l2.6 5 l5.4 .6 l-4 3.8 l1 5.4 l-5 -2.8 l-5 2.8 l1 -5.4 l-4 -3.8 l5.4 -.6Z" fill="#ffe27a"/>';
  P.hoopla='<path d="M50 92 V40" stroke="#a9763f" stroke-width="8" stroke-linecap="round"/><rect x="28" y="88" width="44" height="8" rx="3" fill="#8a5a34"/><ellipse cx="50" cy="30" rx="26" ry="10" fill="none" stroke="#e2574c" stroke-width="7"/><path d="M42 14 l-6 -8 M58 14 l6 -8" stroke="#e2574c" stroke-width="3" stroke-linecap="round" opacity=".6"/>';
})();

/* ======================= Worlds 5 to 7: scenes ======================= */
function flakes(n,seed,r){var s='<g fill="#fff" opacity=".85">',i;for(i=0;i<n;i++)s+='<circle cx="'+((i*131+seed*47)%800)+'" cy="'+((i*71+seed*29)%330)+'" r="'+((r||2)*(1+(i%3)*.3)).toFixed(1)+'"/>';return s+'</g>';}
function lampPost(x,y,h,lit,n){
  var s='<rect x="'+(x-3)+'" y="'+y+'" width="6" height="'+h+'" fill="#3b3f4a"/><rect x="'+(x-8)+'" y="'+(y+h-6)+'" width="16" height="6" rx="2" fill="#3b3f4a"/>',i,cx;
  for(i=0;i<n;i++){cx=x+(i-(n-1)/2)*16;
    s+='<path d="M'+x+' '+(y+10)+' Q'+((x+cx)/2)+' '+(y+4)+' '+cx+' '+(y+14)+'" fill="none" stroke="#3b3f4a" stroke-width="2"/>'
      +(lit?'<circle cx="'+cx+'" cy="'+(y+22)+'" r="17" fill="#ffd27a" opacity=".28"/>':'')
      +'<circle cx="'+cx+'" cy="'+(y+22)+'" r="8" fill="'+(lit?'#ffe27a':'#fff6dc')+'" stroke="#3b3f4a" stroke-width="2"/>';}
  return s;
}
function bigKite(x,y,s,c1,c2,rot,len){
  return '<g transform="rotate('+(rot||0)+' '+x+' '+y+')"><path d="M'+x+' '+(y-s)+' L'+(x+s*.7)+' '+y+' L'+x+' '+(y+s*1.3)+' L'+(x-s*.7)+' '+y+'Z" fill="'+c1+'"/><path d="M'+x+' '+(y-s)+' L'+(x+s*.7)+' '+y+' L'+x+' '+y+'Z M'+x+' '+(y+s*1.3)+' L'+(x-s*.7)+' '+y+' L'+x+' '+y+'Z" fill="'+c2+'"/><path d="M'+x+' '+(y+s*1.3)+' Q'+(x-12)+' '+(y+len*.5)+' '+(x+8)+' '+(y+len)+'" fill="none" stroke="#fff" stroke-width="1.4" opacity=".8"/></g>';
}
function hawthorn(x,y,sc){
  return '<g transform="translate('+x+' '+y+') scale('+sc+')"><path d="M0 0 Q-8 -30 -2 -60 Q-14 -76 -30 -84 M-2 -60 Q10 -80 26 -90 M-4 -44 Q-24 -50 -36 -44" fill="none" stroke="#5a4030" stroke-width="9" stroke-linecap="round"/><g fill="#5f8a3c"><circle cx="-32" cy="-90" r="20"/><circle cx="26" cy="-96" r="22"/><circle cx="-4" cy="-104" r="22"/><circle cx="-42" cy="-52" r="14"/></g><g fill="#e8e0c8"><circle cx="-26" cy="-96" r="3"/><circle cx="20" cy="-100" r="3"/><circle cx="2" cy="-110" r="3"/></g></g>';
}
function cliffScene(o,close){
  var dusk=o.sky==='dusk',night=o.sky==='night';
  var h=skyBox('mlcl',o,['#9fd6f5','#e8f5fc'],['#f2a45a','#ffe0a0'],['#12183a','#2b3a6e'],190)
    +(dusk?'<circle cx="560" cy="150" r="30" fill="#ffd27a" opacity=".9"/>':(night?'':'<circle cx="690" cy="46" r="22" fill="#fff8c8" opacity=".8"/>'))
    +'<g fill="#fff" opacity="'+(night?.12:.8)+'"><path d="M60 40 q30 -4 64 0 q-10 8 -64 0Z"/><path d="M250 74 q40 -5 86 0 q-14 8 -86 0Z"/><path d="M480 28 q26 -3 56 0 q-8 7 -56 0Z"/><path d="M620 96 q30 -4 66 0 q-12 8 -66 0Z"/></g>'
    +seaStrip(120,60,dusk?'#7a5a8a':(night?'#16224f':'#3f8fc9'))
    +'<path d="M0 176 Q200 150 400 170 T800 160 V340 H0Z" fill="'+(dusk?'#8f8f3c':(night?'#2d4a3a':'#6fae4a'))+'"/>'
    +'<path d="M0 262 Q200 244 400 258 T800 250 V300 Q600 292 400 304 T0 300Z" fill="'+(dusk?'#d8b87a':'#e0cd9a')+'"/>'
    +'<rect y="300" width="800" height="40" fill="'+(dusk?'#7d8a36':'#5d9b3d')+'"/>'
    +'<g stroke="#8a5a34" stroke-width="4" stroke-linecap="round"><path d="M0 214 H800"/><path d="M0 230 H800"/></g><g fill="#6b4426"><rect x="40" y="206" width="8" height="40"/><rect x="170" y="206" width="8" height="40"/><rect x="300" y="206" width="8" height="40"/><rect x="430" y="206" width="8" height="40"/><rect x="560" y="206" width="8" height="40"/><rect x="690" y="206" width="8" height="40"/></g>'
    +'<g fill="#5a8a30"><ellipse cx="230" cy="246" rx="30" ry="14"/><ellipse cx="520" cy="244" rx="26" ry="12"/></g><g fill="#f2c230"><circle cx="218" cy="238" r="3"/><circle cx="232" cy="234" r="3"/><circle cx="244" cy="240" r="3"/><circle cx="510" cy="236" r="3"/><circle cx="526" cy="234" r="3"/><circle cx="534" cy="240" r="3"/></g>'
    /* Gale's hut, a squared map pinned by the door, the anemometer mast */
    +'<g><rect x="14" y="126" width="100" height="84" fill="#f6f3ea" stroke="#b8b2a2" stroke-width="3"/><path d="M6 128 L64 96 L122 128Z" fill="#6b7480"/><rect x="26" y="152" width="30" height="58" fill="#6b4426"/><circle cx="50" cy="184" r="2.5" fill="#e0a526"/><rect x="66" y="140" width="38" height="30" fill="#fff" stroke="#8a5a34" stroke-width="2.5"/><g stroke="#2f80c9" stroke-width="1"><path d="M66 150 H104 M66 160 H104 M78 140 V170 M91 140 V170"/></g><circle cx="76" cy="150" r="3" fill="#e2574c"/>'
    +'<path d="M64 96 V70" stroke="#3b3f4a" stroke-width="3"/><path d="M64 74 L86 80 L64 88Z" fill="#d94b3d"/></g>'
    +'<g><rect x="132" y="104" width="5" height="106" fill="#6b7480"/><g stroke="#6b7480" stroke-width="3"><path d="M134 108 L112 100 M134 108 L156 100 M134 108 L134 126"/></g><circle cx="110" cy="100" r="7" fill="#d94b3d"/><circle cx="158" cy="100" r="7" fill="#e8e0d0"/><circle cx="134" cy="128" r="7" fill="#3f87c9"/></g>'
    +(dusk?'<g fill="#5a3a1a" opacity=".22"><ellipse cx="130" cy="296" rx="120" ry="8"/><ellipse cx="640" cy="290" rx="130" ry="9"/></g>':'')
    +(night?'':'<g fill="#7a9a3a" opacity=".9"><path d="M300 120 l6 -3 l-2 7Z"/><path d="M420 90 l6 -3 l-2 7Z"/><path d="M560 112 l6 -3 l-2 7Z"/></g>');
  if(close)h+=hawthorn(610,262,1.5)
    +'<g><path d="M640 78 Q660 106 646 140 Q632 152 622 130 Q612 100 640 78Z" fill="#fff" stroke="#d9d9d9" stroke-width="2"/><path d="M628 98 Q630 86 640 84" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/><path d="M634 146 Q626 196 618 282" fill="none" stroke="#fff" stroke-width="1.8"/></g>';
  else h+=hawthorn(720,262,1.2);
  return h+(o.inner||'');
}
ART.scenes.cliffpath=function(o){return cliffScene(o,false);};
ART.scenes.cliffballoon=function(o){return cliffScene(o,true);};

ART.scenes.clocktower=function(o){
  var dusk=o.sky==='dusk',night=o.sky==='night',i,a;
  var h=skyBox('mlct',o,['#9fd6f5','#e8f5fc'],['#f2a45a','#ffe0a0'],['#12183a','#2b3a6e'],160)
    +(dusk?'<circle cx="300" cy="140" r="26" fill="#ffd27a" opacity=".9"/>':'')
    +seaStrip(104,70,dusk?'#7a5a8a':(night?'#16224f':'#3f8fc9'))
    +'<path d="M300 116 Q340 84 390 100 Q420 106 440 118Z" fill="'+(dusk?'#6a6a4a':'#6f9a52')+'"/><rect x="330" y="104" width="6" height="12" fill="#f6f3ea"/>'
    +'<rect y="164" width="800" height="102" fill="#d3c4a4"/><rect y="158" width="800" height="9" fill="#b0a07e"/>'
    +'<rect y="266" width="800" height="74" fill="#c4b390"/><g stroke="#a8977a" stroke-width="2"><path d="M0 292 H800 M0 318 H800 M80 266 v26 M240 266 v26 M400 266 v26 M560 266 v26 M720 266 v26 M160 292 v26 M320 292 v26 M480 292 v26 M640 292 v26"/></g>'
    +'<g><path d="M630 266 L638 30 H742 L750 266Z" fill="#bdb6a6" stroke="#8f8878" stroke-width="3"/><g stroke="#a39c8c" stroke-width="2"><path d="M634 150 H746 M634 210 H746"/></g>'
    +'<path d="M626 30 L690 -6 L754 30Z" fill="#6b4a3a"/><circle cx="690" cy="68" r="34" fill="#fff" stroke="#6b4426" stroke-width="5"/>';
  for(i=0;i<12;i++){a=i*Math.PI/6;h+='<path d="M'+(690+27*Math.sin(a)).toFixed(1)+' '+(68-27*Math.cos(a)).toFixed(1)+' L'+(690+31*Math.sin(a)).toFixed(1)+' '+(68-31*Math.cos(a)).toFixed(1)+'" stroke="#3b2a1d" stroke-width="'+(i%3?1.5:3)+'"/>';}
  h+='<path d="M690 68 L690 48" stroke="#3b2a1d" stroke-width="3.4" stroke-linecap="round" transform="rotate(47.5 690 68)"/><path d="M690 68 V40" stroke="#3b2a1d" stroke-width="2.2" stroke-linecap="round" transform="rotate(210 690 68)"/><circle cx="690" cy="68" r="3" fill="#3b2a1d"/>'
    +'<rect x="640" y="124" width="100" height="8" fill="#6b4426"/><g stroke="#6b4426" stroke-width="3"><path d="M644 132 V108 M668 132 V108 M692 132 V108 M716 132 V108 M738 132 V108"/><path d="M642 112 H742"/></g>'
    +'<g><rect x="662" y="112" width="30" height="7" rx="2" fill="#c9962a"/><rect x="690" y="110" width="14" height="10" rx="2" fill="#a67b1c"/><path d="M670 119 L664 130 M686 119 L692 130" stroke="#6b4426" stroke-width="2"/></g>'
    +'<rect x="676" y="212" width="28" height="54" rx="14" fill="#5a3a22"/></g>'
    +'<g><path d="M44 130 V266 M130 130 V266" stroke="#6b4426" stroke-width="6"/><rect x="24" y="130" width="126" height="96" rx="4" fill="#fff6dc" stroke="#8a5a34" stroke-width="5"/><g stroke="#9fb6c9" stroke-width="1.4"><path d="M24 154 H150 M24 178 H150 M24 202 H150 M54 130 V226 M84 130 V226 M114 130 V226"/></g><path d="M58 220 V150 M58 220 H138" stroke="#3b2a1d" stroke-width="2.4"/><circle cx="114" cy="178" r="5" fill="#e2574c"/></g>'
    +'<g><rect x="190" y="44" width="110" height="86" rx="4" fill="#2f5d4a" stroke="#8a5a34" stroke-width="5"/><g fill="#f3f1e6" font-family="Quicksand,sans-serif" font-weight="700" font-size="12"><text x="200" y="66">Ferry</text><text x="200" y="84">13:20  13:50</text><text x="200" y="102">14:10  14:40</text><text x="200" y="120">15:00  15:30</text></g></g>'
    +'<g><rect x="520" y="176" width="84" height="64" fill="#a9763f"/>'+awning(512,156,100,'#e2574c','#fff6dc',5)+'<rect x="530" y="196" width="64" height="38" fill="#fff6dc" stroke="#8a5a34" stroke-width="2"/><g stroke="#cbbba0" stroke-width="1"><path d="M530 206 H594 M530 216 H594 M530 226 H594 M546 196 V234 M562 196 V234 M578 196 V234"/></g><path d="M534 230 L590 200" stroke="#e2574c" stroke-width="2.6"/></g>'
    +(dusk?'<rect width="800" height="340" fill="#ff9a3a" opacity=".1"/>':'')
    +'<g fill="#fff" opacity=".75"><path d="M60 30 q30 -4 64 0 q-10 8 -64 0Z"/><path d="M420 56 q30 -4 60 0 q-10 7 -60 0Z"/></g>';
  return h+(o.inner||'');
};

ART.scenes.bakery=function(o){
  var snowy=(o.world==='recipe'),dusk=o.sky==='dusk';
  var h='<rect width="800" height="340" fill="#f0d9b0"/><g stroke="#e3c898" stroke-width="2"><path d="M0 60 H800 M0 120 H800 M0 180 H800"/></g>'
    +'<rect width="800" height="40" fill="#a9763f"/><rect y="36" width="800" height="6" fill="#8a5a34"/>'
    +'<clipPath id="mlbkw"><rect x="26" y="52" width="170" height="150"/></clipPath><g clip-path="url(#mlbkw)"><rect x="26" y="52" width="170" height="150" fill="'+(snowy?(dusk?'#3a4a82':'#cfd8e2'):(dusk?'#f09a6a':'#bfe0f5'))+'"/>'
    +(snowy?'<rect x="26" y="160" width="170" height="42" fill="'+(dusk?'#b8c4e8':'#fff')+'"/><path d="M40 160 L70 130 L100 160Z M120 160 L150 122 L180 160Z" fill="'+(dusk?'#6a74a8':'#eef2f6')+'"/>'+flakes(14,3,2)
      :'<rect x="26" y="160" width="170" height="42" fill="#7fb35a"/><path d="M40 160 L70 130 L100 160Z M120 160 L150 122 L180 160Z" fill="'+(dusk?'#a8566a':'#c98a6a')+'"/><g fill="#fff"><circle cx="60" cy="184" r="2.5"/><circle cx="110" cy="190" r="2.5"/><circle cx="160" cy="182" r="2.5"/></g>'+(dusk?'<circle cx="150" cy="112" r="16" fill="#ffd27a"/>':''))
    +'</g><rect x="26" y="52" width="170" height="150" fill="none" stroke="#6b4426" stroke-width="7"/><path d="M111 52 V202 M26 127 H196" stroke="#6b4426" stroke-width="4"/><rect x="22" y="200" width="178" height="9" fill="#8a5a34"/>'
    +'<g fill="#f6e0c0" stroke="#c9a46a" stroke-width="1.5"><circle cx="52" cy="192" r="8"/><circle cx="72" cy="192" r="8"/><circle cx="92" cy="192" r="8"/></g>'
    +'<rect x="44" y="10" width="134" height="22" rx="4" fill="#fff6dc" stroke="#6b4426" stroke-width="3"/><text x="111" y="26" font-size="13" text-anchor="middle" fill="#8f2a22" font-family="Quicksand,sans-serif" font-weight="700">Crumb’s Bakery</text>'
    +'<g><rect x="232" y="108" width="150" height="6" fill="#8a5a34"/><rect x="232" y="62" width="150" height="6" fill="#8a5a34"/><g stroke="#7aa6b0" stroke-width="2"><rect x="238" y="82" width="26" height="26" rx="5" fill="#fff"/><rect x="272" y="84" width="26" height="24" rx="5" fill="#f6efe0"/><rect x="306" y="80" width="30" height="28" rx="6" fill="#f2b134"/><rect x="344" y="84" width="26" height="24" rx="5" fill="#fff6dc"/><rect x="240" y="38" width="30" height="24" rx="5" fill="#e8c27a"/><rect x="282" y="36" width="26" height="26" rx="5" fill="#fff"/><rect x="320" y="40" width="30" height="22" rx="5" fill="#f2b134"/></g></g>'
    +'<g><rect x="520" y="70" width="170" height="146" rx="6" fill="#a8523a" stroke="#6b3a2a" stroke-width="4"/><g stroke="#8a4230" stroke-width="2"><path d="M520 100 H690 M520 130 H690 M520 160 H690 M520 190 H690 M560 70 V100 M620 100 V130 M580 130 V160 M650 160 V190"/></g>'
    +'<path d="M562 216 V150 Q562 110 605 110 Q648 110 648 150 V216Z" fill="#3b1a10" stroke="#6b3a2a" stroke-width="5"/><path d="M570 216 V152 Q570 118 605 118 Q640 118 640 152 V216Z" fill="#ff9a2a"/><path d="M580 216 V160 Q580 128 605 128 Q630 128 630 160 V216Z" fill="#ffd27a"/><rect x="600" y="52" width="10" height="20" fill="#6b3a2a"/></g>'
    +'<g><rect x="706" y="76" width="78" height="84" rx="4" fill="#2f5d4a" stroke="#8a5a34" stroke-width="5"/><g stroke="#f3f1e6" stroke-width="2.4" stroke-linecap="round"><path d="M716 96 h46 M716 112 h56 M716 128 h36 M716 144 h50"/></g></g>'
    +'<g><rect x="214" y="150" width="96" height="60" rx="6" fill="#c9962a" stroke="#a67b1c" stroke-width="3"/><rect x="204" y="162" width="14" height="26" rx="3" fill="#a67b1c"/><text x="211" y="178" font-size="8" text-anchor="middle" fill="#fff6dc" font-family="Quicksand,sans-serif" font-weight="700">IN</text><rect x="246" y="144" width="26" height="8" rx="2" fill="#6b4a1a"/><path d="M304 196 L330 214 H298Z" fill="#a67b1c"/><text x="318" y="208" font-size="8" fill="#fff6dc" font-family="Quicksand,sans-serif" font-weight="700">OUT</text><g fill="#fff6dc"><circle cx="234" cy="180" r="6"/><circle cx="262" cy="184" r="9"/></g></g>'
    +'<rect x="330" y="206" width="190" height="10" rx="3" fill="#8a5a34"/><rect x="336" y="216" width="178" height="52" fill="#a9763f"/><g fill="#fff6e0" stroke="#d9b070" stroke-width="1.5"><circle cx="354" cy="198" r="8"/><circle cx="372" cy="198" r="8"/><circle cx="390" cy="198" r="8"/><circle cx="408" cy="198" r="8"/><circle cx="426" cy="198" r="8"/></g>'
    +'<g><path d="M470 206 V176 M450 176 H494" stroke="#c9962a" stroke-width="4"/><path d="M452 176 L446 192 H458Z M492 176 L486 192 H498Z" fill="#c9962a"/><circle cx="470" cy="172" r="4" fill="#a67b1c"/></g>'
    +floorPlanks(268,'#9a6b43','#85592f')
    +'<rect width="800" height="340" fill="#ffb347" opacity="'+(dusk?'.1':'.07')+'"/>';
  return h+(o.inner||'');
};

ART.scenes.pier=function(o){
  var dusk=o.sky==='dusk',i,h=skyBox('mlpr',o,['#e6ecf2','#fbfcfe'],['#2b3a7a','#e98aa6'],['#12183a','#2b3a6e'],200)
    +'<rect y="120" width="800" height="90" fill="'+(dusk?'#34487a':'#b8c8d8')+'"/><g stroke="#fff" stroke-width="2" opacity=".3" fill="none"><path d="M120 150 q15 -6 30 0 t30 0"/><path d="M560 168 q15 -6 30 0 t30 0"/></g>'
    +'<rect y="196" width="800" height="12" fill="'+(dusk?'#8a8fc0':'#fff')+'"/><path d="M0 178 H800" stroke="#6b4426" stroke-width="4"/><g fill="#6b4426"><rect x="60" y="170" width="6" height="30"/><rect x="180" y="170" width="6" height="30"/><rect x="300" y="170" width="6" height="30"/><rect x="420" y="170" width="6" height="30"/><rect x="540" y="170" width="6" height="30"/><rect x="660" y="170" width="6" height="30"/></g>'
    +'<rect y="206" width="800" height="134" fill="'+(dusk?'#a7b2e0':'#f4f8fb')+'"/><g stroke="'+(dusk?'#8590c4':'#cfd8e2')+'" stroke-width="2"><path d="M0 236 H800 M0 270 H800 M0 306 H800 M110 206 v30 M300 206 v30 M490 206 v30 M680 206 v30 M200 236 v34 M390 236 v34 M580 236 v34 M770 236 v34"/></g>'
    +'<g><rect x="37" y="86" width="6" height="120" fill="#3b3f4a"/><path d="M40 62 l4 9 l10 1 l-8 6 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -6 l10 -1Z" fill="#f2c230" stroke="#c98a22" stroke-width="2"/>'+(dusk?'<circle cx="40" cy="76" r="22" fill="#ffd27a" opacity=".3"/>':'')+'</g>';
  var xs=[150,242,334,426,518,610],fades=[1,1,1,.7,.45,.25];
  for(i=0;i<6;i++)h+='<g opacity="'+fades[i]+'">'+lampPost(xs[i],86,120,dusk,3)+'</g>';
  h+='<g fill="#fff6dc" stroke="#8a5a34" stroke-width="1.5"><rect x="158" y="150" width="22" height="30" transform="rotate(-4 168 165)"/></g><path d="M162 158 h14 M162 164 h14 M162 170 h10" stroke="#8f2a22" stroke-width="1.5"/>'
    +'<g fill="#8a98b0" opacity=".7" stroke="#8a98b0" stroke-width="3" stroke-linecap="round">';
  for(i=0;i<7;i++){var fx=210+i*58,fy=300+(i%2?-18:6);h+='<path d="M'+fx+' '+fy+' l-5 -9 M'+fx+' '+fy+' l0 -11 M'+fx+' '+fy+' l5 -9"/><circle cx="'+fx+'" cy="'+(fy+2)+'" r="3.5" stroke="none"/>';}
  h+='</g><g><rect x="690" y="116" width="100" height="90" fill="#fff6dc"/>';
  for(i=0;i<5;i++)h+='<path d="M'+(690+i*20)+' 116 h20 v90 h-20Z" fill="'+(i%2?'#fff6dc':'#e2574c')+'"/>';
  h+='<path d="M682 120 L740 80 L798 120Z" fill="#e2574c"/><path d="M682 120 q14 8 29 0 t29 0 t29 0 t29 0" fill="#fff6dc"/><rect x="694" y="214" width="96" height="9" rx="3" fill="#8a5a34"/><path d="M702 223 v36 M782 223 v36" stroke="#6b4426" stroke-width="5"/></g>'
    +(dusk?'<rect width="800" height="340" fill="#2a2f6a" opacity=".08"/>':'')+flakes(26,5,2.2);
  return h+(o.inner||'');
};

ART.scenes.kitefield=function(o){
  var dusk=o.sky==='dusk';
  var h=skyBox('mlkf',o,['#7fc8f0','#d9f0fb'],['#f2b45a','#fbe3a8'],['#12183a','#2b3a6e'],220)
    +(dusk?'<circle cx="420" cy="196" r="30" fill="#fff3b0" opacity=".9"/>':'<g fill="#fff" opacity=".9"><path d="M80 36 q24 -4 52 0 q-8 7 -52 0Z"/><path d="M360 60 q22 -3 48 0 q-8 6 -48 0Z"/><path d="M620 28 q24 -4 54 0 q-9 7 -54 0Z"/></g>')
    +'<rect y="150" width="74" height="70" fill="'+(dusk?'#8a7a9a':'#3f8fc9')+'"/><path d="M0 148 q14 -6 28 0 q14 6 28 0 q10 -3 18 0 V160 H0Z" fill="#fff" opacity=".35"/><rect x="40" y="122" width="14" height="26" fill="#f6efe0"/><rect x="38" y="116" width="18" height="8" fill="#d94b3d"/>'
    +'<path d="M0 218 Q200 168 420 186 T800 190 V340 H0Z" fill="'+(dusk?'#b0a040':'#a8b84a')+'"/><path d="M0 262 Q300 236 520 252 T800 246 V340 H0Z" fill="'+(dusk?'#9a9034':'#8fa83e')+'"/><path d="M0 306 Q300 290 800 300 V340 H0Z" fill="'+(dusk?'#847c2c':'#789a34')+'"/>'
    +'<g stroke="#6b4426" stroke-width="4"><path d="M90 212 Q400 186 800 196"/><path d="M90 226 Q400 200 800 210"/></g><g fill="#6b4426"><rect x="120" y="200" width="5" height="34"/><rect x="260" y="192" width="5" height="34"/><rect x="400" y="190" width="5" height="34"/><rect x="540" y="190" width="5" height="34"/></g>'
    +'<g><circle cx="150" cy="300" r="3" fill="#e2574c"/><circle cx="230" cy="318" r="3" fill="#fff"/><circle cx="470" cy="312" r="3" fill="#f2c230"/><circle cx="560" cy="298" r="3" fill="#b97ac9"/><circle cx="660" cy="320" r="3" fill="#fff"/><circle cx="330" cy="302" r="3" fill="#f2c230"/></g>'
    +bigKite(180,34,14,'#e2574c','#f2c230',12,100)+bigKite(300,54,12,'#3f87c9','#fff6dc',-10,110)+bigKite(520,30,16,'#5fa84f','#fff6dc',8,110)+bigKite(640,70,13,'#f29a4a','#fff6dc',-6,110)
    +'<g><path d="M236 20 q24 -8 40 6 l12 -6 v22 l-12 -6 q-16 14 -40 6 q-10 -10 0 -22Z" fill="#f2c230"/><circle cx="246" cy="26" r="2" fill="#3b2a1d"/><path d="M238 32 q-10 70 -20 100" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7"/></g>'
    +'<g><rect x="402" y="40" width="26" height="22" fill="#e2574c" stroke="#fff" stroke-width="2"/><path d="M402 40 l13 -9 l13 9" fill="none" stroke="#fff" stroke-width="2"/><path d="M415 62 Q400 120 380 150" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7"/></g>'
    +'<g><path d="M70 90 q18 -16 36 0 q-18 14 -36 0Z" fill="#7b4bb3"/><path d="M106 90 q10 6 20 -2 q10 6 20 -2 q10 6 20 -2" fill="none" stroke="#e2574c" stroke-width="3"/><path d="M80 98 Q60 140 70 170" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7"/></g>'
    +'<g><path d="M742 200 V124" stroke="#6b4426" stroke-width="4"/><path d="M742 128 L710 136 L742 144Z" fill="#f2c230"/><path d="M742 150 L714 156 L742 164Z" fill="#e2574c"/></g>'
    +'<g><rect x="6" y="176" width="86" height="44" fill="#fff"/><path d="M0 178 L49 140 L98 178Z" fill="#f6f3ea" stroke="#cfc8b8" stroke-width="2"/><path d="M49 140 V118 M49 120 L67 126 L49 132Z" stroke="#6b4426" fill="#3f87c9"/><rect x="38" y="192" width="24" height="28" fill="#cfc8b8"/></g>'
    +'<g><path d="M706 220 L742 170 L778 220Z" fill="#e2574c"/><path d="M724 220 L742 170 L760 220Z" fill="#fff6dc"/></g>'
    +'<g><path d="M104 316 L112 262 M152 316 L144 262 M128 316 V266" stroke="#6b4426" stroke-width="4"/><rect x="98" y="236" width="60" height="44" fill="#fff6dc" stroke="#8a5a34" stroke-width="3"/><g stroke="#9fb6c9" stroke-width="1"><path d="M98 247 H158 M98 258 H158 M98 269 H158 M113 236 V280 M128 236 V280 M143 236 V280"/></g></g>'
    +'<g><rect x="684" y="150" width="8" height="100" fill="#f6f3ea" stroke="#cfc8b8" stroke-width="1.5"/><circle cx="688" cy="144" r="14" fill="#c9962a" stroke="#a67b1c" stroke-width="2"/><circle cx="688" cy="144" r="10" fill="#fff6dc"/><path d="M688 130 L691 144 L688 158 L685 144Z" fill="#8a97a3"/><path d="M688 130 L691 144 H685Z" fill="#e2574c"/><path d="M674 144 H702" stroke="#6b4a1a" stroke-width="1.4"/><text x="688" y="124" font-size="10" text-anchor="middle" fill="#3b2a1d" font-family="Quicksand,sans-serif" font-weight="700">N</text></g>'
    +(dusk?'<g fill="#5a3a1a" opacity=".2"><ellipse cx="200" cy="300" rx="150" ry="7"/><ellipse cx="620" cy="292" rx="140" ry="7"/></g>':'');
  return h+(o.inner||'');
};

ART.scenes.kiteshed=function(o){
  var dusk=o.sky==='dusk',h='<rect width="800" height="340" fill="#cfa974"/><g stroke="#b8905a" stroke-width="2"><path d="M60 0 V266 M150 0 V266 M240 0 V266 M330 0 V266 M420 0 V266 M510 0 V266 M600 0 V266 M690 0 V266 M780 0 V266"/></g>'
    +'<path d="M0 0 H800 V38 H0Z" fill="#8a5a34"/><g stroke="#6b4426" stroke-width="5"><path d="M0 4 L400 38 L800 4"/><path d="M200 0 V30 M600 0 V30"/></g>'
    +'<clipPath id="mlksw"><rect x="580" y="60" width="130" height="100" rx="4"/></clipPath><g clip-path="url(#mlksw)"><rect x="580" y="60" width="130" height="100" fill="'+(dusk?'#f6c870':'#8fd0f5')+'"/>'+(dusk?'<circle cx="640" cy="130" r="18" fill="#fff3b0"/>':'<g fill="#fff"><ellipse cx="620" cy="90" rx="20" ry="7"/><ellipse cx="672" cy="110" rx="16" ry="6"/></g>')+'<path d="M690 70 L700 84 L690 100 L680 84Z" fill="#e2574c"/></g><rect x="580" y="60" width="130" height="100" rx="4" fill="none" stroke="#6b4426" stroke-width="6"/><path d="M645 60 V160 M580 110 H710" stroke="#6b4426" stroke-width="4"/>'
    +'<g stroke="#8a5a34" stroke-width="1.5"><path d="M130 30 V56 M270 30 V70 M440 36 V52 M520 36 V66"/></g>'
    +'<path d="M130 56 L156 82 L130 114 L104 82Z" fill="#e2574c"/><path d="M130 56 L156 82 H130Z M130 114 L104 82 H130Z" fill="#f2c230"/>'
    +'<path d="M270 70 L296 94 L270 124 L244 94Z" fill="#3f87c9"/><path d="M270 70 L296 94 H270Z M270 124 L244 94 H270Z" fill="#fff6dc"/><rect x="261" y="124" width="20" height="10" rx="2" fill="#fff6dc" stroke="#8a5a34"/><text x="271" y="132" font-size="6" text-anchor="middle" fill="#3b2a1d" font-family="Quicksand,sans-serif" font-weight="700">Gerald</text>'
    +'<path d="M440 52 L462 74 L440 100 L418 74Z" fill="#5fa84f"/><path d="M520 66 L542 88 L520 114 L498 88Z" fill="#7b4bb3"/>'
    +'<g stroke="#8a5a34" stroke-width="4" stroke-linecap="round"><path d="M20 70 V200 M50 70 V200 M80 70 V200"/></g><rect x="14" y="196" width="72" height="8" fill="#6b4426"/>'
    +'<g><path d="M320 54 V66 M356 54 V66 M392 54 V66" stroke="#6b4426" stroke-width="3"/><g fill="#fff6dc" stroke="#b8a888" stroke-width="2"><rect x="310" y="66" width="20" height="26" rx="4"/><rect x="346" y="66" width="20" height="26" rx="4"/><rect x="382" y="66" width="20" height="26" rx="4"/></g></g>'
    +'<g><rect x="168" y="120" width="46" height="110" rx="6" fill="#d9eef8" stroke="#8a5a34" stroke-width="5"/><path d="M178 132 L196 126" stroke="#fff" stroke-width="4" opacity=".8"/><path d="M190 230 L180 266 M194 230 L206 266" stroke="#6b4426" stroke-width="4"/></g>'
    +'<g><rect x="230" y="130" width="40" height="100" rx="6" fill="#d9eef8" stroke="#8a5a34" stroke-width="5"/><path d="M250 230 V266" stroke="#6b4426" stroke-width="4"/></g>'
    +floorPlanks(266,'#9a6b43','#85592f')
    +'<g><rect x="30" y="226" width="130" height="12" rx="3" fill="#8a5a34"/><path d="M42 238 V266 M148 238 V266" stroke="#6b4426" stroke-width="6"/><rect x="44" y="214" width="46" height="12" fill="#e2574c"/><rect x="62" y="206" width="46" height="9" fill="#f2c230"/><rect x="104" y="216" width="38" height="10" fill="#fff6dc" stroke="#9fb6c9"/></g>'
    +'<g><rect x="396" y="218" width="130" height="14" rx="3" fill="#8a5a34"/><path d="M408 232 V266 M514 232 V266" stroke="#6b4426" stroke-width="6"/><rect x="402" y="206" width="118" height="14" rx="3" fill="#fffbe8" stroke="#e8d99a" stroke-width="2"/><rect x="402" y="196" width="118" height="12" fill="#fff" opacity=".5"/></g>'
    +'<g><path d="M552 266 V196" stroke="#6b7480" stroke-width="5"/><path d="M552 196 Q560 170 592 172" fill="none" stroke="#6b7480" stroke-width="5"/><path d="M584 160 L612 168 L604 190 L578 182Z" fill="#c9962a"/><path d="M606 190 L640 252 H586Z" fill="#fff3b0" opacity=".35"/></g>'
    +'<g fill="#f6f1e0" stroke="#cbbba0" stroke-width="2"><rect x="690" y="226" width="14" height="40" rx="6"/><rect x="708" y="230" width="14" height="36" rx="6"/><rect x="726" y="224" width="14" height="42" rx="6"/></g>'
    +(dusk?'<rect width="800" height="340" fill="#ffb347" opacity=".1"/>':'');
  return h+(o.inner||'');
};

/* ---------- Worlds 5 to 7: gadgets and props (100 x 100) ---------- */
(function(){
  var P=ART.props,i,h,T='font-family="Quicksand,sans-serif" font-weight="700"';
  function grid(x,y,w,hh,n,col){var s='<g stroke="'+col+'" stroke-width="1">',k;for(k=1;k<n;k++)s+='<path d="M'+(x+w*k/n)+' '+y+' V'+(y+hh)+' M'+x+' '+(y+hh*k/n)+' H'+(x+w)+'"/>';return s+'</g>';}
  /* World 5 */
  P['grid-map']='<rect x="10" y="10" width="80" height="80" rx="3" fill="#fff6dc" stroke="#8a5a34" stroke-width="3"/>'+grid(18,16,66,66,6,'#9fb6c9')+'<path d="M18 16 V82 H84" stroke="#3b2a1d" stroke-width="2.4" fill="none"/><text x="12" y="94" font-size="10" fill="#3b2a1d" '+T+'>0</text><path d="M62 82 V38 M18 38 H62" stroke="#e2574c" stroke-width="1.6" stroke-dasharray="3 2"/><circle cx="62" cy="38" r="5" fill="#e2574c" stroke="#8f2a22" stroke-width="1.5"/>';
  P['four-way-map']='<rect x="8" y="10" width="84" height="80" rx="3" fill="#fff6dc" stroke="#8a5a34" stroke-width="3"/><rect x="10" y="12" width="40" height="38" fill="#cfe9ff"/><rect x="50" y="12" width="40" height="38" fill="#ffe4b8"/><rect x="10" y="50" width="40" height="38" fill="#d6f0c8"/><rect x="50" y="50" width="40" height="38" fill="#f3d0e6"/>'+grid(10,12,80,76,8,'#ffffff')+'<path d="M50 90 V14 M50 12 L45 22 M50 12 L55 22 M10 50 H90 M90 50 L80 45 M90 50 L80 55" stroke="#3b2a1d" stroke-width="2" fill="none"/><rect x="45" y="40" width="10" height="16" fill="#bdb6a6" stroke="#6b4426" stroke-width="1"/><circle cx="50" cy="44" r="3" fill="#fff" stroke="#3b2a1d" stroke-width=".8"/><path d="M44 40 L50 34 L56 40Z" fill="#6b4a3a"/>';
  P['ferry-timetable']='<rect x="8" y="14" width="84" height="58" rx="5" fill="#2f5d4a" stroke="#8a5a34" stroke-width="4"/><g fill="#f3f1e6" font-size="11" '+T+'><text x="16" y="34">13:20  13:50</text><text x="16" y="52">14:10  14:40</text></g><path d="M14 80 H86 L80 92 H20Z" fill="#3f87c9"/><rect x="40" y="70" width="22" height="10" fill="#fff6dc"/><rect x="48" y="62" width="6" height="8" fill="#e2574c"/>';
  P['plotting-board']='<rect x="8" y="10" width="84" height="80" rx="4" fill="#fff6dc" stroke="#8a5a34" stroke-width="3"/>'+grid(16,18,68,60,6,'#c9d6df')+'<path d="M16 18 V78 H84" stroke="#3b2a1d" stroke-width="2" fill="none"/><path d="M22 68 L32 54 L42 40 L52 26 L62 40 L72 54 L82 66" fill="none" stroke="#3f87c9" stroke-width="2.4"/><g fill="#e2574c"><circle cx="22" cy="68" r="3.4"/><circle cx="32" cy="54" r="3.4"/><circle cx="42" cy="40" r="3.4"/><circle cx="52" cy="26" r="3.4"/><circle cx="62" cy="40" r="3.4"/><circle cx="72" cy="54" r="3.4"/><circle cx="82" cy="66" r="3.4"/></g>';
  P['converter-card']='<rect x="10" y="8" width="80" height="84" rx="5" fill="#fff6dc" stroke="#8a5a34" stroke-width="3"/>'+grid(24,16,58,58,5,'#c9d6df')+'<path d="M24 16 V74 H82" stroke="#3b2a1d" stroke-width="2" fill="none"/><path d="M24 74 L82 16" stroke="#e2574c" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="84" r="6" fill="#c9962a" stroke="#a67b1c" stroke-width="1.5"/><path d="M43 85 l3 -4 l3 4Z" fill="#fff6dc"/><path d="M12 40 q6 -6 12 0 q-3 7 -6 8 q-3 -1 -6 -8Z" fill="#f4b9c8" stroke="#d98aa0"/>';
  P['journey-log']='<rect x="14" y="8" width="72" height="86" rx="6" fill="#7b4bb3"/><rect x="20" y="12" width="64" height="78" rx="4" fill="#fff6dc"/><g fill="#9467cc"><circle cx="16" cy="24" r="3"/><circle cx="16" cy="48" r="3"/><circle cx="16" cy="72" r="3"/></g><path d="M28 80 V22 M28 80 H78" stroke="#3b2a1d" stroke-width="1.8" fill="none"/><path d="M28 78 L40 56 H52 L64 26 H78" fill="none" stroke="#e2574c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  P['weather-balloon']='<path d="M50 4 Q86 6 84 36 Q82 56 50 64 Q18 56 16 36 Q14 6 50 4Z" fill="#fbfbf6" stroke="#d6dde3" stroke-width="2"/><path d="M34 12 Q24 22 26 38" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M50 64 L44 74 M50 64 L56 74" stroke="#8a8f96" stroke-width="1.5"/><rect x="40" y="74" width="20" height="12" rx="2" fill="#f28a2e" stroke="#c96a1b" stroke-width="1.5"/><path d="M50 86 Q40 90 52 93 Q62 96 50 99" fill="none" stroke="#8a6a4a" stroke-width="2"/>';
  P['sky-box']='<rect x="12" y="40" width="76" height="46" rx="6" fill="#f28a2e" stroke="#c96a1b" stroke-width="3"/><path d="M70 40 V16" stroke="#6b7480" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="14" r="3" fill="#e2574c"/><rect x="22" y="48" width="38" height="24" rx="3" fill="#2f5d4a"/><text x="41" y="65" font-size="13" text-anchor="middle" fill="#8ff0a0" '+T+'>5, 2</text><circle cx="72" cy="62" r="4" fill="#fff6dc"/>';
  P.anemometer='<path d="M50 94 V44" stroke="#6b7480" stroke-width="5" stroke-linecap="round"/><path d="M50 40 L22 28 M50 40 L78 28 M50 40 L50 62" stroke="#6b7480" stroke-width="4" stroke-linecap="round"/><g fill="#e2574c" stroke="#b83a30" stroke-width="2"><path d="M12 28 a10 10 0 0 1 20 0Z"/><path d="M68 28 a10 10 0 0 1 20 0Z"/><path d="M40 62 a10 10 0 0 1 20 0Z"/></g><circle cx="50" cy="40" r="5" fill="#cfd5db"/>';
  P['walkie-talkie']='<path d="M70 8 V30" stroke="#3b3f4a" stroke-width="4" stroke-linecap="round"/><rect x="26" y="26" width="52" height="68" rx="9" fill="#f2c230" stroke="#c98a22" stroke-width="3"/><rect x="34" y="34" width="36" height="16" rx="3" fill="#2f5d4a"/><g fill="#3b3f4a"><circle cx="40" cy="64" r="4"/><circle cx="52" cy="64" r="4"/><circle cx="64" cy="64" r="4"/></g><path d="M36 76 H68 M36 84 H68" stroke="#c98a22" stroke-width="2.4"/>';
  P.telescope='<path d="M50 56 L28 94 M50 56 L72 94 M50 56 V94" stroke="#6b4426" stroke-width="4" stroke-linecap="round"/><g transform="rotate(-24 50 48)"><rect x="12" y="38" width="62" height="16" rx="3" fill="#c9962a" stroke="#a67b1c" stroke-width="2"/><rect x="62" y="35" width="22" height="22" rx="3" fill="#a67b1c"/><rect x="8" y="41" width="8" height="10" fill="#6b4a1a"/><path d="M34 38 V54 M48 38 V54" stroke="#a67b1c" stroke-width="2"/></g><rect x="62" y="68" width="22" height="22" rx="3" fill="#8a5a34" stroke="#6b4426" stroke-width="1.5"/><rect x="69" y="72" width="8" height="2" fill="#2b1d12"/>';
  P['sea-crown']='<circle cx="50" cy="50" r="40" fill="#c9962a" stroke="#a67b1c" stroke-width="4"/><circle cx="50" cy="50" r="33" fill="none" stroke="#e8c76a" stroke-width="2"/><path d="M30 46 L34 28 L42 38 L50 24 L58 38 L66 28 L70 46Z" fill="#f2d25a" stroke="#8a6a1a" stroke-width="2" stroke-linejoin="round"/><path d="M26 66 q8 -8 16 0 t16 0 t16 0" fill="none" stroke="#8a6a1a" stroke-width="3.4" stroke-linecap="round"/>';
  P['shell-token']='<circle cx="50" cy="50" r="40" fill="#f6d2dc" stroke="#d98aa0" stroke-width="4"/><path d="M50 24 Q78 28 80 58 Q66 76 50 78 Q34 76 20 58 Q22 28 50 24Z" fill="#f9e2ea" stroke="#d98aa0" stroke-width="2.4"/><path d="M50 26 V76 M50 26 L30 70 M50 26 L70 70 M50 26 L22 56 M50 26 L78 56" stroke="#d98aa0" stroke-width="1.8" fill="none"/><rect x="40" y="76" width="20" height="8" rx="2" fill="#d98aa0"/>';
  P['recipe-page']='<path d="M16 8 H84 V70 L70 92 H16Z" fill="#fff6e0" stroke="#d9c9a0" stroke-width="2"/><path d="M70 92 L84 70 L74 66Z" fill="#e8d9b0"/><g fill="#b8a888" opacity=".5"><circle cx="28" cy="20" r="6"/><circle cx="60" cy="76" r="5"/><circle cx="76" cy="30" r="4"/></g><g fill="#3b2a1d" font-size="10" '+T+'><text x="22" y="26">3 6 ? 12</text><text x="22" y="42">2 ? 8 4</text><text x="22" y="58">9 5 ? 1</text></g><path d="M48 74 Q60 64 72 74 Q70 82 60 82 Q50 82 48 74Z" fill="#d99a52"/><path d="M22 74 h16" stroke="#8a97a3" stroke-width="2"/>';
  /* World 6 */
  P['pattern-stamp']='<rect x="36" y="6" width="28" height="34" rx="8" fill="#a9763f" stroke="#6b4426" stroke-width="3"/><text x="50" y="30" font-size="14" text-anchor="middle" fill="#fff6dc" '+T+'>+3</text><rect x="20" y="42" width="60" height="12" rx="3" fill="#8a5a34"/><rect x="24" y="54" width="52" height="38" rx="3" fill="#6b4426"/><g stroke="#e8c27a" stroke-width="3" stroke-linecap="round"><path d="M50 84 V62"/><path d="M38 66 L50 62 L62 66"/></g><g fill="#e8c27a"><circle cx="38" cy="70" r="4"/><circle cx="50" cy="66" r="4"/><circle cx="62" cy="70" r="4"/></g>';
  P['recipe-scaler']='<circle cx="50" cy="38" r="30" fill="#c9962a" stroke="#a67b1c" stroke-width="3"/><circle cx="50" cy="38" r="22" fill="#fff6dc"/><g fill="#3b2a1d" font-size="9" text-anchor="middle" '+T+'><text x="50" y="24">1</text><text x="66" y="40">2</text><text x="50" y="56">3</text><text x="34" y="40">4</text></g><path d="M50 38 L62 28" stroke="#e2574c" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="38" r="3" fill="#a67b1c"/><path d="M8 94 Q8 72 30 72 Q52 72 52 94Z" fill="#cfd5db" stroke="#8a97a3" stroke-width="2"/><path d="M12 76 Q30 56 48 76Z" fill="#fff"/><path d="M60 94 Q60 80 74 80 Q88 80 88 94Z" fill="#cfd5db" stroke="#8a97a3" stroke-width="2"/><path d="M64 82 Q74 72 84 82Z" fill="#f2c27a"/>';
  P['mystery-cup']='<path d="M24 40 H66 L60 88 H30Z" fill="#3f87c9" stroke="#2e6ea8" stroke-width="3"/><ellipse cx="45" cy="40" rx="21" ry="5" fill="#8fc0ea" stroke="#2e6ea8" stroke-width="2"/><text x="45" y="72" font-size="26" text-anchor="middle" fill="#fff" '+T+'>?</text><g fill="#9aa5ad" stroke="#7a838b" stroke-width="1.5"><circle cx="76" cy="86" r="6"/><circle cx="88" cy="88" r="5"/><circle cx="82" cy="76" r="5"/></g>';
  P['recipe-machine']='<rect x="22" y="22" width="56" height="52" rx="7" fill="#c9962a" stroke="#a67b1c" stroke-width="3"/><rect x="8" y="36" width="16" height="24" rx="3" fill="#a67b1c"/><text x="16" y="52" font-size="8" text-anchor="middle" fill="#fff6dc" '+T+'>IN</text><rect x="34" y="14" width="32" height="12" rx="2" fill="#6b4a1a"/><rect x="38" y="6" width="24" height="14" rx="2" fill="#fff6dc" stroke="#8a5a34" stroke-width="1.5"/><text x="50" y="17" font-size="10" text-anchor="middle" fill="#3b2a1d" '+T+'>+ 7</text><path d="M70 74 L88 88 H62Z" fill="#a67b1c"/><text x="78" y="68" font-size="8" fill="#fff6dc" '+T+'>OUT</text><rect x="72" y="90" width="14" height="8" rx="1" fill="#f6e0c0" stroke="#c9a46a"/><circle cx="40" cy="48" r="7" fill="#fff6dc"/><circle cx="58" cy="52" r="9" fill="#fff6dc"/>';
  P['balancing-tray']='<path d="M50 86 V26" stroke="#c9962a" stroke-width="5"/><path d="M26 86 H74" stroke="#a67b1c" stroke-width="6" stroke-linecap="round"/><path d="M14 26 H86" stroke="#c9962a" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="22" r="5" fill="#a67b1c"/><path d="M14 26 L6 50 H30Z M86 26 L70 50 H94Z" fill="none" stroke="#a67b1c" stroke-width="2"/><path d="M4 50 H32 Q30 58 18 58 Q6 58 4 50Z M68 50 H96 Q94 58 82 58 Q70 58 68 50Z" fill="#c9962a" stroke="#a67b1c" stroke-width="2"/><path d="M10 50 L12 34 H26 L28 50Z" fill="#e8d2a0" stroke="#c9a46a" stroke-width="1.5"/><circle cx="76" cy="44" r="6" fill="#c8222e"/><circle cx="87" cy="45" r="6" fill="#c8222e"/><circle cx="82" cy="38" r="5" fill="#a81a26"/>';
  P['label-maker']='<path d="M16 54 H70 Q82 54 82 44 V32 H34 Q20 32 16 44Z" fill="#3f87c9" stroke="#2e6ea8" stroke-width="3"/><path d="M52 54 L60 86 H44 L40 54Z" fill="#2e6ea8"/><rect x="22" y="38" width="16" height="8" rx="2" fill="#cfe9ff"/><rect x="66" y="14" width="30" height="20" rx="2" fill="#fff" stroke="#b8c4cc" stroke-width="1.5" transform="rotate(6 80 24)"/><text x="82" y="30" font-size="16" text-anchor="middle" fill="#3b2a1d" '+T+' transform="rotate(6 80 24)">b</text>';
  P['bun-formula-card']='<rect x="10" y="14" width="80" height="72" rx="6" fill="#fff0cf" stroke="#c9a46a" stroke-width="3"/><text x="50" y="44" font-size="22" text-anchor="middle" fill="#8f2a22" '+T+'>b = 6t</text><rect x="26" y="54" width="48" height="24" rx="3" fill="#c9962a" stroke="#a67b1c" stroke-width="2"/><g fill="#f6e0c0" stroke="#d9b070" stroke-width="1"><circle cx="34" cy="62" r="4.5"/><circle cx="46" cy="62" r="4.5"/><circle cx="58" cy="62" r="4.5"/><circle cx="34" cy="72" r="4.5"/><circle cx="46" cy="72" r="4.5"/><circle cx="58" cy="72" r="4.5"/></g>';
  P['recipe-key']='<ellipse cx="32" cy="38" rx="26" ry="22" fill="#d99a52" stroke="#a67b1c" stroke-width="3"/><path d="M12 32 Q32 12 52 32" fill="none" stroke="#e8b46a" stroke-width="5" stroke-linecap="round"/><text x="32" y="46" font-size="20" text-anchor="middle" fill="#6b3a10" '+T+'>5</text><rect x="52" y="34" width="40" height="8" rx="3" fill="#c9962a"/><rect x="76" y="42" width="8" height="14" rx="2" fill="#c9962a"/><rect x="87" y="42" width="7" height="18" rx="2" fill="#c9962a"/>';
  P['secret-strip']='<path d="M12 22 L88 16 L90 78 L50 84 L14 76Z" fill="#fff6e0" stroke="#d9c9a0" stroke-width="2"/><path d="M12 22 l8 6 l-6 6 l8 6 l-6 6 l8 6" fill="none" stroke="#d9c9a0" stroke-width="2"/><text x="52" y="38" font-size="12" text-anchor="middle" fill="#c8302e" '+T+'>THE SECRET</text><path d="M26 50 q6 -6 12 0 t12 0 t12 0 t10 0 M26 62 q6 -6 12 0 t12 0 t12 0 M26 73 q6 -6 12 0 t12 0" fill="none" stroke="#6b4a2a" stroke-width="2"/><path d="M12 22 L88 16 Q84 8 70 10 Q40 8 16 14Z" fill="#fff" opacity=".9"/>';
  P['rolling-pin']='<rect x="22" y="38" width="56" height="24" rx="10" fill="#d9a560" stroke="#a96a2a" stroke-width="3"/><path d="M30 44 V56 M70 44 V56" stroke="#c98a45" stroke-width="2"/><rect x="4" y="44" width="20" height="12" rx="6" fill="#a96a2a"/><rect x="76" y="44" width="20" height="12" rx="6" fill="#a96a2a"/>';
  P['honey-jar']='<path d="M24 36 Q14 56 26 84 H74 Q86 56 76 36Z" fill="#f2b134" stroke="#c98a22" stroke-width="3"/><rect x="28" y="26" width="44" height="12" rx="3" fill="#a9763f"/><path d="M32 50 Q30 64 36 76" fill="none" stroke="#fff3b0" stroke-width="4" stroke-linecap="round" opacity=".7"/><rect x="38" y="56" width="24" height="16" rx="2" fill="#fff6dc"/><path d="M60 22 L84 6" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/><ellipse cx="88" cy="4" rx="7" ry="4" fill="#c9962a"/>';
  P['flipped-kite']='<path d="M44 6 L74 36 L44 70 L14 36Z" fill="#3f87c9"/><path d="M44 6 L74 36 H44Z M44 70 L14 36 H44Z" fill="#fff6dc"/><circle cx="62" cy="42" r="6" fill="#f2c230"/><path d="M62 33 V30 M70 40 H73 M54 42 H51" stroke="#f2c230" stroke-width="2" stroke-linecap="round"/><path d="M44 70 Q34 80 46 86 Q58 90 48 94" fill="none" stroke="#fff" stroke-width="2"/><rect x="42" y="90" width="14" height="9" rx="1" fill="#a9763f" stroke="#6b4426" stroke-width="1.5"/>';
  P['pier-lamp']='<rect x="46" y="30" width="8" height="64" fill="#3b3f4a"/><rect x="38" y="88" width="24" height="7" rx="2" fill="#3b3f4a"/><path d="M50 40 Q38 34 26 40 M50 40 Q62 34 74 40 M50 40 V24" fill="none" stroke="#3b3f4a" stroke-width="3"/><g fill="#ffe27a" stroke="#3b3f4a" stroke-width="2.5"><circle cx="24" cy="48" r="9"/><circle cx="76" cy="48" r="9"/><circle cx="50" cy="16" r="9"/></g><path d="M36 30 Q50 22 64 30 L60 34 H40Z" fill="#fff"/>';
  /* World 7 */
  P['kite-mirror']='<path d="M50 6 V92" stroke="#3b2a1d" stroke-width="2" stroke-dasharray="6 4"/><path d="M42 86 H58 M46 92 H54" stroke="#6b4426" stroke-width="3"/><rect x="47" y="64" width="6" height="22" fill="#8a5a34"/><circle cx="50" cy="44" r="14" fill="#c9962a"/><circle cx="50" cy="44" r="10" fill="#d9eef8"/><path d="M8 80 L36 68 L16 54Z" fill="#f28a2e" stroke="#c96a1b" stroke-width="1.5"/><path d="M92 80 L64 68 L84 54Z" fill="#f28a2e" opacity=".55" stroke="#c96a1b" stroke-width="1.5"/>';
  P['tracing-spinner']='<rect x="12" y="14" width="76" height="72" rx="3" fill="#f2f6f8" opacity=".92" stroke="#b8c4cc" stroke-width="2"/><path d="M26 72 L26 34 L58 72Z" fill="none" stroke="#e2574c" stroke-width="2.4" stroke-dasharray="5 3"/><circle cx="26" cy="72" r="5" fill="#c9962a" stroke="#a67b1c" stroke-width="2"/><path d="M42 30 A32 32 0 0 1 80 58" fill="none" stroke="#3f87c9" stroke-width="3" stroke-linecap="round"/><path d="M80 58 L72 56 M80 58 L80 50" stroke="#3f87c9" stroke-width="3" stroke-linecap="round" fill="none"/>';
  P['corner-fan']='<path d="M8 78 A42 42 0 0 1 92 78Z" fill="#fff6dc" stroke="#8a97a3" stroke-width="2"/><path d="M8 78 H92" stroke="#3b2a1d" stroke-width="3"/><g stroke="#8a97a3" stroke-width="1"><path d="M50 78 L50 38 M50 78 L20 50 M50 78 L80 50"/></g><path d="M14 90 L34 66 L38 90Z" fill="#e2574c" stroke="#8f2a22" stroke-width="1.5"/><path d="M38 90 L50 62 L62 90Z" fill="#f2c230" stroke="#c98a22" stroke-width="1.5"/><path d="M62 90 L66 66 L86 90Z" fill="#3f87c9" stroke="#2e6ea8" stroke-width="1.5"/><text x="50" y="34" font-size="12" text-anchor="middle" fill="#3b2a1d" '+T+'>180°</text>';
  P['enlarging-lamp']='<path d="M12 96 H34 M23 96 V56" stroke="#6b7480" stroke-width="4" stroke-linecap="round"/><path d="M23 56 Q24 30 46 28" fill="none" stroke="#6b7480" stroke-width="4"/><path d="M36 18 L62 24 L56 42 L32 34Z" fill="#c9962a" stroke="#a67b1c" stroke-width="2"/><path d="M60 46 L66 60 L52 60Z" fill="#cfe9ff" stroke="#6b7480" stroke-width="2"/><path d="M58 30 L66 52 M62 32 L96 92 M62 32 L36 92" stroke="#ffd27a" stroke-width="2" opacity=".0"/><path d="M58 44 L96 92 H38Z" fill="#ffe27a" opacity=".25"/><path d="M60 46 L96 92 M56 60 L38 92" stroke="#e0a526" stroke-width="2"/><path d="M96 92 H38 L70 74" fill="none" stroke="#f28a2e" stroke-width="2.4"/>';
  P['bearing-dial']='<circle cx="50" cy="52" r="40" fill="#c9962a" stroke="#a67b1c" stroke-width="4"/><circle cx="50" cy="52" r="32" fill="#fff6dc"/><text x="50" y="26" font-size="11" text-anchor="middle" fill="#3b2a1d" '+T+'>N</text><g stroke="#3b2a1d" stroke-width="2"><path d="M50 28 V32 M50 72 V76 M26 52 H30 M70 52 H74"/></g><path d="M50 52 L71 73" stroke="#e0a526" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="52" r="4" fill="#a67b1c"/><path d="M50 30 A22 22 0 0 1 66 36" fill="none" stroke="#3f87c9" stroke-width="2.6"/><path d="M66 36 L58 36 M66 36 L64 44" stroke="#3f87c9" stroke-width="2.4" fill="none"/><text x="50" y="92" font-size="12" text-anchor="middle" fill="#3b2a1d" '+T+'>135</text>';
  P['string-square']='<path d="M22 54 H62 V22Z" fill="#fff6dc" stroke="#3b2a1d" stroke-width="2.4"/><rect x="22" y="54" width="40" height="40" fill="#cfe9ff" stroke="#3f87c9" stroke-width="2" opacity="0"/><rect x="34" y="54" width="28" height="28" fill="#cfe9ff" stroke="#3f87c9" stroke-width="2"/><rect x="62" y="22" width="24" height="32" fill="#ffd9d0" stroke="#e2574c" stroke-width="2" opacity="0"/><path d="M62 54 V22 H88 V54Z" fill="#ffd9d0" stroke="#e2574c" stroke-width="2"/><path d="M22 54 L62 22 L82 46 L42 78Z" fill="#e8f6d8" stroke="#5fa84f" stroke-width="2"/><path d="M62 54 V48 H56 V54" fill="none" stroke="#3b2a1d" stroke-width="1.6"/><g fill="#3b2a1d" font-size="11" text-anchor="middle" '+T+'><text x="48" y="73">9</text><text x="75" y="42">16</text><text x="52" y="52">25</text></g>';
  P['string-reel']='<rect x="22" y="12" width="56" height="9" rx="3" fill="#a9763f"/><rect x="22" y="79" width="56" height="9" rx="3" fill="#a9763f"/><rect x="38" y="20" width="24" height="60" fill="#fff6dc" stroke="#cbbba0" stroke-width="2"/><g stroke="#cbbba0" stroke-width="2"><path d="M38 30 H62 M38 40 H62 M38 50 H62 M38 60 H62 M38 70 H62"/></g><path d="M62 50 Q82 52 84 66" fill="none" stroke="#fff" stroke-width="2.4"/><rect x="76" y="66" width="20" height="14" rx="2" fill="#f2c27a" stroke="#a9763f" stroke-width="1.5"/><text x="86" y="77" font-size="8" text-anchor="middle" fill="#3b2a1d" '+T+'>10 m</text>';
  P['comet-pattern']='<rect x="8" y="10" width="84" height="80" fill="#fff6dc" stroke="#8a5a34" stroke-width="3"/>'+grid(8,10,84,80,7,'#c9d6df')+'<path d="M50 30 V70 H70Z" fill="#f28a2e" stroke="#c96a1b" stroke-width="2" opacity="0"/><path d="M80 70 H44 V34Z" fill="#f28a2e" stroke="#c96a1b" stroke-width="2.4"/><path d="M44 70 H18 M44 70 H22 M44 62 H14" stroke="#f2b45a" stroke-width="3" stroke-linecap="round" opacity="0"/><path d="M44 34 L50 26 L42 24Z" fill="#f2c230"/><path d="M44 22 l2.6 5 l5.4 .6 l-4 3.8 l1 5.4 l-5 -2.8 l-5 2.8 l1 -5.4 l-4 -3.8 l5.4 -.6Z" fill="#f2c230" stroke="#c98a22" stroke-width="1"/><path d="M44 70 L12 64 M44 66 L16 78 M44 74 L16 56" stroke="#f2b45a" stroke-width="2" stroke-linecap="round" opacity=".8"/>';
  P['torn-corners']='<path d="M10 14 L50 14 L50 20 L44 26 L48 32 L10 50Z" fill="#e2574c" stroke="#8f2a22" stroke-width="1.5"/><path d="M52 40 L90 40 L84 48 L88 56 L52 74Z" fill="#f2c230" stroke="#c98a22" stroke-width="1.5"/><path d="M12 60 L46 60 L42 68 L48 76 L40 82 L12 90Z" fill="#3f87c9" stroke="#2e6ea8" stroke-width="1.5"/>';
  P['kite-post']='<rect x="44" y="40" width="12" height="54" fill="#f6f3ea" stroke="#cfc8b8" stroke-width="2"/><circle cx="50" cy="30" r="22" fill="#c9962a" stroke="#a67b1c" stroke-width="3"/><circle cx="50" cy="30" r="16" fill="#fff6dc"/><path d="M50 12 L54 30 L50 48 L46 30Z" fill="#8a97a3"/><path d="M50 12 L54 30 H46Z" fill="#e2574c"/><path d="M34 30 H66" stroke="#6b4a1a" stroke-width="1.6"/><text x="50" y="8" font-size="10" text-anchor="middle" fill="#3b2a1d" '+T+'>N</text>';
  P['festival-map']='<rect x="6" y="8" width="88" height="84" rx="3" fill="#fff6dc" stroke="#8a5a34" stroke-width="3"/>'+grid(12,14,76,56,8,'#c9d6df')+'<g transform="translate(76 26)"><path d="M0 10 V-8 M0 -8 L-4 0 M0 -8 L4 0" stroke="#3b2a1d" stroke-width="2" fill="none"/><text x="0" y="-12" font-size="8" text-anchor="middle" fill="#3b2a1d" '+T+'>N</text></g><rect x="30" y="38" width="4" height="14" fill="#f6f3ea" stroke="#8a97a3"/><path d="M34 40 L46 44 L34 48Z" fill="#e2574c"/><path d="M52 62 L62 50 L72 62Z" fill="#f6f3ea" stroke="#8a97a3" stroke-width="1.5"/><text x="50" y="84" font-size="8" text-anchor="middle" fill="#3b2a1d" '+T+'>1 square = 10 m</text>';
  P['hand-mirror']='<rect x="44" y="56" width="12" height="38" rx="5" fill="#c9962a" stroke="#a67b1c" stroke-width="2"/><circle cx="50" cy="34" r="28" fill="#c9962a" stroke="#a67b1c" stroke-width="3"/><circle cx="50" cy="34" r="22" fill="#d9eef8"/><path d="M36 24 Q42 16 54 18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="M70 14 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2Z" fill="#fff3b0" stroke="#f2c230" stroke-width="1"/>';
})();

})();
