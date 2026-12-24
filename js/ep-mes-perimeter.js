/* Maths Lab, World 3 "The Sandcastle Contest", chapter 2 (room 3.2): Fencing the Castle.
   Concepts: per-around, per-rectangle. Word: perimeter. Canvas toy: a crab walks the rope round a fence on a 1 m grid.
   Toy numbers: perimeter = 2 × (length + width): 3×3 -> 12, 5×1 -> 12, 4×2 -> 12, 1×1 -> 4, 6×4 -> 20, 6×5 -> 22. */
(function(){
PL.word({id:'perimeter',w:'perimeter',say:'per-IM-uh-ter',room:'3.2',
  mean:'The distance all the way round the edge of a shape. Walk round it and add up every side.',
  ex:'The rope fence is 3 m by 3 m, so its perimeter is 3 + 3 + 3 + 3 = 12 m.',
  root:'From two Greek words: peri, which means around, and metron, which means measure. So it is the measure around.',
  formal:'The perimeter of a shape is the total length of its boundary. For a rectangle it is 2 × (length + width).'});

NEXT.concept({id:'per-around',name:'Perimeter: all the way round',world:'measure',room:'3.2',
  sum:'The perimeter is the distance all the way round a shape. Walk round it and add every side. A 3 m by 3 m fence has a perimeter of 3 + 3 + 3 + 3 = 12 m.',
  dinner:'A rope goes round a garden that is 4 m by 2 m. How could you work out how much rope it needs?',
  home:'Lay string round a book. Measure the string with a ruler, then measure each side of the book and add them. Do you get the same answer?'});
NEXT.concept({id:'per-rectangle',name:'Perimeter of a rectangle',world:'measure',room:'3.2',
  sum:'In a rectangle opposite sides match, so add the length and the width, then double it. Different rectangles can have the same perimeter: 3 by 3 and 5 by 1 both have 12 m.',
  dinner:'Can you find two different rectangles that both need exactly 12 m of rope?',
  home:'Take 12 straws or 12 lolly sticks. Make as many different rectangles as you can using all of them. How long and wide is each one?'});

NEXT.misc({id:'per-area',c:'per-around',
  kid:'Multiplying the sides counts the squares INSIDE a shape. Rope goes round the outside, so you add the sides instead.',
  parent:'Your child multiplies length by width to find the distance round, which is the area rule.',
  talk:'Ask: if you walk round the edge of a 4 by 2 garden, how far do you walk? Which sides do you pass?'});
NEXT.misc({id:'per-twosides',c:'per-rectangle',
  kid:'Length + width only gets you half way round. A rectangle has two long sides and two short sides, so double it.',
  parent:'Your child adds only the two sides written on the picture and forgets the matching sides.',
  talk:'Ask: if you start at one corner and walk all the way back to it, how many sides do you walk along?'});
NEXT.misc({id:'per-threesides',c:'per-around',
  kid:'A fence has four sides, and the last one is easy to forget. Count the sides as you walk: one, two, three, four.',
  parent:'Your child adds three sides of the rectangle and misses the fourth.',
  talk:'Ask: draw a rectangle and trace round it with a finger. How many sides did you touch?'});
NEXT.misc({id:'per-edgesquares',c:'per-around',
  kid:'The squares along the edge are not the same as the rope. A corner square has two sides on the rope, so the rope is longer than the count.',
  parent:'Your child counts the squares touching the edge instead of the metres of rope.',
  talk:'Ask: a 3 by 3 fence touches 8 squares. How many metres of rope does it need? Why is that different?'});
NEXT.misc({id:'per-longest',c:'per-rectangle',
  kid:'A long, thin fence looks like it needs the most rope, but it is the sides added up that count. 6 by 1 needs less than 4 by 4.',
  parent:'Your child judges perimeter by which shape looks longest.',
  talk:'Ask: which needs more rope, a 6 by 1 fence or a 4 by 4 fence? Add the sides to find out.'});
NEXT.misc({id:'per-cutshorter',c:'per-around',
  kid:'Cutting a square out of a corner does not shorten the rope. You lose two bits of side, and the notch gives back two bits of the same length, so the distance round stays the same.',
  parent:'Your child thinks that cutting a piece out of a shape must make its perimeter smaller.',
  talk:'Ask: cut a small square out of the corner of a piece of paper, not a slanted snip. Trace round the edge with a finger. Did the distance round get shorter?'});

NEXT.episode({
  id:'mes-perimeter',title:'Fencing the Castle',world:'measure',room:'3.2',age:'8+',scene:'sandbeach',
  concepts:['per-around','per-rectangle'],words:['perimeter'],

  hook:[
    {who:'narrator',say:'On Pebblewick beach the sand is marked in 1 m squares with string. Two rope fences now stand in it: a neat square and a long, thin strip.'},
    {who:'pip',face:'think',say:'I am counting the squares along the edge of the square fence. One, two, three... eight! And the long fence touches only five.'},
    {who:'hector',face:'smug',say:'Pheep! Rule 1 says exactly 12 m of rope. I have measured the rope three times, to be fair. Twelve, twelve and twelve again.'},
    {who:'nibs',face:'happy',say:'Eight squares is less than twelve. So Starfish saved rope! And Limpet saved even more. Squawk.'},
    {who:'juno',face:'smug',say:'Code name: Operation Same Rope. One fence is short and fat. The other is long and thin. Riddle me this: could both really use the same rope?'},
    {who:'dot',face:'think',say:'Do not trust your eyes. Trust your feet. Let us walk the rope and see how far it goes.'},
    {who:'pip',face:'worry',say:'Wait, wait, wait! Which fence is longer all the way round?'}
  ],

  predict:{q:'Starfish fenced 3 m by 3 m. Limpet fenced 5 m by 1 m. Which used more rope?',c:'per-around',truth:'same',opts:[
    {k:'same',label:'The same: 12 m each',icon:'<svg viewBox="0 0 100 100"><text x="50" y="66" font-size="44" font-weight="700" text-anchor="middle" fill="#17395c">=</text></svg>'},
    {k:'limpet',label:'Limpet: it is longer',icon:'<svg viewBox="0 0 100 100"><rect x="6" y="42" width="88" height="16" fill="#f1dfae" stroke="#8a5a34" stroke-width="4"/></svg>',m:'per-longest'},
    {k:'starfish',label:'Starfish: it holds more sand',icon:'<svg viewBox="0 0 100 100"><rect x="22" y="22" width="56" height="56" fill="#f1dfae" stroke="#8a5a34" stroke-width="4"/></svg>',m:'per-area'}]},

  toyTip:'Pick a length and a width, then press Walk the rope. Try Our castles to walk both fences. Switch on Show the sides to see each side.',

  toy:function(api){
    var S=api.state;
    S.len=3;S.wid=3;S.d=0;S.walk=false;S.sides=false;S.ours=false;S.done=false;S.t=0;S.lastM=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function total(){return S.ours?12:2*(S.len+S.wid);}
    function clear(){S.d=0;S.walk=false;S.done=false;S.lastM=0;}
    api.stepper('Length (m)',1,6,3,function(v){S.len=v;clear();});
    api.stepper('Width (m)',1,5,3,function(v){S.wid=v;clear();});
    api.button('Walk the rope ▶',function(){
      S.d=0;S.lastM=0;S.done=false;S.walk=true;snd('whoosh');
    },'go big');
    api.toggle('Show the sides',function(on){S.sides=on;});
    api.toggle('Our castles',function(on){S.ours=on;clear();});
    api.button('Start again',function(){clear();});

    api.onTick(function(dt){
      S.t+=dt;
      if(!S.walk)return;
      S.d+=dt*5;
      var m=Math.floor(S.d+1e-6),T=total();
      if(m>S.lastM&&m<T){S.lastM=m;snd('tap');}
      if(S.d>=T){
        S.d=T;S.walk=false;S.done=true;S.lastM=T;snd('ding');
        if(S.ours){
          api.ran({length:3,width:3,perimeter:12,ours:true});
          api.say('Starfish: 3 + 3 + 3 + 3 = <b>12 m</b>. Limpet: 5 + 1 + 5 + 1 = <b>12 m</b>. The same rope!','juno');
        }else{
          api.ran({length:S.len,width:S.wid,perimeter:T});
          api.say(S.len+' + '+S.wid+' + '+S.len+' + '+S.wid+' = <b>'+T+' m</b> all the way round.','dot');
        }
      }
    });

    function crab(x,y){
      y+=Math.sin(S.t*12)*1.5;
      ctx.strokeStyle='#c0392b';ctx.lineWidth=2;
      for(var s=-1;s<=1;s+=2)for(var k=0;k<3;k++){ctx.beginPath();ctx.moveTo(x+s*6,y+2);ctx.lineTo(x+s*(13+k*2),y+7+k*2);ctx.stroke();}
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.ellipse(x,y,10,7,0,0,7);ctx.fill();
      dot(x-4,y-7,2.6,'#fff');dot(x+4,y-7,2.6,'#fff');dot(x-4,y-7,1.1,'#17212b');dot(x+4,y-7,1.1,'#17212b');
    }
    function pointAt(L,W,d){
      if(d<=L)return [d,0];
      if(d<=L+W)return [L,d-L];
      if(d<=2*L+W)return [L-(d-L-W),W];
      return [0,W-(d-2*L-W)];
    }
    /* one fence: grid squares, rope walked so far, pegs, optional side labels */
    function fence(ox,oy,c,L,W,d,showCrab){
      var i,x,y;
      ctx.fillStyle='#ead39a';ctx.fillRect(ox,oy,L*c,W*c);
      for(i=0;i<=L;i++)line2(ox+i*c,oy,ox+i*c,oy+W*c,'rgba(120,90,40,.45)',1);
      for(i=0;i<=W;i++)line2(ox,oy+i*c,ox+L*c,oy+i*c,'rgba(120,90,40,.45)',1);
      line2(ox,oy,ox+L*c,oy,'#b08a4a',2,[6,4]);line2(ox+L*c,oy,ox+L*c,oy+W*c,'#b08a4a',2,[6,4]);
      line2(ox+L*c,oy+W*c,ox,oy+W*c,'#b08a4a',2,[6,4]);line2(ox,oy+W*c,ox,oy,'#b08a4a',2,[6,4]);
      var cs=[[0,0],[L,0],[L,W],[0,W],[0,0]],run=0,j;
      for(j=0;j<4;j++){
        var a=cs[j],b=cs[j+1],len=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]);
        if(d>run){
          var f=Math.min(1,(d-run)/len);
          line2(ox+a[0]*c,oy+a[1]*c,ox+(a[0]+(b[0]-a[0])*f)*c,oy+(a[1]+(b[1]-a[1])*f)*c,'#b8742a',6);
        }
        run+=len;
      }
      for(i=1;i<=Math.floor(d);i++){var q=pointAt(L,W,i);dot(ox+q[0]*c,oy+q[1]*c,3,'#fff6dc');}
      for(j=0;j<4;j++)rr2(ox+cs[j][0]*c-6,oy+cs[j][1]*c-6,12,12,3),ctx.fillStyle='#8a5a34',ctx.fill();
      if(S.sides){
        txt(L+' m',ox+L*c/2,oy-9,20,'#17395c','center','800');
        txt(L+' m',ox+L*c/2,oy+W*c+22,20,'#17395c','center','800');
        txt(W+' m',ox-10,oy+W*c/2+7,20,'#17395c','right','800');
        txt(W+' m',ox+L*c+10,oy+W*c/2+7,20,'#17395c','left','800');
      }
      if(showCrab&&(S.walk||d>0)){var p=pointAt(L,W,d);crab(ox+p[0]*c,oy+p[1]*c-3);}
    }

    api.onDraw(function(){
      ctx.fillStyle='#f3e3b0';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#8fd0e8';ctx.fillRect(0,0,520,8);
      var T=total(),n=Math.floor(S.d+1e-6);
      if(S.ours){
        fence(62,112,42,3,3,S.d,true);
        fence(250,112+84,42,5,1,S.d,true);
        txt(S.done?'Both fences: 12 m':'Rope so far: '+n+' m',260,40,24,'#17395c','center','800');
        txt('Starfish '+(S.done?'12':n)+' m',62+63,296,20,'#17395c','center','800');
        txt('Limpet '+(S.done?'12':n)+' m',250+105,296,20,'#17395c','center','800');
      }else{
        var c=40,ox=(520-S.len*c)/2,oy=80+(5-S.wid)*20;
        fence(ox,oy,c,S.len,S.wid,S.d,true);
        txt(S.done?'All the way round: '+T+' m':(S.walk||S.d>0?'Rope so far: '+n+' m':S.len+' m by '+S.wid+' m. Press Walk the rope.'),260,40,24,'#17395c','center','800');
      }
    });
    api.cleanup=function(){S.walk=false;};
  },

  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='same')return 'You said the same. Yes! The crab walked both fences and each one needs 12 m of rope.';
      if(E.pred==='limpet')return 'You said Limpet, because it is longer. Interesting! Let us check the walk: the long fence is thin, so it has a very short far end.';
      return 'You said Starfish, because it holds more sand. Interesting! But rope goes round the outside, not inside. The walk shows the rope.';
    }},
    {who:'hector',face:'wow',say:'Starfish: 3 + 3 + 3 + 3 = 12 m. Limpet: 5 + 1 + 5 + 1 = 12 m. Both use the same rope, so Rule 1 is fair. Pheep!'},
    {who:'dot',face:'think',say:'The distance all the way round a shape is its {{perimeter}}. You walk the edge and add every side.'},
    {who:'juno',face:'smug',say:function(E){var L=E.last||{};
      if(L.perimeter&&!L.ours)return 'On your last walk, '+L.length+' m by '+L.width+' m, the perimeter was '+L.perimeter+' m. Code name: Round Trip.';
      return 'Code name: Round Trip. Every walk ends back at the first peg.';}},
    {who:'dot',face:'happy',say:'Here is a short cut, after the walking. A rectangle has matching opposite sides. So add the length and the width: 3 + 3 = 6. Then double it: 12.'},
    {who:'nibs',face:'worry',say:'I walked my own fence. Now my feet are tangled in the rope. Squawk.'},
    {who:'pip',face:'think',say:'Wait, wait, wait! Counting squares along the edge gave me 8, not 12. Why did that go wrong?'}
  ],

  why:[
    {q:'But WHY does counting the squares along the edge not work?',a:'A 3 by 3 fence touches 8 squares, but it needs 12 m. Each corner square has 2 metres of rope along it: one on each of two sides.'},
    {q:'But WHY can we add the length and width, then double it?',a:'A rectangle’s opposite sides are the same length. So the walk is length, width, length, width. That is two lots of (length + width).'},
    {q:'But WHY can a square and a long strip have the same perimeter?',a:'The rope only measures the distance round. A fat fence and a thin fence can have the same distance round, even with very different shapes.'}
  ],

  worked:{intro:'Watch me find a perimeter. Then you help me with one. Then you do one on your own!',
    q:'A plot is 4 m long and 3 m wide. How much rope does it need?',
    steps:['The sides are 4, 3, 4 and 3 m.','Length + width: 4 + 3 = 7.','Double it: 7 + 7 = 14 m.'],
    a:'The rope goes all the way round: 4 + 3 + 4 + 3 = 14 m.'},
  fade:[
    {q:'A plot is 5 m long and 2 m wide.',
      steps:['The sides are 5, 2, 5 and 2 m.','Length + width: 5 + 2 = 7.','Double it: 7 + 7 = 14 m.'],blank:2,
      ask:{type:'num',c:'per-rectangle',q:'Finish the last step: how much rope for 5 m by 2 m?',a:14,unit:'m',min:0,max:30,step:1,wrong:{'7':'per-twosides'},
        hint:'You have 5 + 2 = 7. That is only half the way round.',why:'Double 7 is 14, because there are two long sides and two short sides.'}},
    {q:'A plot is 6 m long and 3 m wide.',
      steps:['The sides are 6, 3, 6 and 3 m.','Length + width: 6 + 3 = 9.','Double it: 9 + 9 = 18 m.'],
      ask:{type:'num',c:'per-rectangle',q:'How much rope for a plot 6 m by 3 m?',a:18,unit:'m',min:0,max:30,step:1,
        hint:'Add length and width, then double.',why:'6 + 3 = 9. Double it: 18 m.'}}
  ],

  turn:[
    {type:'teach',c:'per-around',uses:['perimeter'],
      q:'Nibs says: “A 4 m by 2 m plot needs 4 × 2 = 8 m of rope! Squawk.” What do we teach him?',
      opts:['4 + 2 + 4 + 2 = 12 m',{t:'Multiply the sides: 4 × 2 = 8 m',m:'per-area'},{t:'Count the 8 squares on the edge',m:'per-edgesquares'}],a:0,
      why:'Rope goes all the way round, so add every side: 4 + 2 + 4 + 2 = 12 m. Multiplying counts the squares inside, and the edge count misses what the corners need.'},
    {type:'num',c:'per-rectangle',q:'A plot is 6 m by 2 m. How much rope goes round it?',a:16,unit:'m',min:0,max:30,step:1,
      wrong:{'12':'per-area','8':'per-twosides','14':'per-threesides'},hint:'Walk all four sides: 6, 2, 6, 2.',
      why:'6 + 2 + 6 + 2 = 16 m. Doubling 6 + 2 gives the same.'},
    {c:'per-rectangle',q:'Which fence needs the most rope: 6 m by 1 m, 4 m by 4 m, or 5 m by 2 m?',
      opts:['4 m by 4 m',{t:'6 m by 1 m: it is the longest',m:'per-longest'},'5 m by 2 m'],a:0,
      why:'4 m by 4 m needs 4 + 4 + 4 + 4 = 16 m. The other two each need 14 m. The long, thin one looks biggest but needs less.'},
    {type:'order',c:'per-around',q:'Walk round a 4 m by 3 m fence. Put the steps in order.',items:['Walk one long side: 4 m','Walk a short side: 4 + 3 = 7 m','Walk the other long side: 7 + 4 = 11 m','Walk the last short side: 11 + 3 = 14 m'],
      why:'Walk round the fence one side at a time and keep a running total: 4, then 7, then 11, then 14 m. Each total builds on the one before.'},
    {type:'num',c:'per-around',hard:true,q:'Brain-buster: a 4 m by 3 m plot has a 1 m by 1 m square cut from one corner. How much rope now?',a:14,unit:'m',min:0,max:20,step:1,
      wrong:{'12':'per-cutshorter','13':'per-cutshorter'},hint:'Walk round the new shape: the notch moves two sides inward, it does not remove them.',
      why:'The two short cuts inward replace the corner exactly: still 4 + 3 + 4 + 3 = 14 m.'},
    {type:'num',c:'per-rectangle',transfer:true,q:'A photo frame is 20 cm by 10 cm. How much ribbon goes round the edge?',a:60,unit:'cm',min:0,max:200,step:10,
      wrong:{'30':'per-twosides','200':'per-area'},hint:'Two long sides and two short sides.',
      why:'20 + 10 + 20 + 10 = 60 cm. Adding 20 + 10 gives only 30, which is half way round.'}
  ],

  more:[
    {type:'num',c:'per-around',q:'A pen for crabs has three sides: 7 m, 5 m and 6 m. How much rope goes all the way round it?',a:18,unit:'m',min:0,max:50,step:1,
      why:'Perimeter means all the way round, so add every side: 7 + 5 + 6 = 18 m.'},
    {c:'per-around',q:'A plot has four sides: 6 m, 3 m, 5 m and 4 m. Which sum gives its perimeter?',
      opts:[{t:'6 + 3 + 5 = 14 m',m:'per-threesides'},{t:'6 × 4 = 24 m',m:'per-area'},'6 + 3 + 5 + 4 = 18 m'],a:2,
      why:'Walk all the way round and add all four sides: 6 + 3 + 5 + 4 = 18 m.'},
    {type:'num',c:'per-rectangle',q:'A rectangular garden is 9 m long and 4 m wide. What is its perimeter?',a:26,unit:'m',min:0,max:60,step:1,wrong:{'13':'per-twosides'},
      why:'Length plus width is 9 + 4 = 13. Double it for the other two sides: 26 m.'},
    {c:'per-rectangle',q:'One fence is 5 m by 4 m. Another is 8 m by 1 m. Which one needs more rope?',
      opts:['They tie: each one needs 18 m',{t:'8 m by 1 m, as it is the longer',m:'per-longest'},'5 m by 4 m, as it is wider'],a:0,
      why:'5 + 4 + 5 + 4 = 18 m, and 8 + 1 + 8 + 1 = 18 m. Different shapes can have the same perimeter.'}
  ],

  recall:[
    {type:'num',c:'unt-convert',q:'A ribbon is 4 cm long. How many millimetres is that?',a:40,unit:'mm',min:0,max:400,step:10,wrong:{'400':'unt-cm-mm'},
      why:'There are 10 mm in each centimetre. 4 lots of 10 make 40 mm.'},
    {c:'unt-choose',q:'Which unit would you use for the length of a swimming pool?',
      opts:['Metres (m)',{t:'Kilometres (km)',m:'unt-bigunit'},{t:'Millimetres (mm)',m:'unt-smallunit'}],a:0,
      why:'A pool is about as long as a row of 20 children lying head to toe. That is metres. A kilometre is a long walk, and a millimetre is tiny.'},
    {c:'pri-factor',q:'Which of these is a factor of 15?',
      opts:['5',{t:'30',m:'pri-factormultiple'},'4'],a:0,
      why:'5 is a factor of 15, because 3 rows of 5 fill 15 exactly. 30 is a multiple of 15, not a factor. 4 leaves some over.'}
  ],

  gadget:{id:'rope-fence',name:'Rope Fence',line:'Exactly 12 m of rope and four pegs. Nibs tied a bow in it.'},

  next:{beats:[
    {who:'hector',face:'worry',say:'Same rope, 12 m each. Fair. But look! The square fence holds far more beach. Did Team Starfish sneak extra space?'},
    {who:'juno',face:'think',say:'Same rope, but more space inside? That sounds impossible. Riddle me that.'},
    {who:'dot',face:'happy',say:'Let us test it. Hector has a pile of square beach towels, each 1 m by 1 m.'}
  ],teaser:'Same rope, more beach?'}
});
})();
