/* Maths Lab, World 7 "The Kite Festival", chapter 2 (room 7.2): Slide and Spin. Translation (a slide) and rotation (a turn about a centre).
   Toy numbers: Comet T (1,4), H (5,4), S (5,6), pin at H. Slide 6 right, 2 up -> T (7,6), H (11,6), S (11,8); every corner moves 6 and 2;
   gap between old H (across 5) and new T (across 7) is 2. Quarter turns clockwise about H: one T (5,8) S (7,4); two T (9,4) S (5,2);
   three T (5,0) S (3,4); four back. One anticlockwise = three clockwise. */
(function(){
PL.word({id:'translation',ur:'شکل کو سرکانا',w:'translation',say:'trans-LAY-shun',room:'7.2',
  mean:'A slide. Every corner of the shape moves the same number of squares across and the same number of squares up or down. The shape does not turn, flip or change size.',
  ex:'The Comet on the flagpole is a translation of the pattern: 6 squares right and 2 squares up.',
  root:'From a Latin word meaning carried across.',
  formal:'A translation moves every point of a shape the same distance in the same direction.'});
PL.word({id:'rotation',ur:'شکل کو گھمانا',w:'rotation',say:'roh-TAY-shun',room:'7.2',
  mean:'A turn of a shape about one fixed point, the centre. To describe it, say the centre, how far it turns and which way.',
  ex:'The Comet on the kids’ tent is the pattern turned a quarter turn clockwise about the pin at H.',
  root:'From the Latin word for a wheel.',
  formal:'A rotation turns a shape through a given angle about a fixed point called the centre of rotation.'});
PL.word({id:'clockwise',ur:'گھڑی وار',w:'clockwise',say:'KLOK-wyze',room:'7.2',
  mean:'The way the hands of a clock go round. The other way is called anticlockwise.',
  ex:'A clock hand pointing at 9 turns a quarter turn clockwise to point at 12.',
  root:'Made from clock and wise, an old word for way: the way a clock goes.',
  formal:'Clockwise is the direction of rotation in which the hands of a clock move.'});

NEXT.concept({id:'mov-slide',name:'A slide moves every corner the same',world:'kites',room:'7.2',
  sum:'A translation slides a shape. Every corner moves the same number of squares across and the same number up or down. Follow ONE corner to say how far, not the gap between the shapes.',
  dinner:'A chess piece slides 3 squares right and 2 squares up. Did its front and its back move the same? Did it turn?',
  home:'Trace a shape on paper. Slide the paper 4 squares across a squared mat, then draw it again. Measure how far one corner moved.'});
NEXT.concept({id:'mov-turn',name:'A turn needs a centre, an amount and a way',world:'kites',room:'7.2',
  sum:'A rotation turns a shape about a fixed point, the centre. Say the centre, how far (a quarter turn is 90°, a half turn 180°) and which way: clockwise or anticlockwise. Four quarter turns bring it back.',
  dinner:'A door opens a quarter turn. Which part stays still? Which way does a clock hand go when it turns a quarter turn from 12?',
  home:'Pin a paper arrow to a table with a pencil point. Give it quarter turns clockwise and say where it points after each one.'});

NEXT.misc({id:'mov-gap',c:'mov-slide',
  kid:'The gap between the two shapes is only empty space. To say how far a shape slid, follow one corner from where it started to where it ended.',
  parent:'Your child measures the empty space between the old and new shapes instead of how far a corner travelled.',
  talk:'Ask: slide a coin 5 squares along a grid. Is the distance the coin moved the same as the gap between where it was and where it is?'});
NEXT.misc({id:'mov-turnslide',c:'mov-slide',
  kid:'A slide never turns or flips the shape. Every corner moves the same way, so the tail still points the same direction.',
  parent:'Your child thinks sliding a shape also turns or flips it.',
  talk:'Ask: if you slide a book across a table, does the title end up upside down?'});
NEXT.misc({id:'mov-clock',c:'mov-turn',
  kid:'Clockwise goes the way a clock hand goes: from 9 up to 12, then over to 3. Anticlockwise is the other way round.',
  parent:'Your child mixes up clockwise and anticlockwise.',
  talk:'Ask: look at a clock. Which way does the minute hand go from 12? Is that clockwise?'});
NEXT.misc({id:'mov-centre',c:'mov-turn',
  kid:'Every turn has a centre that stays still, like the hinges of a door. Turn about a different point and the shape ends up somewhere else.',
  parent:'Your child turns the shape about the wrong point, or thinks the whole shape moves with no fixed point.',
  talk:'Ask: when a door swings open, which part stays still? What would happen if it turned about its handle?'});
NEXT.misc({id:'mov-flipturn',c:'mov-turn',
  kid:'A half turn is not a mirror flip. A turn never turns the paper over: the tail points the other way and the star goes below, but the paper stays face up.',
  parent:'Your child thinks a half turn gives the same picture as a flip in a mirror.',
  talk:'Ask: draw an F, turn the page a half turn, then hold the F up to a mirror. Do you get the same picture?'});
NEXT.misc({id:'mov-acrossup',c:'mov-slide',
  kid:'Say across first, then up or down. 6 right and 2 up is not the same slide as 2 right and 6 up.',
  parent:'Your child swaps the across and the up (or down) numbers of a slide.',
  talk:'Ask: a bee slides 3 squares across and 1 up. Where would it be if we swapped the numbers?'});

NEXT.episode({
  id:'kite-move',title:'Slide and Spin',world:'kites',room:'7.2',age:'8+',scene:'kitefield',
  concepts:['mov-slide','mov-turn'],words:['translation','rotation','clockwise'],
  hook:[
    {who:'narrator',say:'By the tea tent, Ottoline has hurried off to the judges’ tent. Before she left, she lent Dot her spare Comet pattern on squared cloth, and a sheet of see-through tracing paper.'},
    {who:'pip',face:'wow',say:'The flagpole one is not flipped! Its tail still points left. It has just... moved! ...sixty-two kites.'},
    {who:'juno',face:'think',say:'And the kids’-tent one has been spun round, like a pinwheel. Riddle me this: when is a Comet still the same Comet?'},
    {who:'dot',face:'happy',say:'When it is the same size and the same shape, only in a new place. Interesting! Let us trace the pattern and see.'},
    {who:'nibs',face:'smug',say:'Back soon. Fish. Squawk.'},
    {who:'juno',face:'smug',say:'He says that every time. Nobody follows him. I will add it to the clue list anyway.'},
    {who:'pip',face:'worry',say:'On its flag, the Comet sits higher and further right than on the pattern. Dot drew both on one sheet. Look, there is a gap between them!'},
    {who:'dot',face:'think',say:'How did the Comet get from the pattern to these two places, and how far did it go? We need to move one ourselves.'}
  ],
  predict:{q:'The flagpole Comet has its tail still pointing left. How far did it move from the pattern?',c:'mov-slide',truth:'six',opts:[
    {k:'six',label:'6 right and 2 up',icon:ART.prop('comet-pattern')},
    {k:'two',label:'2 right: the gap between them',icon:ART.prop('tracing-spinner'),m:'mov-gap'},
    {k:'swap',label:'2 right and 6 up',icon:'<svg viewBox="0 0 100 100"><path d="M18 74 L78 28" stroke="#e2574c" stroke-width="7" stroke-linecap="round"/><path d="M82 24 L62 28 L72 44Z" fill="#e2574c"/></svg>',m:'mov-acrossup'}]},
  toyTip:'Set Across and Up and press Slide it, or press a Quarter turn button to spin the Comet about the pin; the two switches show more.',
  toy:function(api){
    var S=api.state;
    var G=30,X0=50,Y0=282;
    var START={T:[1,4],H:[5,4],S:[5,6]};
    var FLAG={T:[7,6],H:[11,6],S:[11,8]};
    var KIDS={T:[5,8],H:[5,4],S:[7,4]};
    S.t=0;S.trace=false;S.moves=false;S.ax=3;S.up=1;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function px(x){return X0+x*G;}
    function py(y){return Y0-y*G;}
    function reset(){
      S.mode='none';S.tx=0;S.ty=0;S.ang=0;S.n=0;S.anim=null;S.flagGlow=false;S.kidsGlow=false;S.arc=null;S.lastDir=0;
    }
    reset();
    function pose(tx,ty,angDeg){
      var A=angDeg*Math.PI/180,c=Math.cos(A),s=Math.sin(A),out={},k,P,dx,dy;
      for(k in START){
        P=START[k];dx=P[0]-5;dy=P[1]-4;
        out[k]=[5+dx*c+dy*s+tx,4-dx*s+dy*c+ty];
      }
      return out;
    }
    function qmod(){return ((S.n%4)+4)%4;}
    function words(a,u){
      var parts=[];
      if(a>0)parts.push(a+' right');else if(a<0)parts.push((-a)+' left');
      if(u>0)parts.push(u+' up');else if(u<0)parts.push((-u)+' down');
      return parts.length?parts.join(', '):'no move';
    }
    function stepMoved(){
      /* moving a stepper sets any turn (and any old slide) back */
      if(S.anim)return;
      reset();
    }
    api.stepper('Across',-1,8,3,function(v){S.ax=v;stepMoved();});
    api.stepper('Up',-4,3,1,function(v){S.up=v;stepMoved();});
    api.button('Slide it ▶',function(){
      if(S.anim){snd('thud');return;}
      reset();
      S.mode='slide';
      S.anim={kind:'slide',t:0,dur:(S.ax===0&&S.up===0)?.5:1.5,ax:S.ax,up:S.up};
      snd('swish');
    },'go big');
    function doTurn(dir){
      if(S.anim){snd('thud');return;}
      if(S.mode==='slide')reset();
      S.mode='turn';
      S.flagGlow=false;
      var a0=S.n*90;
      S.n+=dir;
      S.arc={from:a0,to:S.n*90};
      S.anim={kind:'turn',t:0,dur:1,a0:a0,a1:S.n*90,dir:dir};
      snd('whoosh');
    }
    api.button('Quarter turn ↻',function(){doTurn(1);});
    api.button('Quarter turn ↺',function(){doTurn(-1);});
    api.toggle('Tracing paper',function(on){S.trace=on;});
    api.toggle('Show the moves',function(on){S.moves=on;});
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      S.t+=dt;
      var a=S.anim,p,e,P;
      if(!a)return;
      a.t+=dt;
      p=Math.min(1,a.t/a.dur);e=p*p*(3-2*p);
      if(a.kind==='slide'){
        S.tx=a.ax*e;S.ty=a.up*e;
        if(p>=1){
          S.tx=a.ax;S.ty=a.up;S.anim=null;
          P=pose(a.ax,a.up,0);
          snd('pop');
          if(a.ax===6&&a.up===2){S.flagGlow=true;api.say('That is the one!','pip');}
          api.ran({kind:'slide',across:a.ax,up:a.up,T:P.T,H:P.H,S:P.S});
        }
      }else{
        S.ang=a.a0+(a.a1-a.a0)*e;
        if(p>=1){
          S.ang=a.a1;S.anim=null;
          P=pose(0,0,a.a1);
          snd('pop');
          if(qmod()===1){S.kidsGlow=true;api.say('That is the one!','pip');}else S.kidsGlow=false;
          api.ran({kind:'turn',quarters:qmod(),dir:a.dir>0?'clockwise':'anticlockwise',T:P.T,H:P.H,S:P.S});
        }
      }
    });

    function tag(s,cx,cy,col){
      ctx.font='800 17px Quicksand, sans-serif';
      var w=ctx.measureText(s).width+14;
      cx=clamp(cx,w/2+4,516-w/2);cy=clamp(cy,16,310);
      rr2(cx-w/2,cy-15,w,24,7);ctx.fillStyle='rgba(255,255,255,.9)';ctx.fill();
      ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();
      txt(s,cx,cy+3,17,col,'center','800');
    }
    function tri(P,fill,stroke,lw,dash){
      ctx.beginPath();ctx.moveTo(px(P.T[0]),py(P.T[1]));ctx.lineTo(px(P.H[0]),py(P.H[1]));ctx.lineTo(px(P.S[0]),py(P.S[1]));ctx.closePath();
      if(fill){ctx.fillStyle=fill;ctx.fill();}
      if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.setLineDash(dash||[]);ctx.stroke();ctx.setLineDash([]);}
    }
    function star(x,y,r){
      var i,a;
      ctx.beginPath();
      for(i=0;i<10;i++){a=-Math.PI/2+i*Math.PI/5;ctx.lineTo(x+Math.cos(a)*(i%2?r*.45:r),y+Math.sin(a)*(i%2?r*.45:r));}
      ctx.closePath();ctx.fillStyle='#ffd23f';ctx.fill();ctx.strokeStyle='#b8860b';ctx.lineWidth=1.5;ctx.stroke();
    }
    function comet(P,labels){
      var tx=px(P.T[0]),ty=py(P.T[1]),hx=px(P.H[0]),hy=py(P.H[1]),sx=px(P.S[0]),sy=py(P.S[1]);
      var ux=tx-hx,uy=ty-hy,ul=Math.hypot(ux,uy),i,s,wx,wy,vx,vy,vl,cx,cy,k,L;
      ux/=ul;uy/=ul;
      ctx.strokeStyle='#e2574c';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(tx,ty);
      for(i=1;i<=8;i++){s=i/8;wx=tx+ux*s*24-uy*Math.sin(s*7+S.t*6)*3*s;wy=ty+uy*s*24+ux*Math.sin(s*7+S.t*6)*3*s;ctx.lineTo(wx,wy);}
      ctx.stroke();ctx.lineCap='butt';
      tri(P,'#f2994a','#8a4a12',3);
      vx=sx-hx;vy=sy-hy;vl=Math.hypot(vx,vy);vx/=vl;vy/=vl;
      ctx.strokeStyle='#8a4a12';ctx.lineWidth=2;ctx.beginPath();
      ctx.moveTo(hx+ux*9,hy+uy*9);ctx.lineTo(hx+(ux+vx)*9,hy+(uy+vy)*9);ctx.lineTo(hx+vx*9,hy+vy*9);ctx.stroke();
      star(sx,sy,11);
      if(labels){
        cx=(tx+hx+sx)/3;cy=(ty+hy+sy)/3;
        L={T:[tx,ty],H:[hx,hy],S:[sx,sy]};
        /* T sits beside its tail, so its letter goes on the side away from S */
        txt('T',clamp(tx-vx*20,10,510),clamp(ty-vy*20+6,16,330),18,'#17395c','center','800');
        for(k in L){
          if(k==='T')continue;
          vx=L[k][0]-cx;vy=L[k][1]-cy;vl=Math.hypot(vx,vy)||1;
          txt(k,clamp(L[k][0]+vx/vl*17,10,510),clamp(L[k][1]+vy/vl*17+6,16,330),18,'#17395c','center','800');
        }
      }
    }

    api.onDraw(function(){
      var i,P,a=S.anim,col,ox,oy,nx,ny,k,msg,r,st,a0,a1,sg,ex,ey,bx,by;
      ctx.fillStyle='#eaf5fb';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#fffdf6';ctx.fillRect(X0,Y0-9*G,14*G,9*G);
      for(i=0;i<=14;i++)line2(px(i),py(0),px(i),py(9),'#cfe0ee',1.5);
      for(i=0;i<=9;i++)line2(px(0),py(i),px(14),py(i),'#cfe0ee',1.5);
      ctx.strokeStyle='#7a99b5';ctx.lineWidth=2.5;ctx.strokeRect(X0,Y0-9*G,14*G,9*G);
      for(i=0;i<=14;i++)txt(String(i),px(i),Y0+20,17,'#6b829a','center','700');
      for(i=0;i<=9;i++)txt(String(i),X0-6,py(i)+6,17,'#6b829a','right','700');

      /* faint dotted outlines of the two Comets on the festival */
      tri(FLAG,S.flagGlow?'rgba(255,210,63,.35)':null,S.flagGlow?'#e0a526':'#8a9bb0',S.flagGlow?4:2.5,S.flagGlow?[]:[5,5]);
      tri(KIDS,S.kidsGlow?'rgba(255,210,63,.35)':null,S.kidsGlow?'#e0a526':'#8a9bb0',S.kidsGlow?4:2.5,S.kidsGlow?[]:[5,5]);
      txt('flagpole',px(9),py(5.45),17,'#6b7a8f','center','700');
      txt('kids’ tent',px(4.85),py(7.0),17,'#6b7a8f','right','700');

      /* tracing paper copy of the starting Comet */
      if(S.trace){
        tri(START,'rgba(120,150,190,.22)','#6b8cb5',3,[7,5]);
        txt('tracing',px(2.2),py(3.35),17,'#6b8cb5','center','700');
      }

      P=pose(S.tx,S.ty,S.ang);
      comet(P,true);

      /* the brass pin at H (the centre of every turn) */
      if(S.mode!=='slide'){
        circ(px(5),py(4),8,'#d9a52b','#7a5a10',2.5);circ(px(5)-2,py(4)-2,2.5,'#fff3c0');
        txt('pin',px(5),py(4)+38,17,'#7a5a10','center','800');
      }

      /* slide arrows and labels */
      if(S.mode==='slide'&&a&&a.t>0||(S.mode==='slide'&&!a)){
        var ax=a?a.ax:S.tx,up=a?a.up:S.ty;
        var ks=S.moves?['T','H','S']:['T'];
        for(i=0;i<ks.length;i++){
          k=ks[i];ox=px(START[k][0]);oy=py(START[k][1]);nx=px(P[k][0]);ny=py(P[k][1]);
          circ(ox,oy,5,null,'#e2574c',2.5);
          if(Math.hypot(nx-ox,ny-oy)>14)arrow(ox,oy,nx,ny,'#e2574c',3);
        }
        if(ax!==0||up!==0||!a){
          for(i=0;i<ks.length;i++){
            k=ks[i];
            if(S.moves)tag(words(ax,up),px(START[k][0]),py(START[k][1])+(k==='S'?-24:28),'#c4422f');
            else tag(words(ax,up),(px(START[k][0])+px(P[k][0]))/2,(py(START[k][1])+py(P[k][1]))/2-18,'#c4422f');
          }
        }
      }

      /* turn arc and angle */
      if(S.mode==='turn'&&S.arc){
        r=44;a0=Math.PI+S.arc.from*Math.PI/180;a1=Math.PI+S.ang*Math.PI/180;
        if(S.ang!==S.arc.from){
          sg=S.ang>S.arc.from?1:-1;
          ctx.strokeStyle='#2a9d8f';ctx.lineWidth=4;ctx.beginPath();ctx.arc(px(5),py(4),r,a0,a1,sg<0);ctx.stroke();
          ex=px(5)+Math.cos(a1)*r;ey=py(4)+Math.sin(a1)*r;
          bx=px(5)+Math.cos(a1-sg*.2)*r;by=py(4)+Math.sin(a1-sg*.2)*r;
          arrow(bx,by,ex,ey,'#2a9d8f',4);
          tag(String(Math.abs(S.arc.to-S.arc.from))+'°',px(5)+Math.cos((a0+a1)/2)*(r+24),py(4)+Math.sin((a0+a1)/2)*(r+24),'#1f7a6f');
        }
      }

      /* message line */
      if(S.mode==='none')msg='Set Across and Up, then press Slide it.';
      else if(S.mode==='slide'){
        msg='Slide: '+words(a?a.ax:S.tx,a?a.up:S.ty)+'.';
        if(!a&&S.moves&&S.tx>4)msg='T moved '+S.tx+' across. The gap, '+(S.tx-4)+', is only space.';
        else if(!a&&S.moves)msg='Every corner moved '+words(S.tx,S.ty)+'.';
      }else{
        st=qmod();
        if(S.n===0)msg='Back where it started.';
        else if(st===0)msg='Back where it started: four quarter turns make 360°.';
        else if(S.n>0)msg='Turned '+(st*90)+'° clockwise about the pin.';
        else msg=((((-S.n)%4))*90)+'° anticlockwise = '+(st*90)+'° clockwise.';
      }
      txt(msg,260,330,18,'#17395c','center','800');
    });
    api.cleanup=function(){S.anim=null;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='six')return 'You said 6 right and 2 up. Yes! Let us see why that is the right way to say it.';
      if(E.pred==='two')return 'You said 2 right, the gap. Interesting! Let us check. The gap is only empty space, not how far the Comet travelled.';
      return 'You said 2 right and 6 up. Interesting! Let us check. The Comet went 6 across and 2 up, so the numbers swapped places.';
    }},
    {who:'dot',face:'think',say:'Follow ONE corner, the tail tip T. It starts at across 1 and ends at across 7: that is 6 squares right. It starts at up 4 and ends at up 6: that is 2 squares up.'},
    {who:'juno',face:'smug',say:'And the gap of 2 between the old H, at across 5, and the new T, at across 7? Only empty space. It is not how far anything moved.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! The star moved 6 and 2 as well! And H! All three corners moved exactly the same!'},
    {who:'dot',face:'happy',say:'That is a {{translation}}: a slide. Every corner moves the same squares across and the same squares up or down. We say across first, then up.'},
    {who:'dot',face:'think',say:'The kids’-tent Comet was not slid. It was spun about the brass pin at H. That is a {{rotation}}. The pin is its centre, and it stays still.'},
    {who:'juno',face:'think',say:'To describe a rotation, give three things: the centre, how far, and which way. A quarter turn is 90°, a half turn is 180°.'},
    {who:'dot',face:'happy',say:'The way is {{clockwise}}, the way a clock’s hands go, or anticlockwise, the other way. Four quarter turns bring the Comet back where it started.'},
    {who:'nibs',face:'smug',say:'I did not do either one. I was near some fish. Squawk.'}
  ],
  why:[
    {q:'But WHY do we follow one corner and not the gap between the Comets?',a:'The gap is empty space. The corner T really travelled from across 1 to across 7, which is 6 squares. If we measured the gap, we would say 2 and the Comet would land in the wrong place.'},
    {q:'But WHY does every corner move the same in a slide?',a:'Nothing turns. The whole Comet slides together, like a sheet of paper pushed across a table, so each corner goes 6 across and 2 up.'},
    {q:'But WHY must we say where the centre of a turn is?',a:'A door turns about its hinges. Turn it about the handle instead and it ends up somewhere else. A turn about a different centre lands the shape in a different place.'},
    {q:'But WHY is a half turn not the same as a flip?',a:'After a half turn the Comet’s tail points right and the star is BELOW. After a flip in a mirror the star is still above. A turn never turns the paper over; a flip does.'}
  ],
  worked:{q:'A flag on squared paper slides 3 squares right and 4 squares down. Its top corner starts at across 2, up 6. Where does it end?',
    steps:['Start: across 2, up 6.','3 right: 2 + 3 = 5 across.','4 down: 6 − 4 = 2 up.','The corner ends at across 5, up 2.'],
    a:'Across 5, up 2'},
  fade:[
    {q:'A boat shape slides 4 right and 1 up. Its tip starts at across 3, up 2. Where does it end?',
      steps:['Start: across 3, up 2.','4 right: 3 + 4 = 7 across.','1 up: 2 + 1 = 3 up.','Across 7, up 3.'],blank:1,
      ask:{type:'num',q:'How far across is the tip now?',a:7,unit:'squares',min:0,max:12,step:1,wrong:{'4':'mov-acrossup'},hint:'Start at 3 and count 4 squares to the right.',
        why:'3 + 4 = 7. The 4 is how far it slid, not where it ends.'}},
    {q:'The left tip of a kite shape is at across 1. After a slide, its left tip is at across 6 and its right tip at across 9. The old right tip was at across 4. How far did it slide?',
      steps:['Follow one corner: the left tip.','It went from across 1 to across 6.','6 − 1 = 5 squares right. (The gap from 4 to 6 is only space.)'],
      ask:{c:'mov-slide',q:'How far did the kite shape slide?',opts:['5 squares right',{t:'2 squares right, the gap',m:'mov-gap'},{t:'5 squares up',m:'mov-acrossup'}],a:0,hint:'Follow one corner from start to finish.',
        why:'The left tip went from 1 to 6: 5 squares right. The gap is only space.'}}
  ],
  turn:[
    {type:'teach',c:'mov-slide',uses:['translation'],q:'There is a gap of 2 squares between the two Comets. Nibs says: "So it slid 2 squares! Squawk." What do you tell him?',
      opts:['Follow T: 1 to 7 is 6 squares',{t:'Yes: the gap between them is the slide',m:'mov-gap'},{t:'It slid 6 up and 2 right',m:'mov-acrossup'}],a:0,
      why:'Follow one corner. T went from across 1 to across 7: 6 squares right, then 2 up. The gap is only empty space, and across comes first.'},
    {type:'num',c:'mov-slide',uses:['translation'],q:'A flag covers across 1 to 3. After a slide, it covers across 6 to 8. How many squares right did it slide?',a:5,unit:'squares',min:0,max:10,step:1,wrong:{'3':'mov-gap'},hint:'Follow the left edge: from 1 to 6.',
      why:'The left edge went from 1 to 6: 5 squares right. The gap, from 3 to 6, is only 3 squares of space.'},
    {c:'mov-slide',uses:['translation'],q:'The Comet slides 6 right and 2 up. Which way does its tail point now?',
      opts:['Left, as before',{t:'Right: a slide flips it',m:'mov-turnslide'},'Up'],a:0,
      why:'A slide never turns or flips the shape. Every corner moves the same, so the tail still points left.'},
    {c:'mov-turn',uses:['clockwise'],q:'The Comet’s tail points left. Give it a quarter turn clockwise about H. Where does the tail point?',
      opts:['Up',{t:'Down',m:'mov-clock'},'Right'],a:0,
      why:'Clockwise goes like a clock hand: from pointing at 9 to pointing at 12. So the tail points up.'},
    {c:'mov-turn',uses:['rotation'],q:'Is a half turn the same as flipping in a mirror?',
      opts:['No: a turn never flips it over',{t:'Yes: a half turn gives the same picture as a flip',m:'mov-flipturn'},'Only for small shapes'],a:0,
      why:'After a half turn the Comet’s tail points right and the star is below. After a flip the star is still above. A turn never turns the paper over.'},
    {c:'mov-turn',transfer:true,uses:['rotation'],q:'A door swings a quarter turn to open. Which part of the door does not move?',
      opts:['The hinges',{t:'The handle',m:'mov-centre'},'The middle of the door'],a:0,
      why:'A door turns about its hinges: they are the centre of the turn. The handle and the middle both swing round.'},
    {c:'mov-slide',hard:true,uses:['translation'],q:'A slide can be written as a column vector: a pair of numbers with across on top and up underneath. One has −3 on top and 1 underneath. Which slide is it?',
      opts:['3 left, 1 up',{t:'1 left and 3 up',m:'mov-acrossup'},'3 right and 1 up'],a:0,
      why:'Top: −3, so 3 squares left. Bottom: 1, so 1 square up.'}
  ],
  more:[
    {type:'num',c:'mov-slide',q:'A shape slides. One corner goes from across 3, up 8 to across 12, up 5. How many squares right did the shape slide?',a:9,unit:'squares',min:0,max:20,step:1,wrong:{'3':'mov-acrossup'},hint:'Look only at the across numbers.',
      why:'Across went from 3 to 12: 9 squares right. The up numbers tell you it also went 3 down.'},
    {c:'mov-slide',q:'One corner of a tile slides from across 2, up 1 to across 5, up 6. Which slide is it?',
      opts:[{t:'5 right and 3 up',m:'mov-acrossup'},'3 right and 5 up',{t:'5 right and 6 up'}],a:1,
      why:'Across 2 to 5 is 3 right. Up 1 to 6 is 5 up. Say across first.'},
    {c:'mov-turn',q:'An arrow points to the right. Give it a quarter turn anticlockwise. Where does it point now?',
      opts:[{t:'Straight down',m:'mov-clock'},{t:'To the left'},'Straight up'],a:2,
      why:'Anticlockwise goes the other way from clock hands: from pointing at 3 up to pointing at 12.'},
    {type:'num',c:'mov-turn',q:'A shape makes a half turn and then a quarter turn, both clockwise about the same pin. How many degrees has it turned in all?',a:270,unit:'degrees',min:0,max:720,step:30,hint:'A half turn is 180°. A quarter turn is 90°.',
      why:'180 + 90 = 270 degrees.'}
  ],
  recall:[
    {type:'num',c:'ref-line',q:'An upright mirror line. A corner is 3 squares to its left. How many squares right of the line is its reflection?',a:3,unit:'squares',min:0,max:8,step:1,wrong:{'1':'ref-distance','6':'ref-double'},hint:'Same distance, other side.',
      why:'Count 3 squares to the line, then the same 3 squares past it: 3 squares to the right of the line.'},
    {c:'ref-mirror',q:'In a mirror, a left glove looks like...',
      opts:['A right glove',{t:'A left glove',m:'ref-slide'},{t:'A bigger glove',m:'ref-size'}],a:0,
      why:'A mirror flips left and right but keeps the size. So a left glove looks like a right glove.'},
    {c:'ang-turn',q:'A weathervane points north. It makes a half turn. How many degrees has it turned?',
      opts:['180°: now it points south',{t:'90°: now it points east or west',m:'ang-halfquarter'},'360°: back to north again'],a:0,
      why:'A full turn is 360° and a half turn is half of that: 180°. From north, a half turn faces south. A quarter turn is 90°.'}
  ],
  gadget:{id:'tracing-spinner',name:'Tracing Spinner',line:'Tracing paper on a brass pin. Pip spun it forty times, just to be sure.'},
  next:{beats:[
    {who:'narrator',say:'The tracing paper settles. The flagpole Comet is a slide: 6 squares right and 2 squares up. The kids’-tent Comet is a quarter turn clockwise.'},
    {who:'juno',face:'smug',say:'Flipped, slid, turned. The same size every time. Somebody is copying from Ottoline’s own pattern.'},
    {who:'dot',face:'think',say:'Then let us visit the place where the pattern lives: Ottoline’s kite shed.'},
    {who:'narrator',scene:'kiteshed',say:'Inside the kite shed, Ottoline stands at her workbench. In her hand are three small paper corners.'}
  ],teaser:'Three paper corners'}
});
})();
