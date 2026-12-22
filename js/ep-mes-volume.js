/* Maths Lab, World 3 "The Sandcastle Contest", chapter 7 (the finale, room 3.7): Bucket Castles.
   Covers C5.4 volume of a cuboid by counting cubes, layer by layer.
   Toy numbers: tower 3 x 3 x 4 = 9 per layer x 4 layers = 36; fort 6 x 3 x 2 = 18 per layer x 2 layers = 36.
   Other fills: 4x3x3 = 36, 2x2x5 = 20, 6x4x5 = 120. */
(function(){
PL.word({id:'volume',ur:'حجم',w:'volume',say:'VOL-yoom',room:'3.7',
  mean:'The amount of space a solid fills. We measure it by counting how many cubes fit inside.',
  ex:'The tower and the fort both hold 36 blocks, so they have the same volume.',
  root:'From a Latin word for a rolled scroll, like an old book. A fat scroll took up a lot of room, so the word came to mean size.',
  formal:'The volume of a solid is the amount of three-dimensional space it occupies. The volume of a cuboid is length × width × height.'});
PL.word({id:'cubic-centimetre',ur:'مکعب سینٹی میٹر',w:'cubic centimetre',say:'KYOO-bik SEN-tee-mee-ter',room:'3.7',
  mean:'The volume of a small cube that is 1 cm along every edge. We write it cm³.',
  ex:'A box that holds 60 little 1 cm cubes has a volume of 60 cm³.',
  root:'Cubic means measured with cubes. A centimetre is a small length: 100 of them make a metre.',
  formal:'A cubic centimetre (cm³) is the volume of a cube with edges of 1 cm. It is a unit of volume.'});

NEXT.concept({id:'vol-fill',name:'Volume is how many cubes fill a solid',world:'measure',room:'3.7',
  sum:'Volume is the space a solid fills. We count how many same-size cubes fit inside it. With cubes 1 cm along each edge, the answer is in cm³.',
  dinner:'Two boxes of building blocks look very different, one tall and one long. How could you tell whether they hold the same number of blocks?',
  home:'Build a small box from building bricks or sugar cubes. Count the cubes, then check that the total matches layers times cubes in a layer.'});
NEXT.concept({id:'vol-layers',name:'Blocks in a layer times the layers',world:'measure',room:'3.7',
  sum:'Count the blocks in one layer, then the number of layers, and multiply. A tower 3 by 3 and 4 layers high holds 9 × 4 = 36 blocks.',
  dinner:'A box has 5 cubes in each layer and 3 layers. How many cubes? Why can you multiply instead of counting each one?',
  home:'Stack coins or cards in a layer, then add layers. Count one layer, predict the total, then check by counting everything.'});

NEXT.misc({id:'vol-tallest',c:'vol-fill',
  kid:'A tall shape looks like it must hold more. But a low, wide shape has more blocks in each layer. What it loses in height, it gains across the layer.',
  parent:'Your child judges which solid holds more by how tall it looks.',
  talk:'Ask: a tall thin tower and a low wide wall both have 20 blocks. How can that be?'});
NEXT.misc({id:'vol-longest',c:'vol-fill',
  kid:'A long shape looks like it holds more. But a short, tall shape can make up for it with extra layers.',
  parent:'Your child decides by the longest side and forgets about the layers.',
  talk:'Ask: if a wall is long but only one layer high, can a short tower with many layers hold the same?'});
NEXT.misc({id:'vol-addsides',c:'vol-layers',
  kid:'Adding length + width + height gives the wrong number. Volume counts cubes in layers, so we multiply: blocks in a layer times layers.',
  parent:'Your child adds the three sides instead of multiplying the layer by the number of layers.',
  talk:'Ask: a box is 5 cubes long, 3 wide and 2 high. How many cubes if you build it layer by layer?'});
NEXT.misc({id:'vol-onelayer',c:'vol-layers',
  kid:'One layer is only part of the answer. After you count a layer, count how many layers there are, then multiply.',
  parent:'Your child counts the blocks in the bottom layer and stops there.',
  talk:'Ask: how many cubes in one layer? How many layers? What is the total?'});
NEXT.misc({id:'vol-visible',c:'vol-fill',
  kid:'Cubes hiding in the middle or at the back still count. Volume fills the whole inside, not only what you can see on the outside.',
  parent:'Your child counts only the cubes visible on the outside of a block shape.',
  talk:'Ask: in a 3 by 3 by 3 cube, is there a cube in the very middle? Can you see it?'});
NEXT.misc({id:'vol-units',c:'vol-fill',
  kid:'Cubes make a volume, so the unit is cubic: cm³. Plain cm measures a line, and cm² measures a flat surface.',
  parent:'Your child writes a volume in cm or cm², the units for length or area.',
  talk:'Ask: which unit measures a line, which a flat surface, and which a solid?'});

NEXT.episode({
  id:'mes-volume',title:'Bucket Castles',world:'measure',room:'3.7',age:'10+',scene:'boatyard',guest:'hector',
  concepts:['vol-fill','vol-layers'],words:['volume','cubic-centimetre'],

  hook:[
    {who:'narrator',say:'In the boatyard, Dot tips the Cube Crate onto the long bench. Wooden cubes rattle everywhere, each one 1 cm along every edge.'},
    {who:'hector',face:'smug',say:'Pheep! Wooden cubes are not sand blocks. But counting is fair, so I will count every cube. Twice, to be sure.'},
    {who:'nibs',face:'happy',say:'Fish cake! ...Ouch. It is wood. Squawk.'},
    {who:'pip',face:'cheer',say:'To count the sand, I will count every grain! One, two, three... forty-one grains... wait, that is far too many.'},
    {who:'juno',face:'think',say:'Riddle me this: a cake is built in layers. Could a castle be counted in layers too?'},
    {who:'dot',face:'think',say:'Let us build both castles from cubes, one layer at a time. The tower is tall and the fort is long. Which one holds more blocks?'}
  ],

  predict:{q:'Which castle used more blocks of sand?',c:'vol-fill',truth:'same',opts:[
    {k:'same',label:'The same number',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="52" font-weight="700" text-anchor="middle" fill="#17395c">=</text></svg>'},
    {k:'tower',label:'The tall tower',icon:'<svg viewBox="0 0 100 100"><rect x="34" y="8" width="32" height="84" fill="#e8c88e" stroke="#8a5a2a" stroke-width="4"/></svg>',m:'vol-tallest'},
    {k:'fort',label:'The long fort',icon:'<svg viewBox="0 0 100 100"><rect x="6" y="52" width="88" height="34" fill="#e8c88e" stroke="#8a5a2a" stroke-width="4"/></svg>',m:'vol-longest'}]},

  toyTip:'Choose a Length, Width and Layers, then press Fill. Or switch on Our two castles to fill the tower and the fort together.',

  toy:function(api){
    var S=api.state;
    S.L=3;S.W=3;S.H=4;S.both=false;S.run=false;S.t=0;S.shown=0;S.done=false;S.pulse=0;
    var COL=['#e8b45a','#7fc4a8','#e98a7a','#8fb4e8','#c9a0e0'];
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function reset(){S.run=false;S.t=0;S.shown=0;S.done=false;}
    api.stepper('Length',1,6,3,function(v){S.L=v;reset();});
    api.stepper('Width',1,4,3,function(v){S.W=v;reset();});
    api.stepper('Layers',1,5,4,function(v){S.H=v;reset();});
    api.button('Fill ▶',function(){reset();S.run=true;snd('whoosh');},'go big');
    api.toggle('Our two castles',function(on){S.both=on;reset();});
    api.button('Start again',function(){reset();});

    function maxLayers(){return S.both?4:S.H;}
    api.onTick(function(dt){
      S.pulse+=dt;
      if(!S.run)return;
      S.t+=dt;
      var H=maxLayers(),n=Math.min(H,Math.floor(S.t/.6));
      if(n>S.shown){S.shown=n;snd('pop');}
      if(S.t>=H*.6+.3){
        S.run=false;S.done=true;S.shown=H;snd('ding');
        if(S.both){
          api.ran({tower:36,fort:36});
          api.say('Tower: 9 in a layer, 4 layers, <b>36</b>. Fort: 18 in a layer, 2 layers, <b>36</b>.','juno');
        }else{
          var per=S.L*S.W,tot=per*S.H;
          api.ran({length:S.L,width:S.W,layers:S.H,perLayer:per,total:tot});
          api.say('One layer has '+per+' blocks. With '+S.H+' layers that is <b>'+tot+'</b> blocks.','dot');
        }
      }
    });

    /* oblique drawing: x goes right, depth goes up and to the right, layers go up */
    function box(ox,oy,L,W,H,shown,s,ghost){
      var k,d,i,x,y,c,ds=s*.5;
      if(ghost){
        ctx.strokeStyle='#8a5a2a';ctx.lineWidth=2;ctx.setLineDash([6,4]);
        ctx.strokeRect(ox+W*ds-.5,oy-H*s-W*ds,L*s,H*s);
        ctx.strokeRect(ox,oy-H*s,L*s,H*s);
        line2(ox,oy-H*s,ox+W*ds,oy-H*s-W*ds,'#8a5a2a',2,[6,4]);
        line2(ox+L*s,oy-H*s,ox+L*s+W*ds,oy-H*s-W*ds,'#8a5a2a',2,[6,4]);
        line2(ox+L*s,oy,ox+L*s+W*ds,oy-W*ds,'#8a5a2a',2,[6,4]);
        ctx.setLineDash([]);
      }
      for(k=0;k<shown;k++){
        c=COL[k%COL.length];
        for(d=W-1;d>=0;d--){
          for(i=0;i<L;i++){
            x=ox+i*s+d*ds;y=oy-(k+1)*s-d*ds;
            ctx.fillStyle=c;ctx.fillRect(x,y,s,s);
            ctx.fillStyle='rgba(255,255,255,.3)';
            ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+ds,y-ds);ctx.lineTo(x+s+ds,y-ds);ctx.lineTo(x+s,y);ctx.closePath();ctx.fill();
            ctx.fillStyle='rgba(0,0,0,.22)';
            ctx.beginPath();ctx.moveTo(x+s,y);ctx.lineTo(x+s+ds,y-ds);ctx.lineTo(x+s+ds,y+s-ds);ctx.lineTo(x+s,y+s);ctx.closePath();ctx.fill();
            ctx.strokeStyle='rgba(60,40,20,.55)';ctx.lineWidth=1;ctx.strokeRect(x,y,s,s);
          }
        }
      }
    }

    api.onDraw(function(){
      ctx.fillStyle='#f3e6c8';ctx.fillRect(0,0,520,340);
      var s,per,tot,nm;
      if(!S.both){
        s=Math.min(46,Math.floor(230/(S.L+S.W*.5)),Math.floor(190/(S.H+S.W*.5)));
        var bw=(S.L+S.W*.5)*s,ox=Math.round(10+(330-bw)/2),oy=300;
        box(ox,oy,S.L,S.W,S.H,S.shown,s,true);
        per=S.L*S.W;tot=per*S.shown;
        panel(352,12,160,150,'#fffdf3','#e0cfa0');
        txt('In one layer: '+per,362,42,19,'#17395c','left','800');
        txt('Layers: '+S.H,362,74,19,'#17395c','left','800');
        txt('Blocks: '+tot,362,110,24,tot&&S.done?'#1a7a45':'#17395c','left','800');
        txt(S.L+' × '+S.W+' × '+S.H,362,146,19,'#46647f','left','700');
        txt(S.run?'Filling layer '+Math.max(1,S.shown)+'...':(S.done?'Full!':'Press Fill'),362,200,19,'#8a5a2a','left','800');
      }else{
        s=28;
        box(14,300,3,3,4,Math.min(4,S.shown),s,true);
        box(190,300,6,3,2,Math.min(2,S.shown),s,true);
        txt('Tower',14+63,326,19,'#17395c','center','800');
        txt('Fort',190+105,326,19,'#17395c','center','800');
        var tt=Math.min(4,S.shown)*9,ft=Math.min(2,S.shown)*18;
        txt('Tower: '+tt,14,40,22,'#17395c','left','800');
        txt('Fort: '+ft,280,40,22,'#17395c','left','800');
        if(S.done)txt('Both 36!',260,86,28,'#1a7a45','center','800');
        else txt(S.run?'Filling...':'Press Fill',260,86,19,'#8a5a2a','center','800');
      }
    });
    api.cleanup=function(){S.run=false;};
  },

  reveal:[
    {who:'hector',face:'wow',say:function(E){
      if(E.pred==='same')return 'You said the same number. Pheep! Let us see if your eyes were fooled less than mine.';
      if(E.pred==='tower')return 'You said the tall tower, just as I did. Pheep! Let us see if our eyes were fooled.';
      return 'You said the long fort. Interesting! Let us count it, and not trust our eyes.';
    }},
    {who:'dot',face:'happy',say:'The tower is 3 blocks by 3, so one layer has 9 blocks. It is 4 layers high: 9 × 4 = 36. The fort is 6 by 3, so one layer has 18. It has 2 layers: 18 × 2 = 36.'},
    {who:'juno',face:'smug',say:function(E){var L=E.last||{};
      if(L.total)return 'Your last box: '+L.perLayer+' blocks in a layer and '+L.layers+' layers. That makes '+L.total+' blocks.';
      if(L.tower)return 'You filled both castles. Different shapes, the same count: 36 and 36.';
      return 'One layer, then the layers. Different shapes can hold the same number of blocks.';}},
    {who:'hector',face:'cheer',say:'Exactly 36 each! Rule 4 says 36 at most, so both castles are exactly on the limit. Nobody cheated!'},
    {who:'dot',face:'think',say:'The space a solid fills is its {{volume}}. We find it by counting cubes: blocks in one layer, times the number of layers.'},
    {who:'pip',face:'wow',say:'The cubes in the crate are 1 cm along every edge. Is one of them a unit too?'},
    {who:'dot',face:'happy',say:'Yes. One of those little cubes is one {{cubic-centimetre|cubic centimetre}}, written cm³. A box that holds 12 of them has a volume of 12 cm³.'},
    {who:'dot',face:'think',say:'One sand block is 10 cm along each edge: 10 × 10 × 10 = 1000 cm³. That is also 1 litre. A litre is a measure of {{capacity}}, how much a container holds.'}
  ],

  why:[
    {q:'But WHY can we multiply instead of counting every block?',a:'Every layer has the same number of blocks. Four layers of 9 is 9 + 9 + 9 + 9, and multiplying is a quick way to add the same number again and again.'},
    {q:'But WHY can a tall thin castle hold the same as a low long one?',a:'Both are 3 blocks wide. What the tower loses in length, it gains in height. The tower has 9 blocks per layer and 4 layers. The fort has 18 per layer but only 2 layers.'},
    {q:'But WHY is it called cubic centimetres?',a:'Because we measure with cubes. Each cube is 1 cm long, 1 cm wide and 1 cm high, so we call it a cubic centimetre.'}
  ],

  worked:{intro:'Watch me count a castle layer by layer. Then you help me with one. Then you do one on your own!',
    q:'A castle is 4 blocks long, 2 blocks wide and 3 layers high. How many blocks?',
    steps:['One layer: 2 rows of 4 = 8 blocks.','There are 3 layers.','8 × 3 = 24 blocks.'],
    a:'The castle holds 24 blocks. Counting one layer first made it easy.'},
  fade:[
    {q:'A castle is 5 blocks long, 2 blocks wide and 3 layers high.',
      steps:['One layer: 2 rows of 5 = 10 blocks.','There are 3 layers.','10 × 3 = 30 blocks.'],blank:2,
      ask:{type:'num',c:'vol-layers',q:'Finish the last step: how many blocks?',a:30,unit:'blocks',min:0,max:40,step:1,wrong:{'10':'vol-onelayer'},
        hint:'One layer is 10 blocks. How many layers?',why:'10 blocks in a layer and 3 layers: 10 × 3 = 30 blocks.'}},
    {q:'A castle is 3 blocks long, 3 blocks wide and 5 layers high.',
      steps:['One layer: 3 rows of 3 = 9 blocks.','There are 5 layers.','9 × 5 = 45 blocks.'],
      ask:{type:'num',c:'vol-layers',q:'How many blocks?',a:45,unit:'blocks',min:20,max:60,step:1,
        hint:'Find one layer first: 3 rows of 3.',why:'One layer is 9 blocks, and 5 layers make 9 × 5 = 45.'}}
  ],

  turn:[
    {type:'teach',c:'vol-fill',uses:['volume'],
      q:'Nibs says: “A tower 2 by 2 and 5 high beats a wall 4 by 5 and 1 high. It is taller! Squawk.” What do we teach him?',
      opts:['They tie: each one has 20 blocks',{t:'The tower wins: it is taller',m:'vol-tallest'},{t:'The wall wins: it is longer',m:'vol-longest'}],a:0,
      why:'The tower has 2 × 2 = 4 blocks in a layer and 5 layers: 4 × 5 = 20. The wall has 4 × 5 = 20 blocks in its one layer: 20 × 1 = 20. Same volume.'},
    {type:'num',c:'vol-layers',q:'A sand wall has 5 blocks in each layer and 3 layers. How many blocks?',a:15,unit:'blocks',min:0,max:30,step:1,wrong:{'8':'vol-addsides','5':'vol-onelayer'},
      hint:'Count one layer, then add a layer at a time.',
      why:'5 blocks in each layer, 3 layers: 5 + 5 + 5 = 15. Adding 5 + 3 = 8 mixes up the numbers, and 5 is only one layer.'},
    {type:'num',c:'vol-fill',q:'A big cube is 3 blocks long, 3 wide and 3 high. How many blocks, inside ones too?',a:27,unit:'blocks',min:0,max:30,step:1,wrong:{'26':'vol-visible','9':'vol-onelayer'},
      hint:'One layer is 9 blocks. Is there a hidden one in the middle?',
      why:'One layer is 3 × 3 = 9, and there are 3 layers: 9 × 3 = 27. The block in the middle is hidden, but it still counts.'},
    {c:'vol-fill',uses:['cubic-centimetre'],q:'A box is filled with 1 cm cubes. Its volume is in...',
      opts:['cm³, cubic centimetres',{t:'cm², square centimetres',m:'vol-units'},{t:'cm, centimetres',m:'vol-units'}],a:0,
      why:'We fill the box with cubes, so the unit is cubic: cm³. Plain cm measures a line, and cm² measures a flat surface.'},
    {type:'order',c:'vol-layers',q:'Put the steps for counting a castle in order.',
      items:['Count the blocks in one layer','Count the layers','Multiply them','Write the unit'],
      why:'First one layer, then the number of layers. Multiply the two, and finish with the unit.'},
    {type:'num',c:'vol-layers',hard:true,q:'Brain-buster: a box is 5 cm by 4 cm by 3 cm. How many 1 cm cubes fill it?',a:60,unit:'cm³',min:0,max:80,step:2,wrong:{'12':'vol-addsides','20':'vol-onelayer'},
      hint:'One layer is 5 × 4. How many layers?',
      why:'One layer is 5 × 4 = 20 cubes. There are 3 layers: 20 × 3 = 60 cubes, so the volume is 60 cm³.'},
    {type:'num',c:'vol-layers',transfer:true,q:'A garden wall has 10 bricks in each layer and 4 layers. How many bricks?',a:40,unit:'bricks',min:10,max:50,step:1,wrong:{'14':'vol-addsides','10':'vol-onelayer'},
      hint:'4 layers of 10.',
      why:'Each layer has 10 bricks and there are 4 layers: 10 + 10 + 10 + 10 = 40 bricks.'}
  ],

  more:[
    {type:'num',c:'vol-fill',q:'A solid block is made of 1 cm cubes. You can see 20 of the cubes, and 7 more are hidden. What is its volume?',a:27,unit:'cm³',min:0,max:60,step:1,wrong:{'20':'vol-visible'},
      why:'Hidden cubes fill space too: 20 + 7 = 27 cubes, so the volume is 27 cm³.'},
    {c:'vol-fill',q:'30 cubes fill Box A. Box B is taller, but only 24 of the same cubes fill it. Which box has the bigger volume?',
      opts:[{t:'Box B, as it is the taller one',m:'vol-tallest'},'They tie, as both boxes are full','Box A, as more cubes fill it'],a:2,
      why:'Volume is how many cubes fill the box. 30 is more than 24, however tall the boxes are.'},
    {type:'num',c:'vol-layers',q:'A block has 4 rows of 6 cubes in each layer, and 2 layers. How many cubes are there?',a:48,unit:'cubes',min:0,max:100,step:1,wrong:{'12':'vol-addsides','24':'vol-onelayer'},
      why:'One layer is 4 × 6 = 24 cubes. There are 2 layers: 24 × 2 = 48.'},
    {c:'vol-layers',q:'A box is 5 cm long, 2 cm wide and 3 cm high. Which sum counts the 1 cm cubes that fill it?',
      opts:[{t:'5 + 2 + 3 = 10',m:'vol-addsides'},'5 × 2 × 3 = 30',{t:'5 × 2 = 10',m:'vol-onelayer'}],a:1,
      why:'One layer is 5 × 2 = 10 cubes. There are 3 layers: 10 × 3 = 30.'}
  ],

  recall:[
    {type:'num',c:'net-count',q:'A present is a cube. How many faces need wrapping paper?',a:6,unit:'faces',min:0,max:10,step:1,wrong:{'3':'net-countvisible','5':'net-lid'},
      why:'A cube has 6 faces: top, bottom, front, back and two sides. You can see only 3 at once, and the top is a face too.'},
    {c:'sym-line',q:'How many lines of symmetry does a square tile have?',
      opts:['4: two middle and two corner folds',{t:'2, only up-down and across',m:'sym-onlytwo'},{t:'1, only one fold line'}],a:0,
      why:'A square folds up-down, across, and along both corner lines. That is 4 lines.'},
    {c:'ang-turn',q:'How many right angles make a full turn?',
      opts:['4, four quarters',{t:'2, like a half turn',m:'ang-halfquarter'},{t:'3, like a triangle'}],a:0,
      why:'A right angle is a quarter turn, 90°. Four quarter turns make a full turn of 360°.'},
    {c:'sqc-cube',q:'What is 4 cubed?',
      opts:['64, from 4 × 4 × 4',{t:'12, because 4 × 3',m:'sqc-triple'},{t:'16, which is 4 squared'}],a:0,
      why:'Cubed means 4 × 4 × 4. 4 × 4 = 16, and 16 × 4 = 64.'}
  ],

  gadget:{id:'cube-crate',name:'Cube Crate',line:'Fill it layer by layer. Hector now counts everything twice, to be fair.'},

  next:{beats:[
    {who:'narrator',scene:'sandbeach',sky:'dusk',say:'Back on the beach, the sun sinks low. Hector stands at the judges’ table with two gold buckets.'},
    {who:'hector',face:'cheer',say:'Pheep! The tower: 36 blocks. The fort: 36 blocks. Both exactly on the rule. Both castles WIN!'},
    {who:'hector',face:'happy',say:'I judged with my eyes, and my eyes were fooled. Next year I bring a tape measure and a crate of cubes.'},
    {who:'nibs',face:'cheer',say:'Do I win a prize for my wonky castle? Is the prize chips? Squawk.'},
    {who:'dot',face:'smug',say:'The prize for the pointiest corner is... a fish.'},
    {who:'pip',face:'cheer',say:'What is next, Keeper Dot?'},
    {who:'dot',face:'think',say:'The summer fair on the pier. A magician says he can predict every game. We shall see.'}
  ],teaser:'Coming soon: The Summer Fair'}
});
})();
