/* Maths Lab, World 7, chapter 4 (room 7.4): Bigger Kites, Smaller Maps. Enlargement and scale drawings.
   Toy numbers: lamp at the paper corner. Glass Comet T (1,1), H (3,1), S (3,2): 2 across, 1 up. Scale factor 1: 2 across, 1 up.
   Factor 2: T (2,2), H (6,2), S (6,4) = 4 across, 2 up. Factor 3: T (3,3), H (9,3), S (9,6) = 6 across, 3 up.
   Map, 1 square = 10 m: judges' flag 4 squares = 40 m, tea tent 3 squares = 30 m, hill gate 5 squares = 50 m. */
(function(){
PL.word({id:'enlargement',w:'enlargement',say:'en-LARJ-ment',room:'7.4',
  mean:'A copy of a shape that is bigger but has exactly the same shape. Every length grows by the same number of times, and the corners stay the same.',
  ex:'The lamp shone the glass Comet onto the cloth. It came out 3 times bigger, but it was still the same Comet.',
  root:'From an old French word meaning to make large.',
  formal:'An enlargement is a transformation that multiplies every length of a shape by a scale factor from a fixed centre. Angles stay the same. With a scale factor smaller than 1, such as a half, the copy is smaller, but it is still called an enlargement.'});
PL.word({id:'scale-factor',w:'scale factor',say:'SKAYL FAK-ter',room:'7.4',
  mean:'The number of times every length is made bigger. With scale factor 3, a side of 2 squares becomes 6 squares.',
  ex:'The lamp was set to scale factor 3, so 2 across became 6 across and 1 up became 3 up.',
  root:'Scale is from a Latin word for a ladder: steps going up. A factor is a number you multiply by.',
  formal:'The scale factor of an enlargement is the number by which every length is multiplied.'});
PL.word({id:'scale-drawing',w:'scale drawing',say:'SKAYL DRAW-ing',room:'7.4',
  mean:'A small copy of something big, like a map. Its scale says what one square stands for, so you count squares and then multiply.',
  ex:'On the festival map one square stood for 10 m, so 5 squares to the hill gate meant 5 × 10 = 50 m.',
  root:'Scale is from a Latin word for a ladder. A drawing is a picture made with lines.',
  formal:'A scale drawing is a drawing in which every length is a fixed number of times smaller than the real length. The scale gives that number.'});

NEXT.concept({id:'enl-factor',name:'Enlargement and the scale factor',world:'kites',room:'7.4',
  sum:'An enlargement multiplies every length by the scale factor. The shape and the angles stay the same. From the lamp, every corner is that many times as far away.',
  dinner:'A photo is 4 cm wide and 3 cm tall. It is enlarged by scale factor 2. How wide and how tall is the new photo?',
  home:'Draw a small flag on squared paper. Double every length and draw the bigger flag. Check the corners look the same.'});
NEXT.concept({id:'enl-map',name:'Maps and scale drawings',world:'kites',room:'7.4',
  sum:'A map is a small copy of the real place. Its scale says what one square stands for. Count the squares, then multiply by the scale: 4 squares at 10 m each is 40 m.',
  dinner:'On a map, 1 square stands for 10 m. The shop is 6 squares from the gate. How far away is the shop really?',
  home:'Draw a map of your room on squared paper. Choose what one square stands for, then work out a real distance.'});

NEXT.misc({id:'enl-add',c:'enl-factor',
  kid:'Scale factor 3 means times 3, not add 3. A side of 2 squares becomes 6, not 5.',
  parent:'Children add the scale factor to each length instead of multiplying by it.',
  talk:'Ask: scale factor 3 on a side of 2 squares. Is that 2 + 3 or 2 × 3? Draw 3 groups of 2.'});
NEXT.misc({id:'enl-onelength',c:'enl-factor',
  kid:'An enlargement grows EVERY length, the height too. If only the width grows, the shape gets stretched instead.',
  parent:'Children enlarge one length only, which stretches the shape instead of enlarging it.',
  talk:'Ask: if a photo is made twice as wide but not taller, does it still look like the same picture?'});
NEXT.misc({id:'enl-angles',c:'enl-factor',
  kid:'The angles do not grow. A square corner stays a square corner, however big the shape is.',
  parent:'Children think that angles are multiplied by the scale factor, like the lengths.',
  talk:'Ask: if you enlarge a square, is the corner still a right angle? Does it fit the corner of a book?'});
NEXT.misc({id:'enl-centre',c:'enl-factor',
  kid:'From the lamp, every corner moves further away. With scale factor 3, a corner 2 squares from the lamp lands 6 squares from it.',
  parent:'Children think the corners stay at the same distance from the centre of enlargement.',
  talk:'Ask: hold a toy near a torch so it makes a big shadow on the wall. Which is further from the torch, the toy or its shadow?'});
NEXT.misc({id:'enl-mapcount',c:'enl-map',
  kid:'The number of squares is not the real distance. Each square stands for 10 m, so 4 squares is 4 × 10 = 40 m.',
  parent:'Children give the number of squares on the map as the real distance and forget to use the scale.',
  talk:'Ask: on a map, 1 square is 10 m. Is a trip of 4 squares 4 m or 40 m?'});
NEXT.misc({id:'enl-area',c:'enl-factor',
  kid:'Twice as long AND twice as tall makes 4 times as many squares inside, not 2 times.',
  parent:'Children think that doubling every length doubles the area.',
  talk:'Ask: draw a 1 by 1 square, then a 2 by 2 square. How many small squares fit in the big one?'});

NEXT.episode({
  id:'kite-enlarge',title:'Bigger Kites, Smaller Maps',world:'kites',room:'7.4',age:'8+',scene:'kitefield',
  concepts:['enl-factor','enl-map'],words:['enlargement','scale-factor','scale-drawing'],
  hook:[
    {who:'narrator',say:'High above Kestrel Hill, the Kite Club hauls up a GIANT Comet. Its tail ripples across half the sky. Ottoline is at the judges’ tent, so she has not seen it yet.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! I counted the squares on its cloth. Six across and three up! ...forty-five kites, forty-six with the giant.'},
    {who:'juno',face:'think',say:'Its tag says: <b>Painted with the Enlarging Lamp</b>. Riddle me this: who has a lamp that makes small things big?'},
    {who:'dot',face:'happy',say:'Ottoline does. Her lamp shines a small glass Comet onto big cloth. And taped to the lamp is her note: <b>ALWAYS 2 TIMES</b>.'},
    {who:'pip',face:'worry',say:'But the real Comet is 4 across and 2 up, and this giant is 6 across. That is not 2 times. That is ENORMOUS.'},
    {who:'dot',face:'think',say:'The giant will land by the hill gate. On my festival map, the gate is only 5 squares from the kite post.'},
    {who:'pip',face:'wow',say:'Five squares? The map is tiny! How far is that really?'},
    {who:'nibs',face:'smug',say:'Back soon. Fish. Squawk.'},
    {who:'dot',face:'think',say:'The Comet on the cloth and the map in my hand are both copies, bigger or smaller. How can a shape stay the same, only bigger or smaller?'}
  ],
  predict:{q:'The glass Comet is 2 squares across and 1 square up. Make it 3 times bigger. How tall will it be?',c:'enl-factor',truth:'three',opts:[
    {k:'three',label:'3 squares up',icon:ART.prop('enlarging-lamp')},
    {k:'four',label:'4 squares: 1 add 3',icon:'<svg viewBox="0 0 100 100"><text x="50" y="66" font-size="40" font-weight="700" text-anchor="middle" fill="#17395c">1+3</text></svg>',m:'enl-add'},
    {k:'one',label:'Still 1 square: only wider',icon:ART.prop('comet-pattern'),m:'enl-onelength'}]},
  toyTip:'Pick a scale factor and press Shine the lamp. Switch on the lamp rays, then try the festival map and measure.',
  toy:function(api){
    var S=api.state;
    var C=32,GX=20,GB=316,COLS=10,ROWS=8;
    var GL=[[1,1],[3,1],[3,2]];
    var PLACES=[
      {n:'Tea tent',c:5,r:6,col:'#ffffff'},{n:'Music',c:7,r:5,col:'#c88be8'},{n:'Flag',c:9,r:3,col:'#e2574c'},
      {n:'Shed',c:7,r:1,col:'#c9a36b'},{n:'Lemonade',c:3,r:1,col:'#f2d03a'},{n:'Gate',c:0,r:3,col:'#8a6340'},{n:'Kids',c:3,r:5,col:'#5bc0eb'}];
    var TARGETS=[{n:'judges’ flag',c:9,r:3,sq:4},{n:'tea tent',c:5,r:6,sq:3},{n:'hill gate',c:0,r:3,sq:5}];
    S.f=2;S.p=0;S.shining=false;S.done=false;S.rays=false;S.map=false;S.m=1;S.t=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function px(c){return GX+c*C;}
    function py(r){return GB-r*C;}
    function measure(){
      var t=TARGETS[S.m-1];
      api.ran({map:true,squares:t.sq,metres:t.sq*10});
      api.say(t.sq+' squares × 10 m = '+(t.sq*10)+' m to the '+t.n+'.','dot');
    }
    api.stepper('Scale factor',1,3,2,function(v){S.f=v;S.p=0;S.done=false;S.shining=false;});
    api.button('Shine the lamp ▶',function(){
      if(S.shining){snd('thud');return;}
      S.p=0;S.done=false;S.shining=true;snd('sparkle');
    },'go big');
    api.toggle('Show the lamp rays',function(on){S.rays=on;});
    api.toggle('Festival map',function(on){S.map=on;if(on)measure();});
    api.stepper('Measure to',1,3,1,function(v){S.m=v;if(S.map)measure();});
    api.button('Start again',function(){S.p=0;S.done=false;S.shining=false;});

    api.onTick(function(dt){
      S.t+=dt;
      if(!S.shining)return;
      S.p=Math.min(1,S.p+dt/2);
      if(S.p>=1){
        S.shining=false;S.done=true;snd('ding');
        api.ran({factor:S.f,across:2*S.f,up:S.f});
        if(S.f===3)api.say('3 times! The lamp was moved.','juno');
        else if(S.f===2)api.say('2 times: 4 across, 2 up. That is the normal Comet.','dot');
        else api.say('1 times: the same size as the glass.','dot');
      }
    });

    function scaled(i){
      var k=1+(S.f-1)*S.p;
      return [GL[i][0]*k,GL[i][1]*k];
    }
    function comet(pts,fill,stroke,tail,lw){
      var i;
      ctx.beginPath();ctx.moveTo(px(pts[0][0]),py(pts[0][1]));
      ctx.lineTo(px(pts[1][0]),py(pts[1][1]));ctx.lineTo(px(pts[2][0]),py(pts[2][1]));ctx.closePath();
      ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();
      /* tail streaming to the left from T */
      var tx=px(pts[0][0]),ty=py(pts[0][1]),len=tail*C;
      ctx.beginPath();ctx.moveTo(tx,ty);
      for(i=1;i<=6;i++)ctx.lineTo(tx-len*i/6,ty+Math.sin(i*1.6+S.t*4)*len*0.08);
      ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();
      /* gold star at S */
      txt('★',px(pts[2][0]),py(pts[2][1])-4,Math.max(17,lw*5+8),'#ffd36b','center','800');
      /* right angle marker at H */
      var hx=px(pts[1][0]),hy=py(pts[1][1]);
      ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.strokeRect(hx-10,hy-10,10,10);
    }

    function drawPaper(){
      var i,g,k=1+(S.f-1)*S.p,nw=[scaled(0),scaled(1),scaled(2)];
      ctx.fillStyle='#fffaf0';ctx.fillRect(GX,GB-ROWS*C,COLS*C,ROWS*C);
      for(i=0;i<=COLS;i++)line2(px(i),py(0),px(i),py(ROWS),'rgba(80,110,150,.3)',1);
      for(i=0;i<=ROWS;i++)line2(px(0),py(i),px(COLS),py(i),'rgba(80,110,150,.3)',1);
      /* light spreading */
      if(S.shining){
        g=ctx.createRadialGradient(px(0),py(0),4,px(0),py(0),40+S.p*320);
        g.addColorStop(0,'rgba(255,230,120,.55)');g.addColorStop(1,'rgba(255,230,120,0)');
        ctx.fillStyle=g;ctx.fillRect(GX,GB-ROWS*C,COLS*C,ROWS*C);
      }
      /* rays */
      if(S.rays){
        for(i=0;i<3;i++){
          var tgt=(S.p>0)?nw[i]:GL[i];
          line2(px(0),py(0),px(tgt[0]),py(tgt[1]),'#e0a526',2,[6,5]);
        }
      }
      /* new Comet */
      if(S.p>0)comet(nw,'rgba(240,138,61,.8)','#b3541a',0.8*k,3);
      /* glass Comet */
      comet(GL,'rgba(120,190,240,.75)','#2c6fa8',0.8,2);
      if(S.done){
        txt('T',px(nw[0][0])-14,py(nw[0][1])+22,18,'#7a2e0a','center','800');
        txt('H',px(nw[1][0])+4,py(nw[1][1])+22,18,'#7a2e0a','center','800');
        txt('S',px(nw[2][0])+14,py(nw[2][1])+6,18,'#7a2e0a','center','800');
      }
      /* lamp */
      dot(px(0),py(0),12,'rgba(255,214,90,.55)');
      dot(px(0),py(0),7,'#ffcf3a');
      txt('Lamp',px(0)+26,py(0)-10,17,'#7a5a10','center','800');
      txt('Glass Comet in blue, new Comet in orange',GX,GB-ROWS*C-12,17,'#ffffff','left','700');
    }

    function drawMap(){
      var i,p,t;
      ctx.fillStyle='#e4efc9';ctx.fillRect(GX,GB-ROWS*C,COLS*C,ROWS*C);
      for(i=0;i<=COLS;i++)line2(px(i),py(0),px(i),py(ROWS),'rgba(80,120,60,.3)',1);
      for(i=0;i<=ROWS;i++)line2(px(0),py(i),px(COLS),py(i),'rgba(80,120,60,.3)',1);
      /* ruler */
      t=TARGETS[S.m-1];
      line2(px(5),py(3),px(t.c),py(t.r),'#e0a526',5);
      for(i=1;i<=t.sq;i++){
        var cx=(t.c===5)?5:(t.c>5?5+i:5-i),cy=(t.c===5)?3+i:3;
        dot(px(cx),py(cy),4,'#7a5a10');
      }
      for(i=0;i<PLACES.length;i++){
        p=PLACES[i];
        dot(px(p.c),py(p.r),8,p.col);
        ctx.strokeStyle='#3a4a2a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(px(p.c),py(p.r),8,0,7);ctx.stroke();
        if(p.c===0)txt(p.n,px(p.c)+12,py(p.r)+5,17,'#24331a','left','800');
        else txt(p.n,px(p.c),py(p.r)-14,17,'#24331a','center','800');
      }
      dot(px(5),py(3),10,'#ffffff');
      ctx.strokeStyle='#b8860b';ctx.lineWidth=3;ctx.beginPath();ctx.arc(px(5),py(3),10,0,7);ctx.stroke();
      txt('Kite post',px(5),py(3)+30,17,'#24331a','center','800');
      arrow(px(9)+20,py(7)+22,px(9)+20,py(7)-6,'#24331a',3);
      txt('N',px(9)+20,py(7)-12,18,'#24331a','center','800');
      txt('Festival map: 1 square = 10 m',GX,GB-ROWS*C-12,17,'#ffffff','left','700');
    }

    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340);
      g.addColorStop(0,'#7fc8f0');g.addColorStop(1,'#d9f0fb');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#6b8f4a';ctx.fillRect(0,GB+8,520,40);
      if(S.map)drawMap();else drawPaper();
      panel(350,56,162,262,'rgba(255,253,246,.94)',null);
      var y=84;
      if(!S.map){
        txt('Scale factor '+S.f,358,y,19,'#17395c','left','800');y+=30;
        txt('Glass Comet:',358,y,17,'#2c6fa8','left','700');y+=24;
        txt('2 across, 1 up',358,y,17,'#17395c','left','800');y+=34;
        if(S.done){
          txt('New Comet:',358,y,17,'#b3541a','left','700');y+=24;
          txt((2*S.f)+' across, '+S.f+' up',358,y,17,'#17395c','left','800');y+=34;
        }else{
          txt(S.shining?'The light grows...':'Press Shine!',358,y,17,'#b3541a','left','700');y+=34;
        }
        if(S.rays){
          txt('T: 1 across, 1 up',358,y,17,'#7a5a10','left','800');y+=24;
          txt(S.done?('to '+S.f+' across, '+S.f+' up'):'to ...',358,y,17,'#7a5a10','left','800');
        }
        txt('Map is off',358,306,17,'#7d8aa0','left','700');
      }else{
        txt('Measure to:',358,y,17,'#17395c','left','700');y+=26;
        txt(TARGETS[S.m-1].n,358,y,19,'#17395c','left','800');y+=34;
        txt(TARGETS[S.m-1].sq+' squares',358,y,19,'#17395c','left','800');y+=28;
        txt('× 10 m',358,y,19,'#17395c','left','800');y+=28;
        txt('= '+(TARGETS[S.m-1].sq*10)+' m',358,y,22,'#b3541a','left','800');y+=40;
        txt('Count, then times',358,y,17,'#7a5a10','left','700');y+=22;
        txt('the scale.',358,y,17,'#7a5a10','left','700');
      }
    });
    api.cleanup=function(){S.shining=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='three')return 'You said 3 squares up. Yes! Scale factor 3 means every length is times 3, so 1 square up becomes 3 squares up.';
      if(E.pred==='four')return 'You said 4 squares. Interesting! Let us check. Adding 3 gives 4, but an enlargement multiplies: 1 × 3 = 3 squares up.';
      return 'You said it stays 1 square. Interesting! Let us check. If only the width grew, the Comet would be stretched. Every length grows, the height too: 1 × 3 = 3.';
    }},
    {who:'narrator',scene:'kiteshed',say:'Inside the kite shed, the Enlarging Lamp stands on its stand, pushed a little way across the floor. Its glass Comet is 2 across and 1 up.'},
    {who:'juno',face:'think',say:'Scale factor 3: 2 across becomes 6 across, and 1 up becomes 3 up. That is exactly the giant on the hill. Ottoline’s note said 2 times, which makes 4 across and 2 up.'},
    {who:'dot',face:'happy',say:'Making a shape bigger, with every length times the same number, is an {{enlargement}}. The number is the {{scale-factor}}. The angles stay the same: the square corner is still square.'},
    {who:'pip',face:'wow',say:'And the lamp rays! Every new corner sits 3 times as far from the lamp as its glass corner. The lamp is the centre.'},
    {who:'dot',face:'think',say:'A map goes the other way: a small copy of a big place. It is a {{scale-drawing}}. Our map says one square is 10 m. The hill gate is 5 squares away, so 5 × 10 = 50 m.'},
    {who:'nibs',face:'smug',say:'Is the puffin on the map also 10 m? Squawk.'},
    {who:'juno',face:'smug',say:'No, Nibs. The puffin is real size. Only the map is small.'}
  ],
  why:[
    {q:'But WHY must the height grow too?',a:'If only the width is times 3, the Comet is stretched, not enlarged. To keep the same shape, every length is multiplied by the same number: the width and the height.'},
    {q:'But WHY don’t the angles change?',a:'A shape that is just bigger turns the same amount at each corner. Longer sides do not change a turn, so the square corner stays a square corner.'},
    {q:'But WHY are the new corners 3 times as far from the lamp?',a:'Light travels in straight lines out from the lamp. The corner 1 across and 1 up lands on the same line, 3 times as far along it.'},
    {q:'But WHY does a map need a scale?',a:'Without it, 5 squares could mean 5 m or 5 km. With 1 square = 10 m, we count the squares and multiply: 5 × 10 = 50 m.'}
  ],
  worked:{q:'A flag on squared paper is 3 squares wide and 2 squares tall. Enlarge it by scale factor 2. How big is the new flag?',
    steps:['Scale factor 2: every length times 2.','Width: 3 × 2 = 6 squares.','Height: 2 × 2 = 4 squares.','The new flag is 6 wide and 4 tall.'],
    a:'6 wide, 4 tall'},
  fade:[
    {q:'A boat shape is 4 squares long and 1 square tall. Enlarge it by scale factor 3. How big is the new boat?',
      steps:['Every length times 3.','Length: 4 × 3 = 12 squares.','Height: 1 × 3 = 3 squares.','12 long, 3 tall.'],blank:2,
      ask:{type:'num',q:'How tall is the new boat?',a:3,unit:'squares',min:0,max:12,step:1,wrong:{'4':'enl-add','1':'enl-onelength'},hint:'Every length is times 3, the height too.',
        why:'1 × 3 = 3 squares tall. Adding 3 would give 4, and leaving the height alone would give 1.'}},
    {q:'On a map, 1 square stands for 10 m. The pond is 6 squares from the gate. How far is that really?',
      steps:['1 square is 10 m.','6 squares: 6 × 10 = 60.','60 m.'],
      ask:{q:'How far away is the pond really?',opts:['60 m: 6 lots of 10 m',{t:'6 m: 6 lots of 1 m',m:'enl-mapcount'},{t:'16 m: 6 m add 10 m',m:'enl-add'}],a:0,
        hint:'Count the squares, then times the scale.',why:'Each square is 10 m, so 6 squares is 6 × 10 = 60 m.'}}
  ],
  turn:[
    {type:'teach',c:'enl-factor',uses:['scale-factor'],q:'Nibs says: "Scale factor 3! I add 3 to every side, so the 2-square side becomes 5! Squawk." What do you tell him?',
      opts:['No: times 3, so it becomes 6 squares',{t:'Yes, add 3 to each side',m:'enl-add'},{t:'Only the long side grows',m:'enl-onelength'}],a:0,
      why:'Scale factor 3 means every length is times 3. 2 × 3 = 6 squares, not 2 + 3 = 5.'},
    {type:'num',c:'enl-factor',uses:['enlargement'],q:'A kite sail is 2 squares wide. Enlarge it by scale factor 4. How wide is it now?',a:8,unit:'squares',min:0,max:12,step:1,wrong:{'6':'enl-add'},hint:'Scale factor 4: every length times 4.',
      why:'2 × 4 = 8 squares. Adding 4 would give 6.'},
    {c:'enl-factor',q:'A triangle with a 30° corner is enlarged by scale factor 2. How big is that corner now?',
      opts:['30°: it stays the same',{t:'60°: it doubles too',m:'enl-angles'},{t:'32°: it goes up by 2',m:'enl-add'}],a:0,
      why:'Enlarging changes the lengths, not the angles. The corner stays 30°.'},
    {c:'enl-map',uses:['scale-drawing'],q:'On the festival map, 1 square = 10 m. The ice-cream van is 7 squares from the kite post. How far is that really?',
      opts:['70 m',{t:'7 m',m:'enl-mapcount'},{t:'17 m',m:'enl-add'}],a:0,
      why:'Count the squares, then times the scale: 7 × 10 = 70 m.'},
    {c:'enl-factor',q:'The lamp is at the corner of the paper. A glass corner is 2 squares from the lamp. With scale factor 3, how far from the lamp is its new corner?',
      opts:['6 squares: 2 × 3',{t:'2 squares, as before',m:'enl-centre'},{t:'5 squares: 2 add 3',m:'enl-add'}],a:0,
      why:'Every distance from the lamp is times 3: 2 × 3 = 6 squares.'},
    {c:'enl-factor',transfer:true,q:'A photo 10 cm wide and 15 cm tall is enlarged by scale factor 2. How tall is it now?',
      opts:['30 cm',{t:'15 cm',m:'enl-onelength'},{t:'17 cm',m:'enl-add'}],a:0,
      why:'The height is a length too: 15 × 2 = 30 cm. Adding 2 would give 17 cm.'},
    {type:'num',c:'enl-factor',hard:true,q:'Scale factor 2 turns a 1 by 1 square into a 2 by 2 square. How many of the small squares fit inside it?',a:4,min:0,max:8,step:1,wrong:{'2':'enl-area'},hint:'Draw it: 2 rows of 2.',
      why:'2 × 2 = 4: twice as long and twice as tall makes 4 times the squares, not 2 times.'}
  ],
  more:[
    {type:'num',c:'enl-factor',q:'A banner is 5 squares long. Enlarge it by scale factor 3. How long is it now?',a:15,unit:'squares',min:0,max:40,step:1,wrong:{'8':'enl-add'},hint:'Every length is times 3.',
      why:'5 × 3 = 15 squares. Adding 3 would give only 8.'},
    {c:'enl-factor',q:'A rectangle is 2 squares wide and 1 square tall. Enlarge it by scale factor 4. What size is it now?',
      opts:[{t:'8 wide and 1 tall',m:'enl-onelength'},{t:'6 wide and 5 tall',m:'enl-add'},'8 wide and 4 tall'],a:2,
      why:'Every length is times 4: the width is 2 × 4 = 8 and the height is 1 × 4 = 4.'},
    {type:'num',c:'enl-map',q:'On a map, 1 square = 10 m. You walk 3 squares to the gate, then 6 more squares to the pond. How many metres do you walk?',a:90,unit:'metres',min:0,max:200,step:1,wrong:{'9':'enl-mapcount'},hint:'Count all the squares, then use the scale.',
      why:'3 + 6 = 9 squares, and each stands for 10 m: 9 × 10 = 90 m.'},
    {c:'enl-map',q:'A real path is 40 m long. On a map where 1 square = 10 m, how long is the path on the map?',
      opts:['4 squares long',{t:'40 squares long',m:'enl-mapcount'},{t:'30 squares long'}],a:0,
      why:'Each square stands for 10 m, and 4 × 10 = 40. So the path is 4 squares.'}
  ],
  recall:[
    {c:'tri-sum',q:'A triangle has corners of 90° and 50°. How big is the third corner?',
      opts:['40°: 180 take away 140',{t:'220°: 360 take away 140',m:'tri-360'},{t:'140°: 90 and 50 added up'}],a:0,
      why:'The three corners make 180°. 90 + 50 = 140, and 140 to 180 is 40°.'},
    {type:'num',c:'are-rows',q:'A rectangle on squared paper is 4 squares long and 3 squares tall. How many squares cover it?',a:12,unit:'squares',min:0,max:20,step:1,wrong:{'7':'are-addsides','14':'are-perimeter'},hint:'3 rows of 4.',
      why:'3 rows of 4 squares: 3 × 4 = 12.'},
    {c:'mov-turn',q:'An arrow points left. Give it a half turn. Where does it point?',
      opts:['To the right',{t:'Straight up',m:'ang-halfquarter'},{t:'Back to the left'}],a:0,
      why:'A half turn is 180°: the arrow ends up pointing the opposite way, to the right.'}
  ],
  gadget:{id:'enlarging-lamp',name:'Enlarging Lamp',line:'A small glass Comet in, a big Comet out. Juno has taped the stand to the floor.'},
  next:{beats:[
    {who:'narrator',say:'The lamp toy agrees with the cloth. Every length of the giant Comet is 3 times the glass pattern, not 2 times. Somebody moved the lamp.'},
    {who:'juno',face:'think',say:'Clue list: a mirror, a slide, a turn, nibbled corners, a moved lamp. Our copier loves Ottoline’s tools.'},
    {who:'narrator',sky:'dusk',say:'The sun sinks low and the hill turns gold. Then, from somewhere down the slope, comes a flash. Flash. Flash.'},
    {who:'dot',face:'happy',holds:{dot:'compass'},say:'Sunlight bouncing off a mirror. If we know which way the flashes come from, we can find that mirror. To the kite post!'}
  ],teaser:'Where are the flashes from?'}
});
})();
