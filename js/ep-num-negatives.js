/* Maths Lab, World 1, chapter 5 (room 1.5): Below the Harbour Mark. Negative numbers on a tide pole and a thermometer.
   Toy numbers: tide 4 to -3 is 7 steps (4 to the harbour mark, then 3 more); thermometer 6 to -2 is a fall of 8 degrees. */
(function(){
PL.word({id:'negative-number',w:'negative number',say:'NEG-uh-tiv NUM-ber',room:'1.5',
  mean:'A number below zero, written with a dash in front, like -3. The further below zero it is, the smaller it is.',
  ex:'The key hangs at -3 metres, so -3 is a negative number.',
  root:'From the Latin word negare, which means to say no.',
  formal:'A negative number is a number that is less than zero.'});
PL.word({id:'integer',w:'integer',say:'IN-tuh-jer',room:'1.5',
  mean:'A whole number. It can be above zero, zero itself, or below zero, like 5, 0 and -3.',
  ex:'Every mark on the tide pole is an integer, from 5 down to -5.',
  root:'From a Latin word meaning whole or untouched.',
  formal:'An integer is a whole number. It can be positive, negative or zero.'});

NEXT.concept({id:'neg-below',name:'Numbers below zero',world:'number',room:'1.5',
  sum:'Numbers below zero are negative. The further below zero, the smaller the number, so -5 is less than -2.',
  dinner:'Which is colder, -1 °C or -6 °C? How do you know?',
  home:'Read a window thermometer together, then put a few temperatures in order from the coldest to the warmest.'});
NEXT.concept({id:'neg-steps',name:'Counting steps across zero',world:'number',room:'1.5',
  sum:'To find how far apart two levels are, count the steps across zero: from 4 to -3 is 4 + 3 = 7 steps.',
  dinner:'The air is 6 °C at dusk and -2 °C at midnight. How many degrees did it fall?',
  home:'Draw a number line from -5 to 5, put a coin on 4, and count how many hops it takes to reach -3.'});

NEXT.misc({id:'neg-bigger',c:'neg-below',
  kid:'Lots of people think -5 is bigger because 5 is bigger than 2. But -5 is further below zero, so it is the smaller one.',
  parent:'Children often compare negative numbers by the size of the digits and forget that further below zero means smaller.',
  talk:'Ask: which is colder, -5 °C or -2 °C? Draw a thermometer and point to each one.'});
NEXT.misc({id:'neg-diff',c:'neg-steps',
  kid:'Dropping the dash and taking away gives the wrong answer here. The count crosses zero, so count the steps to 0, then the steps on the other side, and add them.',
  parent:'Children often ignore the negative sign and subtract the smaller number from the larger, instead of counting across zero.',
  talk:'Ask: how many hops from 4 down to 0? And from 0 down to -3? What do they make together?'});
NEXT.misc({id:'neg-zero',c:'neg-steps',
  kid:'Zero is a real number, and the water has to pass through it. The harbour mark is at 0, and going past it is a step too.',
  parent:'Some children treat zero as nothing, so they skip it or call numbers below it impossible.',
  talk:'Ask: is 0 °C a real temperature? Can a thermometer show it?'});
NEXT.misc({id:'neg-minus',c:'neg-below',
  kid:'The dash in -3 does not mean take 3 away. It says the level is 3 below zero.',
  parent:'Children know the dash from subtracting, so a negative sign can look like an instruction to take something away.',
  talk:'Ask: what could -1 mean on a lift button? (A floor below the ground floor.)'});
NEXT.misc({id:'neg-fall4',c:'neg-steps',
  kid:'The temperature passes through zero on the way. Count down to 0, then count on below it. Do not just drop the dash and take away.',
  parent:'Children often subtract the two temperatures without the sign, so a fall through zero comes out far too small.',
  talk:'Ask: if it is 6 °C and falls to -2 °C, how far down is zero, and how much further is -2?'});
NEXT.misc({id:'neg-marks',c:'neg-steps',
  kid:'Counting every mark counts one too many. Count the jumps between the marks, not the marks you touch.',
  parent:'Children often count the marks they land on instead of the steps between them, so the answer is one too big.',
  talk:'Ask: if you hop from 2 to 4, how many hops? How many numbers did you touch?'});

NEXT.episode({
  id:'num-negatives',title:'Below the Harbour Mark',world:'number',room:'1.5',age:'8+',scene:'quay',sky:'night',guest:'orla',
  concepts:['neg-below','neg-steps'],words:['negative-number','integer'],
  hook:[
    {who:'narrator',say:'Orla ties her little rowing boat to the quay steps, life jacket buckled. The tide is high and the tide pole reads 4 metres.'},
    {who:'dot',face:'think',say:'There is the key, on a chain, hanging at -3 on the pole. The harbour mark is the 0. Right now the sea covers the key.'},
    {who:'pip',face:'worry',say:'Wait, wait, wait! Below zero is impossible! I can have 3 pebbles or 0 pebbles, but never -3 pebbles. ...forty-two seagulls.'},
    {who:'nibs',face:'smug',say:'That little dash means take away. So -3 means take 3 away from the tide! And the Keeper is a seagull. Squawk.'},
    {who:'orla',face:'happy',say:'Ahoy, number-crew! The tide is going out, and it moves fast. We watch from the wall. Leaning over the edge is not shipshape!'},
    {who:'juno',face:'think',say:'Riddle me this. Code name: Operation Dry Key. Which sits lower on the pole, -2 or -5? And how far must the sea fall to free the key?'}
  ],
  predict:{q:'Which is lower on the tide pole: negative 2 or negative 5?',c:'neg-below',truth:'five',opts:[
    {k:'five',label:'Negative 5',icon:'<svg viewBox="0 0 100 100"><text x="50" y="64" font-size="40" font-weight="700" text-anchor="middle" fill="#17395c">-5</text></svg>'},
    {k:'two',label:'Negative 2',icon:'<svg viewBox="0 0 100 100"><text x="50" y="64" font-size="40" font-weight="700" text-anchor="middle" fill="#17395c">-2</text></svg>',m:'neg-bigger'},
    {k:'same',label:'The same, because below zero is nothing',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="48" font-weight="700" text-anchor="middle" fill="#17395c">=</text></svg>',m:'neg-zero'}]},
  toyTip:'Press Play the night to watch the sea fall, or use the Up and Down buttons to move it yourself. Then try the Thermometer switch.',
  toy:function(api){
    var S=api.state;
    var MODES={
      tide:{min:-5,max:5,start:4,target:-3,top:30,per:28},
      temp:{min:-5,max:10,start:6,target:-2,top:30,per:18}
    };
    S.mode='tide';S.lvl=4;S.vis=4;S.play=false;S.clock=0;S.t=0;S.handRan=false;
    function M(){return MODES[S.mode];}
    function Y(v){var m=M();return m.top+(m.max-v)*m.per;}
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function reset(){var m=M();S.lvl=m.start;S.vis=m.start;S.play=false;S.clock=0;S.handRan=false;}
    function move(d){
      var m=M(),n=clamp(S.lvl+d,m.min,m.max);
      S.play=false;
      if(n===S.lvl){snd('thud');return;}
      S.lvl=n;snd('tap');
      if(n<0&&!S.handRan){
        S.handRan=true;
        api.ran({mode:S.mode,from:m.start,to:n,steps:m.start-n,hand:true});
        api.say('Below '+(S.mode==='tide'?'the harbour mark':'zero')+'! These are negative numbers.','juno');
      }
    }
    api.button('Up +1',function(){move(1);});
    api.button('Down −1',function(){move(-1);});
    api.button('Play the night ▶',function(){
      var m=M();S.lvl=m.start;S.vis=m.start;S.clock=0;S.play=true;snd('whoosh');
    },'go big');
    api.toggle('Thermometer',function(on){S.mode=on?'temp':'tide';reset();});
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      S.t+=dt;
      S.vis+=(S.lvl-S.vis)*Math.min(1,dt*9);
      if(!S.play)return;
      S.clock+=dt;
      if(S.clock>=.6){
        S.clock-=.6;S.lvl-=1;snd('pop');
        var m=M();
        if(S.lvl<=m.target){
          S.lvl=m.target;S.play=false;
          if(S.mode==='tide'){
            snd('ding');
            api.ran({mode:'tide',from:m.start,to:S.lvl,steps:m.start-S.lvl});
            api.say('4 steps down to the harbour mark, then 3 more below it: 7 steps!','juno');
          }else{
            snd('ding');
            api.ran({mode:'temp',from:m.start,to:S.lvl,fall:m.start-S.lvl});
            api.say('6 degrees down to zero, then 2 more below it: a fall of 8 degrees!','dot');
          }
        }
      }
    });

    function crab(x,y,t){
      y+=Math.sin(t*3)*1.5;
      ctx.strokeStyle='#c0392b';ctx.lineWidth=3;ctx.lineCap='round';
      for(var s=-1;s<=1;s+=2){
        for(var k=0;k<3;k++){ctx.beginPath();ctx.moveTo(x+s*9,y+4);ctx.lineTo(x+s*(19+k*4),y+10+k*3);ctx.stroke();}
        line2(x+s*14,y-3,x+s*20,y-12,'#c0392b',3);
        circ(x+s*21,y-14,6,'#e2574c','#c0392b',2);
      }
      ctx.fillStyle='#e2574c';ctx.beginPath();ctx.ellipse(x,y,16,11,0,0,Math.PI*2);ctx.fill();
      line2(x-6,y-8,x-6,y-15,'#c0392b',2);line2(x+6,y-8,x+6,y-15,'#c0392b',2);
      dot(x-6,y-17,4,'#fff');dot(x+6,y-17,4,'#fff');dot(x-6,y-17,1.8,'#17212b');dot(x+6,y-17,1.8,'#17212b');
    }

    api.onDraw(function(){
      var m=M(),tide=S.mode==='tide',t=S.t,i,v,x,yy;
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#141c46');g.addColorStop(1,'#2e3d78');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      for(i=0;i<14;i++)dot(18+(i*83)%500,12+(i*47)%120,i%3===0?2.2:1.4,'rgba(255,255,255,'+(0.55+0.4*Math.sin(t*2+i)).toFixed(2)+')');
      var wy=Y(S.vis),n=Math.abs(m.start-S.lvl),dirn=S.lvl<m.start?-1:1;

      if(tide){
        /* quay bracket, pole, chain and key (the water is drawn over them) */
        ctx.fillStyle='#7d786f';ctx.fillRect(430,0,90,22);
        ctx.fillStyle='#4a4f5c';ctx.fillRect(360,18,160,8);
        rr2(217,22,26,300,5);ctx.fillStyle='#8a6a44';ctx.fill();ctx.strokeStyle='#5c4328';ctx.lineWidth=2;ctx.stroke();
        for(v=-5;v<=5;v++)line2(243,Y(v),252,Y(v),'#f6efe0',2);
        var kx=365,ky=Y(-3),free=S.lvl<=-3;
        line2(kx,26,kx,ky-26,'#b9b9c4',3,[6,4]);
        if(free)circ(kx,ky-12,26,'rgba(255,226,122,.35)');
        circ(kx,ky-19,7,null,'#f2b134',3);
        line2(kx,ky-12,kx,ky,'#f2b134',4);
        ctx.fillStyle='#f2b134';ctx.fillRect(kx,ky-9,9,3);ctx.fillRect(kx,ky-3,6,3);
      }else{
        circ(455,64,30,'rgba(255,243,176,.15)');circ(455,64,20,'#fff3b0');
        line2(360,270,520,270,'#c9962a',4);
        for(x=372;x<=516;x+=24)line2(x,270,x,334,'#c9962a',3);
        rr2(220,20,20,286,10);ctx.fillStyle='#f4f1e8';ctx.fill();ctx.strokeStyle='#8a8f9c';ctx.lineWidth=2;ctx.stroke();
        circ(230,318,16,'#e2574c','#8a8f9c',2);
        rr2(226,wy,8,318-wy,3);ctx.fillStyle='#e2574c';ctx.fill();
        for(v=-5;v<=10;v++)line2(240,Y(v),v%5===0?252:248,Y(v),'#f6efe0',2);
      }

      if(tide){
        /* the sea */
        ctx.beginPath();ctx.moveTo(0,340);ctx.lineTo(0,wy);
        for(x=0;x<=520;x+=8)ctx.lineTo(x,wy+Math.sin(x/26+t*2.2)*2.5);
        ctx.lineTo(520,340);ctx.closePath();ctx.fillStyle='rgba(54,120,190,.6)';ctx.fill();
        ctx.beginPath();
        for(x=0;x<=520;x+=8){yy=wy+Math.sin(x/26+t*2.2)*2.5;if(x)ctx.lineTo(x,yy);else ctx.moveTo(x,yy);}
        ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;ctx.stroke();
        line2(253,Y(-3),kx-14,Y(-3),'rgba(255,211,107,.8)',2,[4,4]);
      }

      /* the zero line, its name, and the scale numbers */
      line2(172,Y(0),252,Y(0),tide?'#e2574c':'#ffd36b',4);
      txt(tide?'harbour mark':'water freezes',172,Y(0)+6,17,'#ffd36b','right','800');
      for(v=m.min;v<=m.max;v++){
        if(v===0)txt('0',258,Y(0)+7,20,'#ffd36b','left','800');
        else txt(String(v),258,Y(v)+6,17,'#ffffff','left','700');
      }

      /* numbered steps from the start level to where the level is now */
      for(i=1;i<=n;i++){
        v=m.start+dirn*i;
        circ(192,Y(v),tide?11:9,v<0?'#ff9f7a':'#8fd8ff');
        txt(String(i),192,Y(v)+6,17,'#14203a','center','800');
      }

      if(tide){
        crab(305,wy-9,t);
        txt('key: -3 m',386,ky+6,17,'#ffd36b','left','800');
        if(free){txt('The key',386,80,22,'#ffd36b','left','800');txt('is free!',386,106,22,'#ffd36b','left','800');}
      }else{
        yy=wy;
        ctx.fillStyle='#ffd36b';ctx.beginPath();ctx.moveTo(296,yy);ctx.lineTo(312,yy-9);ctx.lineTo(312,yy+9);ctx.closePath();ctx.fill();
        txt(S.lvl+' °C',318,yy+7,22,'#ffffff','left','800');
        if(S.lvl<0){
          for(i=0;i<9;i++)dot(350+((i*53)%150)+Math.sin(t+i)*8,(t*28+i*41)%340,2.6,'rgba(255,255,255,.85)');
          txt('Brr! Below zero',430,40,20,'#bfe6ff','center','800');
        }
      }

      /* the reading panel */
      var below=dirn<0&&S.lvl<0&&m.start>0;
      panel(10,10,168,below?118:76,'rgba(8,14,40,.78)',null);
      txt((tide?'Water: ':'Air: ')+S.lvl+(tide?' m':' °C'),20,38,22,S.lvl<0?'#ff9f7a':'#ffffff','left','800');
      var line2t;
      if(n===0)line2t=tide?'High tide':'At dusk';
      else if(tide)line2t=n+(n===1?' step ':' steps ')+(dirn<0?'down':'up');
      else line2t=n+(n===1?' degree ':' degrees ')+(dirn<0?'down':'up');
      txt(line2t,20,64,20,'#bfe6ff','left','800');
      if(below){
        txt(m.start+' to '+(tide?'the mark':'zero'),20,88,17,'#8fd8ff','left','700');
        txt('+ '+(-S.lvl)+' below it',20,108,17,'#ff9f7a','left','700');
      }
    });
    api.cleanup=function(){S.play=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='five')return 'You said negative 5. Yes! It is deeper under the water, so it is the lower one.';
      if(E.pred==='two')return 'You said negative 2. Interesting! Let us check the pole: -5 sits further below the harbour mark, so -5 is lower.';
      return 'You said they are the same. Interesting! Let us check the pole: -5 sits well below -2, so they are not the same.';
    }},
    {who:'dot',face:'think',say:'The harbour mark is 0. Above it, the numbers count 1, 2, 3. Below it they count -1, -2, -3. These are {{negative-number|negative numbers}}.'},
    {who:'juno',face:'smug',say:function(E){
      var L=E.last||{};
      if(L.mode==='tide'&&L.steps===7&&!L.hand)return 'You watched the sea fall from 4 to -3: 4 steps down to the harbour mark, then 3 more below it. That is 7 steps, not 1.';
      return 'Play the night shows it: the sea falls from 4 to -3. That is 4 steps down to the harbour mark, then 3 more below it. Seven steps, not 1.';
    }},
    {who:'pip',face:'wow',say:'Wait, wait, wait! Down the pole it goes 4, 3, 2, 1, 0, -1, -2, -3. The further down, the smaller the number!'},
    {who:'orla',face:'cheer',say:'Shipshape! The sea has dropped to -3, so the key is free. I will lift it with my boat hook from the steps. Everyone else stays on the wall.'},
    {who:'dot',face:'happy',say:'A whole number that can be above zero, zero itself, or below zero is called an {{integer}}. Every mark on this pole is one.'},
    {who:'narrator',scene:'lamproom',say:'Meanwhile, high above the quay, the lamp-room balcony has a thermometer. At dusk it read 6 °C. Dot’s forecast says -2 °C by midnight.'},
    {who:'dot',face:'think',say:function(E){
      var L=E.last||{};
      if(L.mode==='temp'&&L.fall===8)return 'You saw it on the Thermometer switch: from 6 °C down to -2 °C is 6 degrees to zero, then 2 more. A fall of 8 degrees.';
      return 'The toy’s Thermometer switch counts it the same way: from 6 °C down to -2 °C is 6 degrees to zero, then 2 more. A fall of 8 degrees.';
    }}
  ],
  why:[
    {q:'But WHY is -5 smaller when 5 is bigger than 2?',a:'A negative number is below zero, and the number after the dash tells how far below. -5 is deeper under the water than -2, so it is less.'},
    {q:'But WHY is 4 to -3 seven steps and not one?',a:'4 − 3 = 1 is how far it is from 4 down to 3. But the key is at -3, below the mark. The water falls 4 steps to the harbour mark, then 3 more: 4 + 3 = 7 steps.'},
    {q:'But WHY is zero a number? It sounds like nothing!',a:'Zero is a real number. The tide can sit exactly at 0, and a thermometer can read 0 °C. It is the mark you count up and down from.'},
    {q:'But WHY does the dash in -3 not mean "take away"?',a:'On a pole or a thermometer, the dash is part of the level’s name: 3 below zero. Taking away is a different job that happens to use the same dash.'}
  ],
  turn:[
    {type:'teach',c:'neg-below',uses:['negative-number'],q:'Nibs says: "-5 is bigger than -2, because 5 is bigger than 2! Squawk." What do you tell him?',
      opts:['No, -5 is further below zero, so -5 is smaller than -2',{t:'You are right, 5 is more than 2, so -5 is bigger',m:'neg-bigger'},{t:'They are the same, because both are below zero'}],a:0,
      why:'Further below zero means lower. -5 is deeper under the water than -2, so -5 is less than -2.'},
    {c:'neg-below',uses:['negative-number'],q:'A note says a key hangs at -3 on the tide pole. What does -3 tell you?',
      opts:['It means 3 metres below the harbour mark',{t:'Take 3 metres away from the water level',m:'neg-minus'},{t:'The key is 3 metres above the harbour mark'}],a:0,
      why:'The dash says the level is below zero, and the 3 says how far: 3 metres below the harbour mark.'},
    {type:'num',c:'neg-steps',q:'The crab rides the water at 2 m on the tide pole. The water falls to -4 m. How many metres did it fall?',a:6,unit:'metres',min:0,max:12,step:1,wrong:{'2':'neg-diff','7':'neg-marks'},
      why:'2 down to 0 is 2 metres. Then 0 down to -4 is 4 more. 2 + 4 = 6 metres.'},
    {type:'order',c:'neg-below',q:'Put these air temperatures in order, from the coldest to the warmest.',items:['-4 °C','-1 °C','0 °C','3 °C'],
      why:'The further below zero, the colder it is. So the order is -4, then -1, then 0, then 3.'},
    {c:'neg-steps',q:'The sea falls from 1 m to -1 m. How many steps down is that?',
      opts:['2 steps: down to 0, then down to -1',{t:'1 step, because 0 is not a step',m:'neg-zero'},{t:'3 steps, because 1, 0 and -1 are three marks',m:'neg-marks'}],a:0,
      why:'From 1 to 0 is one step, and from 0 to -1 is another. Zero is a real number and the water passes through it. That makes 2 steps.'},
    {type:'num',c:'neg-steps',q:'The air on the balcony is 5 °C at dusk and -4 °C at midnight. How many degrees does it fall?',a:9,unit:'degrees',min:0,max:12,step:1,wrong:{'1':'neg-fall4'},
      why:'5 down to 0 is 5 degrees. Then 0 down to -4 is 4 more. 5 + 4 = 9 degrees.'}
  ],
  more:[
    {c:'neg-below',q:'Which of these temperatures is the coldest?',
      opts:[{t:'-3 °C',m:'neg-bigger'},{t:'0 °C'},'-8 °C'],a:2,
      why:'-8 is furthest below zero, so it is the smallest number and the coldest.'},
    {type:'num',c:'neg-below',q:'A deeper tide pole goes down to -10. A crab sits at -4 and goes 3 marks further down. What number is it at now?',a:-7,min:-20,max:10,step:1,
      why:'Below zero, going down goes further from 0: -5, -6, -7.'},
    {type:'num',c:'neg-steps',q:'A thermometer reads -6 °C in the morning and 7 °C at noon. How many degrees has it gone up?',a:13,unit:'degrees',min:0,max:40,step:1,wrong:{'1':'neg-diff'},
      why:'From -6 up to 0 is 6 degrees. From 0 up to 7 is 7 more. 6 + 7 = 13 degrees.'},
    {c:'neg-steps',q:'The water rises from -2 m to 4 m on the tide pole. How many metres does it rise?',
      opts:[{t:'2 metres, because 4 take away 2 is 2',m:'neg-diff'},'6 metres: 2 up to 0, then 4 more',{t:'7 metres, counting all of the marks',m:'neg-marks'}],a:1,
      why:'From -2 to 0 is 2 metres, and from 0 to 4 is 4 metres. 2 + 4 = 6 metres.'}
  ],
  recall:[
    {c:'pri-prime',q:'Which of these is a prime number?',
      opts:['19: only 1 and 19 divide into it',{t:'9: it is an odd number, so it is prime',m:'pri-oddprime'},{t:'1: it is the smallest number, so it is prime',m:'pri-oneprime'}],a:0,
      why:'A prime number has exactly two factors. 19 has only 1 and 19. 9 is 3 × 3, and 1 has just one factor.'},
    {c:'sqc-square',q:'Orla’s ferry has a square deck with 6 tiles along each side. How many tiles cover the whole deck?',
      opts:['36 tiles, 6 rows of 6 tiles',{t:'12 tiles, because 6 + 6 = 12',m:'sqc-double'},{t:'20 tiles, the tiles round the edge only',m:'sqc-edge'}],a:0,
      why:'6 rows of 6 tiles make 6 × 6 = 36 tiles. 6 + 6 only counts two sides, and the edge leaves out the middle.'},
    {c:'sqc-cube',q:'Orla stacks fish boxes into a cube: 2 boxes long, 2 wide and 2 high. How many boxes is that?',
      opts:['8 boxes, two layers of 4 boxes',{t:'6 boxes, because 2 × 3 = 6',m:'sqc-triple'},{t:'4 boxes, just one flat layer'}],a:0,
      why:'One layer is 2 × 2 = 4 boxes, and there are 2 layers. So 2 × 2 × 2 = 8 boxes.'},
    {type:'num',c:'mul-common',q:'Two buoys blink together at the start. Then one blinks every 2 seconds and the other every 5 seconds. When do they next blink together?',a:10,unit:'seconds',min:0,max:20,step:1,wrong:{'7':'mul-add','2':'mul-smaller'},
      why:'The first buoy blinks at 2, 4, 6, 8, 10. The second blinks at 5, 10. The first time they match is 10 seconds.'}
  ],
  gadget:{id:'tide-pole',name:'Tide Pole',line:'Reads the sea from 5 above to 5 below. The crab is free.'},
  next:{beats:[
    {who:'narrator',scene:'lamproom',say:'Key in hand, everyone climbs the 64 steps again. Pip counts them again. Orla comes too.'},
    {who:'juno',face:'think',say:'The last lock is a brass panel with one sum on it: <b>2 + 3 × 4 = ?</b>'},
    {who:'pip',face:'cheer',say:'Easy! 2 and 3 make 5, and 5 times 4 is 20!'},
    {who:'juno',face:'smug',say:'It is 14, Pip.'},
    {who:'dot',face:'think',say:'Only one answer lights the lamp. So we do not guess. We test.'}
  ],teaser:'The last lock: 14 or 20?'}
});
})();
