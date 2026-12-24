/* Maths Lab, World 3 "The Sandcastle Contest", chapter 3 (room 3.3): Towels on the Sand. Area by counting 1 m towels, then rows x towels.
   Toy numbers (12 m of rope): 1x5 -> 5, 2x4 -> 8, 3x3 -> 9, 4x2 -> 8, 5x1 -> 5. Others: 4x3 -> 12, 6x4 -> 24, 6x5 -> 30. */
(function(){
PL.word({id:'area',w:'area',say:'AIR-ee-uh',room:'3.3',
  mean:'How much flat surface a shape covers. You count it in squares, like towels laid edge to edge with no gaps.',
  ex:'Nine towels cover Team Starfish’s plot, so its area is 9 square metres.',
  root:'From a Latin word meaning an open, flat space.',
  formal:'Area is the amount of surface inside a 2D shape, measured in square units.'});
PL.word({id:'square-metre',w:'square metre',say:'SKWAIR MEE-ter',room:'3.3',
  mean:'The area of a square that is 1 metre long and 1 metre wide. It is written m². One towel covers one square metre.',
  ex:'A plot covered by 9 towels has an area of 9 square metres, or 9 m².',
  root:'A metre is the unit of length. A square metre is a square with sides of one metre.',
  formal:'A square metre (m²) is the area of a square with sides of 1 metre.'});

NEXT.concept({id:'are-cover',name:'Area is how many squares cover a shape',world:'measure',room:'3.3',
  sum:'The area of a shape is how many unit squares cover it, with no gaps and no overlaps. One 1 m by 1 m square covers one square metre (m²).',
  dinner:'Two gardens use the same amount of fence. Can one of them still have more grass inside? How could you check?',
  home:'Cut 1 cm paper squares, or use square sticky notes, and cover the cover of a book. Count the squares: that is its area.'});
NEXT.concept({id:'are-rows',name:'Rows times squares in a row',world:'measure',room:'3.3',
  sum:'Squares sit in rows. Rows × squares in each row is the same as length × width, so a 5 m by 3 m plot has 3 rows of 5 towels. The same rope can hold different areas.',
  dinner:'A floor has 4 rows of 6 tiles. How many tiles? How is that like a 4 m by 6 m room?',
  home:'Lay out 12 paper squares as a rectangle in two different ways, such as 3 rows of 4 and 2 rows of 6. Count the squares in each, then count the square sides all the way round each: 14 and 16.'});

NEXT.misc({id:'are-perimeter',c:'are-cover',
  kid:'Adding up the sides tells you how much rope goes round, not how many towels cover the sand inside. Count the rows instead.',
  parent:'Your child adds the sides (a 4 by 2 plot gives 12) when asked for the area, mixing it up with the distance round.',
  talk:'Ask: for a 4 by 2 rug, how many tiles cover it, and how long is the fringe round the edge? Are those the same job?'});
NEXT.misc({id:'are-addsides',c:'are-rows',
  kid:'4 + 2 adds two lengths. Towels sit in rows, so you need 2 rows of 4, which is 4 × 2.',
  parent:'Your child adds length and width (4 + 2 = 6) instead of multiplying them.',
  talk:'Ask: how many towels are in one row of a 4 by 2 plot? How many rows? What do you do with those two numbers?'});
NEXT.misc({id:'are-longest',c:'are-cover',
  kid:'A long, thin shape looks big, but it has hardly any room between its long sides. The squarest shape holds the most.',
  parent:'Your child thinks the longest-looking shape must cover the most, even with the same rope.',
  talk:'Ask: with 16 m of rope, would you fence a 7 by 1 plot or a 4 by 4 plot to get more beach? Count the towels in each.'});
NEXT.misc({id:'are-sameperim',c:'are-cover',
  kid:'The same rope only means the same distance round. Different shapes can hold different numbers of towels.',
  parent:'Your child believes that shapes with the same perimeter must have the same area.',
  talk:'Ask: use 12 straws to make a 3 by 3 square, then a 5 by 1 rectangle. Is the distance round the same? How many straw-sized squares fit inside each?'});
NEXT.misc({id:'are-units',c:'are-cover',
  kid:'Metres measure a line. Area counts squares, so it needs square metres, written m².',
  parent:'Your child writes an area in metres or centimetres, as if it were a length.',
  talk:'Ask: is a floor measured with a tape along one line, or by counting squares? What unit does a square have?'});
NEXT.misc({id:'are-triangle',c:'are-rows',
  kid:'Cut a rectangle corner to corner and you get two equal triangles, so each is half of the whole rectangle.',
  parent:'Your child gives a triangle the area of the whole rectangle around it instead of half.',
  talk:'Ask: if you cut a sandwich from corner to corner, how much of the sandwich is in each piece?'});
NEXT.misc({id:'are-lshape',c:'are-rows',
  kid:'The cut-out corner is not covered by towels any more. Find the whole rectangle, then take the cut-out away.',
  parent:'Your child finds the area of the full rectangle and forgets to subtract the corner that was cut out.',
  talk:'Ask: if you bite a corner off a rectangular biscuit, is there more biscuit or less than before?'});

NEXT.episode({
  id:'mes-area',title:'Towels on the Sand',world:'measure',room:'3.3',age:'8+',scene:'sandbeach',
  concepts:['are-cover','are-rows'],words:['area','square-metre'],

  hook:[
    {who:'narrator',say:'Hector drops a big pile of striped beach towels on the sand. Each one is exactly 1 m by 1 m. He has ironed every single one.'},
    {who:'hector',face:'happy',say:'Pheep! One towel covers one square of the beach grid. Cover a fence with towels, and we can count how much beach is inside. Neat is fair!'},
    {who:'nibs',face:'smug',say:'I am covering my plot. I put the towels on top of each other, to be extra sure. Squawk.'},
    {who:'hector',face:'worry',say:'Overlapping towels cover the same sand twice! Lay them flat, edge to edge, with no gaps and no overlaps.'},
    {who:'pip',face:'wow',say:'Look! I lie on a towel, and there is still towel on both sides. I am less than 1 square metre! ...forty-one seagulls.'},
    {who:'juno',face:'think',say:'Operation Towel. Starfish fenced 3 m by 3 m. Limpet fenced 5 m by 1 m. Both used 12 m of rope. Which fence holds more towels?'}
  ],

  predict:{q:'Both fences use 12 m of rope. Which holds more towels?',c:'are-cover',truth:'starfish',opts:[
    {k:'starfish',label:'Starfish’s 3 by 3',icon:'<svg viewBox="0 0 100 100"><g fill="#f2c14e" stroke="#a67b1c" stroke-width="3"><rect x="20" y="20" width="20" height="20"/><rect x="40" y="20" width="20" height="20"/><rect x="60" y="20" width="20" height="20"/><rect x="20" y="40" width="20" height="20"/><rect x="40" y="40" width="20" height="20"/><rect x="60" y="40" width="20" height="20"/><rect x="20" y="60" width="20" height="20"/><rect x="40" y="60" width="20" height="20"/><rect x="60" y="60" width="20" height="20"/></g></svg>'},
    {k:'same',label:'The same: same rope',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="48" font-weight="700" text-anchor="middle" fill="#17395c">=</text></svg>',m:'are-sameperim'},
    {k:'limpet',label:'Limpet’s 5 by 1: it is longer',icon:'<svg viewBox="0 0 100 100"><g fill="#8fd8ff" stroke="#3f87c9" stroke-width="3"><rect x="5" y="40" width="18" height="18"/><rect x="23" y="40" width="18" height="18"/><rect x="41" y="40" width="18" height="18"/><rect x="59" y="40" width="18" height="18"/><rect x="77" y="40" width="18" height="18"/></g></svg>',m:'are-longest'}]},

  toyTip:'Press Lay towels to count the beach inside the rope. Then switch on Keep 12 m of rope and change the length.',

  toy:function(api){
    var S=api.state;
    S.L=3;S.W=3;S.keep=false;S.rows=false;S.n=0;S.lay=false;S.clock=0;S.done=false;S.t=0;
    var OX=44,OY=36,C=44;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function eL(){return S.keep?clamp(S.L,1,5):S.L;}
    function eW(){return S.keep?6-eL():S.W;}
    function reset(){S.n=0;S.lay=false;S.clock=0;S.done=false;}
    function dots(el,n){
      if(!el||!el.querySelectorAll)return;
      var d=el.querySelectorAll('.dots i');
      for(var i=0;i<d.length;i++)d[i].className=(i<n)?'on':'';
    }
    function lock(el,on){
      if(!el||!el.querySelectorAll)return;
      var b=el.querySelectorAll('.step');
      for(var i=0;i<b.length;i++)b[i].disabled=on;
    }
    var sL=api.stepper('Length (m)',1,6,3,function(v){S.L=v;reset();if(S.keep&&v>5){backL();return;}if(S.keep)dots(sL,eL());});
    function backL(){var m=sL&&sL.querySelectorAll&&sL.querySelectorAll('.step')[0];if(m)m.click();}
    var sW=api.stepper('Width (m)',1,5,3,function(v){S.W=v;reset();});
    api.button('Lay towels ▶',function(){
      reset();S.lay=true;snd('whoosh');
    },'go big');
    api.toggle('Keep 12 m of rope',function(on){
      S.keep=on;reset();
      if(on){if(S.L>5)backL();dots(sL,eL());dots(sW,eW());lock(sW,true);api.say('The width now follows the rope: length + width always make 6. Change the length and lay the towels.','dot');}
      else{dots(sL,S.L);dots(sW,S.W);lock(sW,false);}
    });
    api.toggle('Show the rows',function(on){S.rows=on;});
    api.button('Start again',function(){
      S.L=3;S.W=3;S.keep=false;S.rows=false;reset();
      dots(sL,3);dots(sW,3);lock(sW,false);
      api.say('Back to a 3 m by 3 m plot. Press Lay towels.','dot');
    });

    api.onTick(function(dt){
      S.t+=dt;
      if(!S.lay)return;
      S.clock+=dt;
      var total=eL()*eW();
      while(S.clock>=.15&&S.n<total){
        S.clock-=.15;S.n++;snd('pop');
      }
      if(S.n>=total){
        S.lay=false;S.done=true;snd('ding');
        var l=eL(),w=eW();
        api.ran({length:l,width:w,perimeter:2*(l+w),area:l*w});
        api.say((w===1?'1 row of ':w+' rows of ')+l+' towels: <b>'+(l*w)+'</b> towels cover the plot.','juno');
      }
    });

    api.onDraw(function(){
      var l=eL(),w=eW(),i,j,x,y,k;
      ctx.fillStyle='#f6e3b0';ctx.fillRect(0,0,520,340);
      /* the beach grid, marked with string */
      for(i=0;i<=6;i++)line2(OX+i*C,OY,OX+i*C,OY+5*C,'rgba(150,115,60,.35)',1.5,[4,4]);
      for(j=0;j<=5;j++)line2(OX,OY+j*C,OX+6*C,OY+j*C,'rgba(150,115,60,.35)',1.5,[4,4]);
      /* the plot and its towels (row by row) */
      for(j=0;j<w;j++){
        for(i=0;i<l;i++){
          k=j*l+i;x=OX+i*C;y=OY+j*C;
          if(k<S.n){
            var pop=(S.lay&&k===S.n-1)?3:0;
            ctx.fillStyle=(i+j)%2?'#ffffff':'#bfe6ff';
            ctx.fillRect(x+1+pop,y+1+pop,C-2-pop*2,C-2-pop*2);
            ctx.fillStyle=(i+j)%2?'#ff9f7a':'#3f87c9';
            ctx.fillRect(x+1+pop,y+C*.3,C-2-pop*2,C*.12);ctx.fillRect(x+1+pop,y+C*.58,C-2-pop*2,C*.12);
          }else{
            ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x+1,y+1,C-2,C-2);
          }
        }
      }
      /* the rope fence */
      ctx.strokeStyle='#8a5a2a';ctx.lineWidth=4;ctx.strokeRect(OX,OY,l*C,w*C);
      [[0,0],[l,0],[0,w],[l,w]].forEach(function(p){circ(OX+p[0]*C,OY+p[1]*C,5,'#5c4328');});
      /* row numbers */
      if(S.rows){
        for(j=0;j<w;j++){
          txt(String(j+1),OX-12,OY+j*C+C/2+6,19,'#17395c','center','800');
          if(j>0)line2(OX,OY+j*C,OX+l*C,OY+j*C,'#e2574c',3);
        }
      }
      txt('Each towel: 1 m by 1 m',OX,OY+5*C+34,18,'#46647f','left','700');

      /* readouts */
      panel(318,14,194,256,'rgba(255,253,243,.92)','#e0cfa0');
      txt('Length: '+l+' m',330,46,20,'#17395c','left','800');
      txt('Width: '+w+' m',330,72,20,'#17395c','left','800');
      txt('Rope: '+(2*(l+w))+' m',330,106,22,'#8a5a2a','left','800');
      txt('Towels: '+S.n,330,146,26,'#1f7a44','left','800');
      txt(S.rows||S.done?((w===1?'1 row of ':w+' rows of ')+l):'Press Lay towels',330,180,19,'#46647f','left','700');
      if(S.done)txt('Area: '+(l*w)+' m²',330,216,22,'#17395c','left','800');
      if(S.keep)txt('Rope kept at 12 m',330,252,17,'#8a5a2a','left','700');
    });
    api.cleanup=function(){S.lay=false;};
  },

  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='starfish')return 'You said Starfish’s 3 by 3. Yes! Count the towels: the square fence holds more beach than the long, thin one.';
      if(E.pred==='same')return 'You said the same, because the rope is the same. Interesting! Count the towels: the rope is the same, but the beach inside is not.';
      return 'You said Limpet’s long 5 by 1. Interesting! Count the towels: the long fence looks big, but it holds fewer towels.';
    }},
    {who:'juno',face:'smug',say:function(E){
      var L=E.last||{};
      if(L.length&&L.perimeter===12)return 'Your last plot was '+L.length+' m by '+L.width+' m with 12 m of rope, and it held '+L.area+' towels. With 12 m of rope the squarest plot, 3 by 3, holds 9 and the long 5 by 1 holds only 5.';
      return 'With 12 m of rope, the square 3 by 3 holds 9 towels. The long, thin 5 by 1 holds only 5. Try the Keep 12 m switch to see the ones in between.';
    }},
    {who:'hector',face:'happy',say:'Rule 1 only counts rope, not beach. Both teams used 12 m, so a squarer fence is allowed. Fair is fair.'},
    {who:'dot',face:'think',say:'The {{area}} is how much flat surface a shape covers. We count it in {{square-metre|square metres}}: one 1 m by 1 m towel covers one square metre, written m².'},
    {who:'pip',face:'think',say:'Wait, wait, wait! Three towels in a row, and three rows: 3, 6, 9. Is 9 special?'},
    {who:'juno',face:'smug',say:'Yes: 3 × 3 makes 9, a {{square-number}}. A square plot holds a square number of towels.'},
    {who:'dot',face:'happy',say:'Counting every towel works. A quicker way: count the rows, then the towels in each row. Rows × towels in a row is length × width.'}
  ],

  why:[
    {q:'But WHY is area in square metres and not metres?',a:'A metre measures a line, a step along the sand. Area counts squares that cover a surface. Each towel is a square metre, so we say square metres or m².'},
    {q:'But WHY does length × width work?',a:'The towels sit in rows, like the tiles in rows on the Tile Tray. Rows × towels in a row counts them all, and that is width × length, the same as counting one by one.'},
    {q:'But WHY does the long, thin plot hold fewer towels?',a:'Most of its rope runs along the two long sides, so there is hardly any room between them. A squarer plot has more room in the middle for the same rope.'}
  ],

  worked:{intro:'Watch me count a plot with rows. Then you help me with one. Then you do one on your own!',
    q:'A plot is 4 m by 3 m. How many towels cover it?',
    steps:['4 towels fit in one row.','There are 3 rows.','3 rows of 4: 3 × 4 = 12.','Area = 12 square metres.'],
    a:'3 rows of 4 towels make 12 towels, so the area is 12 square metres.'},
  fade:[
    {q:'A plot is 5 m by 2 m. How many towels cover it?',
      steps:['5 towels fit in one row.','There are 2 rows.','2 rows of 5: 2 × 5 = 10.','Area = 10 square metres.'],blank:2,
      ask:{type:'num',c:'are-rows',q:'Finish the third step: how many towels cover the 5 m by 2 m plot?',a:10,unit:'towels',min:0,max:30,step:1,wrong:{'14':'are-perimeter'},
        hint:'2 rows of 5 towels.',why:'2 rows of 5 is 2 × 5 = 10 towels. Adding the sides, 5 + 2 + 5 + 2 = 14, is the rope, not the towels.'}},
    {q:'A plot is 6 m by 4 m. How many towels cover it?',
      steps:['6 towels fit in one row.','There are 4 rows.','4 rows of 6: 4 × 6 = 24.','Area = 24 square metres.'],
      ask:{type:'num',c:'are-rows',q:'How many towels cover a 6 m by 4 m plot?',a:24,unit:'towels',min:0,max:40,step:1,
        hint:'How many rows? How many in each row?',why:'4 rows of 6 towels is 4 × 6 = 24 towels.'}}
  ],

  turn:[
    {type:'teach',c:'are-cover',uses:['area'],q:'Nibs shows his working for a 4 by 2 plot: “4 + 2 + 4 + 2 = 12, so 12 towels. Squawk.” Where is the slip?',
      opts:['He added sides: 2 rows of 4 is 8 towels',{t:'No slip: adding all four sides gives 12',m:'are-perimeter'},{t:'He added too many sides: 4 + 2 = 6 towels',m:'are-addsides'}],a:0,
      why:'Adding the sides gives the rope, 12 m. Towels sit in rows: 2 rows of 4 make 2 × 4 = 8 towels.'},
    {type:'num',c:'are-rows',q:'A picnic area is 5 m by 3 m. How many 1 m towels cover it?',a:15,unit:'towels',min:0,max:30,step:1,wrong:{'16':'are-perimeter','8':'are-addsides'},
      hint:'Count the rows, then the towels in each row.',
      why:'3 rows of 5 towels make 3 × 5 = 15 towels. Adding the sides, 16, counts rope, and 5 + 3 = 8 adds only two lengths.'},
    {c:'are-cover',q:'Three fences each use 16 m of rope: 7 by 1, 5 by 3 and 4 by 4. Which holds the most towels?',
      opts:['4 by 4',{t:'7 by 1: it is the longest',m:'are-longest'},{t:'All the same: same rope',m:'are-sameperim'}],a:0,
      why:'The 4 by 4 square holds 4 × 4 = 16 towels. The 5 by 3 holds 15 and the long 7 by 1 holds only 7. Same rope does not mean same area.'},
    {type:'fill',c:'are-cover',uses:['square-metre'],q:'A towel covers 1 square metre. An area is written in ___.',bank:['m²',{t:'metres',m:'are-units'},'kilograms'],a:'m²',
      why:'Area counts squares, so it is written in square metres, m². Metres measure a line.'},
    {type:'num',c:'are-rows',hard:true,q:'Brain-buster: a 4 m by 3 m towel is cut corner to corner. What is the area of one triangle?',a:6,unit:'m²',min:0,max:15,step:1,wrong:{'12':'are-triangle','7':'are-addsides'},
      hint:'The two triangles are the same size.',
      why:'The whole towel is 3 × 4 = 12 m². The two triangles are equal, so each is half: 6 m².'},
    {type:'num',c:'are-rows',hard:true,q:'Brain-buster: an L-shaped plot is a 4 m by 3 m rectangle with a 2 m by 1 m corner cut away. What is the area?',a:10,unit:'m²',min:0,max:20,step:1,wrong:{'12':'are-lshape','14':'are-perimeter'},
      hint:'Find the whole rectangle, then take away the cut-out.',
      why:'The whole rectangle is 3 × 4 = 12 m². The cut-out is 2 × 1 = 2 m². Take it away: 12 − 2 = 10 m².'},
    {type:'num',c:'are-rows',transfer:true,q:'A wall is 5 m wide and 2 m high. One tiny sample pot of paint covers 1 square metre. How many pots cover the wall?',a:10,unit:'pots',min:0,max:20,step:1,wrong:{'14':'are-perimeter','7':'are-addsides'},
      hint:'Imagine the wall cut into 1 m squares.',
      why:'2 rows of 5 squares make 2 × 5 = 10 square metres, so 10 pots. Adding the sides gives 14, which is a length, not an area.'}
  ],

  more:[
    {type:'num',c:'are-cover',q:'A shape is covered with 1 m² towels, with no gaps and no overlaps. One patch takes 4 towels and the rest takes 9. What is its area?',a:13,unit:'m²',min:0,max:40,step:1,
      why:'Area is how many squares cover the whole shape: 4 + 9 = 13 square metres.'},
    {c:'are-cover',q:'Shape A is made of 10 squares and Shape B of 12 squares, all the same size. Shape A has a longer fence round it. Which has the bigger area?',
      opts:[{t:'Shape A, as it has more fence round it',m:'are-perimeter'},'Shape B, as it is made of more squares','They match, as both are made of squares'],a:1,
      why:'Area counts the squares, and 12 is more than 10. The fence only tells you the distance round.'},
    {type:'num',c:'are-rows',q:'Towels of 1 m² are laid in 4 rows, with 7 towels in each row. What area do they cover?',a:28,unit:'m²',min:0,max:60,step:1,wrong:{'11':'are-addsides'},
      why:'4 rows of 7 towels make 4 × 7 = 28 square metres.'},
    {c:'are-rows',q:'A beach plot is 6 m by 5 m. A rock fills a 2 m by 2 m corner. Which sum gives the area left for towels?',
      opts:[{t:'6 × 5 = 30 m²',m:'are-lshape'},{t:'11 − 4 = 7 m²',m:'are-addsides'},'30 − 4 = 26 m²'],a:2,
      why:'The whole plot is 6 × 5 = 30 m². The rock covers 2 × 2 = 4 m², so take that away: 26 m².'}
  ],

  recall:[
    {type:'num',c:'per-rectangle',q:'A flower bed is 7 m by 2 m. How much edging goes all the way round it?',a:18,unit:'m',min:0,max:30,step:1,wrong:{'14':'per-area','9':'per-twosides'},
      why:'The sides are 7, 2, 7 and 2. Add them: 7 + 2 + 7 + 2 = 18 m.'},
    {c:'unt-choose',q:'Which unit is best for the mass of a bag of flour?',
      opts:['kilograms',{t:'kilometres',m:'unt-whatmeasure'},{t:'litres',m:'unt-whatmeasure'}],a:0,
      why:'Mass is measured in grams and kilograms. Kilometres measure long distances, and litres measure how much a container holds.'},
    {c:'sqc-square',q:'Which of these is a square number?',
      opts:['16: 4 × 4',{t:'8: it is 4 doubled',m:'sqc-double'},{t:'14: it is an even number',m:'sqc-evensquare'}],a:0,
      why:'16 is 4 × 4, a number times itself. 8 is not, and being even does not make 14 a square number.'}
  ],

  gadget:{id:'square-towel',name:'Square Towel',line:'1 m by 1 m: one square metre. Hector irons it.'},

  next:{beats:[
    {who:'hector',face:'happy',say:'The rule only says 12 m of rope. A squarer fence holds more beach, and that is allowed. Fair is fair.'},
    {who:'hector',face:'smug',say:'Next, rule 5: square corners, and every door faces the sea. Team Limpet, your door faces the harbour!'},
    {who:'narrator',say:'Bong! The lighthouse clock strikes noon. Dot set the great lamp to test itself at noon, and its beam starts to turn.'},
    {who:'pip',face:'think',say:'How far must the door turn to face the sea? And what makes a corner square?'}
  ],teaser:'Turn to face the sea'}
});
})();
