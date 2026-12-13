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
  else if(world==='recipe'){sk='#d8e4ef';sea='#9fb6c9';extra='<g fill="#fff"><circle cx="610" cy="70" r="2"/><circle cx="640" cy="88" r="2"/><circle cx="662" cy="66" r="2"/><circle cx="628" cy="110" r="2"/><circle cx="668" cy="104" r="2"/></g>';}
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

})();
