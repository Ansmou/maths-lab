/* Maths Lab: subject art. Loaded after art.js. The cast of Pebblewick Harbour, its places and props.
   Cast: dot (Keeper Dot), pip, juno, nibs (a puffin, small), orla (guest). People are built with ART.person; a person may change outfit per
   world (ART.ctx.world is set by the engine before every stage draw; unknown world = the base outfit).
   Scenes (800 x 340, feet at y 334, keep x 120..640 / y 120..334 free): workshop (home), quay, lamproom, lamplit. Each ends with o.inner.
   o = {sky:'dusk'|'night'|undefined, world, scene, inner}. Props are 100 x 100 boxes: hold props, world crates, gadgets. */
(function(){
'use strict';
if(!ART.ctx)ART.ctx={world:null,scene:null};

/* ---------- people (a base outfit, plus a rain-gear outfit for World 1) ---------- */
var OUT={
  dot:{
    base:{skin:'#8d5a3b',hair:'bun',hairCol:'#d9d9d9',glasses:true,top:'#2b3a67',bottom:'#3b4a6b',shoes:'#5a3a22',
      extra:'<path d="M38 96 Q60 108 82 96 L82 106 Q60 118 38 106Z" fill="#e0a526"/><path d="M84 47 L93 37" stroke="#d9a21f" stroke-width="3" stroke-linecap="round"/>'},
    number:{skin:'#8d5a3b',hair:'bun',hairCol:'#d9d9d9',glasses:true,top:'#f2c230',bottom:'#3b4a6b',shoes:'#2d6a4f',
      extra:'<path d="M38 96 Q60 108 82 96 L82 106 Q60 118 38 106Z" fill="#e0a526"/><path d="M84 47 L93 37" stroke="#d9a21f" stroke-width="3" stroke-linecap="round"/>'}
  },
  pip:{
    base:{skin:'#f1c7a1',hair:'cap',capCol:'#d94b3d',top:'#2a9d8f',bottom:'#34507b',shoes:'#7a4a2a'},
    number:{skin:'#f1c7a1',hair:'cap',capCol:'#d94b3d',top:'#2f80c9',bottom:'#34507b',shoes:'#e8b22a'}
  },
  juno:{
    base:{skin:'#5b3a29',hair:'hijab',scarf:'#7b4bb3',top:'#f2b134',bottom:'#3b3560',shoes:'#4a2a5a'},
    number:{skin:'#5b3a29',hair:'hijab',scarf:'#7b4bb3',top:'#e8742a',bottom:'#3b3560',shoes:'#7b4bb3'}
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
})();
