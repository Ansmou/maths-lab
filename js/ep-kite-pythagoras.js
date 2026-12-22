/* Maths Lab, World 7, chapter 6 (room 7.6): The Kite String (FINALE). Pythagoras by counting squares on a right-angled triangle.
   Toy numbers: across 4, up 3 -> squares 16 and 9, big square 16 + 9 = 25, side 5 squares = 50 m (not 4 + 3 = 7 squares = 70 m).
   Others: 1,1 -> 2; 2,1 -> 5; 2,2 -> 8; 3,1 -> 10; 3,2 -> 13; 3,3 -> 18; 4,1 -> 17; 4,2 -> 20; 4,4 -> 32 (only 4 and 3 give a whole side).
   The toy pulls the string perfectly straight; a real string sags a little. */
(function(){
PL.word({id:'hypotenuse',ur:'وتر',w:'hypotenuse',say:'hy-POT-en-yooz',room:'7.6',
  mean:'The longest side of a right-angled triangle. It is the side opposite the right angle, so it stretches across from the corner that is square.',
  ex:'On the kite string triangle, the slanting string was the hypotenuse: 5 squares long.',
  root:'From a Greek word meaning "stretching under": it stretches across from the right angle.',
  formal:'The hypotenuse is the side of a right-angled triangle opposite the right angle. It is the longest side.'});
PL.word({id:'pythagoras-theorem',ur:'مسئلہ فیثاغورث',w:'Pythagoras’ theorem',say:'py-THAG-or-us THEER-um',room:'7.6',
  mean:'In a right-angled triangle, the square on the hypotenuse holds as many small squares as the squares on the two other sides together. To find the hypotenuse, square the short sides, add, then find the side of that square.',
  ex:'The short sides were 4 and 3, so 16 + 9 = 25, and the hypotenuse was 5.',
  root:'Named after Pythagoras, a Greek thinker who lived about 2500 years ago. Clay tablets from Babylon show that people knew such triangles even earlier. A theorem is a maths fact that has been proved true.',
  formal:'In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides.'});

NEXT.concept({id:'pyt-squares',name:'Squares on a right-angled triangle',world:'kites',room:'7.6',
  sum:'On a triangle with a right angle, the square on the longest side holds as many small squares as the other two squares together: 16 + 9 = 25. It works only when there is a right angle.',
  dinner:'A triangle has short sides of 3 and 4 squares. How many tiles fill each small square? How many fill the big one?',
  home:'Cut out squares of paper with sides 3 and 4, and tile a square with a side of 5. Count the tiles in all three squares.'});
NEXT.concept({id:'pyt-side',name:'Finding the longest side',world:'kites',room:'7.6',
  sum:'To find the longest side: square each short side, add the squares, then find the side of that big square. 25 gives 5, because 5 × 5 = 25.',
  dinner:'The big square holds 100 tiles. How long is its side? Which number times itself makes 100?',
  home:'From a corner of a room, mark the floor 3 hand-spans along one wall and 4 along the other. Is the straight line between the marks 7 spans, or shorter?'});

NEXT.misc({id:'pyt-addsides',c:'pyt-squares',
  kid:'The string goes straight, not along the ground and then up. Adding the two short sides (4 + 3 = 7) gives the long way round. Add the squares instead: 16 + 9 = 25.',
  parent:'Children add the two shorter sides to get the longest side, as if walking along them, instead of adding the squares.',
  talk:'Ask: is it shorter to walk across a field corner to corner, or along two sides? Which one does the string take?'});
NEXT.misc({id:'pyt-double',c:'pyt-squares',
  kid:'Squaring is a number times itself, not times 2. 4 squared is 4 × 4 = 16, not 4 × 2 = 8.',
  parent:'Children double each short side instead of squaring it.',
  talk:'Ask: how many tiles fill a square with sides of 4? Is that 4 × 2 or 4 × 4?'});
NEXT.misc({id:'pyt-anytri',c:'pyt-squares',
  kid:'Two small squares fill the big square only when the triangle has a right angle. Open the corner wider and the big square holds more tiles.',
  parent:'Children apply Pythagoras’ theorem to any triangle, not only right-angled ones.',
  talk:'Ask: how can you check that a corner is square before you use the squares trick?'});
NEXT.misc({id:'pyt-hyp',c:'pyt-squares',
  kid:'The hypotenuse is not the bottom side. It is the side opposite the right angle, and it is the longest one.',
  parent:'Children pick the bottom (or any short) side as the hypotenuse instead of the side opposite the right angle.',
  talk:'Ask: stand the triangle on a different side. Which side is still opposite the square corner?'});
NEXT.misc({id:'pyt-noroot',c:'pyt-side',
  kid:'The big square holds 25 tiles, but the side is how many tiles run along one edge: 5. Stop at 25 and you have the area, not the length.',
  parent:'Children stop at the sum of the squares (the area) and give it as the length of the side.',
  talk:'Ask: a square floor has 36 tiles. How many tiles along one edge?'});
NEXT.misc({id:'pyt-halfroot',c:'pyt-side',
  kid:'To go from the area of a square back to its side, find which number times itself makes it: 25 is 5 × 5. Halving 25 gives 12 and a half, which is far too long.',
  parent:'Children halve the area to find the side instead of finding the square root.',
  talk:'Ask: if the side is 5, what is the area? Is the area half the side, or the side times itself?'});

NEXT.episode({
  id:'kite-pythagoras',title:'The Kite String',world:'kites',room:'7.6',age:'10+',scene:'kiteshed',sky:'dusk',guest:'ottoline',
  concepts:['pyt-squares','pyt-side'],words:['hypotenuse','pythagoras-theorem'],
  hook:[
    {who:'narrator',say:'Ottoline hurries in from the judges’ tent, breathless. Everyone looks at the webbed footprints. Then everyone looks at Nibs, who has waddled in behind them.'},
    {who:'juno',face:'think',say:'Clue list: a flipped Comet, a slid one, a turned one, nibbled corners, a moved lamp, flashes on bearing 135. And now webbed footprints.'},
    {who:'nibs',face:'worry',say:'Back soon, fish. That meant the shed. The mirror has a very handsome puffin in it. I helped! I flipped, I slid, I spun, I nibbled, I pushed. Squawk.'},
    {who:'ottoline',face:'cheer',say:'Ha! The Kite Club painted whatever lay on my light table. So every Comet was my real Comet, only moved by a puffin. Nobody stole a thing!'},
    {who:'nibs',face:'smug',say:'I promise to stay off the light table. Squawk.'},
    {who:'ottoline',face:'think',holds:{ottoline:'string-reel'},say:'Now, judging time! My Comet must fly right above the judges’ flag. That is 40 m from the kite post, and 30 m up. How much string do I let out?'},
    {who:'pip',face:'wow',say:'Easy! 40 + 30 = 70 m! ...twelve kites on the rafters, and one is called Gerald.'},
    {who:'juno',face:'smug',say:'Riddle me this, Pip: what is shorter than across-then-up? Going straight. The string does not run along the ground first.'},
    {who:'dot',face:'happy',say:'Now, where is my pencil? Ah, behind my ear. I draw the string from the side: 4 squares across, 3 up, one square for 10 m. How long is the slanting side?'}
  ],
  predict:{q:'How much string must Ottoline let out?',c:'pyt-side',truth:'less',opts:[
    {k:'seventy',label:'70 m: 40 add 30',icon:ART.prop('string-reel'),m:'pyt-addsides'},
    {k:'less',label:'Less than 70 m',icon:ART.prop('string-square')},
    {k:'more',label:'More than 70 m',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="48" font-weight="700" text-anchor="middle" fill="#17395c">&gt;</text></svg>'}]},
  toyTip:'Press Pour the squares to tip the tiles of the two small squares into the big one, then try other triangles and the metres switch.',
  toy:function(api){
    var S=api.state;
    var CB='#58b0e6',CG='#6cc070',CO='#f2a33a';
    S.t=0;S.a=4;S.b=3;S.sq=false;S.m=false;S.pour=null;S.pouring=false;S.done=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function geo(){
      var a=S.a,b=S.b,u=Math.min(32,300/Math.max(a+2*b,2*a+b));
      var c=Math.sqrt(a*a+b*b);
      return {a:a,b:b,u:u,c:c,rx:260+a*u/2,ry:175+b*u/2,big:a*a+b*b};
    }
    function clear(){S.pour=null;S.pouring=false;S.done=false;}
    api.stepper('Across',1,4,4,function(v){S.a=v;clear();});
    api.stepper('Up',1,4,3,function(v){S.b=v;clear();});
    api.toggle('Squares on the sides',function(on){S.sq=on;});
    api.button('Pour the squares ▶',function(){
      if(S.pouring){snd('thud');return;}
      S.pour={t:0};S.pouring=true;S.done=false;snd('whoosh');
    },'go big');
    api.toggle('Real metres',function(on){S.m=on;});
    api.button('Start again',function(){clear();});

    function sideOf(big){var r=Math.round(Math.sqrt(big));return r*r===big?r:null;}
    api.onTick(function(dt){
      S.t+=dt;
      if(!S.pouring)return;
      S.pour.t+=dt;
      if(S.pour.t>=4){
        var g=geo(),side=sideOf(g.big);
        S.pouring=false;S.done=true;snd('ding');
        api.ran({across:g.a,up:g.b,small:[g.a*g.a,g.b*g.b],big:g.big,side:side});
        if(g.a===4&&g.b===3)api.say('9 + 16 = 25. The string is 5 squares!','juno');
        else if(side)api.say('The big square holds '+g.big+' tiles. Its side is '+side+' squares.','juno');
        else api.say('Big square: '+g.big+' small squares. Its side is between '+Math.floor(Math.sqrt(g.big))+' and '+(Math.floor(Math.sqrt(g.big))+1)+'.','juno');
      }
    });

    function poly(pts,fill,stroke,lw){
      var i;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
      for(i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);
      ctx.closePath();
      if(fill){ctx.fillStyle=fill;ctx.fill();}
      if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||2;ctx.stroke();}
    }

    api.onDraw(function(){
      var g=geo(),a=g.a,b=g.b,u=g.u,rx=g.rx,ry=g.ry,c=g.c,big=g.big;
      var i,k,x,y;
      var L=[rx-a*u,ry],P=[rx,ry-b*u],R=[rx,ry];
      var n=[-b*u,-a*u];
      var e1=[a/c,-b/c],e2=[-b/c,-a/c];
      var show=S.sq||S.pouring||S.done;
      var side=sideOf(big),lo=Math.floor(Math.sqrt(big));
      var cols=Math.ceil(Math.sqrt(big)),rows=Math.ceil(big/cols);
      var gap=3/big,t=S.pour?S.pour.t:0;
      ctx.fillStyle='#fbf5e3';ctx.fillRect(0,0,520,340);
      for(x=rx-Math.floor(rx/u)*u;x<520;x+=u)line2(x,0,x,340,'#e8dec2',1);
      for(y=ry-Math.floor(ry/u)*u;y<340;y+=u)line2(0,y,520,y,'#e8dec2',1);

      function stateOf(i){
        if(!S.pour)return {s:'src'};
        if(S.done&&!S.pouring)return {s:'land'};
        var el=t-i*gap;
        if(el<0)return {s:'src'};
        if(el>=.6)return {s:'land'};
        return {s:'fly',p:el/.6};
      }
      function srcPos(i){
        var j;
        if(i<a*a)return [rx-a*u+(i%a+.5)*u,ry+(Math.floor(i/a)+.5)*u];
        j=i-a*a;return [rx+(j%b+.5)*u,ry-b*u+(Math.floor(j/b)+.5)*u];
      }
      function dest(i){
        var s=((i%cols)+.5)/cols,tt=(Math.floor(i/cols)+.5)/rows;
        return [L[0]+(P[0]-L[0])*s+n[0]*tt,L[1]+(P[1]-L[1])*s+n[1]*tt];
      }
      function quad(cx,cy,hs,col){
        var cs=[[-1,-1],[1,-1],[1,1],[-1,1]],pts=[],q;
        for(q=0;q<4;q++)pts.push([cx+(cs[q][0]*e1[0]+cs[q][1]*e2[0])*hs,cy+(cs[q][0]*e1[1]+cs[q][1]*e2[1])*hs]);
        poly(pts,col,'rgba(0,0,0,.35)',1);
      }

      if(show){
        /* the three squares */
        poly([[L[0],L[1]],[R[0],R[1]],[R[0],R[1]+a*u],[L[0],L[1]+a*u]],'rgba(88,176,230,.22)','#2a78a8',2);
        poly([[R[0],R[1]],[R[0]+b*u,R[1]],[R[0]+b*u,R[1]-b*u],[R[0],R[1]-b*u]],'rgba(108,192,112,.25)','#3f8f48',2);
        poly([L,P,[P[0]+n[0],P[1]+n[1]],[L[0]+n[0],L[1]+n[1]]],'rgba(242,163,58,.22)','#b9741a',2);
        for(i=0;i<a*a+b*b;i++){
          var st=stateOf(i),sp=srcPos(i),col=i<a*a?CB:CG;
          if(st.s==='src'){
            ctx.fillStyle=col;ctx.fillRect(sp[0]-u/2+2,sp[1]-u/2+2,u-4,u-4);
          }
        }
        for(i=0;i<big;i++){
          var s2=stateOf(i),d=dest(i),cl=i<a*a?CB:CG,hs=.42*c*u/Math.max(cols,rows);
          if(s2.s==='land')quad(d[0],d[1],hs,cl);
          else if(s2.s==='fly'){
            var sp2=srcPos(i),pp=s2.p;
            var fx=sp2[0]+(d[0]-sp2[0])*pp,fy=sp2[1]+(d[1]-sp2[1])*pp-Math.sin(pp*Math.PI)*30;
            var fh=(u*.4)+(hs-u*.4)*pp;
            ctx.fillStyle=cl;ctx.fillRect(fx-fh,fy-fh,fh*2,fh*2);
            ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=1;ctx.strokeRect(fx-fh,fy-fh,fh*2,fh*2);
          }
        }
        /* counts */
        var bc=[rx-a*u/2,ry+a*u/2],rc=[rx+b*u/2,ry-b*u/2];
        var tc=[(L[0]+P[0])/2+n[0]/2,(L[1]+P[1])/2+n[1]/2];
        panel(bc[0]-24,bc[1]-17,48,30,'rgba(255,255,255,.85)',null);
        txt(String(a*a),bc[0],bc[1]+5,20,'#17395c','center','800');
        panel(rc[0]-24,rc[1]-17,48,30,'rgba(255,255,255,.85)',null);
        txt(String(b*b),rc[0],rc[1]+5,20,'#17395c','center','800');
        panel(tc[0]-24,tc[1]-17,48,30,'rgba(255,255,255,.9)',null);
        txt(S.done?String(big):'?',tc[0],tc[1]+5,20,'#8a4b00','center','800');
      }

      /* the triangle, post, flag, kite */
      poly([L,R,P],CO,'#7a3f00',3);
      line2(P[0],P[1],L[0],L[1],'#ffffff',2,[6,4]);
      poly([[R[0]-10,R[1]],[R[0]-10,R[1]-10],[R[0],R[1]-10]],null,'#7a3f00',2);
      ctx.fillStyle='#8a5a2b';ctx.fillRect(L[0]-3,L[1]-16,6,16);
      ctx.fillStyle='#8a5a2b';ctx.fillRect(R[0]-12,R[1]-26,3,26);
      poly([[R[0]-9,R[1]-26],[R[0]+3,R[1]-21],[R[0]-9,R[1]-16]],'#e2574c',null);
      var by=Math.sin(S.t*2)*1.5;
      poly([[P[0],P[1]-14+by],[P[0]+9,P[1]+by],[P[0],P[1]+16+by],[P[0]-9,P[1]+by]],'#e2574c','#7a1d14',2);

      /* real metres */
      if(S.m){
        /* labels sit outside the triangle so they never cover each other */
        var ax=show?rx+42:rx-a*u/2,ay=show?ry+a*u/2:ry+18;
        panel(ax-32,ay-16,64,28,'rgba(255,255,255,.9)',null);
        txt(a*10+' m',ax,ay+4,20,'#17395c','center','800');
        var ux=rx+(show?b*u:0)+42;
        panel(ux-32,ry-b*u/2-16,64,28,'rgba(255,255,255,.9)',null);
        txt(b*10+' m',ux,ry-b*u/2+4,20,'#17395c','center','800');
        var hm=show?[(L[0]+P[0])/2+n[0]/2,(L[1]+P[1])/2+n[1]/2+32]:[rx-a*u/2-(b/c)*24,ry-b*u/2-(a/c)*24];
        var hl=S.done?(side?'string '+(side*10)+' m':'between '+(lo*10)+' and '+((lo+1)*10)+' m'):'string ?';
        var hw=S.done&&!side?190:112;
        panel(hm[0]-hw/2,hm[1]-16,hw,28,'rgba(255,255,255,.92)',null);
        txt(hl,hm[0],hm[1]+4,18,'#8a4b00','center','800');
      }

      /* info panel */
      var l1,l2,l3='';
      if(S.done){
        l1=(a*a)+' + '+(b*b)+' = '+big;
        if(side){l2=side+' × '+side+' = '+big;l3=S.m?'String: '+(side*10)+' m':'String: '+side+' squares';}
        else{l2='Side is between '+lo+' and '+(lo+1);}
      }else if(S.pouring){
        var landed=0;for(i=0;i<big;i++)if(t-i*gap>=.6)landed++;
        l1='Pouring tiles...';l2=landed+' of '+big;
      }else if(show){
        l1='Squares: '+(a*a)+' and '+(b*b);l2='Big square: ?';
      }else{
        l1='Across '+a+', up '+b;l2='Show the squares';
      }
      panel(6,248,186,l3?88:66,'rgba(8,14,40,.82)',null);
      txt(l1,16,274,19,'#ffffff','left','800');
      txt(l2,16,300,18,'#ffd36b','left','800');
      if(l3)txt(l3,16,325,18,'#bfe6ff','left','800');
    });
    api.cleanup=function(){S.pouring=false;};
  },
  reveal:[
    {who:'narrator',scene:'kitefield',say:'Out on the hill, Ottoline waits at the kite post with her reel. Dot lays the drawing on the grass: 4 squares across, 3 squares up.'},
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='less')return 'You said less than 70 m. Yes! The toy pulls the string perfectly straight, and straight is shorter than across-then-up.';
      if(E.pred==='seventy')return 'You said 70 m. Interesting! Let us check. 70 m is across and then up, the long way round. The straight string is shorter.';
      return 'You said more than 70 m. Interesting! Let us check. The straight string is shorter than going across and then up.';
    }},
    {who:'juno',face:'smug',say:function(E){
      var L=E.last||{};
      if(L.big&&!(L.across===4&&L.up===3))return 'Your last triangle: '+L.small[0]+' + '+L.small[1]+' = '+L.big+'. The big square holds exactly as many tiles as the two small squares together. For 4 across and 3 up: 16 + 9 = 25.';
      return 'The tiles of the two small squares fill the big square exactly. The small squares hold 16 and 9 tiles, and 16 + 9 = 25.';
    }},
    {who:'dot',face:'think',say:'Which number times itself makes 25? 5 × 5 = 25. So the big square has a side of 5 squares: 5 is the {{square-root}} of 25. At 10 m a square, the string is 50 m: less than 70.'},
    {who:'ottoline',face:'think',holds:{ottoline:'string-reel'},say:'Oh, how lovely. Precisely 50 m. The toy pulls the string perfectly straight. A real string sags a little, so I always keep some extra on my reel.'},
    {who:'dot',face:'happy',say:'The longest side sits across from the right angle. It is the {{hypotenuse}}. The big fact: the square on the hypotenuse holds as many tiles as the two other squares together. That is {{pythagoras-theorem}}.'},
    {who:'juno',face:'think',say:'And only for a right angle. A wider corner would make the big square hold more tiles. A narrower corner, fewer.'},
    {who:'nibs',face:'smug',say:'Less string means more fish on the reel. Squawk.'}
  ],
  why:[
    {q:'But WHY is the string not 70 m?',a:'Across 4 and then up 3 is the long way round: 7 squares. The string goes straight, the short way: 5 squares, so 50 m.'},
    {q:'But WHY do we use squares and not the sides?',a:'The tiles fit exactly: 9 + 16 = 25. The sides do not add up that way: 3 + 4 is 7, not 5.'},
    {q:'But WHY only for a right angle?',a:'Open the corner wider and the big square holds more tiles than the two small squares together. Close it and it holds fewer. Only a right angle fits exactly.'},
    {q:'But WHY does 25 tiles give a side of 5?',a:'The side of a square is the number that times itself makes the tiles. 5 rows of 5 tiles make 25, and 5 × 5 = 25.'}
  ],
  worked:{q:'A right-angled triangle has short sides of 6 squares and 8 squares. How long is the longest side?',
    steps:['Square on the 6 side: 6 × 6 = 36.','Square on the 8 side: 8 × 8 = 64.','Together: 36 + 64 = 100.','Which square holds 100? 10 × 10. The longest side is 10.'],
    a:'10 squares'},
  fade:[
    {q:'A ramp is a right-angled triangle, 8 squares across and 6 squares up. How long is the slope?',
      steps:['Square on the 8 side: 64.','Square on the 6 side: 36.','Together: 64 + 36 = 100.','10 × 10 = 100, so the slope is 10 squares.'],blank:2,
      ask:{type:'num',q:'How many small squares fill the big square?',a:100,unit:'squares',min:0,max:200,step:10,hint:'Add the two squares: 64 and 36.',why:'8 × 8 = 64 and 6 × 6 = 36. 64 + 36 = 100.'}},
    {q:'The square on the longest side of a right-angled triangle holds 25 tiles. How long is that side?',
      steps:['Which number times itself makes 25?','5 × 5 = 25.','The side is 5.'],
      ask:{c:'pyt-side',q:'How long is that side?',opts:['5, as 5 × 5 = 25',{t:'25, as 25 tiles',m:'pyt-noroot'},{t:'12 and a half',m:'pyt-halfroot'}],a:0,hint:'Which number times itself makes 25?',why:'5 × 5 = 25, so the side is 5. The 25 is the tiles, not the length.'}}
  ],
  turn:[
    {type:'teach',c:'pyt-squares',q:'Nibs looks at a triangle 3 squares up and 4 across. He says: "The string is 3 + 4 = 7 squares long! Squawk." What do you tell him?',
      opts:['No: 9 + 16 = 25, so it is 5 squares long',{t:'Yes: 3 + 4 = 7, the sides add up',m:'pyt-addsides'},{t:'It is 25 squares long: 9 + 16',m:'pyt-noroot'}],a:0,
      why:'The squares fit: 9 + 16 = 25, and 5 × 5 = 25, so the string is 5 squares. Adding the sides gives the long way round, and 25 is the tiles, not the length.'},
    {type:'num',c:'pyt-squares',q:'A right-angled triangle has short sides of 4 and 2 squares. How many tiles fill the square on the longest side?',a:20,unit:'tiles',min:0,max:30,step:1,wrong:{'6':'pyt-addsides','12':'pyt-double'},hint:'Square each short side: 4 × 4 and 2 × 2.',
      why:'4 × 4 = 16 and 2 × 2 = 4. 16 + 4 = 20 tiles.'},
    {c:'pyt-side',q:'The square on the longest side holds 49 tiles. How long is that side?',
      opts:['7 squares, as 7 × 7 = 49',{t:'49 squares, one per tile',m:'pyt-noroot'},{t:'24 and a half squares',m:'pyt-halfroot'}],a:0,
      why:'7 × 7 = 49, so the side is 7. The 49 is the tiles, and halving 49 does not give a side.'},
    {c:'pyt-squares',uses:['hypotenuse'],q:'Which side of a right-angled triangle is the hypotenuse?',
      opts:['Opposite the right angle',{t:'The side along the bottom',m:'pyt-hyp'},{t:'The shortest of the sides'}],a:0,
      why:'The hypotenuse sits across from the right angle, and it is the longest side. It does not matter which way up the triangle stands.'},
    {c:'pyt-squares',uses:['pythagoras-theorem'],q:'Does "two small squares make the big square" work for every triangle?',
      opts:['No: only with a right angle',{t:'Yes, it works for every triangle',m:'pyt-anytri'},{t:'No: only for big triangles'}],a:0,
      why:'Only a right angle makes the tiles fit exactly. Open the corner wider and the big square holds more tiles. Size does not matter.'},
    {c:'pyt-squares',transfer:true,q:'A ladder’s foot stands 6 m from a wall, and its top reaches 8 m up the wall. How long is the ladder? (Nobody climbs it.)',
      opts:['10 m',{t:'14 m',m:'pyt-addsides'},{t:'100 m',m:'pyt-noroot'}],a:0,
      why:'The wall and the ground make a right angle. 6 × 6 = 36 and 8 × 8 = 64. 36 + 64 = 100, and 10 × 10 = 100, so the ladder is 10 m.'},
    {c:'pyt-side',hard:true,q:'Short sides of 1 square and 1 square. The big square holds 2 tiles. How long is its side?',
      opts:['Between 1 and 2, about 1.4',{t:'Exactly 2, as 2 tiles fill it',m:'pyt-noroot'},{t:'Exactly 1, as each side is 1'}],a:0,
      why:'1 × 1 = 1 is too small. 2 × 2 = 4 is too big. So the side is between 1 and 2 (about 1.4).'}
  ],
  more:[
    {type:'num',c:'pyt-squares',q:'On a right-angled triangle, the square on the longest side holds 45 tiles. One other square holds 36 tiles. How many does the third hold?',a:9,unit:'tiles',min:0,max:100,step:1,hint:'The two smaller squares together make the big one.',
      why:'The two smaller squares make 45 together. 45 − 36 = 9 tiles.'},
    {c:'pyt-squares',q:'One side of a right-angled triangle is 7 squares long. How many tiles fill the square on that side?',
      opts:['49 tiles, from 7 × 7',{t:'14 tiles, from 7 × 2',m:'pyt-double'},{t:'28 tiles, from 7 × 4'}],a:0,
      why:'A square on a side of 7 has 7 rows of 7 tiles: 49. Squaring is not times 2.'},
    {type:'num',c:'pyt-side',q:'A right-angled triangle has short sides of 9 squares and 12 squares. How long is the longest side?',a:15,unit:'squares',min:0,max:300,step:1,wrong:{'225':'pyt-noroot'},hint:'Square both sides, add, then ask which number times itself makes that.',
      why:'81 + 144 = 225, and 15 × 15 = 225. The side is 15 squares.'},
    {c:'pyt-side',q:'Short sides of 5 and 12 squares give 25 + 144 = 169 tiles in the big square. How long is the longest side?',
      opts:[{t:'169, as it has 169 tiles',m:'pyt-noroot'},'13, as 13 × 13 = 169',{t:'84.5, as half of 169',m:'pyt-halfroot'}],a:1,
      why:'The side is the number that times itself makes 169. 13 × 13 = 169.'}
  ],
  recall:[
    {c:'brg-clockwise',q:'From the kite post, the hill gate is due west. What is its bearing?',
      opts:['270',{t:'090: the other way',m:'brg-anticlock'},{t:'180'}],a:0,
      why:'Face north and turn clockwise: east is 090, south is 180, west is 270.'},
    {type:'num',c:'enl-factor',q:'A side 3 squares long is enlarged by scale factor 2. How long is it now?',a:6,unit:'squares',min:0,max:10,step:1,wrong:{'5':'enl-add'},hint:'Times 2.',
      why:'Scale factor 2 means times 2. 3 × 2 = 6 squares.'},
    {c:'sqc-square',q:'What is the square root of 36?',
      opts:['6, as 6 × 6 = 36',{t:'18, as half of 36',m:'sqc-roothalf'},{t:'72, as 36 × 2'}],a:0,
      why:'6 × 6 = 36, so the square root is 6. Half of 36 is 18, but 18 × 18 is far too big.'}
  ],
  gadget:{id:'string-square',name:'String Square',line:'Nine and sixteen make twenty-five. Nibs has promised to stay off the light table.'},
  next:{beats:[
    {who:'narrator',scene:'kitefield',say:'Ottoline lets out exactly 50 m of string: five knots. The real Comet climbs and hangs right above the judges’ flag, 30 m up.'},
    {who:'ottoline',face:'cheer',say:'Across 4, up 3, string 5. My kite has been flying on a 3-4-5 triangle all along. How precisely lovely.'},
    {who:'narrator',say:'The judges give the Comet first prize. The Kite Club gives Nibs a tiny kite of his own, with a fish on it.'},
    {who:'nibs',face:'smug',say:'My kite. My fish. I will NOT flip it. Squawk.'},
    {who:'narrator',scene:'workshop',say:'Back at the workshop, a new crate waits by the door, nailed shut. Its label says only: <b>More cases soon.</b>'},
    {who:'pip',face:'wow',say:'But WHAT is inside?'},
    {who:'dot',face:'happy',say:'That is the next mystery. Tonight, fish pie.'},
    {who:'nibs',face:'smug',say:'Chips? Squawk.'},
    {who:'juno',face:'smug',say:'Fish, Nibs. Some things never flip.'}
  ],teaser:'More cases soon'}
});
})();
