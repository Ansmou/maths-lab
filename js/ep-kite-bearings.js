/* Maths Lab, World 7, chapter 5 (room 7.5): North of the Kite Post. Three-figure bearings and compass points.
   Toy numbers: pointer turns clockwise from north in steps of 45. 000 tea tent, 045 music tent, 090 judges' flag, 135 kite shed (the flash),
   180 harbour (off the map), 225 lemonade stall, 270 hill gate, 315 kids' tent; 360 shows as 000. South-east = 90 + 45 = 135. */
(function(){
PL.word({id:'bearing',ur:'سمت کا زاویہ',w:'bearing',say:'BAIR-ing',room:'7.5',
  mean:'A way to say which direction a place is in. Face north, then turn clockwise until you face the place. The turn in degrees is the bearing, written with three figures.',
  ex:'From the kite post, the judges’ flag is a quarter turn clockwise from north, so its bearing is 090.',
  root:'A sailors’ word: the way a ship bears, or points.',
  formal:'A three-figure bearing is an angle measured clockwise from north, from 000 to 359 degrees.'});
PL.word({id:'compass-point',ur:'سمت',w:'compass point',say:'KUM-pus POINT',room:'7.5',
  mean:'One of the named directions on a compass: north, east, south and west, and the four in between, like north-east and south-west.',
  ex:'South-east sits halfway between south and east, so it is a compass point with bearing 135.',
  root:'A compass is the tool sailors use to find north. The word comes from old words for "to measure by steps".',
  formal:'The eight main compass points are N, NE, E, SE, S, SW, W and NW, 45 degrees apart.'});

NEXT.concept({id:'brg-clockwise',name:'A bearing turns clockwise from north',world:'kites',room:'7.5',
  sum:'To give a bearing, face north and turn clockwise until you face the place. The size of the turn, in degrees, is the bearing.',
  dinner:'Face the front door as if it were north. Which way do you turn, and how far, to face the kitchen?',
  home:'Pick north in your room. Stand facing it, turn clockwise a quarter turn, and say which wall you face. Then try a half turn.'});
NEXT.concept({id:'brg-three',name:'Bearings have three figures',world:'kites',room:'7.5',
  sum:'North is 000, east 090, south 180 and west 270. Between them, add 45: south-east is 090 + 45 = 135. Always write three figures.',
  dinner:'What is the bearing of west? And of north-west, halfway between west and north?',
  home:'Stick a paper compass on the floor. Say a bearing like 225 and ask someone to face it.'});

NEXT.misc({id:'brg-anticlock',c:'brg-clockwise',
  kid:'A bearing always turns clockwise from north. Turning the other way gives a different number and points somewhere else.',
  parent:'Children measure the turn anticlockwise, so east becomes 270 and west becomes 090.',
  talk:'Ask: if everyone measured a different way round, could two people agree where 045 is?'});
NEXT.misc({id:'brg-fromeast',c:'brg-clockwise',
  kid:'A bearing starts from north, not from east or from the nearest line. South-east is 90 + 45 = 135, not 45.',
  parent:'Children start counting from east or from the nearest compass line, so south-east becomes 45.',
  talk:'Ask: where do we always start counting a bearing? How far is it from north to east?'});
NEXT.misc({id:'brg-twofig',c:'brg-three',
  kid:'A bearing has three figures, so 45 degrees is written 045. The extra zero stops mix-ups.',
  parent:'Children write a bearing with two figures, like 45 instead of 045.',
  talk:'Ask: how would you write 90 as a bearing? Why might a sailor want every bearing to look the same length?'});
NEXT.misc({id:'brg-swapew',c:'brg-three',
  kid:'East is 090 and west is 270. North-east is between north and EAST, so it is 045, not 315.',
  parent:'Children swap east and west, so north-east is given as 315.',
  talk:'Ask: if you turn clockwise from north, which comes first, east or west?'});
NEXT.misc({id:'brg-points',c:'brg-three',
  kid:'North-east is 045 and south-east is 135. Check which two directions the name sits between.',
  parent:'Children mix up the compass point names, such as north-east and south-east.',
  talk:'Ask: south-east sits between which two directions? Is that more or less than a half turn from north?'});
NEXT.misc({id:'brg-from',c:'brg-three',
  kid:'The bearing back the other way is different. Turn round a half turn, which is 180 degrees more or less.',
  parent:'Children give the same bearing for the return journey instead of the opposite direction.',
  talk:'Ask: if you walk north, which bearing do you walk to come back? Is it also 000?'});

NEXT.episode({
  id:'kite-bearings',title:'North of the Kite Post',world:'kites',room:'7.5',age:'10+',scene:'kitefield',sky:'dusk',
  concepts:['brg-clockwise','brg-three'],words:['bearing','compass-point'],
  hook:[
    {who:'narrator',holds:{dot:'compass'},say:'Golden evening on Kestrel Hill. The sun is low and every kite looks dark against the gold. Everyone stands at the white kite post, with its brass compass rose on top.'},
    {who:'narrator',say:'Flash. A bright spark of light blinks from somewhere down the slope. Ottoline is busy at the judges’ tent, so the team is on its own.'},
    {who:'pip',face:'wow',say:'There! Over THERE! By the... the thing! ...fifty-one kites, and one of them is flashing!'},
    {who:'juno',face:'smug',say:'Pip, "over there by the thing" is not a direction. If you told that to a detective, she would walk the wrong way.'},
    {who:'dot',face:'think',say:'Juno is right. At sea I never said "over there". A ship that is a little off course ends up in a different harbour. And nobody looks straight at the sun.'},
    {who:'nibs',face:'worry',say:'Back soon. Fish. Squawk.'},
    {who:'juno',face:'think',say:'There he goes again. Clue list: nobody ever follows him. Now, how can we say exactly which way the flashes come from, so anyone could walk there?'}
  ],
  predict:{q:'Dot says the flash is south-east. Starting from north, what bearing is that?',c:'brg-clockwise',truth:'one35',opts:[
    {k:'one35',label:'135: turn clockwise past east',icon:ART.prop('kite-post')},
    {k:'four5',label:'45: halfway, so 45',icon:ART.prop('bearing-dial'),m:'brg-fromeast'},
    {k:'two25',label:'225: turn the other way',icon:'<svg viewBox="0 0 100 100"><path d="M70 30 A32 32 0 1 0 74 66" fill="none" stroke="#17395c" stroke-width="7" stroke-linecap="round"/><path d="M74 66 L58 66 M74 66 L74 50" stroke="#17395c" stroke-width="7" stroke-linecap="round"/></svg>',m:'brg-anticlock'}]},
  toyTip:'Press the turn buttons to swing the gold pointer 45 degrees at a time. Then press Find the flash. The two switches show more.',
  toy:function(api){
    var S=api.state;
    var CX=260,CY=172,U=25;
    var PLACES=[
      {b:0,n:'Tea tent',dx:0,dy:-3,al:'center',ox:0,oy:-12},
      {b:45,n:'Music tent',dx:2,dy:-2,al:'left',ox:12,oy:6},
      {b:90,n:'Judges’ flag',dx:4,dy:0,al:'center',ox:0,oy:-12},
      {b:135,n:'Kite shed',dx:2,dy:2,al:'left',ox:12,oy:6},
      {b:180,n:'Harbour',dx:0,dy:4,al:'left',ox:14,oy:6},
      {b:225,n:'Lemonade stall',dx:-2,dy:2,al:'right',ox:-12,oy:6},
      {b:270,n:'Hill gate',dx:-5,dy:0,al:'center',ox:0,oy:-12},
      {b:315,n:'Kids’ tent',dx:-2,dy:-2,al:'right',ox:-12,oy:6}];
    var TURNTXT={0:'0',45:'45',90:'90',135:'90 + 45 = 135',180:'180',225:'180 + 45 = 225',270:'270',315:'270 + 45 = 315'};
    S.t=0;S.show=false;S.turnOn=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function mod(a){return ((a%360)+360)%360;}
    function pad3(n){n=Math.round(n)%360;return (n<10?'00':(n<100?'0':''))+n;}
    function reset(){S.cur=0;S.target=0;S.sweep=false;S.flash=0;S.place=-1;S.said=false;}
    reset();
    function placeAt(b){var i;for(i=0;i<PLACES.length;i++){if(PLACES[i].b===b)return i;}return -1;}
    function land(){
      var b=Math.round(mod(S.cur)),i=placeAt(b);
      S.place=i;
      if(i>=0){
        api.say('Bearing '+pad3(b)+': the '+PLACES[i].n.charAt(0).toLowerCase()+PLACES[i].n.slice(1)+'.','juno');
        api.ran({bearing:b,place:PLACES[i].n.toLowerCase()});
      }
      snd('ding');
    }
    api.button('Turn 45° ↻',function(){
      if(S.sweep){snd('thud');return;}
      S.target=Math.round(S.target/45)*45+45;S.place=-1;snd('tap');
    });
    api.button('Turn 45° ↺',function(){
      if(S.sweep){snd('thud');return;}
      S.target=Math.round(S.target/45)*45-45;S.place=-1;snd('tap');
    });
    api.button('Find the flash ▶',function(){
      if(S.sweep){snd('thud');return;}
      S.cur=0;S.target=0;S.place=-1;S.flash=0;S.sweep=true;snd('whoosh');
    },'go big');
    api.toggle('Show the turn',function(on){S.turnOn=on;});
    api.toggle('Show the places',function(on){S.show=on;});
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      S.t+=dt;
      if(S.flash>0)S.flash=Math.max(0,S.flash-dt);
      if(S.sweep){
        S.cur+=45*dt;
        if(S.cur>=135){
          S.cur=135;S.target=135;S.sweep=false;S.flash=1.4;S.place=3;
          snd('sparkle');
          api.ran({bearing:135,place:'kite shed'});
          api.say('Bearing 135: the flash comes from the kite shed.','juno');
        }
        return;
      }
      if(S.cur!==S.target){
        var step=75*dt;
        if(Math.abs(S.target-S.cur)<=step){S.cur=S.target;land();}
        else S.cur+=(S.target>S.cur?step:-step);
      }
    });

    function pos(b,r){var a=b*Math.PI/180;return [CX+r*Math.sin(a),CY-r*Math.cos(a)];}
    api.onDraw(function(){
      var i,k,p,d=mod(S.cur),g=ctx.createLinearGradient(0,0,0,340);
      g.addColorStop(0,'#f6c36a');g.addColorStop(1,'#e8b45a');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      ctx.strokeStyle='rgba(120,80,20,.16)';ctx.lineWidth=1;
      for(i=-10;i<=10;i++){
        ctx.beginPath();ctx.moveTo(CX+i*U,CY-4*U-30);ctx.lineTo(CX+i*U,CY+4*U+30);ctx.stroke();
      }
      for(i=-6;i<=6;i++){
        ctx.beginPath();ctx.moveTo(0,CY+i*U);ctx.lineTo(520,CY+i*U);ctx.stroke();
      }
      ctx.strokeStyle='rgba(90,55,10,.55)';ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(CX,CY,140,0,Math.PI*2);ctx.stroke();
      for(i=0;i<8;i++){
        p=pos(i*45,140);var q=pos(i*45,i%2===0?124:132);
        line2(p[0],p[1],q[0],q[1],'rgba(90,55,10,.7)',2);
      }
      var L=['N','E','S','W'];
      for(i=0;i<4;i++){p=pos(i*90,154);txt(L[i],p[0],p[1]+6,19,'#5a3508','center','800');}

      /* places */
      for(i=0;i<PLACES.length;i++){
        var P=PLACES[i],px=CX+P.dx*U,py=CY+P.dy*U;
        if(P.b===180){
          line2(px,py-10,px,py+14,'#3b6fa0',3);
          ctx.fillStyle='#3b6fa0';ctx.beginPath();ctx.moveTo(px-7,py+8);ctx.lineTo(px+7,py+8);ctx.lineTo(px,py+20);ctx.fill();
        }else{
          ctx.fillStyle=(S.place===i)?'#d94b3d':'#7b4bb3';
          ctx.fillRect(px-7,py-7,14,14);
          ctx.strokeStyle='#fff6dc';ctx.lineWidth=2;ctx.strokeRect(px-7,py-7,14,14);
        }
        if(S.show||S.place===i){
          var lab=P.n+' '+pad3(P.b);
          txt(lab,px+P.ox,py+P.oy,17,'#3b2a1d',P.al,'800');
        }
      }

      /* the kite post */
      dot(CX,CY,13,'#f6f3ea');
      ctx.strokeStyle='#a67b1c';ctx.lineWidth=3;ctx.beginPath();ctx.arc(CX,CY,13,0,Math.PI*2);ctx.stroke();
      /* key in the corner, so the label never sits under the pointer */
      dot(392,318,9,'#f6f3ea');
      ctx.strokeStyle='#a67b1c';ctx.lineWidth=3;ctx.beginPath();ctx.arc(392,318,9,0,Math.PI*2);ctx.stroke();
      txt('= kite post',408,324,17,'#3b2a1d','left','800');

      /* turn arc */
      var rad=d*Math.PI/180;
      if(S.turnOn&&d>0){
        ctx.fillStyle='rgba(63,135,201,.32)';
        ctx.beginPath();ctx.moveTo(CX,CY);ctx.arc(CX,CY,70,-Math.PI/2,-Math.PI/2+rad);ctx.closePath();ctx.fill();
      }
      if(d>0){
        ctx.strokeStyle='#3f87c9';ctx.lineWidth=5;
        ctx.beginPath();ctx.arc(CX,CY,70,-Math.PI/2,-Math.PI/2+rad);ctx.stroke();
      }
      line2(CX,CY,CX,CY-96,'rgba(59,42,29,.6)',2,[5,5]);

      /* pointer */
      var a=S.cur*Math.PI/180,sx=Math.sin(a),sy=-Math.cos(a);
      var tx=CX+sx*128,ty=CY+sy*128;
      line2(CX,CY,tx,ty,'#c9962a',7);
      ctx.fillStyle='#c9962a';ctx.beginPath();
      ctx.moveTo(tx+sx*16,ty+sy*16);ctx.lineTo(tx-sy*9,ty+sx*9);ctx.lineTo(tx+sy*9,ty-sx*9);ctx.closePath();ctx.fill();
      dot(CX,CY,7,'#a67b1c');

      /* flash */
      if(S.flash>0){
        var fx=CX+2*U,fy=CY+2*U,r=14+(1.4-S.flash)*30;
        for(k=0;k<8;k++){
          var fa=k*Math.PI/4+S.t*2;
          line2(fx+Math.cos(fa)*10,fy+Math.sin(fa)*10,fx+Math.cos(fa)*r,fy+Math.sin(fa)*r,'#ffffff',4);
        }
        dot(fx,fy,8,'#fffbe0');
      }

      /* readouts */
      panel(10,10,176,S.place>=0?70:44,'rgba(40,24,6,.78)',null);
      txt('Bearing '+pad3(d),20,40,26,'#ffffff','left','800');
      if(S.place>=0)txt(PLACES[S.place].n,20,68,17,'#ffd36b','left','700');
      if(S.turnOn){
        var bb=Math.round(d);
        panel(10,290,230,40,'rgba(40,24,6,.78)',null);
        txt('Turn: '+(TURNTXT[bb]||String(bb))+'°',20,317,20,'#ffd36b','left','800');
      }
    });
    api.cleanup=function(){S.sweep=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='one35')return 'You said 135. Yes! Face north, turn clockwise past east, and you face south-east.';
      if(E.pred==='four5')return 'You said 45. Interesting! Let us check. The pointer starts at north, and 45 is only a small turn. South-east is further round.';
      return 'You said 225. Interesting! Let us check. That one is south-west. The pointer must turn clockwise, and south-east comes before south-west.';
    }},
    {who:'narrator',say:'From north, a quarter turn clockwise faces east: 90 degrees. South-east is half a quarter turn more: 45. So 90 + 45 = 135. The flash comes from bearing 135.'},
    {who:'dot',face:'think',say:'That turn, from north, clockwise, is a {{bearing}}. Always three figures: north is 000, east 090, south 180 and west 270.'},
    {who:'juno',face:'smug',say:'So a turn of 45 degrees is written 045. Three figures every time. Nobody can mishear it.'},
    {who:'dot',face:'happy',say:'North, east, south, west and the names in between, like north-east and south-west, are {{compass-point|compass points}}. Each sits 45 degrees from its neighbours.'},
    {who:'pip',face:'wow',say:'The flash is on 135! So the flash is... wait, wait, wait. Who has a mirror down there?'},
    {who:'nibs',face:'smug',say:'I do not know. I was getting fish. Squawk.'}
  ],
  why:[
    {q:'But WHY always clockwise from north?',a:'So everybody measures the same way. If one person turned clockwise and another turned the other way, 045 would point to two different places.'},
    {q:'But WHY three figures?',a:'So every bearing looks the same length. 045 cannot be misheard or misread as 450. Sailors and pilots need that.'},
    {q:'But WHY is south-east 135?',a:'East is a quarter turn: 90. South-east is half a quarter turn more: 45. And 90 + 45 = 135.'},
    {q:'But WHY write north as 000, not 360?',a:'Both point the same way, because 360 is a full turn back to north. We start the count at 000.'}
  ],
  worked:{q:'What is the bearing of south-west?',
    steps:['Face north: 000.','Turn clockwise to south: 180.','South-west is half a quarter turn further: 45 more.','180 + 45 = 225.'],
    a:'225'},
  fade:[
    {q:'What is the bearing of north-west?',
      steps:['Face north, turn clockwise to west: 270.','North-west is 45 more.','270 + 45 = 315.'],blank:2,
      ask:{c:'brg-three',q:'What is the bearing of north-west?',opts:['315',{t:'045',m:'brg-anticlock'},{t:'135',m:'brg-points'}],a:0,hint:'Start at west, 270, and turn 45 more clockwise.',
        why:'West is 270. North-west is 45 further round clockwise: 270 + 45 = 315.'}},
    {q:'The judges’ flag is due east of the kite post. What is its bearing?',
      steps:['Face north.','A quarter turn clockwise faces east: 90 degrees.','Written in three figures: 090.'],
      ask:{c:'brg-three',q:'What is the bearing of east?',opts:['090, in three figures',{t:'270, the other way',m:'brg-anticlock'},{t:'90, in two figures',m:'brg-twofig'}],a:0,
        why:'A quarter turn clockwise from north is 90 degrees, written in three figures: 090.'}}
  ],
  turn:[
    {type:'teach',c:'brg-clockwise',q:'Nibs says: "I turn the other way from north, so east is 270! Squawk." What do you tell him?',
      opts:['Turn clockwise, so east is 090',{t:'Either way round is fine',m:'brg-anticlock'},{t:'East is 000: start at east',m:'brg-fromeast'}],a:0,
      why:'Bearings turn clockwise from north, so east is a quarter turn, 090. Turning the other way gives 270, which is west.'},
    {type:'num',c:'brg-three',q:'The lemonade stall is south-west of the kite post. What is its bearing?',a:225,unit:'',min:0,max:360,step:5,hint:'South is 180. Add half a quarter turn.',
      why:'South is 180, and south-west is 45 more: 180 + 45 = 225.'},
    {c:'brg-clockwise',q:'Which way do you turn to measure a bearing?',
      opts:['Clockwise from north',{t:'Anticlockwise from north',m:'brg-anticlock'},{t:'Clockwise, but from east',m:'brg-fromeast'}],a:0,
      why:'Face north, then turn clockwise, the way a clock’s hands go, until you face the place.'},
    {c:'brg-three',q:'How do you write a bearing of 45 degrees?',
      opts:['045',{t:'45',m:'brg-twofig'},{t:'0045'}],a:0,
      why:'Bearings have three figures, so 45 is written 045.'},
    {c:'brg-three',q:'Juno faces north-east. What bearing is she facing?',
      opts:['045',{t:'315',m:'brg-swapew'},{t:'135',m:'brg-points'}],a:0,
      why:'North-east is halfway between north, 000, and east, 090. That is 045.'},
    {c:'brg-clockwise',transfer:true,q:'A ship’s captain says: "Steer 270." Which way does the ship go?',
      opts:['Due west',{t:'Due east',m:'brg-anticlock'},{t:'South-west'}],a:0,
      why:'Three quarter turns clockwise from north is 270. That faces west.'},
    {c:'brg-three',hard:true,q:'From the kite post, the kite shed is on bearing 135. What is the bearing of the kite post FROM the shed?',
      opts:['315',{t:'135',m:'brg-from'},{t:'045'}],a:0,
      why:'Turn round: a half turn, 180 more. 135 + 180 = 315.'}
  ],
  more:[
    {type:'num',c:'brg-clockwise',q:'You face north. Then you make a quarter turn ANTICLOCKWISE to face a barn. What is the bearing of the barn?',a:270,min:0,max:360,step:5,wrong:{'90':'brg-anticlock'},hint:'Which way is the barn? Now turn clockwise from north to get there.',
      why:'You now face west. Going clockwise from north to west is three quarter turns: 270.'},
    {c:'brg-clockwise',q:'Aisha and Bilal both face north. Aisha makes a quarter turn clockwise. Bilal makes one anticlockwise. Who now faces bearing 090?',
      opts:['Aisha, who turned clockwise',{t:'Bilal, who turned anticlockwise',m:'brg-anticlock'},{t:'Both, as each made a quarter turn',m:'brg-anticlock'}],a:0,
      why:'Bearings turn clockwise from north, so Aisha faces 090, east. Bilal faces west.'},
    {type:'num',c:'brg-three',q:'Pip looks due south. Then Pip turns 30 degrees further clockwise to face a boat. What is the bearing of the boat?',a:210,min:0,max:360,step:5,hint:'What is the bearing of south? Now go on clockwise.',
      why:'South is 180. Going 30 degrees further clockwise makes 180 + 30 = 210.'},
    {c:'brg-three',q:'How do you write a bearing of 7 degrees?',
      opts:[{t:'070, with a zero on each side'},'007, with two zeros in front',{t:'7, as zeros count for nothing',m:'brg-twofig'}],a:1,
      why:'A bearing always has three figures, so 7 is written 007. 070 would mean 70 degrees.'}
  ],
  recall:[
    {c:'enl-map',q:'Map scale: 1 square = 10 m. The bandstand is 5 squares from the gate. How far is it really?',
      opts:['50 m: 5 lots of 10 m',{t:'5 m: 5 lots of 1 m',m:'enl-mapcount'},{t:'15 m: 5 m add 10 m',m:'enl-add'}],a:0,
      why:'Each square stands for 10 m, so 5 squares is 5 × 10 = 50 m.'},
    {c:'tri-line',q:'Two angles sit side by side on a straight line. One is 70°. How big is the other?',
      opts:['110°: 180° take away 70°',{t:'290°: 360° take away 70°',m:'tri-linepoint'},{t:'250°: 70° added to 180°',m:'tri-addon'}],a:0,
      why:'A straight line is 180°. Count on from 70 to 180: 110.'},
    {c:'ang-turn',q:'How many degrees are three quarter turns?',
      opts:['270°: 3 × 90',{t:'300°: 3 × 100',m:'ang-hundred'},{t:'180°: 2 × 90',m:'ang-halfquarter'}],a:0,
      why:'One quarter turn is 90°. Three of them are 90 + 90 + 90 = 270°.'}
  ],
  gadget:{id:'bearing-dial',name:'Bearing Dial',line:'North at the top, clockwise all the way. Pip now gives bearings to the biscuit tin.'},
  next:{beats:[
    {who:'narrator',say:'Every flash comes from bearing 135. On the festival map, the line from the kite post at 135 runs straight to Ottoline’s kite shed.'},
    {who:'juno',face:'think',say:'The kite shed again. A mirror in its window would catch the low sun.'},
    {who:'dot',face:'happy',say:'Then we walk on bearing 135. Quietly.'},
    {who:'nibs',face:'worry',say:'I will wait here. For no reason. Squawk.'},
    {who:'narrator',scene:'kiteshed',say:'In the shed window stands a hand mirror. Tracing paper covers the light table, and across it run small orange footprints. Webbed ones.'}
  ],teaser:'Whose footprints?'}
});
})();
