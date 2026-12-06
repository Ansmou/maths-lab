/* Story Lab engine: the TOY KIT. Toys that are not canvas simulations.
   An episode uses one with   toy:{type:'sort', ...config}   (a function toy is still a canvas toy, see simlib.js).
   Every toy type has the same four parts (full API and the planned types: references/toy-types.md in the story-lab skill):
     check(cfg)  -> [problems]            static checks of the config (run by the checker; no DOM)
     model       = {init(cfg) -> state,   act(state, action) -> {ok, msg?, m?},   done(state) -> bool,   solve(cfg) -> [actions]}
                   pure logic, no DOM: the checker plays solve() to prove the toy can be finished, and plays random actions to prove it never throws
     mount(host, cfg, api)                draws the toy into host (a div), wires taps, calls api.ran(info) when the child has done the thing,
                                          api.say(html, who) for a short reaction, and sets api.botStep = function(){...} (one random sensible move, for the bot test)
   Rules for every type: finger-only (tap to pick, tap to place; dragging is optional extra), works at 375px wide, text at least 17px,
   no stuck states (a Reset button), never needs typing, api.ran() only after the child has done enough to see the idea.
   Build a new type only when a subject needs it; list it in PACK.toyTypes. */
(function(){
'use strict';
var NEXT=window.NEXT=window.NEXT||{};
var TOYS=NEXT.TOYS=NEXT.TOYS||{};
function esc(s){return String(s==null?'':s).replace(/[<>&"]/g,function(c){return {'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c];});}
function fmt(s){return window.PL&&PL.fmt?PL.fmt(s):esc(s);}
function sfx(k){try{if(window.SFX&&SFX[k])SFX[k]();}catch(e){}}

/* =====================================================================================
   type 'sort': drag-and-sort (tap an item, then tap a box). Instant feedback; a wrong box bounces back with the item's hint.
   cfg = {type:'sort', prompt:'Sort each one.', bins:[{id,label}], items:[{t:'Ice cube', bin:'solid', hint?:'why it goes there', m?:'misc-id'}],
          need?: number of correct placements before api.ran() (default: all), reset?:true}
   ran(info): {wrong: number of wrong tries, tries: [{t, bin, ok}]}
   ===================================================================================== */
TOYS.sort={
  check:function(c){
    var p=[];
    if(!c.prompt)p.push('sort needs prompt');
    if(!Array.isArray(c.bins)||c.bins.length<2||c.bins.length>4)p.push('sort needs 2 to 4 bins');
    if(!Array.isArray(c.items)||c.items.length<4||c.items.length>10)p.push('sort needs 4 to 10 items');
    var ids={};(c.bins||[]).forEach(function(b,i){if(!b.id||!b.label)p.push('bin '+i+' needs id and label');if(String(b.label).length>24)p.push('bin label "'+b.label+'" is over 24 chars');ids[b.id]=1;});
    var seen={};
    (c.items||[]).forEach(function(it,i){
      if(!it.t)p.push('item '+i+' needs t');else if(String(it.t).length>28)p.push('item "'+it.t+'" is over 28 chars');
      if(!ids[it.bin])p.push('item "'+it.t+'" has an unknown bin '+it.bin);
      if(seen[it.t])p.push('two items are called "'+it.t+'"');seen[it.t]=1;
      if(it.m&&!(NEXT.miscs||{})[it.m])p.push('item "'+it.t+'" misconception '+it.m+' is not registered');
    });
    (c.bins||[]).forEach(function(b){if(!(c.items||[]).some(function(it){return it.bin===b.id;}))p.push('bin '+b.id+' gets no items');});
    if(c.need&&(c.need<2||c.need>(c.items||[]).length))p.push('need must be between 2 and the number of items');
    return p;
  },
  model:{
    init:function(c){return {c:c,placed:{},wrong:0,tries:[]};},
    /* action = {item: index, bin: id} */
    act:function(s,a){
      var it=s.c.items[a.item];if(!it)throw new Error('no item '+a.item);
      if(s.placed[a.item])return {ok:false,msg:'already placed'};
      var ok=it.bin===a.bin;s.tries.push({t:it.t,bin:a.bin,ok:ok});
      if(ok)s.placed[a.item]=a.bin;else s.wrong++;
      return {ok:ok,msg:ok?'':(it.hint||''),m:ok?null:(it.m||null)};
    },
    done:function(s){var n=Object.keys(s.placed).length;return n>=(s.c.need||s.c.items.length);},
    solve:function(c){return c.items.map(function(it,i){return {item:i,bin:it.bin};});}
  },
  mount:function(host,c,api){
    var M=TOYS.sort.model,s=M.init(c),sel=-1,ranDone=false;
    function draw(){
      var tray=c.items.map(function(it,i){return s.placed[i]?'':'<button type="button" class="sortItem'+(sel===i?' sel':'')+'" data-i="'+i+'">'+esc(it.t)+'</button>';}).join('');
      var bins=c.bins.map(function(b){
        var got=c.items.map(function(it,i){return s.placed[i]===b.id?'<span class="sortItem good">'+esc(it.t)+'</span>':'';}).join(' ');
        return '<div class="sortBin'+(sel>=0?' hot':'')+'" data-b="'+esc(b.id)+'" role="button" tabindex="0"><h4>'+esc(b.label)+'</h4>'+got+'</div>';
      }).join('');
      host.innerHTML='<p class="tk">'+fmt(c.prompt)+'</p><div class="sortTray">'+(tray||'<b>All sorted!</b>')+'</div><div class="sortBins">'+bins+'</div>';
      Array.prototype.forEach.call(host.querySelectorAll('.sortItem[data-i]'),function(b){b.onclick=function(){sfx('pop');sel=+b.getAttribute('data-i');draw();};});
      Array.prototype.forEach.call(host.querySelectorAll('.sortBin'),function(b){b.onclick=function(){place(b.getAttribute('data-b'));};});
    }
    function place(bin){
      if(sel<0){api.say('Tap a thing first, then tap a box.');return;}
      var r=M.act(s,{item:sel,bin:bin}),it=c.items[sel];sel=-1;
      if(r.ok)sfx('ok');else{sfx('almost');api.say(r.msg?fmt(r.msg):'Not that box. Try another one!');}
      draw();
      if(!ranDone&&M.done(s)){ranDone=true;sfx('tada');api.ran({wrong:s.wrong,tries:s.tries.slice()});}
    }
    api.botStep=function(){
      var left=c.items.map(function(it,i){return i;}).filter(function(i){return !s.placed[i];});
      if(!left.length)return false;
      sel=left[Math.floor(Math.random()*left.length)];
      var b=Math.random()<.7?c.items[sel].bin:c.bins[Math.floor(Math.random()*c.bins.length)].id;
      place(b);return true;
    };
    if(c.reset!==false)api.button('↺ Start again',function(){s=M.init(c);sel=-1;draw();});
    draw();
  }
};
})();
