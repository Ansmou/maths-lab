/* Maths Lab, World 5, chapter 1 (room 5.1): Across, Then Up. Coordinates in the first quadrant.
   Toy numbers (scripted, never random): hut map 8 lines across (0 to 8), 6 lines up (0 to 6).
   (0, 0) hut; (3, 0) stile; (0, 3) weather mast; (2, 5) lighthouse; (5, 2) bandstand; (7, 1) beach huts; (4, 4) lookout bench; (6, 3) boathouse.
   Pings in order: 5, 2 / 7, 1 / 4, 4 / OFF MAP. The pin walks across first, then up, 0.25 s a step, at most 14 steps.
   Nibs's pin goes to the swapped point: 5, 2 puts him at the lighthouse (2, 5). */
(function(){
PL.word({id:'coordinates',ur:'محددات',w:'coordinates',say:'koh-OR-din-its',room:'5.1',
  mean:'The two numbers that tell you where a place is on a squared map. The first says how far across, the second how far up, counting from the corner.',
  ex:'The coordinates of the bandstand are (5, 2): 5 across, then 2 up.',
  root:'From Latin words for "ordered together": the two numbers work as a pair, in order.',
  formal:'The across number is called the x-coordinate and the up number the y-coordinate. They are written in brackets as (x, y).'});
PL.word({id:'origin',ur:'مبدا',w:'origin',say:'OR-ih-jin',room:'5.1',
  mean:'The corner where you start counting, written (0, 0). Every place on the map is counted from the origin.',
  ex:'On Gale’s map the hut sits at the origin, the bottom-left corner.',
  root:'From a Latin word for "beginning" or "rising".',
  formal:'The origin is the point (0, 0), where the two axes meet.'});
PL.word({id:'axis',ur:'محور',w:'axis',say:'AX-iss',room:'5.1',
  mean:'One of the two lines you count along: the bottom line for across, the side line for up. Two of them are called axes.',
  ex:'The stile is at 3 across and 0 up, so it sits on the bottom axis.',
  root:'A Latin word for the pole a wheel turns on.',
  formal:'The across axis is the x-axis and the up axis is the y-axis.'});

NEXT.concept({id:'crd-point',name:'Across first, then up',world:'balloon',room:'5.1',
  sum:'Two numbers find a place on a squared map. Start at the corner, (0, 0). The first number says how far across, the second how far up. (5, 2) and (2, 5) are different places.',
  dinner:'On a squared map, where is (5, 2)? Is (2, 5) the same place? Why does everyone need the same order?',
  home:'Draw a squared map of your room on paper. Pick 3 things in it and write each place as two numbers, across first, then up. Ask someone to find them.'});
NEXT.concept({id:'crd-lines',name:'Points sit where lines cross',world:'balloon',room:'5.1',
  sum:'A place is where two grid lines cross, not a square. Count the jumps along the lines from 0. A 0 puts the point on an edge line: up 0 is the bottom line.',
  dinner:'Where is (3, 0) on a squared map? Why does a 0 keep you on the edge?',
  home:'Play ship-hunt on squared paper: hide three ships on line crossings. Your friend calls out two numbers to find them, across first.'});

NEXT.misc({id:'crd-swap',c:'crd-point',
  kid:'The first number is across, the second is up. Going up first sends you to a different place. Remember: along the corridor, then up the stairs.',
  parent:'Children read (5, 2) as up 5 and across 2, perhaps because they read the bigger number or the vertical first.',
  talk:'Ask: if I say 5, 2, which way do we go first? What would happen if two friends used different orders?'});
NEXT.misc({id:'crd-samepoint',c:'crd-point',
  kid:'(5, 2) and (2, 5) have the same numbers but they are two different places. The order matters.',
  parent:'Children think a pair of numbers names one place whichever way round it is written.',
  talk:'Ask: where are (5, 2) and (2, 5) on the map? Are they close together or far apart?'});
NEXT.misc({id:'crd-squares',c:'crd-lines',
  kid:'A point sits where two lines cross, not inside a square. A square has four corners, so it could not tell you which one.',
  parent:'Children count squares and put the point in the middle of one, as in some board games.',
  talk:'Ask: how many corners does a square have? So which corner would the numbers mean?'});
NEXT.misc({id:'crd-fromone',c:'crd-lines',
  kid:'Start counting at the corner, (0, 0), as zero. Count the jumps along the line. If you count the corner as 1, your count comes out one wrong.',
  parent:'Children count the starting line as 1, as they would when counting objects, so their count comes out one wrong.',
  talk:'Ask: how many jumps do you make to go from 0 to 3 on a ruler? Is the 0 mark a jump?'});
NEXT.misc({id:'crd-zeroline',c:'crd-lines',
  kid:'A 0 means do not move that way. (3, 0) is across 3 and up nothing, so it sits on the bottom line. It is still on the map.',
  parent:'Children think a point with a 0 is off the map, or that a point such as (3, 0) is on the up line.',
  talk:'Ask: if I go across 3 and up 0, did I leave the bottom line? Where did I end?'});
NEXT.misc({id:'crd-onenumber',c:'crd-point',
  kid:'One number is not enough. It only tells you how far across, so the place could be anywhere up that line. You need two numbers.',
  parent:'Children think a single number, perhaps the biggest, is enough to find a place.',
  talk:'Ask: if I only say 5 across, how many places could I mean? What else do you need to know?'});

NEXT.episode({
  id:'gr-map',title:'Across, Then Up',world:'balloon',room:'5.1',age:'8+',scene:'cliffpath',guest:'gale',
  serial:'The Case of the Runaway Balloon',opener:'A weather balloon has run away. It beeps two numbers. Where is it?',
  concepts:['crd-point','crd-lines'],words:['coordinates','origin','axis'],
  hook:[
    {who:'narrator',scene:'workshop',fx:'wind',say:'Next morning the wind rattles the workshop window. Knock, knock! On the step stands a woman. Her striped scarf blows sideways, and it keeps doing that when she steps inside.'},
    {who:'gale',face:'cheer',say:'You found my note! I am Professor Gale, and I study the weather. Log entry: one cosy workshop, one boy with a bucket.'},
    {who:'pip',face:'wow',say:'Is this about the white balloon? We saw it last night!'},
    {who:'gale',face:'worry',say:'Yes! Nimbus slipped its post. It floats because it is filled with helium, a gas lighter than air. A loose balloon can end up as litter that harms birds, so we must get it back.'},
    {who:'gale',scene:'cliffpath',face:'think',holds:{gale:'sky-box'},say:'Nimbus carries this sky-box, which beeps where the balloon is. My hut map is pinned by the door. My hut is the corner at the bottom left. Listen! Beep: <b>5, 2</b>.'},
    {who:'pip',face:'cheer',say:'Five up, two across: the lighthouse! Follow me!'},
    {who:'juno',face:'think',say:'Wait, Pip! I am holding your sleeve. Five up and two across? Or two up and five across?'},
    {who:'nibs',face:'smug',say:'A giant flying fish. I will catch it. Squawk.'},
    {who:'dot',face:'think',say:'Interesting! Two numbers, and two ways to read them. Which number comes first?'}
  ],
  predict:{q:'The sky-box beeps 5, 2. Where is Nimbus?',c:'crd-point',truth:'band',opts:[
    {k:'band',label:'Over the bandstand: 5 across, 2 up',icon:'<svg viewBox="0 0 100 100"><polygon points="14,40 50,14 86,40" fill="#c0563a"/><rect x="20" y="40" width="6" height="34" fill="#f6efe0"/><rect x="47" y="40" width="6" height="34" fill="#f6efe0"/><rect x="74" y="40" width="6" height="34" fill="#f6efe0"/><rect x="12" y="74" width="76" height="10" fill="#8a6a44"/></svg>'},
    {k:'light',label:'Over the lighthouse: 5 up, 2 across',icon:'<svg viewBox="0 0 100 100"><polygon points="36,86 64,86 58,28 42,28" fill="#f6efe0" stroke="#17395c" stroke-width="2"/><rect x="40" y="50" width="20" height="10" fill="#e2574c"/><rect x="38" y="18" width="24" height="12" fill="#ffd36b"/><polygon points="36,18 50,6 64,18" fill="#c0563a"/></svg>',m:'crd-swap'},
    {k:'both',label:'Either one: same numbers',icon:ART.prop('weather-balloon'),m:'crd-samepoint'}]},
  toyTip:'Set Across and Up, then press Go there. Try Next ping, and see where Nibs goes.',
  toy:function(api){
    var S=api.state;
    var C=42,X0=38,Y0=292,W=8,H=6;
    var LAND=[
      {n:'hut',s:'hut',a:0,u:0},{n:'stile',s:'stile',a:3,u:0},{n:'weather mast',s:'mast',a:0,u:3},
      {n:'lighthouse',s:'lighthouse',a:2,u:5},{n:'bandstand',s:'bandstand',a:5,u:2},{n:'beach huts',s:'beach huts',a:7,u:1},
      {n:'lookout bench',s:'bench',a:4,u:4},{n:'boathouse',s:'boathouse',a:6,u:3}
    ];
    var PINGS=['5, 2','7, 1','4, 4','OFF MAP'];
    S.across=0;S.up=0;S.ping=0;S.nums=false;S.nibs=false;
    S.pos=[0,0];S.path=[];S.wt=0;S.walk=false;S.ta=0;S.tu=0;S.t=0;S.did=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function find(a,u){var i;for(i=0;i<LAND.length;i++)if(LAND[i].a===a&&LAND[i].u===u)return LAND[i];return null;}
    function px(a){return X0+a*C;}
    function py(u){return Y0-u*C;}
    function icon(k,x,y){
      ctx.lineWidth=1.5;ctx.strokeStyle='#17395c';
      if(k==='hut'){ctx.fillStyle='#f6efe0';ctx.fillRect(x-1,y-14,16,12);ctx.strokeRect(x-1,y-14,16,12);ctx.fillStyle='#c0563a';ctx.beginPath();ctx.moveTo(x-4,y-14);ctx.lineTo(x+7,y-23);ctx.lineTo(x+18,y-14);ctx.closePath();ctx.fill();ctx.stroke();}
      else if(k==='stile'){ctx.fillStyle='#8a6a44';ctx.fillRect(x-12,y-16,5,16);ctx.fillRect(x+7,y-16,5,16);ctx.fillRect(x-12,y-11,24,4);ctx.strokeRect(x-12,y-11,24,4);}
      else if(k==='mast'){line2(x+8,y-4,x+8,y-26,'#5a6a7a',3);line2(x+1,y-21,x+15,y-21,'#5a6a7a',3);circ(x+8,y-26,3,'#e2574c');}
      else if(k==='lighthouse'){ctx.fillStyle='#f6efe0';ctx.beginPath();ctx.moveTo(x-8,y-2);ctx.lineTo(x+8,y-2);ctx.lineTo(x+5,y-24);ctx.lineTo(x-5,y-24);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#e2574c';ctx.fillRect(x-6.5,y-15,13,5);ctx.fillStyle='#ffd36b';ctx.fillRect(x-5,y-30,10,6);ctx.fillStyle='#c0563a';ctx.beginPath();ctx.moveTo(x-7,y-30);ctx.lineTo(x,y-36);ctx.lineTo(x+7,y-30);ctx.closePath();ctx.fill();}
      else if(k==='bandstand'){ctx.fillStyle='#8a6a44';ctx.fillRect(x-13,y-5,26,5);ctx.fillStyle='#f6efe0';ctx.fillRect(x-11,y-20,3,15);ctx.fillRect(x+8,y-20,3,15);ctx.fillStyle='#c0563a';ctx.beginPath();ctx.moveTo(x-15,y-20);ctx.lineTo(x,y-32);ctx.lineTo(x+15,y-20);ctx.closePath();ctx.fill();ctx.stroke();}
      else if(k==='beach huts'){ctx.fillStyle='#4c86c6';ctx.fillRect(x-14,y-16,13,14);ctx.fillStyle='#ffd36b';ctx.fillRect(x+1,y-16,13,14);ctx.strokeRect(x-14,y-16,13,14);ctx.strokeRect(x+1,y-16,13,14);ctx.fillStyle='#e2574c';ctx.fillRect(x-14,y-19,28,3);}
      else if(k==='bench'){ctx.fillStyle='#8a6a44';ctx.fillRect(x-12,y-14,24,4);ctx.fillRect(x-12,y-8,24,4);ctx.fillRect(x-11,y-4,3,6);ctx.fillRect(x+8,y-4,3,6);}
      else if(k==='boathouse'){ctx.fillStyle='#a8703a';ctx.fillRect(x-12,y-14,24,12);ctx.strokeRect(x-12,y-14,24,12);ctx.fillStyle='#5a6a7a';ctx.beginPath();ctx.moveTo(x-15,y-14);ctx.lineTo(x,y-26);ctx.lineTo(x+15,y-14);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#17395c';ctx.fillRect(x-4,y-10,8,8);}
    }
    function placeOf(a,u){var l=find(a,u);return l?l.n:'';}
    function finish(){
      var l=find(S.ta,S.tu);
      S.walk=false;S.pos=[S.ta,S.tu];S.did=true;
      snd(l?'ding':'tap');
      api.ran({across:S.ta,up:S.tu,place:l?l.n:'no landmark here'});
      if(l)api.say('The '+l.n+'! '+S.ta+' across, '+S.tu+' up.','juno');
      else api.say('No landmark here: '+S.ta+' across, '+S.tu+' up.','juno');
    }
    function startAgain(){S.pos=[0,0];S.path=[];S.walk=false;S.wt=0;S.ping=0;}
    api.stepper('Across',0,8,0,function(v){S.across=v;});
    api.stepper('Up',0,6,0,function(v){S.up=v;});
    api.button('Go there ▶',function(){
      var i,j;
      S.ta=S.across;S.tu=S.up;S.path=[];
      for(i=1;i<=S.ta;i++)S.path.push([i,0]);
      for(j=1;j<=S.tu;j++)S.path.push([S.ta,j]);
      S.pos=[0,0];S.wt=0;S.walk=true;
    },'go big');
    api.button('Next ping',function(){S.ping=(S.ping+1)%PINGS.length;});
    api.toggle('Show the numbers',function(on){S.nums=on;});
    api.toggle('Nibs reads it',function(on){S.nibs=on;});
    api.button('Start again',function(){startAgain();});

    api.onTick(function(dt){
      var n,idx;
      S.t+=dt;
      if(!S.walk)return;
      S.wt+=dt;n=S.path.length;
      idx=Math.min(n,Math.floor(S.wt/.25));
      S.pos=idx===0?[0,0]:S.path[idx-1];
      if(S.wt>=.25*n+.3)finish();
    });

    api.onDraw(function(){
      var i,a,u,l,nb,idx,x,y;
      ctx.fillStyle='#cfe8f7';ctx.fillRect(0,0,520,340);
      /* the map */
      rr2(X0-6,Y0-H*C-6,W*C+12,H*C+12,8);ctx.fillStyle='#e6f2d2';ctx.fill();
      for(i=0;i<=W;i++)line2(px(i),py(0),px(i),py(H),'#9cbb86',1.5);
      for(i=0;i<=H;i++)line2(px(0),py(i),px(W),py(i),'#9cbb86',1.5);
      line2(px(0),py(0),px(W),py(0),'#17395c',3.5);
      line2(px(0),py(0),px(0),py(H),'#17395c',3.5);
      if(S.nums){
        for(i=0;i<=W;i++)txt(String(i),px(i),Y0+24,17,'#17395c','center','800');
        for(i=0;i<=H;i++)txt(String(i),X0-9,py(i)+6,17,'#17395c','right','800');
      }
      for(i=0;i<LAND.length;i++){l=LAND[i];icon(l.s==='hut'?'hut':(l.n==='lookout bench'?'bench':(l.n==='weather mast'?'mast':l.n.replace(/ /g,'')==='beachhuts'?'beach huts':l.n)),px(l.a),py(l.u));}
      /* pin trail */
      if(S.path.length){
        idx=S.walk?Math.min(S.path.length,Math.floor(S.wt/.25)):S.path.length;
        ctx.setLineDash([6,5]);ctx.strokeStyle='#e2574c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px(0),py(0));
        for(i=0;i<idx;i++)ctx.lineTo(px(S.path[i][0]),py(S.path[i][1]));
        ctx.stroke();ctx.setLineDash([]);
      }
      /* Nibs's pin: the numbers swapped */
      if(S.nibs){
        nb=[S.up,S.across];
        if(nb[0]<=W&&nb[1]<=H){
          circ(px(nb[0]),py(nb[1]),8,'#4c86c6','#ffffff',2.5);
          txt('Nibs',px(nb[0])+11,py(nb[1])-8,17,'#1f4f8f','left','800');
        }
      }
      /* the red pin */
      x=px(S.pos[0]);y=py(S.pos[1]);
      circ(x,y,9,'#e2574c','#ffffff',3);
      /* right side cards */
      panel(384,40,130,70,'rgba(255,253,246,.95)',null);
      txt('Sky-box beep:',392,62,17,'#17395c','left','800');
      txt(PINGS[S.ping],392,96,PINGS[S.ping]==='OFF MAP'?22:30,PINGS[S.ping]==='OFF MAP'?'#e2574c':'#17395c','left','800');
      panel(384,118,130,66,'rgba(255,253,246,.95)',null);
      txt('Across '+S.across,392,142,19,'#17395c','left','800');
      txt('Up '+S.up,392,170,19,'#17395c','left','800');
      panel(384,192,130,100,'rgba(255,253,246,.95)',null);
      a=S.pos[0];u=S.pos[1];
      if(!S.did&&!S.walk){
        txt('Set the steps,',392,216,17,'#17395c','left','800');
        txt('then Go there!',392,240,17,'#e2574c','left','800');
      } else {
        l=find(a,u);
        txt('Red pin at',392,214,17,'#17395c','left','800');
        txt(l?l.s:'nothing here',392,238,17,l?'#e2574c':'#5a6a7a','left','800');
        if(S.nibs){
          txt('Nibs at',392,266,17,'#1f4f8f','left','800');
          nb=find(S.up,S.across);
          txt(nb?nb.s:(S.up<=W&&S.across<=H?'nothing here':'off the map'),392,286,17,'#1f4f8f','left','800');
        }
      }
    });
    api.cleanup=function(){S.walk=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='band')return 'You said the bandstand: 5 across, 2 up. Yes! That is where Nimbus was.';
      if(E.pred==='light')return 'You said the lighthouse. Pip’s way leads home to the lighthouse, 2 across and 5 up. But Nimbus was over the bandstand.';
      return 'You said either: same numbers. Interesting! But the numbers have an order. Nimbus was over the bandstand, and the lighthouse is a different place.';
    }},
    {who:'juno',face:'think',say:'The toy walks across first, then up, so you can see the order. Any path to the same crossing gives the same place, but everyone agreed to count across first.'},
    {who:'dot',face:'happy',say:'The corner where we start is the {{origin}}, written (0, 0). The bottom line and the side line we count along are the {{axis|axes}}: one axis, two axes.'},
    {who:'gale',face:'cheer',say:'The two numbers together are the {{coordinates}} of a place. Across first, then up: along the corridor, then up the stairs. Splendid!'},
    {who:'pip',face:'wow',say:'And the stile is 3 across and 0 up. It sits right on the bottom line!'},
    {who:'dot',face:'think',say:'A 0 means do not move that way. And a place is where two lines cross, so we count the jumps along the lines.'}
  ],
  why:[
    {q:'But WHY does across come first?',a:'Everyone agreed on one order, so (5, 2) means one place for everybody. If friends used different orders, they would look in different places.'},
    {q:'But WHY do we count lines, not squares?',a:'A point is a crossing of two lines. A square has four corners, so it would not say which one you mean. A crossing is exactly one place.'},
    {q:'But WHY does the stile sit on the bottom line?',a:'Its up number is 0. Up 0 means you do not go up at all, so you stay on the bottom line.'}
  ],
  worked:{intro:'Let us find a place, one step at a time.',
    q:'The sky-box beeps 6, 3. Where is Nimbus?',
    steps:['Start at the hut, the corner (0, 0).','Go ACROSS first: 6 lines along the bottom.','Then go UP: 3 lines.','Mark where the two lines cross: (6, 3), the boathouse.'],
    a:'The boathouse, at (6, 3)'},
  fade:[
    {q:'A gull lands at (3, 5). Find it.',
      steps:['Start at (0, 0).','Across 3.','Up 5.','The gull is where across 3 meets up 5.'],blank:1,
      ask:{type:'num',q:'How many lines across do you go?',a:3,min:0,max:8,step:1,wrong:{'5':'crd-swap','4':'crd-fromone'},hint:'The FIRST number says how far across.',why:'(3, 5) means across 3, then up 5.'}},
    {q:'A crab sits at (0, 2). Where is it?',
      steps:['Across 0: do not move across.','Up 2.','It sits on the side line, 2 up.'],
      ask:{q:'Where is the crab?',opts:['On the side line, 2 up',{t:'On the bottom line, 2 across',m:'crd-zeroline'},{t:'Nowhere: 0 is off the map',m:'crd-zeroline'}],a:0,hint:'Across 0 means you do not move across at all.',why:'Across 0, up 2: the crab stays on the side line and goes up 2.'}}
  ],
  turn:[
    {type:'teach',c:'crd-point',q:'Nibs says: "5, 2 and 2, 5 have the same numbers, so they are the same place! Squawk." What do you tell him?',
      opts:['No: across comes first, so they are two places',{t:'Yes, same numbers, so the same place',m:'crd-samepoint'},{t:'Just use the 5: one number is enough',m:'crd-onenumber'}],a:0,
      hint:'Where do you go for 5, 2? Where do you go for 2, 5?',
      why:'(5, 2) is 5 across and 2 up, the bandstand. (2, 5) is 2 across and 5 up, the lighthouse. The order matters, and you need both numbers.'},
    {type:'num',c:'crd-point',q:'The boathouse is at (6, 3). How many lines UP from the bottom is it?',a:3,unit:'lines',min:0,max:8,step:1,wrong:{'6':'crd-swap','4':'crd-fromone'},
      hint:'The second number says how far up.',why:'The first number, 6, is across. The second number, 3, is how far up: 3 lines.'},
    {c:'crd-lines',q:'Which point is ON the bottom line?',
      opts:['(4, 0)',{t:'(0, 4)',m:'crd-zeroline'},{t:'(4, 4)'}],a:0,
      hint:'The bottom line is where you have gone up 0.',why:'(4, 0) is across 4 and up 0, so it sits on the bottom line. (0, 4) is on the side line.'},
    {c:'crd-lines',q:'On a squared map, where does a point go?',
      opts:['Right where two lines cross',{t:'In the middle of a square',m:'crd-squares'},{t:'On the nearest landmark'}],a:0,
      hint:'Think of the numbers: you count along LINES.',why:'You count jumps along lines, so the place is where two lines cross. A square has four corners and would not say which one.'},
    {type:'fill',c:'crd-point',q:'In (4, 1), the first number tells you how far ___.',bank:['across',{t:'up',m:'crd-swap'},'down'],a:'across',
      hint:'Along the corridor first.',why:'The first number is across. The second number is up.'},
    {c:'crd-point',transfer:true,q:'In a ship-hunt game on squared paper, a friend calls "6, 1". Where do you look?',
      opts:['Go across 6 first, then up 1',{t:'Go up 6 first, then across 1',m:'crd-swap'},'Go across 7, then up 2'],a:0,
      hint:'Start at the corner and count jumps.',why:'Across first: 6 jumps along, then 1 jump up. The corner counts as 0, not 1.'},
    {c:'crd-point',hard:true,q:'Three corners of a rectangle are (1, 1), (5, 1) and (5, 4). Where is the fourth corner?',
      opts:['(1, 4)',{t:'(4, 1)',m:'crd-swap'},{t:'(5, 5)'}],a:0,
      hint:'Draw the three corners. The fourth is straight above one and level with another.',
      why:'The fourth corner is straight above (1, 1) and level with (5, 4): across 1, up 4.'}
  ],
  more:[
    {type:'num',c:'crd-point',q:'Aisha stands at (2, 6). Bilal stands at (9, 6). How many jumps across is it from Aisha to Bilal?',a:7,unit:'jumps',min:0,max:20,step:1,
      why:'Both are 6 up, so only the across numbers differ: from 2 to 9 is 7 jumps.'},
    {c:'crd-point',q:'A friend says, “The gate is 4 across.” Do you know where the gate is?',
      opts:['Not yet: you need the up number',{t:'Yes: go 4 across, that is enough',m:'crd-onenumber'},{t:'Yes: 4 across means (4, 4)',m:'crd-onenumber'}],a:0,
      why:'The gate could be anywhere up that line. You need two numbers to fix a place.'},
    {type:'num',c:'crd-lines',q:'You walk on the grid lines from (0, 0): across and then up, to reach (7, 4). How many jumps do you make in all?',a:11,unit:'jumps',min:0,max:30,step:1,
      why:'7 jumps across and 4 jumps up make 11 jumps.'},
    {c:'crd-lines',q:'A tree is on the bottom line, 5 jumps from the corner. What are its coordinates?',
      opts:[{t:'(6, 0)',m:'crd-fromone'},'(0, 5)','(5, 0)'],a:2,
      why:'The corner is 0, so 5 jumps along gives 5 across. On the bottom line the up number is 0.'}
  ],
  recall:[
    {type:'num',c:'tly-bars',q:'A bar chart’s lines go up in 5s. A bar stops exactly on the third line above 0. How many?',a:15,min:0,max:25,step:1,wrong:{'3':'tly-scale'},
      hint:'Count the lines in 5s: 5, 10, ...',why:'The lines read 5, 10, 15. Each line is worth 5, so the third line is 15.'},
    {c:'neg-below',q:'Which is colder, -3 °C or -1 °C?',opts:['-3 °C, further below 0',{t:'-1 °C, as 3 is more than 1',m:'neg-bigger'},{t:'Both, as both are below 0'}],a:0,
      hint:'Picture the number line. Which is further below zero?',why:'-3 is further below zero than -1, so -3 °C is colder.'},
    {c:'ang-types',q:'Each across line and each up line on a squared map are...',
      opts:['perpendicular, like a + sign',{t:'parallel, like two rails',m:'ang-parperp'},{t:'slanted, like a steep ramp'}],a:0,
      hint:'They meet at square corners.',why:'Across lines and up lines meet at right angles, so they are perpendicular. Parallel lines never meet.'}
  ],
  gadget:{id:'grid-map',name:'Grid Map',line:'Across first, then up. Pip has stopped running to the lighthouse.'},
  next:{beats:[
    {who:'narrator',fx:'pop',say:'Beep! The sky-box sends its next message. It says just two words: <b>OFF MAP</b>.'},
    {who:'pip',face:'worry',say:'Off the map? But the map starts at the hut. Can you go further than zero?'},
    {who:'gale',face:'think',say:'Nimbus has blown past the edge of my map. I will switch the sky-box to the town map. Its middle is the clock tower.'},
    {who:'dot',face:'happy',holds:{dot:'walkie-talkie'},say:'Then to the clock tower! Professor, we will take your walkie-talkie.'}
  ],teaser:'Off the edge of the map'}
});
})();
