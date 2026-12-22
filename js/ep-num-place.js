/* World 1 "The Lighthouse Locks", chapter 1 (room 1.1): The Jar of 243 Pebbles. Canvas toy: pack pebbles into cups, crates and boxes.
   Numbers the story quotes (all produced by the toy): 243 -> 0 boxes, 2 crates, 4 cups, 3 loose; 1206 -> 1, 2, 0, 6;
   bundling all 243 before crating gives 24 cups and 3 loose. */
(function(){

/* ---- shared by the toy and the reveal ---- */
function plural(n,one,many){return n+' '+(n===1?one:many);}
function packText(L){
  var p=[];
  if(L.boxes>0)p.push(plural(L.boxes,'box','boxes'));
  if(L.boxes>0||L.crates>0)p.push(plural(L.crates,'crate','crates'));
  if(L.boxes>0||L.crates>0||L.cups>0)p.push(plural(L.cups,'cup','cups'));
  p.push(L.loose+' loose');
  return p.join(', ');
}

PL.word({id:'digit',ur:'ہندسہ',w:'digit',say:'DIJ-it',room:'1.1',
  mean:'One of the ten number symbols: 0, 1, 2, 3, 4, 5, 6, 7, 8 and 9. The number 243 is written with three digits.',
  ex:'The number 1206 has four digits, and one of them is a zero.',
  root:'From the Latin word for a finger. People first counted on their ten fingers!',
  formal:'A digit is one of the symbols 0 to 9 used to write numbers.'});
PL.word({id:'place-value',ur:'مقامی قیمت',w:'place value',say:'PLAYSS VAL-yoo',room:'1.1',
  mean:'How much a digit is worth depends on the place where it stands. A 2 in the crates place counts 2 crates, but a 2 in the loose place counts just 2 pebbles.',
  ex:'In 1206 the 2 stands in the hundreds place, but in 1026 the 2 stands in the tens place, so it is worth twenty.',
  root:'Place comes from an old word for a wide street. Value means how much something is worth.',
  formal:'Place value is the value of a digit according to its position in a number, for example hundreds, tens and ones.'});

NEXT.concept({id:'plv-groups',name:'Each place counts groups',world:'number',room:'1.1',
  sum:'We write numbers by grouping in tens. Each place counts groups: ones, tens, hundreds, thousands. A digit says how many groups of its place, so the 2 in 243 means 2 hundreds, not 2. Grouping does not change how many there are.',
  dinner:'You have 4 boxes of 100 buttons, 0 bags of 10 and 7 loose buttons. How many buttons is that, and how do you write it?',
  home:'Count out 100 beans or coins into piles of 10. Then say how many piles and how many loose ones there are for any handful you like.'});
NEXT.concept({id:'plv-zero',name:'A zero holds an empty place',world:'number',room:'1.1',
  sum:'A zero holds an empty place. In 1206 there are no tens, so a 0 sits there. Without it the other digits slide over and the number changes. We say numbers in words by their groups: one thousand, two hundred and six.',
  dinner:'How do you write one thousand and five in digits? Which places are empty, and what holds them?',
  home:'Write 5 numbers that need a zero, such as 307, 4050 and 1008. Say each one out loud in words and check the zeros are in the right places.'});

NEXT.misc({id:'plv-chunks',c:'plv-zero',
  kid:'Easy to do! We say "two hundred and forty-three" in chunks, but we write it by places: one digit for each place, with no extra zeros. That is 243.',
  parent:'The child writes a number as they hear it, so two hundred and forty-three becomes 20043.',
  talk:'Ask: how many crates, cups and loose pebbles is two hundred and forty-three? Then write one digit for each.'});
NEXT.misc({id:'plv-dropzero',c:'plv-zero',
  kid:'A zero is not nothing: it holds an empty place. Leave it out and the other digits slide into the wrong places, so the number changes.',
  parent:'The child leaves the zero out because zero means nothing, so 1206 becomes 126.',
  talk:'Ask: if the cups place is empty in 1206, what happens to the 2 when we drop the zero?'});
NEXT.misc({id:'plv-facevalue',c:'plv-groups',
  kid:'Where a digit stands matters. The 2 in 243 stands in the crates place, so it counts crates and not single pebbles.',
  parent:'The child reads each digit as just that number, so the 2 in 243 is taken as worth 2.',
  talk:'Ask: in 243, what does the 2 count: single pebbles, cups or crates?'});
NEXT.misc({id:'plv-crate',c:'plv-groups',
  kid:'Good try! A cup holds 10 pebbles and a crate holds 10 cups. That is 10 groups of 10, so a crate holds a hundred.',
  parent:'The child mixes up group sizes and thinks a crate of 10 cups holds 10 or 20.',
  talk:'Ask: how many pebbles are in one cup? How many in two cups? Keep counting in tens up to a crate.'});
NEXT.misc({id:'plv-regroup',c:'plv-groups',
  kid:'Packing pebbles into cups and crates only moves them around. Nothing is added and nothing is taken away, so the number stays the same.',
  parent:'The child thinks grouping changes how many there are.',
  talk:'Ask: do you have more sweets if you put them in a bag? Why not?'});
NEXT.misc({id:'plv-backwards',c:'plv-groups',
  kid:'Numbers are read from the biggest group on the left. The crates come first, so 2 crates, 4 cups and 3 loose make 243, not 342.',
  parent:'The child reads the digits from the right, so 243 becomes 342.',
  talk:'Ask: which group is the biggest, crates or loose pebbles? Does the biggest group go on the left or the right?'});

NEXT.episode({
  id:'num-place',title:'The Jar of 243 Pebbles',world:'number',room:'1.1',age:'8+',
  serial:'The Case of the Dark Lighthouse',
  opener:'The lamp is dark. Six old locks. Can you open them?',
  scene:'workshop',sky:'dusk',
  concepts:['plv-groups','plv-zero'],words:['digit','place-value'],

  hook:[
    {who:'narrator',fx:'wind',say:'The storm has passed Pebblewick, but the wind still whistles and the workshop roof still drips. Through the round window, the great lamp at the top of the lighthouse is dark.'},
    {who:'dot',face:'wow',say:'Thirty years I have kept that lamp. It has never gone dark before. And what is this on my bench? An old brass box with a glass jar of pebbles fixed to its lid.'},
    {who:'juno',face:'think',say:'There is an old yellow note under the jar. It says: <b>Six locks stand between you and the lamp. Lock one: tell me how many pebbles are in my jar. No guessing. Signed, The Keeper of the Locks.</b>'},
    {who:'pip',face:'wow',say:'Six locks! And a secret Keeper! Wait, wait, wait. Lock one is easy. I am the best counter in Pebblewick. Watch me!'},
    {who:'nibs',face:'smug',say:'I know who the Keeper is. A seagull. Obviously. Seagulls love pebbles. Squawk.'},
    {who:'pip',face:'worry',say:'One, two, three... thirty-nine, forty, forty-one... Wait. Was that forty-one, or did I say it twice? I lost count!'},
    {who:'juno',face:'smug',say:'Case file: Operation Pebble Jar. The problem: far too many pebbles, and one brave counter who keeps losing his place.'},
    {who:'dot',face:'think',say:'Hmm. Where is my pencil? Behind my ear, as always. Counting one by one is slow, and the jar is full. Is there a faster way than counting every pebble?'}
  ],

  predict:{q:'Is there a faster way to count the pebbles?',c:'plv-groups',truth:'group',opts:[
    {k:'group',label:'Put them in groups of ten',icon:'<svg viewBox="0 0 100 100"><path d="M24 36 H76 L66 88 H34Z" fill="#1f8f6a" stroke="#136b4e" stroke-width="4" stroke-linejoin="round"/><circle cx="38" cy="31" r="8" fill="#9aa5ad"/><circle cx="54" cy="27" r="8" fill="#8f7f6a"/><circle cx="66" cy="32" r="7" fill="#b8c4cc"/></svg>'},
    {k:'again',label:'Count one by one, but slower',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="80" r="14" fill="#9aa5ad"/><path d="M42 62 V26 a8 8 0 0 1 16 0 V62Z" fill="#f2c9a0" stroke="#8a5a34" stroke-width="4" stroke-linejoin="round"/></svg>'},
    {k:'guess',label:'Weigh the jar and guess',icon:'<svg viewBox="0 0 100 100"><path d="M50 16 V84 M28 84 H72 M18 34 H82" stroke="#6b4426" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M18 34 L8 58 H28Z M82 34 L72 58 H92Z" fill="#c9962a" stroke="#6b4426" stroke-width="3" stroke-linejoin="round"/></svg>'}
  ]},

  toyTip:'Bundle 10 pebbles into a cup, 10 cups into a crate (a strong wooden box) and 10 crates into a box. Or press Pack it all, then try The big jar.',

  toy:function(api){
    var S=api.state;
    var PAL=['#9aa5ad','#c9b79a','#8f7f6a','#b8c4cc','#a8896a'];
    var COL={boxes:'#a2467a',crates:'#c46b1a',cups:'#1f8f6a',loose:'#5a6f86'};
    /* a heap of pebbles: a sunflower spiral folded onto a mound, so the first n pebbles always look like a smaller heap */
    function mkHeap(n,c,k){
      var a=[];
      for(var i=0;i<n;i++){
        var rho=c*Math.sqrt(i+.5),th=i*2.39996323;
        a.push([rho*Math.cos(th)+((i*7919)%13-6)*.18,-Math.abs(rho*Math.sin(th))*k+((i*104729)%11-5)*.12]);
      }
      return a;
    }
    var HEAP={small:mkHeap(243,5.6,.75),big:mkHeap(1206,3.0,.9)};
    function total(){return S.boxes*1000+S.crates*100+S.cups*10+S.loose;}
    function reset(big){
      S.big=!!big;S.loose=big?1206:243;S.cups=0;S.crates=0;S.boxes=0;
      S.moves=0;S.auto=false;S.acc=0;S.autoN=0;S.done=false;S.doneT=0;S.pop=null;
    }
    S.t=0;reset(false);

    function finish(){
      S.auto=false;S.done=true;S.doneT=0;
      var L={total:total(),boxes:S.boxes,crates:S.crates,cups:S.cups,loose:S.loose};
      api.ran(L);
      api.say(packText(L)+': '+L.total+'!','juno');
      if(window.SFX)SFX.tada();
    }
    function move(kind,quiet){
      var ok=false;
      if(kind==='bundle'&&S.loose>=10){S.loose-=10;S.cups++;ok=true;}
      else if(kind==='crate'&&S.cups>=10){S.cups-=10;S.crates++;ok=true;}
      else if(kind==='box'&&S.crates>=10){S.crates-=10;S.boxes++;ok=true;}
      if(!ok)return false;
      S.moves++;S.pop={kind:kind,t:0};
      if(!quiet&&window.SFX)SFX.pop();
      if(S.loose<10&&S.cups<10&&S.crates<10)finish();
      return true;
    }
    function blocked(kind){
      if(window.SFX)SFX.boing();
      if(S.done){api.say('Everything is packed. Press <b>Start again</b> to try once more.','pip');return;}
      api.say(kind==='bundle'?'A cup needs 10 loose pebbles, and only '+S.loose+' are loose.'
        :kind==='crate'?'A crate needs 10 cups. You have '+S.cups+'.'
        :'A big box needs 10 crates. You have '+S.crates+'.','pip');
    }
    function hand(kind){if(S.auto)return;if(!move(kind))blocked(kind);}

    api.button('Bundle 10',function(){hand('bundle');});
    api.button('Crate 10 cups',function(){hand('crate');});
    api.button('Box 10 crates',function(){hand('box');});
    api.button('Pack it all ▶',function(){
      if(S.auto)return;
      if(S.done){blocked('bundle');return;}
      S.auto=true;S.acc=0;
    },'go big');
    api.toggle('The big jar',function(on){reset(on);});
    api.button('Start again',function(){reset(S.big);});

    api.onTick(function(dt){
      S.t+=dt;
      if(S.pop)S.pop.t+=dt;
      if(S.done)S.doneT+=dt;
      if(S.auto){
        S.acc+=dt;var n=0;
        while(S.auto&&S.acc>=.05&&n<6){
          S.acc-=.05;n++;S.autoN++;
          var q=S.autoN%3!==0;
          if(!(move('bundle',q)||move('crate',q)||move('box',q)))S.auto=false;
        }
      }
    });

    /* ---------- drawing ---------- */
    function pscale(kind,i,count){
      return (S.pop&&S.pop.kind===kind&&i===count-1&&S.pop.t<.3)?1+.7*(1-S.pop.t/.3):1;
    }
    function drawHeap(){
      var pts=S.big?HEAP.big:HEAP.small,r=S.big?2.8:4.6,cx=115,by=212,i,p,n=S.loose;
      ctx.fillStyle='rgba(60,40,20,.18)';ctx.beginPath();ctx.ellipse(cx,by+4,S.big?106:92,8,0,0,7);ctx.fill();
      for(i=0;i<n;i++){
        p=pts[i];var x=cx+p[0],y=by-r+p[1];
        dot(x,y,r,PAL[(i*7+Math.floor(i/3))%5]);
        if(!S.big)dot(x-1.4,y-1.4,1.4,'rgba(255,255,255,.45)');
      }
      if(S.done)txt(S.loose+' loose',cx,34,22,'#7a4b22','center');
      else txt('? pebbles',cx,34+Math.sin(S.t*3)*2,22,'#7a4b22','center');
    }
    function drawCup(x,y,w,h,sc){
      ctx.save();ctx.translate(x+w/2,y+h/2);ctx.scale(sc,sc);
      var r=Math.max(1.8,w*.13);
      dot(-w*.22,-h*.5,r,PAL[0]);dot(w*.02,-h*.56,r,PAL[2]);dot(w*.24,-h*.5,r,PAL[3]);
      ctx.beginPath();ctx.moveTo(-w/2,-h/2);ctx.lineTo(w/2,-h/2);ctx.lineTo(w*.34,h/2);ctx.lineTo(-w*.34,h/2);ctx.closePath();
      ctx.fillStyle=COL.cups;ctx.fill();ctx.strokeStyle='#136b4e';ctx.lineWidth=1.5;ctx.stroke();
      ctx.restore();
    }
    function drawCrate(x,y,w,h,sc){
      ctx.save();ctx.translate(x+w/2,y+h/2);ctx.scale(sc,sc);
      rr2(-w/2,-h/2,w,h,3);ctx.fillStyle='#e0a35a';ctx.fill();ctx.strokeStyle='#8a5a34';ctx.lineWidth=2;ctx.stroke();
      line2(-w/2,-h/6,w/2,-h/6,'#a8703a',1.5);line2(-w/2,h/6,w/2,h/6,'#a8703a',1.5);
      line2(-w/2+2,h/2-2,w/2-2,-h/2+2,COL.crates,2);
      ctx.restore();
    }
    function drawBox(x,y,w,h,sc){
      ctx.save();ctx.translate(x+w/2,y+h/2);ctx.scale(sc,sc);
      rr2(-w/2,-h/2,w,h,5);ctx.fillStyle=COL.boxes;ctx.fill();ctx.strokeStyle='#6e2c52';ctx.lineWidth=2.5;ctx.stroke();
      ctx.fillStyle='#8a3563';ctx.fillRect(-w/2+2,-h/2+2,w-4,h*.28);
      ctx.fillStyle='#e8c95a';ctx.fillRect(-4,-h/2,8,h);
      circ(0,h*.1,4,'#c9962a','#6b4426',1.5);
      ctx.restore();
    }
    function placeholder(x,y,w,h,label){
      ctx.save();ctx.setLineDash([5,4]);rr2(x,y,w,h,5);ctx.strokeStyle='#cdb27a';ctx.lineWidth=2;ctx.stroke();ctx.restore();ctx.setLineDash([]);
      txt(label,x+w+10,y+h/2+6,17,'#b49a68','left','700');
    }
    function drawItems(){
      var i,c,D=S.big?{cr:{w:24,h:22,st:26,per:10,rh:25,x:236,y:62},cu:{w:11,h:14,st:13,per:21,rh:16,x:236,y:128}}
                      :{cr:{w:34,h:28,st:40,per:7,rh:32,x:236,y:64},cu:{w:22,h:26,st:26,per:10,rh:30,x:236,y:126}};
      if(S.boxes===0)placeholder(236,8,52,44,'box');
      for(i=0;i<S.boxes;i++)drawBox(236+i*58,8,52,44,pscale('box',i,S.boxes));
      c=D.cr;
      if(S.crates===0)placeholder(c.x,c.y,c.w,c.h,'crate');
      for(i=0;i<S.crates;i++)drawCrate(c.x+(i%c.per)*c.st,c.y+Math.floor(i/c.per)*c.rh,c.w,c.h,pscale('crate',i,S.crates));
      c=D.cu;
      if(S.cups===0)placeholder(c.x,c.y,c.w,c.h,'cup');
      for(i=0;i<S.cups;i++)drawCup(c.x+(i%c.per)*c.st,c.y+Math.floor(i/c.per)*c.rh,c.w,c.h,pscale('cup',i,S.cups));
    }
    function drawBoard(){
      panel(8,232,504,102,'#fff8e6','#c9a96b');
      var cols=[['Boxes','boxes',S.boxes,60],['Crates','crates',S.crates,150],['Cups','cups',S.cups,240],['Loose','loose',S.loose,330]];
      var f=-1,i;
      for(i=0;i<4;i++){if(cols[i][2]>0){f=i;break;}}
      [105,195,285,375].forEach(function(x){line2(x,240,x,326,'#e5d3a8',2);});
      cols.forEach(function(c,k){
        txt(c[0],c[3],256,17,COL[c[1]],'center');
        var shown=(c[1]==='loose'&&S.moves===0)?'?':String(c[2]);
        txt(shown,c[3],298,36,COL[c[1]],'center');
        if(S.done&&c[2]===0&&f>-1&&k>f)txt('empty',c[3],324,17,'#d9473a','center');
      });
      txt('Pebbles',445,256,17,'#5a4630','center');
      if(S.done){
        var a=.55+.35*Math.sin(S.doneT*4);
        ctx.save();ctx.globalAlpha=a;rr2(386,240,118,88,10);ctx.strokeStyle='#e8b22a';ctx.lineWidth=4;ctx.stroke();ctx.restore();
        var arr=[S.boxes,S.crates,S.cups,S.loose],keys=['boxes','crates','cups','loose'],ds=arr.slice(f<0?0:f),n=ds.length,w=26;
        ds.forEach(function(d,j){
          var x=445-n*w/2+w/2+j*w;
          txt(String(d),x,306,40,COL[keys[(f<0?0:f)+j]],'center');
          if(d===0){ctx.save();ctx.setLineDash([5,4]);circ(x,291,18+Math.sin(S.doneT*5)*1.5,null,'#d9473a',3);ctx.restore();ctx.setLineDash([]);}
        });
      }else{
        txt('?',445,306+Math.sin(S.t*3)*3,44,'#9a8a6a','center');
      }
    }
    api.onDraw(function(){
      ctx.fillStyle='#f6e7c8';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#eed9ac';ctx.fillRect(0,0,520,226);
      line2(0,226,520,226,'#c9a96b',3);
      drawHeap();drawItems();drawBoard();
    });
  },

  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='again')return 'You said count one by one, but slower. Interesting! Let us check the board. Groups beat it, because a full cup is easy to see and it is hard to lose count.';
      if(E.pred==='guess')return 'You said weigh the jar and guess. Interesting! But the note says no guessing. Groups let us know for sure, and they are quick too.';
      return 'You said put them in groups of ten. Yes! Groups are faster, and safer too. A full cup is easy to see, so it is hard to lose count.';
    }},
    {who:'juno',face:'smug',say:function(E){
      var L=E.last||{boxes:0,crates:2,cups:4,loose:3,total:243};
      return (L.total===1206?'You packed the big jar: ':'You packed the jar: ')+packText(L)+'. That makes '+L.total+'.';
    }},
    {who:'dot',face:'cheer',say:function(E){
      var L=E.last||{total:243};
      return L.total===1206
        ?'The big jar was practice. The Keeper’s own jar is the small one: 2 crates, 4 cups and 3 loose, which makes 243.'
        :'So lock one has its answer. The Keeper’s jar holds 243 pebbles.';
    }},
    {who:'pip',face:'cheer',say:'Two hundred and forty-three! And I only got to forty-one!'},
    {who:'dot',face:'think',say:'Look at how 243 is built. The 3 counts loose pebbles, the 4 counts cups and the 2 counts crates. Each place counts its own kind of group.'},
    {who:'juno',face:'smug',say:'So a {{digit}}, one of the ten symbols 0 to 9, says how many groups it counts. Where it stands, and so what it counts, is its {{place-value}}.'},
    {who:'juno',face:'think',say:'Now picture a jar of 1206: 1 box, 2 crates, 0 cups and 6 loose. The cups column is empty, so we write a 0 to hold its place. Without it, the other digits would slide over.'}
  ],

  why:[
    {q:'But WHY does the 2 in 243 mean crates, and not just 2?',a:'A digit counts groups of the place it stands in. In the crates place, a 2 means 2 crates. Move it to the loose place and it would mean 2 single pebbles.'},
    {q:'But WHY do we pack in tens? Why not in sevens?',a:'Long ago, many people counted on their ten fingers, so grouping in tens became the habit. The way we write numbers today grew from that.'},
    {q:'But WHY keep the 0 in 1206? Zero is nothing!',a:'The 0 says there are no cups here. Take it out and 1206 squashes into 126, which is a different number of pebbles.'},
    {q:'But WHY does grouping not change how many pebbles there are?',a:'Nothing is added and nothing is taken away. The pebbles only move into cups and crates, so they are easier to read.'}
  ],

  turn:[
    {type:'teach',c:'plv-zero',uses:['place-value'],q:'Nibs looks at 1206 and says: "Zero is nothing, so just write 126! Squawk." What do you tell him?',
      opts:['Keep the 0. It holds the empty cups place.',{t:'Zero is nothing, so it is fine to leave it out',m:'plv-dropzero'},{t:'Packing pebbles in boxes makes fewer pebbles, so 126 is fine',m:'plv-regroup'}],a:0,
      why:'Without the 0, 1206 would shrink to 126. The 0 holds the empty cups place, so the 1 and the 2 stay where they belong. Packing never changes how many pebbles there are.'},
    {type:'num',c:'plv-groups',q:'Bundle all 243 pebbles into cups of 10, before you make any crates. How many cups do you fill?',
      a:24,unit:'cups',min:0,max:40,step:1,wrong:{'4':'plv-facevalue','2':'plv-facevalue'},
      why:'243 is 24 groups of 10, with 3 left over. So you fill 24 cups, and 3 pebbles stay loose.'},
    {c:'plv-groups',uses:['place-value'],q:'In 243, the 2 stands in the crates place. What is that 2 worth?',
      opts:['200 pebbles',{t:'2 pebbles, because the digit is 2',m:'plv-facevalue'},{t:'20 pebbles, because a crate holds 10',m:'plv-crate'}],a:0,
      why:'Each crate holds 10 cups of 10 pebbles, which is 100. So 2 crates are worth 200. The place decides what the 2 is worth.'},
    {type:'fill',c:'plv-groups',q:'A cup holds 10 pebbles and a crate holds 10 cups. So a crate holds ___ pebbles.',
      bank:['100',{t:'20',m:'plv-crate'},'10','1000'],a:'100',
      why:'10 cups of 10 pebbles is 10 × 10 = 100 pebbles.'},
    {type:'order',c:'plv-groups',q:'Put the packing steps in order, from the heap to the number.',
      items:['Bundle every 10 loose pebbles into a cup','Pack every 10 cups into a crate','Pack every 10 crates into a box','Read the board to get the number'],
      why:'Smallest groups first: cups, then crates, then boxes. Then read each column to build the number.'},
    {c:'plv-zero',hard:true,q:'Write ten thousand and seven in digits.',
      opts:['10,007',{t:'10,0007',m:'plv-chunks'},{t:'1,007',m:'plv-dropzero'}],a:0,
      why:'Ten thousand is 10,000. Add 7 loose ones to get 10,007. The empty thousands, hundreds and tens places each need a 0 to hold them.'}
  ],

  more:[
    {type:'num',c:'plv-groups',q:'Mo has 1 crate of 100 pebbles, 3 cups of 10 and 7 loose pebbles. How many pebbles is that?',a:137,unit:'pebbles',min:0,max:400,step:1,wrong:{'11':'plv-facevalue'},
      why:'1 crate is 100, 3 cups are 30 and there are 7 loose. 100 + 30 + 7 = 137.'},
    {c:'plv-groups',q:'Kofi packs 10 loose pebbles into 1 cup. What happens to the number of pebbles Kofi has?',
      opts:['It stays the same, as they only moved',{t:'It goes down by 9, as 10 turn into 1',m:'plv-regroup'},{t:'It goes up, as a whole cup is bigger',m:'plv-regroup'}],a:0,
      why:'Nothing is added and nothing is taken away. The 10 pebbles are just inside a cup now.'},
    {type:'num',c:'plv-zero',q:'A jar has 1 crate of 100 shells, no cups of 10 and 5 loose shells. Write the number of shells.',a:105,unit:'shells',min:0,max:600,step:1,wrong:{'15':'plv-dropzero'},
      why:'1 hundred, 0 tens and 5 ones make 105. The 0 holds the empty cups place.'},
    {c:'plv-zero',q:'Which one is three thousand and forty, written in digits?',
      opts:[{t:'340',m:'plv-dropzero'},{t:'300040',m:'plv-chunks'},'3040'],a:2,
      why:'3 thousands, 0 hundreds, 4 tens and 0 ones make 3040. Each empty place needs a 0.'}
  ],
  recall:[
    {c:'plv-zero',q:'A shell stall packs shells in cups of 10 and crates of 10 cups. It has 3 crates, 0 cups and 5 loose shells. How many shells is that?',
      opts:['305',{t:'35',m:'plv-dropzero'},{t:'503',m:'plv-backwards'},{t:'3005',m:'plv-chunks'}],a:0,
      why:'3 crates are 300, 0 cups are 0 and 5 loose shells are 5. So the stall has 305 shells. The 0 holds the empty cups place.'},
    {c:'plv-zero',q:'Which one is two hundred and six, written in digits?',
      opts:['206',{t:'2006',m:'plv-chunks'},{t:'26',m:'plv-dropzero'}],a:0,
      why:'Two hundreds, no tens and six ones make 206. The 0 holds the empty tens place.'},
    {type:'fill',c:'plv-groups',q:'In 4721, the 7 is worth ___.',
      bank:['700',{t:'7',m:'plv-facevalue'},'70','7000'],a:'700',
      why:'The 7 stands in the hundreds place, so it counts 7 hundreds. That is 700.'}
  ],

  gadget:{id:'ten-cup-tray',name:'Ten-Cup Tray',line:'Ten cups, one crate, no lost count. Pip still counts out loud.'},

  next:{beats:[
    {who:'narrator',scene:'quay',say:'The brass box clicks open. Inside lies a big iron key. Everyone hurries out into the wind to the lighthouse door.'},
    {who:'nibs',face:'worry',say:'The key is not made of fish. I checked. Squawk.'},
    {who:'juno',face:'think',say:'The key turns, but the door still will not open. There is a panel of 12 loose tiles, and another note.'},
    {who:'dot',face:'wow',say:'It says: <b>Only numbers that make ONE rectangle may pass.</b> One rectangle? What a strange lock.'}
  ],teaser:'A door that only likes some numbers'}
});
})();
