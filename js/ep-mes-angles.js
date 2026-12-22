/* Maths Lab, World 3 "The Sandcastle Contest", chapter 4 (room 3.4): The Turning Beam. Angles as amounts of turn.
   Toy numbers: Harbour to Sea 90, to Beach huts 180, to Dunes 270, back to Harbour 360 (four quarter turns). Small turn = 30. */
(function(){
PL.word({id:'angle',ur:'زاویہ',w:'angle',say:'ANG-gul',room:'3.4',
  mean:'An amount of turn. Two lines that meet at a point make an angle, and the angle tells how far you turn to go from one line to the other.',
  ex:'The lamp beam turned from the harbour to the sea: that turn is an angle.',
  root:'From a Latin word meaning a corner or a bend.',
  formal:'An angle is the amount of turn between two lines that meet at a point, measured in degrees.'});
PL.word({id:'right-angle',ur:'قائمہ زاویہ',w:'right angle',say:'RITE ANG-gul',room:'3.4',
  mean:'A quarter turn: a square corner. It is 90 degrees. Degrees are small steps of turn, and 360 of them make a full turn.',
  ex:'The corner of a book is a right angle.',
  root:'The word right comes from a Latin word meaning upright, like a wall standing straight up.',
  formal:'A right angle is an angle of exactly 90 degrees, a quarter of a full turn.'});
PL.word({id:'parallel',ur:'متوازی',w:'parallel',say:'PARE-uh-lel',room:'3.4',
  mean:'Lines that stay the same distance apart and never meet, however far they go.',
  ex:'The two long walls of the fort are parallel.',
  root:'From Greek words meaning alongside one another.',
  formal:'Parallel lines are always the same distance apart, so they never meet.'});
PL.word({id:'perpendicular',ur:'عمودی',w:'perpendicular',say:'per-pen-DIK-yoo-lar',room:'3.4',
  mean:'Meeting at a right angle, a square corner. One line stands straight up from the other.',
  ex:'A wall of the fort is perpendicular to the wall beside it.',
  root:'From a Latin word for a plumb line, a string with a weight that hangs straight down.',
  formal:'Two lines are perpendicular when they meet at a right angle, 90 degrees.'});

NEXT.concept({id:'ang-turn',name:'An angle is an amount of turn',world:'measure',room:'3.4',
  sum:'An angle is an amount of turn. A quarter turn is a right angle, 90°. A half turn is 180° and a full turn is 360°.',
  dinner:'How many degrees is a half turn? And how many quarter turns make a full turn?',
  home:'Stand up and face a door. Turn a quarter turn, then another, then another, and say the degrees each time: 90, 180, 270, 360.'});
NEXT.concept({id:'ang-types',name:'Kinds of angle and kinds of line',world:'measure',room:'3.4',
  sum:'Less than a right angle is acute. Between a right angle and a straight line is obtuse. More than a straight line is reflex. Walls that meet at a right angle are perpendicular, and walls that never meet are parallel.',
  dinner:'Is the corner of a pizza slice acute or obtuse? Can you find two parallel lines in the kitchen?',
  home:'Go round the house and find one acute corner, one right angle and a pair of parallel lines.'});

NEXT.misc({id:'ang-longarms',c:'ang-turn',
  kid:'The length of the lines does not matter. An angle is how far you turn, so two short lines can make a bigger angle than two long ones.',
  parent:'Children often think an angle drawn with longer lines is bigger, because they judge by how big the drawing looks.',
  talk:'Draw one angle with short lines and the same angle with long lines. Ask: is the turn the same?'});
NEXT.misc({id:'ang-halfquarter',c:'ang-turn',
  kid:'A quarter turn is one slice out of four. A half turn is two slices, so it goes twice as far.',
  parent:'Children mix up quarter and half turns, or forget which one is the right angle.',
  talk:'Fold a paper circle in half and then in half again. Ask: which fold makes the square corner?'});
NEXT.misc({id:'ang-acuteobtuse',c:'ang-types',
  kid:'Acute is the sharp, small one, less than a square corner. Obtuse is the wide one, between a square corner and a straight line.',
  parent:'Children often swap the names acute and obtuse.',
  talk:'Ask: a pizza slice is thin and sharp. Is it acute or obtuse?'});
NEXT.misc({id:'ang-parperp',c:'ang-types',
  kid:'Parallel lines never meet, like train rails. Perpendicular lines meet at a square corner. Check: do they meet or not?',
  parent:'Children often swap parallel and perpendicular.',
  talk:'Ask: which word fits railway tracks? Which fits the corner of a table?'});
NEXT.misc({id:'ang-hundred',c:'ang-turn',
  kid:'A right angle is 90°, not 100°. A full turn is 360°, so a quarter of it is 90.',
  parent:'Children guess that a right angle is 100 degrees because 100 feels like a round number.',
  talk:'Ask: how many right angles make a full turn? What is 90 + 90 + 90 + 90?'});
NEXT.misc({id:'ang-tilted',c:'ang-types',
  kid:'A square corner is still a square corner when it is tilted. The turn is the same; only the picture is turned.',
  parent:'Children sometimes think a right angle must have one line pointing straight up and the other straight across.',
  talk:'Turn a book on the table to any slant. Ask: is its corner still a right angle?'});

NEXT.episode({
  id:'mes-angles',title:'The Turning Beam',world:'measure',room:'3.4',age:'8+',scene:'sandbeach',guest:'hector',
  concepts:['ang-turn','ang-types'],words:['angle','right-angle','parallel','perpendicular'],
  hook:[
    {who:'narrator',scene:'quaylit',say:'High on the headland, the great lamp tests itself in the noon sun. Its beam swings round, stops, swings again, and comes back to where it began.'},
    {who:'narrator',scene:'sandbeach',say:'Down on the beach, Judge Hector marches along Team Limpet’s long fort with a ruler and a frown.'},
    {who:'hector',face:'worry',say:'Pheep! These corners look square to me. But a ruler measures length. How do I measure a corner?'},
    {who:'nibs',face:'smug',say:'My castle has one pointy corner. Pointy is stylish. Squawk.'},
    {who:'pip',face:'wow',say:'Look at Nibs! He spun round to find the sea, went all the way round, and now he faces the harbour again.'},
    {who:'nibs',face:'worry',say:'The sea has moved. Squawk.'},
    {who:'dot',face:'happy',say:'Let us borrow the lamp. My Quarter-Turn Dial works like its beam. The beam starts pointing at the harbour, and we turn it.'},
    {who:'juno',face:'think',say:'Riddle me this. Code name: Operation Square Corner. How far must the beam, and Limpet’s door, turn to point at the sea?'}
  ],
  predict:{q:'How far must Limpet’s door turn to face the sea?',c:'ang-turn',truth:'quarter',opts:[
    {k:'quarter',label:'A quarter turn',icon:'<svg viewBox="0 0 100 100"><path d="M50 50 H15 M50 50 V15" stroke="#17395c" stroke-width="6" stroke-linecap="round"/><path d="M30 50 A20 20 0 0 1 50 30" fill="none" stroke="#e2574c" stroke-width="5"/></svg>'},
    {k:'half',label:'A half turn',icon:'<svg viewBox="0 0 100 100"><path d="M50 50 H12 M50 50 H88" stroke="#17395c" stroke-width="6" stroke-linecap="round"/><path d="M26 50 A24 24 0 0 1 74 50" fill="none" stroke="#e2574c" stroke-width="5"/></svg>',m:'ang-halfquarter'},
    {k:'full',label:'A full turn',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="28" fill="none" stroke="#e2574c" stroke-width="6"/><path d="M50 50 H20" stroke="#17395c" stroke-width="6" stroke-linecap="round"/></svg>'}]},
  toyTip:'Press Quarter turn or Small turn to move the beam, or press Sweep to watch it go all the way round. Then try the two switches.',
  toy:function(api){
    var S=api.state;
    S.turn=0;S.vis=0;S.t=0;S.sweep=false;S.sw=0;S.dings=0;S.names=false;S.walls=false;S.handRan=false;
    var DIRS=['Harbour','Sea','Beach huts','Dunes','Harbour'];
    var CX=260,CY=178,R=104;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function setTurn(v,hand){
      v=clamp(v,0,360);
      if(v===S.turn){snd('thud');return;}
      S.turn=v;snd('tap');
      if(hand&&v>=90&&!S.handRan){
        S.handRan=true;
        api.ran({turned:v,facing:v%90===0?DIRS[v/90]:'between'});
        if(v===90)api.say('A quarter turn: the beam now points at the Sea!','dot');
        else api.say('Turned '+v+'°. A quarter turn, 90°, would point the beam at the Sea.','dot');
      }
    }
    function nameOf(d){
      if(d===0)return 'no turn yet';
      if(d<90)return 'acute angle';
      if(d===90)return 'right angle';
      if(d<180)return 'obtuse angle';
      if(d===180)return 'straight line';
      if(d<360)return 'reflex angle';
      return 'full turn';
    }
    api.button('Small turn ↻',function(){S.sweep=false;setTurn(S.turn+30,true);});
    api.button('Quarter turn ↻',function(){S.sweep=false;setTurn(S.turn+90,true);});
    api.button('Turn back ↺',function(){S.sweep=false;setTurn(S.turn-30,false);});
    api.button('Sweep ▶',function(){
      S.sweep=true;S.sw=0;S.dings=0;S.turn=0;S.vis=0;snd('whoosh');
    },'go big');
    api.toggle('Name the angle',function(on){S.names=on;});
    api.toggle('Castle walls',function(on){S.walls=on;});
    api.button('Start again',function(){S.sweep=false;S.turn=0;S.vis=0;S.handRan=false;});

    api.onTick(function(dt){
      S.t+=dt;
      S.vis+=(S.turn-S.vis)*Math.min(1,dt*10);
      if(Math.abs(S.turn-S.vis)<.3)S.vis=S.turn;
      if(!S.sweep)return;
      S.sw+=dt;
      var k=S.dings;
      if(k<4){
        if(S.sw>=k*1.2+.3&&S.turn<(k+1)*90)S.turn=(k+1)*90;
        if(S.sw>=k*1.2+1.0){S.dings=k+1;snd('ding');}
      }else if(S.sw>=4*1.2+.2){
        S.sweep=false;
        api.ran({turned:360,quarters:4});
        api.say('Four quarter turns, Sea, Beach huts, Dunes, Harbour: a full turn!','juno');
      }
    });

    function sc(a){return {x:Math.cos(a),y:Math.sin(a)};}
    function box(x,y,s,sx,sy){
      /* a small right-angle mark at (x,y), opening towards (sx,sy) and (sy... ) */
      ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.beginPath();
      ctx.rect(Math.min(x,x+s*sx),Math.min(y,y+s*sy),s,s);ctx.stroke();
    }
    api.onDraw(function(){
      var i,a0=Math.PI,a=Math.PI+S.vis*Math.PI/180,d=Math.round(S.turn);
      /* top view of the beach: sea at the top, sand below */
      ctx.fillStyle='#f0dca8';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#8fcbec';ctx.fillRect(0,0,520,46);
      ctx.fillStyle='#e8d29a';ctx.fillRect(0,300,520,40);
      circ(CX,CY,R+8,'#fff6dc','#c9a96a',3);
      /* labels */
      txt('Sea',CX,34,20,'#17395c','center','800');
      txt('Dunes',CX,332,20,'#8a5a2a','center','800');
      txt('Harbour',8,CY+6,19,'#17395c','left','800');
      txt('Beach huts',512,CY+6,19,'#c0392b','right','800');
      /* castle walls: the fort top, 6 blocks by 3 */
      if(S.walls){
        var fw=150,fh=75,fx=CX-fw/2,fy=CY-fh/2;
        ctx.fillStyle='rgba(226,200,142,.8)';ctx.fillRect(fx,fy,fw,fh);
        ctx.strokeStyle='#8a5a34';ctx.lineWidth=4;ctx.strokeRect(fx,fy,fw,fh);
        ctx.strokeStyle='#17395c';ctx.lineWidth=2.5;
        /* square corner marks */
        var m=12;
        ctx.strokeRect(fx+2,fy+2,m,m);ctx.strokeRect(fx+fw-2-m,fy+2,m,m);
        ctx.strokeRect(fx+2,fy+fh-2-m,m,m);ctx.strokeRect(fx+fw-2-m,fy+fh-2-m,m,m);
        /* matching arrow marks (>) on the two long walls: the sign for parallel */
        for(i=0;i<2;i++){
          var wy=i?fy+fh:fy,ax=CX+40;
          line2(ax-8,wy-7,ax,wy,'#e2574c',3);line2(ax-8,wy+7,ax,wy,'#e2574c',3);
        }
        txt('long walls: parallel',CX,fy+fh+26,17,'#17395c','center','800');
      }
      /* the start line (Harbour) */
      line2(CX,CY,CX-R,CY,'rgba(23,57,92,.45)',2,[6,5]);
      /* shaded arc and the beam */
      if(S.vis>0.5){
        ctx.beginPath();ctx.moveTo(CX,CY);ctx.arc(CX,CY,44,a0,a,false);ctx.closePath();
        ctx.fillStyle='rgba(226,87,76,.28)';ctx.fill();
        ctx.beginPath();ctx.arc(CX,CY,44,a0,a,false);ctx.strokeStyle='#e2574c';ctx.lineWidth=4;ctx.stroke();
      }
      var b=sc(a);
      ctx.beginPath();ctx.moveTo(CX,CY);ctx.lineTo(CX+b.x*R,CY+b.y*R);ctx.lineTo(CX+Math.cos(a+.16)*R*.9,CY+Math.sin(a+.16)*R*.9);ctx.closePath();
      ctx.fillStyle='rgba(255,226,90,.45)';ctx.fill();
      line2(CX,CY,CX+b.x*R,CY+b.y*R,'#f2b134',6);
      circ(CX+b.x*R,CY+b.y*R,7,'#fff3b0','#c9962a',2);
      circ(CX,CY,9,'#a67b1c','#fff6dc',2);
      /* right-angle box at 90 */
      if(S.names&&d===90&&S.vis===90){
        ctx.strokeStyle='#17395c';ctx.lineWidth=2.5;ctx.strokeRect(CX-26,CY-26,26,26);
      }
      /* reading panel */
      panel(8,52,176,S.names?104:70,'rgba(255,255,255,.9)','#c9a96a');
      txt('Turned: '+d+'°',18,86,27,d>=360?'#2e8b57':'#17395c','left','800');
      if(S.names)txt(nameOf(d),18,114,20,'#c0392b','left','800');
      var fc=(d%90===0)?'Facing: '+DIRS[d/90]:'Between two signs';
      txt(fc,18,S.names?142:112,17,'#46647f','left','700');
    });
    api.cleanup=function(){S.sweep=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='quarter')return 'You said a quarter turn. Yes! The beam turns from the Harbour up to the Sea, one slice out of four.';
      if(E.pred==='half')return 'You said a half turn. Interesting! Let us check the dial: a half turn goes past the Sea all the way to the Beach huts.';
      return 'You said a full turn. Interesting! Let us check the dial: a full turn brings the beam right back to the Harbour, where it began.';
    }},
    {who:'dot',face:'think',say:'The amount the beam turns is called an {{angle}}. Clockwise, the way clock hands go, one quarter turn takes the beam from the Harbour to the Sea.'},
    {who:'hector',face:'cheer',say:'Pheep! A quarter turn is a {{right-angle}}: a square corner. It is 90 degrees. Degrees are small steps of turn, and 360 of them make a full turn. Pheep!'},
    {who:'juno',face:'smug',say:function(E){
      var L=E.last||{};
      if(L.turned===360)return 'Your sweep went Sea, Beach huts, Dunes, Harbour: four quarter turns. Two quarter turns make a half turn, 180°, a straight line. All four make a full turn, 360°.';
      return 'On the dial, two quarter turns make a half turn: the Beach huts, 180°, a straight line. Four quarter turns make a full turn, 360°, and the beam is back at the Harbour.';
    }},
    {who:'dot',face:'happy',say:'Angles have names. Smaller than a right angle is acute, a sharp, narrow turn. Between a right angle and a straight line is obtuse, a wide turn.'},
    {who:'dot',face:'think',say:'More than a straight line is reflex, a turn that goes past the half. Try the Name the angle switch and watch the name change as the beam moves.'},
    {who:'juno',face:'think',say:'Now the fort walls. Walls that meet at a right angle are {{perpendicular}}. Walls that stay the same distance apart and never meet are {{parallel}}.'},
    {who:'hector',face:'happy',say:'The fort has four right-angle corners, and the tower has four too. Limpet’s door only needed a quarter turn. Rule 5 is half passed!'},
    {who:'nibs',face:'smug',say:'My pointy corner is smaller than a square corner. That makes it acute. I spun round to check it, and now I am dizzy. Squawk.'},
    {who:'juno',face:'happy',say:'A right angle is never wrong, Nibs. Rebuild your corner square.'}
  ],
  why:[
    {q:'But WHY are there 360 degrees in a full turn?',a:'One good reason: 360 shares out evenly into 2, 3, 4, 5, 6, 8, 9, 10 and 12 equal parts. That makes it easy to cut a turn into equal pieces.'},
    {q:'But WHY is it called a "right" angle?',a:'The word comes from a Latin word meaning upright. A wall standing straight up from flat ground makes a right angle with the ground.'},
    {q:'But WHY do longer lines not make a bigger angle?',a:'The angle is the turn between the two lines, not how long you draw them. Longer lines just show the same turn on a bigger drawing.'},
    {q:'But WHY is a tilted square corner still a right angle?',a:'The turn is exactly the same. Only the picture is turned, like Hector’s card leaning on the table. A quarter turn stays a quarter turn.'}
  ],
  worked:{intro:'Watch me add up turns. Then you help me with one. Then you do one on your own!',
    q:'The beam turns from Harbour to Sea to Beach huts, then one small turn more. How far?',
    steps:['Harbour to Sea: 90°.','Sea to Beach huts: 90° more. 90 + 90 = 180°.','One small turn: 180 + 30 = 210°.','More than a straight line: a reflex angle.'],
    a:'The beam has turned 210°, a reflex angle.'},
  fade:[
    {q:'One quarter turn, then two small turns',
      steps:['Quarter turn: 90°.','Two small turns: 90 + 30 + 30 = 150°.','Between 90° and 180°: obtuse.'],blank:1,
      ask:{type:'num',c:'ang-turn',q:'How far has the beam turned in all?',a:150,unit:'degrees',min:0,max:360,step:30,wrong:{'240':'ang-halfquarter'},
        hint:'Start at 90 and add 30 twice.',why:'90 + 30 + 30 = 150°. That is more than a right angle and less than a straight line: obtuse.'}},
    {q:'Three quarter turns, then one turn back',
      steps:['Three quarter turns: 90 + 90 + 90 = 270°.','One small turn back: 270 − 30 = 240°.'],
      ask:{type:'num',c:'ang-turn',q:'How far is the beam turned now?',a:240,unit:'degrees',min:0,max:360,step:30,
        hint:'90 + 90 + 90 = 270. Turning back takes 30 away.',why:'Three quarter turns are 270°. Turning back one small turn takes away 30°, so 240°.'}}
  ],
  turn:[
    {type:'teach',c:'ang-turn',uses:['angle'],q:'Nibs says: "My angle has longer lines, so it is bigger! Squawk." What do you tell him?',
      opts:['No, an angle is the turn, not the line length',{t:'Yes, the longer the lines, the bigger the angle',m:'ang-longarms'},{t:'A slanted corner can never be a right angle',m:'ang-tilted'}],a:0,
      why:'An angle is an amount of turn. Long lines or short lines, the turn between them is the same.'},
    {type:'num',c:'ang-turn',q:'The beam starts at Sea and makes 3 quarter turns clockwise. How many degrees does it turn?',a:270,unit:'degrees',min:0,max:360,step:30,wrong:{'300':'ang-hundred'},
      hint:'Each quarter turn is 90°.',
      why:'Each quarter turn is 90°. 90 + 90 + 90 = 270°. A quarter turn is not 100°.'},
    {c:'ang-types',q:'A pizza slice has a sharp tip, smaller than a square corner. That angle is...',
      opts:['acute',{t:'obtuse',m:'ang-acuteobtuse'},'reflex'],a:0,
      why:'Smaller than a right angle is acute. Obtuse is wider than a right angle, and reflex is wider than a straight line.'},
    {type:'order',c:'ang-types',q:'Put these angles in order, smallest first.',items:['60°: acute','90°: right angle','150°: obtuse','180°: straight line','300°: reflex'],
      why:'The numbers grow: 60, 90, 150, 180, 300. Acute, right, obtuse, straight, then reflex.'},
    {c:'ang-types',uses:['parallel','perpendicular'],q:'Two fort walls never meet and stay the same distance apart. They are...',
      opts:['parallel',{t:'perpendicular',m:'ang-parperp'},'acute'],a:0,
      why:'Lines that never meet are parallel. Perpendicular lines meet at a right angle.'},
    {type:'num',c:'ang-turn',hard:true,q:'Brain-buster: two angles sit together on a straight line. One is 120°. What is the other?',a:60,unit:'degrees',min:0,max:180,step:10,
      hint:'A straight line is a half turn: 180°.',
      why:'A straight line is 180°, so the angles share it: 180 − 120 = 60°.'},
    {c:'ang-turn',transfer:true,q:'A clock’s minute hand moves from 12 to 3. What turn is that?',
      opts:['A quarter of a full turn',{t:'Half of a full turn',m:'ang-halfquarter'},{t:'A turn of 100 degrees',m:'ang-hundred'}],a:0,
      hint:'The whole clock face is a full turn. 12 to 3 is one slice out of four.',
      why:'The clock face has 12 numbers. 12 to 3 is one quarter of the way round: a quarter turn, 90°.'}
  ],
  more:[
    {type:'num',c:'ang-turn',q:'A weathervane swings round and makes 5 quarter turns. How many degrees does it turn?',a:450,unit:'degrees',min:0,max:900,step:10,wrong:{'500':'ang-hundred'},hint:'Each quarter turn is 90°.',
      why:'5 lots of 90 is 450. That is one full turn and a quarter turn more.'},
    {c:'ang-turn',q:'Which is more turn: a quarter turn drawn with long lines, or a half turn drawn with tiny lines?',
      opts:[{t:'The quarter turn with the long lines',m:'ang-longarms'},'The half turn with the tiny lines',{t:'Neither: they are the same turn'}],a:1,
      why:'An angle is how far you turn. A half turn is 180°, more than 90°, however long the lines are.'},
    {c:'ang-types',q:'Hector’s lamp turns through an angle of 200°. What kind of angle is that?',
      opts:[{t:'Obtuse',m:'ang-acuteobtuse'},{t:'Acute'},'Reflex'],a:2,
      why:'200° is more than a straight line, which is 180°. So it is reflex.'},
    {c:'ang-types',q:'Two lines meet at a square corner. Then the whole drawing is tilted. What are the two lines now?',
      opts:['Still perpendicular to each other',{t:'Parallel, as they are on a slant',m:'ang-parperp'},{t:'Neither: tilting spoils the corner',m:'ang-tilted'}],a:0,
      why:'Tilting a picture does not change the turn between the lines. They still meet at a right angle.'}
  ],
  recall:[
    {type:'num',c:'are-rows',q:'A rug is 3 m by 2 m. How many square metres does it cover?',a:6,unit:'square metres',min:0,max:15,step:1,wrong:{'10':'are-perimeter','5':'are-addsides'},
      hint:'2 rows of 3 squares.',
      why:'2 rows of 3 squares: 3 × 2 = 6 square metres. 10 is the way round, and 5 adds the sides.'},
    {c:'are-rows',q:'Two rugs both measure 16 m round. Must they cover the same floor?',
      opts:['No, one can cover more floor than the other',{t:'Yes, they go the same distance round',m:'are-sameperim'},'Yes, but only if one of them is a square'],a:0,
      why:'A 4 by 4 rug covers 16 square metres. A 7 by 1 rug covers only 7, yet both are 16 m round.'},
    {type:'num',c:'per-around',q:'A square sandpit has sides of 5 m. How much edging goes all the way round?',a:20,unit:'metres',min:0,max:30,step:1,wrong:{'10':'per-twosides','25':'per-area'},
      hint:'Walk all four sides.',
      why:'Four sides of 5 m: 5 + 5 + 5 + 5 = 20 m. 10 adds only two sides, and 25 is the squares inside.'},
    {type:'fill',c:'unt-convert',q:'1 m = ___ cm',bank:['100',{t:'10',m:'unt-m-cm'},'1000'],a:'100',
      hint:'Centi means one hundredth: a centimetre is one hundredth of a metre.',
      why:'There are 100 centimetres in 1 metre.'}
  ],
  gadget:{id:'quarter-turn-dial',name:'Quarter-Turn Dial',line:'It clicks at every right angle. Hector checks corners with it now.'},
  next:{beats:[
    {who:'hector',face:'cheer',say:'Square corners on both castles, and both doors face the sea. Rule 5 passed! Pheep!'},
    {who:'hector',face:'smug',say:'Now the style prize. A good castle top is balanced: the same on both sides.'},
    {who:'nibs',face:'smug',say:'Look at my fish mould. My sand fish is the same on both sides. Squawk.'},
    {who:'juno',face:'think',say:'From the dune steps I can see both tops. The tower top is a square. The fort top is a long rectangle.'}
  ],teaser:'Mirror fish and spinning stars'}
});
})();
