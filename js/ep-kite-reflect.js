/* Maths Lab, World 7, chapter 1 (room 7.1): Mirror Kites. Reflection in an upright or flat mirror line.
   Toy numbers: the Comet T (1,6), H (5,6), S (5,8) on squared paper 14 across, 9 up. Upright mirror line at across 5, 6, 7 (gap 0, 1, 2);
   gap 2: T is 6 squares left of the line, image at across 13; H and S are 2 left, images at across 9. Gap 1: T 11, H and S 7. Gap 0: H and S stay, T 9.
   Flat mirror line at up 6, 5, 4: gap 1: T and H images at up 4, S image at up 2. Gap 2: T, H at up 2, S at up 0. Gap 0: T and H stay, S at up 4.
   The bakery kite (T 13, H 9, S 9) fits only the upright mirror at gap 2. */
(function(){
PL.word({id:'reflection',w:'reflection',say:'ree-FLEK-shun',room:'7.1',
  mean:'A mirror copy of a shape, drawn on paper. It has the same shape and size, but it faces the other way. Every corner lands as far past the mirror line as it was in front of it.',
  ex:'The Comet flipped in an upright mirror line had its tail on the right. That was a reflection of the Comet.',
  root:'From a Latin word meaning "to bend back".',
  formal:'A reflection is a transformation that flips a shape in a mirror line. Each point and its image are the same distance from the line, on opposite sides.'});
PL.word({id:'mirror-line',w:'mirror line',say:'MIR-er line',room:'7.1',
  mean:'The straight line where the mirror stands. It can be upright, or it can lie flat. A corner that sits on the mirror line stays exactly where it is.',
  ex:'The mirror line stood 2 squares to the right of H, so every corner landed the same distance on the other side of it.',
  root:'"Mirror" comes from a Latin word meaning "to look at with wonder".',
  formal:'The mirror line is the line of reflection: the fixed line in which a shape is reflected.'});

NEXT.concept({id:'ref-mirror',name:'A reflection is a mirror image',world:'kites',room:'7.1',
  sum:'A reflection is a mirror copy. It has the same shape and size, but it faces the other way. An upright mirror swaps left and right. A flat mirror swaps up and down.',
  dinner:'Hold a spoon in front of a mirror. Is the image the same size? Which hand holds it in the mirror?',
  home:'Write your name on paper and hold it up to a mirror. Then try an upright mirror and a flat mirror and see which way the writing flips. (Real kites: ask a grown-up first, as some places have laws about them. Keep far from power lines, roads and roofs.)'});
NEXT.concept({id:'ref-line',name:'Count to the mirror line, then the same again',world:'kites',room:'7.1',
  sum:'On squared paper, count the squares from a corner straight across to the mirror line. Then count the same number past it. A corner on the line stays put.',
  dinner:'A candle stands 3 steps in front of a big mirror. How many steps behind the mirror does its flame seem to be?',
  home:'Draw a line on squared paper and a small shape beside it. Reflect each corner by counting to the line and the same again past it.'});

NEXT.misc({id:'ref-slide',c:'ref-mirror',
  kid:'A mirror copy is not the same picture slid across. It is flipped: left and right swap, so a tail on the left lands on the right.',
  parent:'Children treat a reflection as a translation and keep the shape facing the same way.',
  talk:'Ask: look at your left hand in a mirror. Does the hand in the mirror look like a left hand or a right hand?'});
NEXT.misc({id:'ref-distance',c:'ref-line',
  kid:'The copy does not sit right next to the mirror. Each corner lands as far past the mirror line as it was in front of it.',
  parent:'Children place the image touching the mirror line instead of the same distance away on the other side.',
  talk:'Ask: if you stand 2 steps from a big mirror, how many steps behind the mirror does your mirror-self look?'});
NEXT.misc({id:'ref-double',c:'ref-line',
  kid:'Count to the line once, then the same number again past it. The whole trip is double, but the distance past the line is the same, not doubled.',
  parent:'Children count the whole journey from the corner to the image as the distance past the line, so they double it.',
  talk:'Ask: a point is 4 squares from the line. How far is its image from the line? And how far apart are the two of them?'});
NEXT.misc({id:'ref-online',c:'ref-line',
  kid:'A corner that sits ON the mirror line is 0 squares in front and 0 squares behind, so it does not move.',
  parent:'Children move a point that lies on the mirror line instead of leaving it where it is.',
  talk:'Ask: if you touch the glass of a mirror, where does your fingertip seem to be in the mirror?'});
NEXT.misc({id:'ref-wrongway',c:'ref-mirror',
  kid:'An upright mirror swaps left and right, and heights stay the same. A flat mirror swaps up and down. Check which way the mirror line runs.',
  parent:'Children flip in the wrong direction: up and down for an upright mirror, or left and right for a flat one.',
  talk:'Ask: when you stand in front of a tall mirror, does your reflection stand on its head, or face you the other way round?'});
NEXT.misc({id:'ref-size',c:'ref-mirror',
  kid:'A reflection is exactly the same size as the shape. It faces the other way, but it is not bigger or smaller.',
  parent:'Children think a reflection changes the size of the shape.',
  talk:'Ask: reflect a 2-square line on squared paper in a mirror line. Count the squares of the copy. Is it longer, shorter or the same?'});

NEXT.episode({
  id:'kite-reflect',title:'Mirror Kites',world:'kites',room:'7.1',age:'8+',scene:'kitefield',guest:'ottoline',
  serial:'The Case of the Kite Festival',
  opener:'Somebody keeps copying a prize kite: flipped, slid and turned. Who?',
  concepts:['ref-mirror','ref-line'],words:['reflection','mirror-line'],
  hook:[
    {who:'narrator',scene:'workshop',say:'Late summer, long after the snow has gone. A warm breeze rattles the round window. On the gadget wall hangs the kite from the bakery window, its tag still on: <b>Ottoline, Kite Festival</b>.'},
    {who:'pip',face:'happy',say:'Nobody in town has met Ottoline. But the Kite Festival is today, up on Kestrel Hill! She must be there. Let us give the kite back. ...six kites already, through the window.'},
    {who:'narrator',scene:'kitefield',say:'On Kestrel Hill, kites fill the sky: a fish kite, a box kite and a long dragon. A woman with silver hair hurries over with a roll of squared paper. This is Ottoline, the kite-maker. "Hello, Gerald!" she calls to the box kite.'},
    {who:'ottoline',face:'wow',holds:{ottoline:'string-reel'},say:'My kite! Oh. No, wait. My prize Comet flies with its tail streaming out to the LEFT. This one streams to the RIGHT. Somebody is copying my Comet. Backwards!'},
    {who:'juno',face:'smug',say:'Riddle me this: what turns your left hand into a right hand without touching it?'},
    {who:'nibs',face:'smug',say:'A glove! Squawk.'},
    {who:'juno',face:'think',say:'A mirror. Nibs, a glove does not count.'},
    {who:'nibs',face:'happy',say:'Back soon. Fish. Squawk.'},
    {who:'dot',face:'think',say:'If this is a mirror copy, every corner must land in an exact place. Ottoline, may we borrow your Comet pattern on squared paper? How can we check, square by square?'}
  ],
  predict:{q:'The mirror stands 2 squares to the right of the Comet. Where will the tail tip T land?',c:'ref-line',truth:'far',opts:[
    {k:'far',label:'6 squares past the mirror',icon:ART.prop('comet-pattern')},
    {k:'near',label:'Right up against the mirror',icon:ART.prop('kite-mirror'),m:'ref-distance'},
    {k:'slide',label:'Slid across, tail still pointing left',icon:'<svg viewBox="0 0 100 100"><path d="M18 50 H78 M60 32 L80 50 L60 68" fill="none" stroke="#17395c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'ref-slide'}]},
  toyTip:'Press Flip it to fold the Comet over the mirror. Then try the counting lines, the flat mirror and the bakery kite.',
  toy:function(api){
    var S=api.state;
    var GX=50,GY=20,SQ=30;
    var CT=[1,6],CH=[5,6],CS=[5,8];
    var TAIL=[[1,6],[.75,6.3],[.5,5.8],[.25,6.2],[0,6]];
    var BAK={T:[13,6],H:[9,6],S:[9,8],tail:[[13,6],[13.25,6.3],[13.5,5.8],[13.75,6.2],[14,6]]};
    var COL={T:'#d6336c',H:'#2f6fb0',S:'#a77a00'};
    S.t=0;S.gap=2;S.flat=false;S.count=false;S.bak=false;S.p=-1;S.done=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function X(a){return GX+a*SQ;}
    function Y(u){return GY+(9-u)*SQ;}
    function lineAt(){return S.flat?6-S.gap:5+S.gap;}
    function refl(a,u,p){
      var L=lineAt(),c=Math.cos(Math.PI*p);
      return S.flat?[a,L+(u-L)*c]:[L+(a-L)*c,u];
    }
    function image(pt){var r=refl(pt[0],pt[1],1);return [Math.round(r[0]),Math.round(r[1])];}
    function clearImage(){S.p=-1;S.done=false;}
    function match(){
      return S.done&&!S.flat&&S.gap===2;
    }
    function judge(){
      if(S.bak&&match())api.say('A perfect match!','juno');
    }
    api.stepper('Gap to mirror',0,2,2,function(v){S.gap=v;clearImage();});
    api.toggle('Lie the mirror flat',function(on){S.flat=on;clearImage();});
    api.button('Flip it ▶',function(){
      if(S.p>=0&&S.p<1){snd('thud');return;}
      S.p=0;S.done=false;snd('swish');
    },'go big');
    api.toggle('Show the counting lines',function(on){S.count=on;});
    api.toggle('The bakery kite',function(on){S.bak=on;if(on)judge();});
    api.button('Start again',function(){clearImage();});

    api.onTick(function(dt){
      S.t+=dt;
      if(S.p>=0&&S.p<1){
        S.p+=dt/2;
        if(S.p>=1){
          S.p=1;S.done=true;snd('ding');
          api.ran({flat:S.flat,gap:S.gap,T:image(CT),H:image(CH),S:image(CS)});
          if(S.bak&&match())api.say('A perfect match!','juno');
          else api.say('Same size, same distance, facing the other way!','juno');
        }
      }
    });

    function star(cx,cy,r){
      var i,a,rr;
      ctx.beginPath();
      for(i=0;i<10;i++){
        a=-Math.PI/2+i*Math.PI/5;rr=i%2===0?r:r*.45;
        if(i===0)ctx.moveTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a));else ctx.lineTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a));
      }
      ctx.closePath();ctx.fillStyle='#ffd23f';ctx.fill();ctx.strokeStyle='#a77a00';ctx.lineWidth=1.5;ctx.stroke();
    }
    function pts(f){
      return {T:f(CT[0],CT[1]),H:f(CH[0],CH[1]),S:f(CS[0],CS[1]),tail:TAIL.map(function(q){return f(q[0],q[1]);})};
    }
    function drawShape(P,fill,stroke,dash){
      var i;
      ctx.beginPath();ctx.moveTo(P.T[0],P.T[1]);ctx.lineTo(P.H[0],P.H[1]);ctx.lineTo(P.S[0],P.S[1]);ctx.closePath();
      if(fill){ctx.fillStyle=fill;ctx.fill();}
      ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.setLineDash(dash||[]);ctx.lineJoin='round';ctx.stroke();
      ctx.beginPath();ctx.moveTo(P.tail[0][0],P.tail[0][1]);
      for(i=1;i<P.tail.length;i++)ctx.lineTo(P.tail[i][0],P.tail[i][1]);
      ctx.lineWidth=3;ctx.lineCap='round';ctx.stroke();ctx.setLineDash([]);
    }
    function pill(x,y,s,col){
      var w=s.length>1?30:24;
      rr2(x-w/2,y-12,w,24,8);ctx.fillStyle='rgba(255,255,255,.95)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();
      txt(s,x,y+6,17,col,'center','800');
    }
    function labelsFor(P,col,corner){
      /* corner labels T, H, S */
      txt('T',P.T[0],P.T[1]+(P.S[1]>P.H[1]?30:-14),18,col,'center','800');
      txt('H',P.H[0]+(P.T[0]<=P.H[0]?14:-14),P.H[1]+26,18,col,'center','800');
      if(S.flat)txt('S',P.S[0]+16,P.S[1]+7,18,col,'center','800');
      else txt('S',P.S[0],P.S[1]-12,18,col,'center','800');
    }
    function counts(){
      var L=lineAt(),keys=['T','H','S'],pts0={T:CT,H:CH,S:CS},k,i,pt,im,n,a,b,c1,c2,m1,m2,x,y;
      for(i=0;i<3;i++){
        k=keys[i];pt=pts0[k];im=image(pt);
        n=S.flat?Math.abs(pt[1]-L):Math.abs(L-pt[0]);
        c1=COL[k];
        var off=0;
        if(S.flat&&k==='S')off=0;
        var ax=X(pt[0]),ay=Y(pt[1]);
        var lx,ly;
        if(S.flat){lx=X(pt[0]);ly=Y(L);}else{lx=X(L);ly=Y(pt[1]);}
        line2(ax,ay,lx,ly,c1,2,[6,5]);
        if(S.done){var ix=X(im[0]),iy=Y(im[1]);line2(lx,ly,ix,iy,c1,2,[6,5]);}
        /* count pills */
        var ml,mr;
        if(n===0){
          if(S.flat)pill(ax+(k==='H'?-18:18),ay,'0',c1);
          else pill(ax+16,ay-(k==='H'?18:0)-(k==='S'?0:0),'0',c1);
          continue;
        }
        if(S.flat){
          x=ax+(k==='H'?-18:(k==='S'?40:18));
          pill(x,(ay+ly)/2,String(n),c1);
          if(S.done)pill(x,(ly+Y(im[1]))/2,String(n),c1);
        }else{
          y=ay+(k==='H'?-18:(k==='T'?22:0));
          pill((ax+lx)/2,y,String(n),c1);
          if(S.done)pill((lx+X(im[0]))/2,y,String(n),c1);
        }
      }
    }
    function mirror(){
      var L=lineAt(),x,y;
      if(S.flat){
        y=Y(L);
        line2(X(0),y,X(14),y,'#8fa5bb',4,[10,6]);
        rr2(X(12)-4,y-5,64,10,5);ctx.fillStyle='#dfe9f3';ctx.fill();ctx.strokeStyle='#6d84a0';ctx.lineWidth=2;ctx.stroke();
        txt('mirror',X(13)+4,y-12,17,'#51698a','center','700');
      }else{
        x=X(L);
        line2(x,Y(9),x,Y(0),'#8fa5bb',4,[10,6]);
        ctx.fillStyle='#8a6340';ctx.fillRect(x-17,Y(0)-8,34,8);
        rr2(x-5,Y(0)-62,10,56,4);ctx.fillStyle='#dfe9f3';ctx.fill();ctx.strokeStyle='#6d84a0';ctx.lineWidth=2;ctx.stroke();
      }
    }
    api.onDraw(function(){
      var i,P,Pi;
      ctx.fillStyle='#e6f3fb';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#fffbef';ctx.fillRect(GX,GY,14*SQ,9*SQ);
      for(i=0;i<=14;i++)line2(X(i),Y(9),X(i),Y(0),'#cddae6',1);
      for(i=0;i<=9;i++)line2(X(0),Y(i),X(14),Y(i),'#cddae6',1);
      ctx.strokeStyle='#8fa5bb';ctx.lineWidth=2;ctx.setLineDash([]);ctx.strokeRect(GX,GY,14*SQ,9*SQ);
      for(i=0;i<=14;i++)txt(String(i),X(i),310,17,'#51698a','center','700');
      for(i=0;i<=9;i++)txt(String(i),GX-8,Y(i)+6,17,'#51698a','right','700');

      mirror();
      if(S.bak){
        ctx.save();ctx.globalAlpha=.9;
        var B={T:[X(13),Y(6)],H:[X(9),Y(6)],S:[X(9),Y(8)],tail:BAK.tail.map(function(q){return [X(q[0]),Y(q[1])];})};
        drawShape(B,null,'#d6336c',[8,6]);
        ctx.restore();
        txt('Bakery kite',X(11),GY+16,17,'#d6336c','center','800');
      }
      P=pts(function(a,u){return [X(a),Y(u)];});
      drawShape(P,'#f4923a','#b3541a');
      star(P.S[0],P.S[1],10);
      labelsFor(P,'#17395c');
      if(S.p>=0){
        Pi=pts(function(a,u){var r=refl(a,u,S.p);return [X(r[0]),Y(r[1])];});
        ctx.save();ctx.globalAlpha=.92;
        drawShape(Pi,'#6fb7ee','#2f6fb0');
        ctx.restore();
        star(Pi.S[0],Pi.S[1],10);
        if(S.done)labelsFor(Pi,'#7d9ab8');
      }
      if(S.count)counts();
      txt('Gap to mirror: '+S.gap,GX,334,17,'#17395c','left','800');
      txt(S.flat?'Flat mirror':'Upright mirror',GX+14*SQ,334,17,'#17395c','right','800');
    });
    api.cleanup=function(){S.p=-1;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='far')return 'You said 6 squares past the mirror. Yes! Let us look at how the toy counted it.';
      if(E.pred==='near')return 'You said right up against the mirror. Interesting! Let us check. The toy put T far from the mirror, not next to it.';
      return 'You said slid across with the tail still pointing left. Interesting! Let us check. In the toy the tail turned to point right: the Comet flipped.';
    }},
    {who:'narrator',say:'With the mirror 2 squares from H and S, tail tip T was 6 squares left of the line. It landed 6 squares right of the line: across 13. H and S were 2 squares from the line, so they landed 2 squares past it: across 9.'},
    {who:'juno',face:'smug',say:'Switch on the bakery kite. T at across 13, H and S at across 9. A perfect match: the same size, with the tail streaming to the right.'},
    {who:'ottoline',face:'think',say:'Oh, how lovely. Precisely 6 squares to the line, and 6 more past it. My Comet, facing the other way.'},
    {who:'dot',face:'happy',say:'A flipped copy like this is a {{reflection}}. It has the same shape and the same size, but it faces the other way.'},
    {who:'dot',face:'happy',say:'The line where the mirror stands is the {{mirror-line}}. Each corner lands as far past it as it was in front, counted straight across. A corner ON the line stays put.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! What if the mirror lies flat instead of standing up?'},
    {who:'dot',face:'think',say:'Then the Comet flips up and down. The star goes below the line, and the tail still points left. An upright mirror swaps left and right. A flat mirror swaps up and down.'}
  ],
  why:[
    {q:'But WHY does T land 6 squares away, and not right next to the mirror?',a:'Stand 2 steps in front of a big mirror: your mirror-self looks 2 steps behind it. Every corner lands the same distance on the other side. T was 6 squares in front of the line, so it lands 6 squares behind it.'},
    {q:'But WHY do H and S stay put when the gap is 0?',a:'They are ON the mirror line. They are 0 squares in front of it, so they land 0 squares behind it. A corner that touches the mirror line does not move.'},
    {q:'But WHY is a flip not a slide?',a:'A slide keeps the tail pointing left. A mirror turns your right hand into a left hand, so the tail swaps sides and points right. The shape faces the other way.'},
    {q:'But WHY do we count straight across, and not on a slant?',a:'The mirror sends every corner straight across the line, at a right angle to it. A slanting count would land the corner too high or too low, and the copy would not match.'}
  ],
  worked:{q:'Corner A is 3 squares to the left of an upright mirror line. Where does its reflection land?',
    steps:['Count from A straight across to the line: 3 squares.','Keep going the same way: 3 more squares past the line.','The reflection is 3 squares to the right of the line, at the same height.'],
    a:'3 squares right of the line'},
  fade:[
    {q:'Corner B is 5 squares to the left of an upright mirror line. Where does its reflection land?',
      steps:['B to the line: 5 squares.','Count 5 more past the line.','The reflection is 5 squares to the right, at the same height.'],blank:1,
      ask:{type:'num',q:'How many squares to the right of the line is the reflection?',a:5,unit:'squares',min:0,max:12,step:1,wrong:{'1':'ref-distance','10':'ref-double'},hint:'Count to the line, then the same number past it.',
        why:'B is 5 squares from the line, so its reflection is 5 squares past it. 10 would count the whole trip.'}},
    {q:'A flat mirror line lies under a flag. The top of the flag is 4 squares above the line. Where is the top of its reflection?',
      steps:['Top of the flag to the line: 4 squares, straight down.','4 more squares below the line.','The top of the reflection is 4 squares below the line.'],
      ask:{q:'Where is the top of the reflected flag?',opts:['4 squares below the line',{t:'Just under the line',m:'ref-distance'},{t:'4 squares to the right of the line',m:'ref-wrongway'}],a:0,hint:'A flat mirror swaps up and down.',
        why:'The top is 4 squares above the line, so its reflection is 4 squares below it.'}}
  ],
  turn:[
    {type:'teach',c:'ref-mirror',q:'Nibs says: "In an upright mirror, a copy is the same picture slid across. Tail left stays tail left! Squawk." What do you tell him?',
      opts:['No: the tail now points right',{t:'Yes, it just slides across',m:'ref-slide'},{t:'It flips upside down: star at the bottom',m:'ref-wrongway'}],a:0,
      why:'An upright mirror swaps left and right, so the tail on the left lands on the right. The star stays at the top, because heights do not change.'},
    {type:'num',c:'ref-line',q:'Corner P is 4 squares to the left of an upright mirror line. How many squares to the right of the line is its reflection?',a:4,unit:'squares',min:0,max:10,step:1,wrong:{'1':'ref-distance','8':'ref-double'},hint:'Count to the line, then the same past it.',
      why:'P is 4 squares from the line, so its reflection is 4 squares past it. 8 is the whole trip.'},
    {c:'ref-line',q:'The mirror line runs right through corner H. Where is the reflection of H?',
      opts:['On H: it stays put',{t:'1 square past the line',m:'ref-online'},{t:'Twice as far as before'}],a:0,
      why:'H is 0 squares from the line, so its reflection is 0 squares past it. A corner on the line does not move.'},
    {c:'ref-mirror',q:'A flat mirror line lies along the ground under a flagpole. Where is the reflected flag?',
      opts:['Below the line, upside down',{t:'Beside it, flipped left to right',m:'ref-wrongway'},{t:'Below the line, and smaller',m:'ref-size'}],a:0,
      why:'A flat mirror swaps up and down, so the flag lands below the line, upside down. It stays the same size.'},
    {type:'fill',c:'ref-line',q:'In a reflection, each corner lands the ___ distance from the mirror line, on the other side.',bank:['same',{t:'double',m:'ref-double'},{t:'shortest',m:'ref-distance'}],a:'same',
      why:'Each corner lands as far past the line as it was in front of it: the same distance, not double.'},
    {c:'ref-mirror',transfer:true,q:'Some ambulances have their name printed backwards on the front. Why?',
      opts:['So it reads right in a car mirror',{t:'So it looks the same size from far off',m:'ref-size'},{t:'So it reads right when upside down',m:'ref-wrongway'}],a:0,
      why:'A mirror swaps left and right. Backwards words are swapped back by the mirror, so a driver ahead can read them.'},
    {c:'ref-mirror',hard:true,q:'A shape is reflected in an upright line. Then that reflection is reflected in the SAME line. Where is it now?',
      opts:['Back where it started',{t:'Twice as far from the line',m:'ref-double'},{t:'Slid across twice',m:'ref-slide'}],a:0,
      why:'The first flip sends it across. The second flip sends it straight back, the same distance.'}
  ],
  more:[
    {type:'num',c:'ref-mirror',q:'A paper boat is 7 squares tall. You reflect it in an upright mirror line. How tall is the reflection?',a:7,unit:'squares',min:0,max:20,step:1,wrong:{'14':'ref-size'},hint:'Does a mirror change the size?',
      why:'A reflection is the same size as the shape, so it is 7 squares tall.'},
    {c:'ref-mirror',q:'A fish faces to the right, towards an upright mirror line. Which way does the fish in the reflection face?',
      opts:[{t:'To the right',m:'ref-slide'},{t:'Upside down',m:'ref-wrongway'},'To the left'],a:2,
      why:'An upright mirror swaps left and right, so the reflected fish faces left.'},
    {type:'num',c:'ref-line',q:'Corner K is at across 3. An upright mirror line stands at across 8. At what across number does the reflection of K land?',a:13,min:0,max:30,step:1,wrong:{'9':'ref-distance','18':'ref-double'},hint:'How far is K from the line? Go that far past it.',
      why:'K is 8 − 3 = 5 squares from the line. 5 squares past it is 8 + 5 = 13.'},
    {c:'ref-line',q:'Corner R is 6 squares from a mirror line. How far apart are R and its reflection?',
      opts:['12 squares: 6 to the line and 6 past it',{t:'6 squares: the reflection is 6 away'},{t:'18 squares: 6 to the line and 12 past it',m:'ref-double'}],a:0,
      why:'The reflection is 6 squares past the line. From R that is 6 + 6 = 12 squares.'}
  ],
  recall:[
    {c:'sym-line',q:'How many lines of symmetry has a rectangle that is not a square?',
      opts:['2 lines',{t:'4 lines, with the corner folds',m:'sym-diagonal'},'1 line'],a:0,
      why:'A rectangle that is not a square folds into matching halves two ways: along the middle each way. The corner folds do not match.'},
    {type:'num',c:'sym-turn',q:'A square spins one full turn. How many times does it look exactly the same?',a:4,min:0,max:8,step:1,wrong:{'5':'sym-countstart'},hint:'The start and the finish are the same place.',
      why:'A square looks the same after every quarter turn: 4 times in a full turn. The start and the finish are one and the same.'},
    {c:'ang-turn',q:'How many degrees is a quarter turn?',
      opts:['90°',{t:'100°',m:'ang-hundred'},{t:'180°',m:'ang-halfquarter'}],a:0,
      why:'A full turn is 360° and a quarter of it is 90°. A half turn is 180°.'}
  ],
  gadget:{id:'kite-mirror',name:'Kite Mirror',line:'A little mirror on a stand. Nibs says the puffin inside is very handsome.'},
  next:{beats:[
    {who:'narrator',say:'The flipped Comet on the squared paper matches the bakery kite exactly. Every corner sits as far past the mirror line as it was in front.'},
    {who:'ottoline',face:'think',say:'So it IS my Comet, only flipped. But who brings a mirror to a kite festival?'},
    {who:'pip',face:'wow',say:'Look! Another Comet, flying from the tea-tent flagpole!'},
    {who:'juno',face:'think',say:'And a third on the kids’ tent. That one has its tail pointing straight UP. Operation Comet begins.'}
  ],teaser:'Two more Comets'}
});
})();
