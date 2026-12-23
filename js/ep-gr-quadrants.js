/* Maths Lab, World 5, chapter 2 (room 5.2): Off the Edge of the Map (four quadrants).
   Toy numbers (scripted): town map across -5..5, up -4..4, clock tower (0, 0). Windmill (-3, 2) left and up; lifeboat shed (-3, -2) left and down;
   ferry quay (-4, -3) left and down; bakery (3, 2); old well (3, -2); park gates (4, 3). Pings: (-3, 2), (-3, -2), (-4, -3).
   Nibs drops every minus: (-3, 2) -> bakery (3, 2); (-3, -2) -> (3, 2) bakery; (-4, -3) -> (4, 3) park gates.
   The pin walks across first, then up, 0.25 s a step, at most 9 steps. Windmill to bakery across: 3 + 3 = 6 steps. */
(function(){
PL.word({id:'quadrant',w:'quadrant',say:'KWOD-rant',room:'5.2',
  mean:'One of the four quarters of a map. The across line and the up line cross in the middle and cut the map into four quadrants: right and up, left and up, left and down, right and down.',
  ex:'The windmill is in the left-and-up quadrant of the town map.',
  root:'From a Latin word for "a quarter". Four quadrants make a whole map, like four quarters make a whole.',
  formal:'The four quadrants are numbered 1 to 4, going round the other way from the hands of a clock, starting at right and up.'});

NEXT.concept({id:'qud-four',name:'Four quarters round the middle',world:'balloon',room:'5.2',
  sum:'Put (0, 0) in the middle and the across line and the up line cut the map into four quadrants. Left of the middle the across numbers are negative, and below it the up numbers are negative.',
  dinner:'On a map with the town hall at (0, 0), which way is (-4, 3)? Which quarter of the map is it in?',
  home:'Draw a cross on paper and call the middle (0, 0). Hide a coin at (-2, 3) and see if someone can find it by walking across first, then up.'});
NEXT.concept({id:'qud-read',name:'Reading a minus sign',world:'balloon',room:'5.2',
  sum:'The sign says which way: minus means left (across) or down (up). The number says how far. It is still across first, then up, counted from (0, 0).',
  dinner:'What is the difference between (3, 2) and (-3, 2)? Where would each one be?',
  home:'Play treasure hunt on squared paper with a middle point. Give clues like (-2, -1) and see whether your partner goes left and down.'});

NEXT.misc({id:'qud-nosign',c:'qud-read',
  kid:'The minus matters. Dropping it sends you to a different place: (-3, 2) is left of the middle, but (3, 2) is right of it.',
  parent:'Children treat the minus as decoration and read (-3, 2) as (3, 2), so every point lands in the right-and-up quarter.',
  talk:'Ask: if (3, 2) is the bakery on one side of the clock tower, where is (-3, 2)? Are they the same place?'});
NEXT.misc({id:'qud-minusdown',c:'qud-read',
  kid:'A minus on the ACROSS number means left, not down. Down is for a minus on the UP number, which is the second number.',
  parent:'Children link minus with "down" or "less" and apply it to whichever number has the sign.',
  talk:'Ask: in (-3, 2), which number has the minus? Is that the across number or the up number? So which way does it point?'});
NEXT.misc({id:'qud-fromedge',c:'qud-four',
  kid:'You count from (0, 0), the clock tower in the middle. The edge of the map is not the start.',
  parent:'Children carry over the first quarter habit of counting from a corner and count from the edge of the paper.',
  talk:'Ask: on this map where is (0, 0)? Do you start counting at the corner or in the middle?'});
NEXT.misc({id:'qud-minusorder',c:'qud-four',
  kid:'-4 is further left than -2: it is more steps from the middle. On the minus side, the bigger number is further away.',
  parent:'Children think -2 is further out than -4 because 2 is smaller than 4 only when the sign is ignored, then flip the idea.',
  talk:'Ask: on the tide pole, which is further below zero, -4 or -2? So which is further left on the map?'});
NEXT.misc({id:'qud-whichquarter',c:'qud-four',
  kid:'Read each sign: minus across is left, minus up is down. (-3, -1) is left and down, not left and up.',
  parent:'Children name the wrong quarter, for example calling a point with two minus signs top-left or right and down.',
  talk:'Ask: for (-3, -1), do you go left or right first? Then up or down? Which corner of the map is that?'});
NEXT.misc({id:'qud-acrosszero',c:'qud-read',
  kid:'From -3 to 3 you cross zero: 3 steps to the middle and 3 more steps, 6 in all. 3 - 3 = 0 forgets the steps on the second side.',
  parent:'Children subtract the two numbers as if the minus were not there, so a journey across zero seems to have no steps.',
  talk:'Ask: if you stand 3 steps left of the door and walk to 3 steps right of it, how many steps did you take?'});

NEXT.episode({
  id:'gr-quadrants',title:'Off the Edge of the Map',world:'balloon',room:'5.2',age:'8+',scene:'clocktower',
  concepts:['qud-four','qud-read'],words:['quadrant'],
  hook:[
    {who:'narrator',say:'The harbour square is windy. At the foot of the tall clock tower stands a big town map on a board, with the tower marked in the very middle.'},
    {who:'dot',face:'happy',holds:{dot:'walkie-talkie'},say:'The clock tower has 88 steps. I counted. Professor Gale, can you hear us?'},
    {who:'gale',radio:true,face:'cheer',say:'Loud and clear! It has 89, Dot. Log entry: Dot is one step out. The sky-box now uses the town map. First beep: -3, 2.'},
    {who:'pip',face:'worry',say:'Minus three? You cannot walk minus three steps! ...nine gulls, and one has a scarf.'},
    {who:'nibs',face:'smug',say:'The little line means nothing. Three, two. I know the way! Squawk.'},
    {who:'narrator',say:'Nibs waddles off, 3 steps right and 2 steps up. That is Madame Crumb’s bakery. He comes back with crumbs on his beak. <b>"Buns! Squawk."</b>'},
    {who:'juno',face:'think',say:'Riddle me this, for Operation Nimbus. A balloon is not at the bakery. Where does a minus sign point?'},
    {who:'dot',face:'think',say:'Interesting! A map with its middle at the tower needs numbers on every side of it. Which way is minus three?'}
  ],
  predict:{q:'The beep says (-3, 2). Where is Nimbus?',c:'qud-read',truth:'wind',opts:[
    {k:'wind',label:'Left of the clock tower, up 2: the windmill',icon:'<svg viewBox="0 0 100 100"><path d="M50 52 L50 94" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/><path d="M50 52 L20 28 L36 14Z" fill="#e2574c"/><path d="M50 52 L76 22 L88 40Z" fill="#f2c230"/><path d="M50 52 L80 76 L62 88Z" fill="#3f87c9"/><path d="M50 52 L22 78 L12 60Z" fill="#5fa84f"/><circle cx="50" cy="52" r="5" fill="#fff"/></svg>'},
    {k:'bakery',label:'Right 3, up 2: the bakery',icon:'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="36" ry="24" fill="#e9b06b"/><ellipse cx="50" cy="52" rx="30" ry="22" fill="#f6d9a6"/><path d="M34 50 Q50 38 66 50" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></svg>',m:'qud-nosign'},
    {k:'down',label:'Down 3, up 2: they cancel',icon:'<svg viewBox="0 0 100 100"><path d="M50 14 L50 80" stroke="#e2574c" stroke-width="8" stroke-linecap="round"/><path d="M30 62 L50 88 L70 62Z" fill="#e2574c"/></svg>',m:'qud-minusdown'}]},
  toyTip:'Set Across and Up, then press Go there. Try Next ping, then switch on the quarters, and the Nibs switch.',
  toy:function(api){
    var S=api.state;
    var CS=36,OX=196,OY=170;
    var LAND=[
      {a:0,u:0,n:'the clock tower',k:'tower'},{a:-3,u:2,n:'the windmill',k:'mill'},{a:3,u:2,n:'Madame Crumb’s bakery',k:'bake'},
      {a:-3,u:-2,n:'the lifeboat shed',k:'shed'},{a:3,u:-2,n:'the old well',k:'well'},{a:-4,u:-3,n:'the ferry quay',k:'quay'},{a:4,u:3,n:'the park gates',k:'gates'}];
    var PINGS=[[-3,2],[-3,-2],[-4,-3]];
    S.a=0;S.u=0;S.wa=0;S.wu=0;S.walking=false;S.done=false;S.trail=[[0,0]];S.clock=0;S.ping=0;S.q=false;S.nibs=false;S.t=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function X(a){return OX+a*CS;}
    function Y(u){return OY-u*CS;}
    function place(a,u){var i;for(i=0;i<LAND.length;i++)if(LAND[i].a===a&&LAND[i].u===u)return LAND[i];return null;}
    function quarter(a,u){
      if(a===0&&u===0)return 'the middle';
      if(a===0||u===0)return 'on a line';
      return (a<0?'left':'right')+' and '+(u<0?'down':'up');
    }
    function say2(a,u){
      var s=[];
      if(a<0)s.push('left '+(-a));else if(a>0)s.push('right '+a);
      if(u<0)s.push('down '+(-u));else if(u>0)s.push('up '+u);
      return s.length?s.join(', '):'no steps';
    }
    function resetWalk(){S.wa=0;S.wu=0;S.walking=false;S.done=false;S.trail=[[0,0]];S.clock=0;}
    function go(){
      resetWalk();S.walking=true;snd('swish');
      if(S.a===0&&S.u===0)finish();
    }
    function finish(){
      var p=place(S.a,S.u),qn=quarter(S.a,S.u);
      S.walking=false;S.done=true;snd('ding');
      api.ran({across:S.a,up:S.u,place:p?p.n:'no landmark',quarter:qn});
      if(S.a===0&&S.u===0)api.say('The clock tower: where we start counting.','juno');
      else if(p)api.say(p.n.charAt(0).toUpperCase()+p.n.slice(1)+'! '+say2(S.a,S.u).charAt(0).toUpperCase()+say2(S.a,S.u).slice(1)+'.','juno');
      else api.say('No landmark here: '+say2(S.a,S.u)+'.','juno');
    }
    api.stepper('Across',-5,5,0,function(v){S.a=v;resetWalk();});
    api.stepper('Up',-4,4,0,function(v){S.u=v;resetWalk();});
    api.button('Go there ▶',go,'go big');
    api.button('Next ping',function(){S.ping=(S.ping+1)%PINGS.length;});
    api.toggle('Show the quarters',function(on){S.q=on;});
    api.toggle('Nibs drops the minus',function(on){
      S.nibs=on;
      if(on)api.say('Nibs puts his pin where the numbers would be with no minus signs.','dot');
    });
    api.button('Start again',function(){resetWalk();S.ping=0;});

    api.onTick(function(dt){
      S.t+=dt;
      if(!S.walking)return;
      S.clock+=dt;
      while(S.walking&&S.clock>=.25){
        S.clock-=.25;
        if(S.wa!==S.a)S.wa+=(S.a>S.wa?1:-1);
        else if(S.wu!==S.u)S.wu+=(S.u>S.wu?1:-1);
        S.trail.push([S.wa,S.wu]);snd('tap');
        if(S.wa===S.a&&S.wu===S.u){finish();}
      }
    });

    function icon(k,x,y){
      var i;
      if(k==='tower'){ctx.fillStyle='#8a8f98';ctx.fillRect(x-6,y-13,12,22);circ(x,y-8,6,'#fff','#46506a',2);line2(x,y-8,x+3,y-10,'#17395c',2);}
      else if(k==='mill'){line2(x,y,x,y+11,'#8a5a34',4);
        for(i=0;i<4;i++){var an=i*Math.PI/2+S.t*0.6;line2(x,y,x+Math.cos(an)*12,y+Math.sin(an)*12,i%2?'#f2c230':'#e2574c',4);}}
      else if(k==='bake'){ctx.fillStyle='#e9b06b';ctx.beginPath();ctx.ellipse(x,y+2,12,8,0,0,7);ctx.fill();ctx.fillStyle='#f6d9a6';ctx.beginPath();ctx.ellipse(x,y-1,10,7,0,0,7);ctx.fill();}
      else if(k==='shed'){ctx.fillStyle='#d9503f';ctx.fillRect(x-10,y-4,20,13);ctx.beginPath();ctx.moveTo(x-12,y-4);ctx.lineTo(x,y-13);ctx.lineTo(x+12,y-4);ctx.closePath();ctx.fillStyle='#7a2c22';ctx.fill();}
      else if(k==='well'){circ(x,y+1,10,'#9aa3ad','#5d6670',2);circ(x,y+1,5,'#2d6fa8');}
      else if(k==='quay'){ctx.fillStyle='#a07040';ctx.fillRect(x-12,y-3,24,8);line2(x-8,y-3,x-8,y+5,'#6b4a28',2);line2(x,y-3,x,y+5,'#6b4a28',2);line2(x+8,y-3,x+8,y+5,'#6b4a28',2);}
      else if(k==='gates'){ctx.strokeStyle='#2f6b3f';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-10,y+9);ctx.lineTo(x-10,y-2);ctx.arc(x,y-2,10,Math.PI,0);ctx.lineTo(x+10,y+9);ctx.stroke();}
    }
    function pin(x,y,col){
      circ(x,y,9,col,'#ffffff',3);
    }
    function lines(str,x,y,w,size,col){
      var words=str.split(' '),ln='',yy=y,i,t;
      for(i=0;i<words.length;i++){
        t=ln?ln+' '+words[i]:words[i];
        ctx.font='800 '+size+'px Quicksand, sans-serif';
        if(ctx.measureText(t).width>w&&ln){txt(ln,x,yy,size,col,'left','800');yy+=size+3;ln=words[i];}else ln=t;
      }
      if(ln){txt(ln,x,yy,size,col,'left','800');yy+=size+3;}
      return yy;
    }

    api.onDraw(function(){
      var i,a,u,p,yy,x0=OX-5*CS,x1=OX+5*CS,y0=OY-4*CS,y1=OY+4*CS;
      ctx.fillStyle='#e9f4e1';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#fdfaf0';ctx.fillRect(x0,y0,x1-x0,y1-y0);
      if(S.q){
        ctx.fillStyle='rgba(255,200,90,.35)';ctx.fillRect(OX,y0,x1-OX,OY-y0);
        ctx.fillStyle='rgba(110,170,230,.35)';ctx.fillRect(x0,y0,OX-x0,OY-y0);
        ctx.fillStyle='rgba(240,120,130,.30)';ctx.fillRect(x0,OY,OX-x0,y1-OY);
        ctx.fillStyle='rgba(120,200,130,.35)';ctx.fillRect(OX,OY,x1-OX,y1-OY);
      }
      for(a=-5;a<=5;a++)line2(X(a),y0,X(a),y1,a===0?'#17395c':'#c5d6e4',a===0?3:1.5);
      for(u=-4;u<=4;u++)line2(x0,Y(u),x1,Y(u),u===0?'#17395c':'#c5d6e4',u===0?3:1.5);
      ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.strokeRect(x0,y0,x1-x0,y1-y0);
      if(S.q){
        txt('right and up',OX+2.5*CS,Y(3.6),17,'#8a5a00','center','800');
        txt('left and up',OX-2.5*CS,Y(3.6),17,'#1f5a99','center','800');
        txt('left and down',OX-2.5*CS,Y(-3.75),17,'#a02a3a','center','800');
        txt('right and down',OX+2.5*CS,Y(-3.75),17,'#1f6b3a','center','800');
      }
      /* numbers */
      for(a=-5;a<=5;a++){if(a!==0)txt(String(a),X(a)+(a===5?-4:(a===-5?4:0)),OY+21,17,'#46647f',a===5?'right':(a===-5?'left':'center'),'700');}
      for(u=-4;u<=4;u++){if(u!==0)txt(String(u),OX-7,Y(u)+(u===4?16:(u===-4?-3:6)),17,'#46647f','right','700');}
      txt('0',OX-7,OY+21,17,'#17395c','right','800');
      for(i=0;i<LAND.length;i++)icon(LAND[i].k,X(LAND[i].a),Y(LAND[i].u));
      /* trail and pin */
      if(S.trail.length>1){
        ctx.strokeStyle='#e2574c';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();
        for(i=0;i<S.trail.length;i++){if(i===0)ctx.moveTo(X(S.trail[i][0]),Y(S.trail[i][1]));else ctx.lineTo(X(S.trail[i][0]),Y(S.trail[i][1]));}
        ctx.stroke();
      }
      if(S.nibs&&!S.walking)pin(X(Math.abs(S.a)),Y(Math.abs(S.u)),'#3f87c9');
      pin(X(S.wa),Y(S.wu),'#e2574c');
      /* right side panels */
      panel(386,16,130,98,'rgba(255,253,246,.95)','#cfe0ee');
      txt('Beep!',396,40,17,'#e2574c','left','800');
      txt('('+PINGS[S.ping][0]+', '+PINGS[S.ping][1]+')',396,72,22,'#17395c','left','800');
      txt('Set it, then Go',396,96,17,'#46647f','left','700');
      panel(386,122,130,196,'rgba(255,253,246,.95)','#cfe0ee');
      txt('Across '+S.a,396,146,17,'#17395c','left','800');
      txt('Up '+S.u,396,168,17,'#17395c','left','800');
      p=place(S.a,S.u);
      if(S.done||(S.a===0&&S.u===0)){
        yy=lines(p?p.n:'No landmark',396,194,112,17,'#2d6fa8');
        txt(quarter(S.a,S.u),396,yy+4,17,'#46647f','left','700');
      }else if(S.walking){
        txt('Walking...',396,194,17,'#46647f','left','700');
      }else{
        txt('Press Go there',396,194,17,'#46647f','left','700');
      }
      if(S.nibs){
        p=place(Math.abs(S.a),Math.abs(S.u));
        txt('Nibs: ('+Math.abs(S.a)+', '+Math.abs(S.u)+')',396,268,17,'#3f87c9','left','800');
        lines(p?p.n:'no landmark',396,288,112,17,'#3f87c9');
      }
    });
    api.cleanup=function(){S.walking=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='wind')return 'You said left of the clock tower, up 2. Yes! Nimbus is over the windmill.';
      if(E.pred==='bakery')return 'You said the bakery. That is where Nibs went, a fair guess. But the minus is not decoration. Nimbus is over the windmill, LEFT of the tower.';
      return 'You said down 3 and up 2. Interesting! But the minus sits on the across number, the first one. So it means left, not down. Nimbus is over the windmill.';
    }},
    {who:'juno',face:'smug',say:'Watch the pin in the toy. It goes across first from the tower, and the minus sends it to the LEFT. Then it goes up 2.'},
    {who:'dot',face:'happy',say:'The across line and the up line cross at (0, 0), the clock tower. They cut the map into four quarters. Each quarter is called a {{quadrant}}.'},
    {who:'dot',face:'think',say:'Left of the tower, the across numbers are {{negative-number|negative}}. Below the tower, the up numbers are negative. The sign says which way. The number says how far.'},
    {who:'pip',face:'wow',say:'So (3, 2) is right 3, up 2, and (-3, 2) is left 3, up 2! No wonder Nibs landed at the bakery.'},
    {who:'juno',face:'think',say:'Try the next pings with the Nibs switch on. He drops every minus and lands at the bakery again, then at the park gates. The real pings take Nimbus left and down, toward the sea.'}
  ],
  why:[
    {q:'But WHY put (0, 0) in the middle?',a:'So places on every side get numbers. Left of the tower and below it get minus numbers, so the whole town fits on one map.'},
    {q:'But WHY does the minus matter?',a:'Without it, (-3, 2) and (3, 2) would be the same place, and Nibs ends up at the bakery. The minus says which side of the tower to go.'},
    {q:'But WHY is -5 further left than -1?',a:'It works like the tide pole. -5 is 5 steps from the middle, and -1 is only 1 step. On the minus side, the bigger number is further away.'}
  ],
  worked:{intro:'Let us find a place with a minus in it, one step at a time.',
    q:'Find (-2, 3) on the town map.',
    steps:['Start at the clock tower, (0, 0).','Across -2: the minus means LEFT. Go 2 left.','Up 3: no minus, so go UP 3.','(-2, 3) is in the left-and-up quadrant.'],
    a:'2 left, 3 up'},
  fade:[
    {q:'Find (4, -1).',
      steps:['Start at (0, 0).','Across 4: right 4.','Up -1: the minus means DOWN 1.','Right-and-down quadrant.'],blank:2,
      ask:{type:'mc',q:'What does up -1 tell you?',opts:['Go down 1: it is the up number',{t:'Go up 1, the minus is nothing',m:'qud-nosign'},{t:'Go left 1: minus means left',m:'qud-minusdown'}],a:0,
        hint:'Minus on the UP number means below the clock tower.',why:'The minus is on the up number, so it means down.'}},
    {q:'Which quadrant holds (-3, -1)?',
      steps:['Across -3: left.','Up -1: down.','Left and down.'],
      ask:{type:'mc',q:'Which quadrant holds (-3, -1)?',opts:['Left and down: both are minus',{t:'Left and up: the minus is ignored',m:'qud-nosign'},{t:'Right and down: minus means down',m:'qud-whichquarter'}],a:0,
        hint:'Read each number: which way does each minus point?',why:'-3 across is left and -1 up is down: left and down.'}}
  ],
  turn:[
    {type:'teach',c:'qud-read',uses:['negative-number'],q:'Nibs cannot decide. Is (-3, 2) the same place as (3, 2), the bakery? Or does the little line change it? Help him.',
      opts:['Minus means left: the windmill',{t:'Same place: the minus is decoration',m:'qud-nosign'},{t:'Go down instead: minus means down 3',m:'qud-minusdown'}],a:0,
      hint:'Which way does a minus on the across number point?',
      why:'The minus on the across number means LEFT. So (-3, 2) is 3 left and 2 up: the windmill. The bakery is (3, 2).'},
    {type:'num',c:'qud-read',q:'How many steps across from the windmill (-3, 2) to the bakery (3, 2)?',a:6,unit:'steps',min:0,max:10,step:1,wrong:{'0':'qud-acrosszero'},
      hint:'Count 3 steps to the clock tower’s line, then 3 more.',
      why:'3 steps from the windmill to the up line, then 3 more to the bakery: 6 steps. The two 3s add, they do not cancel.'},
    {c:'qud-four',q:'Which point is further left: (-4, 1) or (-2, 1)?',
      opts:['(-4, 1): it is 4 steps left of the middle',{t:'(-2, 1): because 2 is less than 4',m:'qud-minusorder'},{t:'Neither: they are on the same line'}],a:0,
      hint:'Count the steps left of the middle for each.',
      why:'(-4, 1) is 4 steps left of the middle, and (-2, 1) is only 2 steps left. -4 is further out.'},
    {c:'qud-four',q:'On the town map, where do you start counting?',
      opts:['At the clock tower, in the middle',{t:'At the left edge of the map',m:'qud-fromedge'},{t:'At the windmill, where Nimbus is',}],a:0,
      hint:'Which place has the numbers (0, 0)?',
      why:'On the town map you count from (0, 0), the clock tower in the middle, not from the edge of the map.'},
    {type:'fill',c:'qud-four',uses:['quadrant'],q:'The point (-1, -3) is in the left-and-___ quadrant.',bank:['down',{t:'up',m:'qud-nosign'},{t:'right',m:'qud-whichquarter'}],a:'down',
      hint:'Which way does the minus on the up number point?',
      why:'-1 across is left, and -3 up is down. So (-1, -3) is in the left-and-down quadrant.'},
    {c:'qud-read',transfer:true,q:'A diver’s reef map has the boat at (0, 0). A starfish is at (-2, -1). Where is it?',
      opts:['Left 2, down 1',{t:'Right 2, down 1',m:'qud-nosign'},{t:'Down 2, then left 1',m:'crd-swap'}],a:0,
      hint:'Across first. What does each minus mean?',
      why:'Across first: -2 means 2 left of the boat. Then -1 means 1 down. The starfish is left 2, down 1.'},
    {c:'qud-four',hard:true,q:'A square has corners (-2, 1), (1, 1) and (1, -2). Where is the fourth corner?',
      opts:['(-2, -2): 3 steps below (-2, 1)',{t:'(2, -2): the left side moved right',m:'qud-nosign'},{t:'(-2, 2): just above the corner'}],a:0,
      hint:'Count the length of one side first.',
      why:'Each side is 3 long. The fourth corner is 3 below (-2, 1) and level with (1, -2). Below (-2, 1) by 3 is (-2, -2).'}
  ],
  more:[
    {type:'num',c:'qud-read',q:'A diver is at (2, -6) and a gull is at (2, 3). How many steps up is it from the diver to the gull?',a:9,unit:'steps',min:0,max:20,step:1,wrong:{'3':'qud-acrosszero'},hint:'Count up to the middle line first, then keep going.',
      why:'6 steps up to the middle line, then 3 more above it: 9 steps.'},
    {c:'qud-read',q:'On a map, (0, 0) is a tent. A kite is stuck at (4, -3). Where is the kite?',
      opts:[{t:'Right 4 and up 3',m:'qud-nosign'},'Right 4 and down 3',{t:'Left 4, then down 3'}],a:1,
      why:'4 has no minus, so go right 4. The -3 is the up number, so its minus means down 3.'},
    {c:'qud-four',q:'Which of these points is in the left-and-up quadrant?',
      opts:[{t:'The point (5, -2)'},{t:'The point (-5, -2)',m:'qud-whichquarter'},'The point (-5, 2)'],a:2,
      why:'Left needs a minus on the across number. Up needs no minus on the up number. So it is (-5, 2).'},
    {type:'num',c:'qud-four',q:'A flag is at (-8, 0) and a tree is at (-3, 0). How many steps further from the middle is the flag?',a:5,unit:'steps',min:0,max:20,step:1,hint:'Count how far each one is from (0, 0).',
      why:'The flag is 8 steps left of the middle and the tree is 3 steps left. 8 take away 3 is 5.'}
  ],
  recall:[
    {c:'crd-point',q:'On a squared map, which way do you go first for (4, 1)?',
      opts:['Across 4, then go up 1',{t:'Up 4 first, then across 1',m:'crd-swap'},{t:'Down 4, as maps start at the top'}],a:0,
      hint:'Along the corridor, then up the stairs.',why:'Across comes first. For (4, 1) you go across 4, then up 1.'},
    {type:'num',c:'neg-steps',q:'From 3 °C down to -2 °C is a fall of how many degrees?',a:5,unit:'degrees',min:0,max:10,step:1,wrong:{'1':'neg-diff','6':'neg-marks'},
      hint:'Count down to 0, then on below it.',
      why:'3 steps down to 0, then 2 more below it: 5 degrees.'},
    {c:'neg-below',q:'On the tide pole, which is lower: -4 m or -1 m?',
      opts:['-4 m: it is further below the mark',{t:'-1 m: because 4 is bigger than 1',m:'neg-bigger'},{t:'Neither: both are below the mark'}],a:0,
      hint:'Which is further below zero?',
      why:'-4 m is 4 below the harbour mark, further down than -1 m.'}
  ],
  gadget:{id:'four-way-map',name:'Four-Way Map',line:'Minus means left or down. Nibs still walks to the bakery sometimes.'},
  next:{beats:[
    {who:'narrator',say:'The third beep says <b>(-4, -3)</b>: left 4, down 3. That is the ferry quay!'},
    {who:'narrator',scene:'quay',say:'At the quay a ferry is pulling away. A long white string is wrapped round its flagpole, and Nimbus bobs above it.'},
    {who:'orla',radio:true,face:'wow',say:'Ahoy, Dot! A white balloon has tied itself to my flagpole! We left at 13:20 for Gull Island.'},
    {who:'pip',face:'think',say:'Thirteen twenty? Clocks only go up to 12! What time is that?'}
  ],teaser:'What time is 13:20?'}
});
})();
