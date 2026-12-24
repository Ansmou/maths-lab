/* Maths Lab, World 7, chapter 3 (room 7.3): Tear the Corners. Angles on a line, round a point, in a triangle and in a quadrilateral.
   Toy numbers: triangle 1 (the Comet triangle) 40 + 110 + 30 = 180; triangle 2 90 + 60 + 30; triangle 3 70 + 50 + 60; triangle 4 20 + 20 + 140;
   every triangle 180. Kite shape 80 + 110 + 60 + 110 = 360, cut top to bottom into two triangles 180 + 180 = 360. */
(function(){
PL.word({id:'degree',w:'degree',say:'dih-GREE',room:'7.3',
  mean:'A small step of turn, written with a little circle: °. There are 360 degrees in a full turn, 180° in a half turn and 90° in a quarter turn.',
  ex:'The three torn corners made 40° + 110° + 30° = 180°, a half turn.',
  root:'From a Latin word meaning "a step".',
  formal:'A degree is a unit for measuring angles. A full turn is 360 degrees. (Temperature has degrees too, but that is a different use.)'});
PL.word({id:'quadrilateral',w:'quadrilateral',say:'kwod-rih-LAT-er-ul',room:'7.3',
  mean:'A flat shape with four straight sides. Squares, rectangles and Ottoline’s kite shape are all quadrilaterals. Its four corners make 360°.',
  ex:'Ottoline’s kite shape is a quadrilateral: cut corner to corner it makes two triangles, so its corners make 180° + 180° = 360°.',
  root:'From Latin words for "four sides".',
  formal:'A quadrilateral is a polygon with four sides. The interior angles of a quadrilateral add up to 360 degrees.'});

NEXT.concept({id:'tri-line',name:'Angles on a line and round a point',world:'kites',room:'7.3',
  sum:'Angles side by side on a straight line make a half turn, 180°. Angles all the way round a point make a full turn, 360°. To find a missing one, count on to 180 or 360.',
  dinner:'Two angles sit on a straight line and one is 120°. How big is the other? How did you count?',
  home:'Tear three paper corners off a triangle and line them up on a ruler edge. Then try the four corners of a paper rectangle round a point.'});
NEXT.concept({id:'tri-sum',name:'Angles in a triangle and a quadrilateral',world:'kites',room:'7.3',
  sum:'The three angles of ANY triangle make 180°. A quadrilateral splits into two triangles, so its four angles make 180° + 180° = 360°.',
  dinner:'A triangle has corners of 60° and 80°. How big is the third? Is it the same for a tiny triangle and a huge one?',
  home:'Draw any triangle, tear off its three corners and fit them side by side on a straight edge. Try a thin one and a fat one.'});

NEXT.misc({id:'tri-360',c:'tri-sum',
  kid:'A triangle’s corners make 180°, a half turn, not 360°. Tear them off and they fill a straight line, not a whole circle.',
  parent:'Children carry over the 360 of a full turn and say a triangle’s angles add to 360.',
  talk:'Ask: if three torn corners lie along a straight edge, is that a half turn or a full turn?'});
NEXT.misc({id:'tri-bigger',c:'tri-sum',
  kid:'Angles measure turn, not size. A huge triangle and a tiny one both have corners that make 180°.',
  parent:'Children think a bigger triangle has bigger angles or a larger angle sum.',
  talk:'Ask: if you copy a triangle on a photocopier at double size, do its corners turn more?'});
NEXT.misc({id:'tri-quad180',c:'tri-sum',
  kid:'A four-sided shape cuts into TWO triangles, so its corners make 180° + 180° = 360°, not 180°.',
  parent:'Children apply the triangle total of 180 to a four-sided shape.',
  talk:'Ask: draw a line from one corner of a four-sided shape to the opposite corner. How many triangles do you get?'});
NEXT.misc({id:'tri-linepoint',c:'tri-line',
  kid:'A straight line is a half turn, 180°. Only angles all the way round a point make 360°.',
  parent:'Children mix up the total on a straight line (180) and the total round a point (360).',
  talk:'Ask: is a straight line a half turn or a full turn? How many degrees is that?'});
NEXT.misc({id:'tri-onlyright',c:'tri-sum',
  kid:'EVERY triangle’s corners make 180°, not only the ones with a square corner. Fat, thin, big or small.',
  parent:'Children think the 180 total holds only for right-angled triangles.',
  talk:'Ask: draw a thin triangle with no square corner. Tear off its corners. Do they still fit a straight line?'});
NEXT.misc({id:'tri-addon',c:'tri-line',
  kid:'To find a missing angle, ask what is LEFT to reach 180. Adding the known angle to 180 goes past the line.',
  parent:'Children add the known angle to 180 instead of finding what is left (130 gives 310).',
  talk:'Ask: two angles on a line, one is 130°. Count on from 130 to 180. What do you get?'});

NEXT.episode({
  id:'kite-angles',title:'Tear the Corners',world:'kites',room:'7.3',age:'8+',scene:'kiteshed',guest:'ottoline',
  concepts:['tri-line','tri-sum'],words:['degree','quadrilateral'],
  hook:[
    {who:'ottoline',face:'think',say:'I found these under my workbench. Three little torn paper corners. Precisely three. Are they from my Comet template?'},
    {who:'narrator',say:'On the bench lies the Comet template: a kite shape, cut from top to bottom into two paper triangles. One triangle has lost all three of its corners.'},
    {who:'pip',face:'wow',say:'But the corners are all different sizes! One is wide, one is thin. They cannot fit together! ...fifty-one kites hanging from the rafters.'},
    {who:'juno',face:'smug',say:'Riddle me this: what sits in a corner but travels all around the world? ...A stamp. Corners are good at hiding things, Pip.'},
    {who:'nibs',face:'smug',say:'Back soon. Fish. Squawk.'},
    {who:'dot',face:'think',holds:{dot:null},say:'Let us test it. Where is my pencil? ...Behind my ear. A corner is an amount of turn. Tear the three corners off any triangle and put them side by side. What do they make?'}
  ],
  predict:{q:'Tear the three corners off the Comet triangle and put them side by side. What do they make?',c:'tri-sum',truth:'line',opts:[
    {k:'line',label:'A straight line',icon:'<svg viewBox="0 0 100 100"><path d="M10 62 H90" stroke="#17395c" stroke-width="6" stroke-linecap="round"/><path d="M26 62 A24 24 0 0 1 74 62" fill="none" stroke="#e2574c" stroke-width="5"/></svg>'},
    {k:'circle',label:'A full circle',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="none" stroke="#e2574c" stroke-width="6"/><path d="M50 50 H20" stroke="#17395c" stroke-width="6" stroke-linecap="round"/></svg>',m:'tri-360'},
    {k:'depends',label:'It depends on the triangle',icon:ART.prop('torn-corners'),m:'tri-onlyright'}]},
  toyTip:'Pick a triangle with the Triangle stepper, then press Tear the corners. Try all four triangles. Then switch on the whole kite shape.',
  toy:function(api){
    var S=api.state;
    var COLS=['#e2574c','#f2c230','#3f87c9','#5fa84f'];
    var SHAPES={1:[40,110,30],2:[90,60,30],3:[70,50,60],4:[20,20,140]};
    var KITE=[80,110,60,110];
    var PI=Math.PI;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    S.tri=1;S.kite=false;S.deg=false;S.t=0;
    function reset(){S.phase=0;S.tt=0;S.sum=null;}
    reset();
    function angles(){return S.kite?KITE:SHAPES[S.tri];}
    function rad(d){return d*PI/180;}
    function points(){
      var a=angles(),P,i,mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9,w,h,k,cx,cy,bw,bh,out=[];
      if(S.kite){
        var q=Math.sin(rad(30))/Math.sin(rad(110));
        P=[[0,0],[q*Math.sin(rad(40)),q*Math.cos(rad(40))],[0,1],[-q*Math.sin(rad(40)),q*Math.cos(rad(40))]];
        bw=300;bh=124;cx=260;cy=78;
      }else{
        var A=rad(a[0]),B=rad(a[1]),C=rad(a[2]);
        var c=Math.sin(C),b=Math.sin(B);
        P=[[0,0],[c,0],[b*Math.cos(A),-b*Math.sin(A)]];
        bw=440;bh=116;cx=260;cy=82;
      }
      for(i=0;i<P.length;i++){
        mnx=Math.min(mnx,P[i][0]);mxx=Math.max(mxx,P[i][0]);mny=Math.min(mny,P[i][1]);mxy=Math.max(mxy,P[i][1]);
      }
      w=mxx-mnx;h=mxy-mny;k=Math.min(bw/w,bh/h);
      for(i=0;i<P.length;i++){
        out.push({x:cx+(P[i][0]-(mnx+mxx)/2)*k,y:cy+(P[i][1]-(mny+mxy)/2)*k});
      }
      return out;
    }
    function wedge(P,i){
      var n=P.length,v=P[i],nx=P[(i+1)%n],pv=P[(i+n-1)%n];
      var a1=Math.atan2(nx.y-v.y,nx.x-v.x),a2=Math.atan2(pv.y-v.y,pv.x-v.x);
      var d=a2-a1;
      while(d>PI)d-=2*PI;
      while(d<=-PI)d+=2*PI;
      if(d<0)return {x:v.x,y:v.y,s:a2,m:-d};
      return {x:v.x,y:v.y,s:a1,m:d};
    }
    function ease(p){return p*p*(3-2*p);}
    function lerp(a,b,t){return a+(b-a)*t;}
    function nTear(){return angles().length;}
    function endTime(){return .6*(nTear()-1)+1.0+.5;}
    api.stepper('Triangle',1,4,1,function(v){S.tri=v;reset();});
    api.button('Tear the corners ▶',function(){
      if(S.phase!==0){snd('thud');return;}
      S.phase=1;S.tt=0;snd('swish');
    },'go big');
    api.toggle('The whole kite shape',function(on){S.kite=on;reset();});
    api.toggle('Show the degrees',function(on){S.deg=on;});
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      S.t+=dt;
      if(S.phase===1){
        S.tt+=dt;
        if(S.tt>=endTime()){
          var a=angles(),tot=0,i;
          for(i=0;i<a.length;i++)tot+=a[i];
          S.phase=2;S.sum=a.join(' + ')+' = '+tot;
          snd('ding');
          if(S.kite){
            api.ran({shape:'kite',angles:KITE.slice(),total:tot});
            api.say('Four corners meet round a point: a full circle, 360°. Two triangles of 180° each!','juno');
          }else{
            api.ran({shape:'triangle',angles:a.slice(),total:tot});
            api.say('A straight line again: 180°!','juno');
          }
        }
      }
    });

    api.onDraw(function(){
      var a=angles(),n=a.length,P=points(),i,j;
      var full=S.kite,CX=260,CY=full?238:312,RW=full?84:100,R0=full?30:36;
      ctx.fillStyle='#f6efe0';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#e8dcc0';
      for(i=0;i<520;i+=34)ctx.fillRect(i,0,1,340);
      for(j=0;j<340;j+=34)ctx.fillRect(0,j,520,1);

      /* the fan (always faint, strong once tearing starts) */
      var fa=S.phase===0?.45:1;
      ctx.save();ctx.globalAlpha=fa;
      if(full){
        ctx.strokeStyle='#9a6a2e';ctx.lineWidth=2;
        ctx.beginPath();ctx.arc(CX,CY,RW+4,0,2*PI);ctx.stroke();
        for(i=0;i<36;i++){
          line2(CX+Math.cos(rad(i*10))*(RW+4),CY+Math.sin(rad(i*10))*(RW+4),CX+Math.cos(rad(i*10))*(RW+(i%9===0?14:9)),CY+Math.sin(rad(i*10))*(RW+(i%9===0?14:9)),'#9a6a2e',2);
        }
      }else{
        ctx.strokeStyle='#9a6a2e';ctx.lineWidth=2;
        ctx.beginPath();ctx.arc(CX,CY,RW+4,PI,2*PI);ctx.stroke();
        line2(CX-RW-18,CY,CX+RW+18,CY,'#9a6a2e',3);
        for(i=0;i<=18;i++){
          line2(CX-Math.cos(rad(i*10))*(RW+4),CY-Math.sin(rad(i*10))*(RW+4),CX-Math.cos(rad(i*10))*(RW+(i%3===0?14:9)),CY-Math.sin(rad(i*10))*(RW+(i%3===0?14:9)),'#9a6a2e',2);
        }
        txt('0°',CX-RW-4,CY+24,17,'#17395c','center','700');
        txt('180°',CX+RW+4,CY+24,17,'#17395c','center','700');
      }
      ctx.restore();
      if(S.phase===0){
        txt(full?'The corners will meet here':'The corners will line up here',CX,full?CY+6:CY-30,17,'#7a5a2e','center','700');
      }

      /* the paper shape */
      ctx.save();
      ctx.globalAlpha=S.phase===0?1:.3;
      ctx.beginPath();ctx.moveTo(P[0].x,P[0].y);
      for(i=1;i<n;i++)ctx.lineTo(P[i].x,P[i].y);
      ctx.closePath();ctx.fillStyle='#fff4cf';ctx.fill();
      ctx.strokeStyle='#9a6a2e';ctx.lineWidth=3;ctx.stroke();
      if(full){
        ctx.setLineDash([6,5]);
        line2(P[0].x,P[0].y,P[2].x,P[2].y,'#7a5a2e',2);
        ctx.setLineDash([]);
        txt('cut',P[0].x+24,(P[0].y+P[2].y)/2,17,'#7a5a2e','center','700');
      }
      ctx.restore();

      /* the corners */
      var cum=0,prog,e,W,x,y,s,r,tgt,bis;
      for(i=0;i<n;i++){
        W=wedge(P,i);
        prog=S.phase===0?0:(S.phase===2?1:Math.max(0,Math.min(1,(S.tt-i*.6)/1.0)));
        e=ease(prog);
        tgt=PI+rad(cum);
        tgt+=2*PI*Math.round((W.s-tgt)/(2*PI));
        x=lerp(W.x,CX,e);y=lerp(W.y,CY,e);s=lerp(W.s,tgt,e);r=lerp(R0,RW,e);
        ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,r,s,s+W.m);ctx.closePath();
        ctx.fillStyle=COLS[i];ctx.globalAlpha=.9;ctx.fill();ctx.globalAlpha=1;
        ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.stroke();
        if(S.deg||e>=1){
          bis=s+W.m/2;
          var lr=e>=1?r+26:r+16;
          txt(String(a[i])+'°',x+Math.cos(bis)*lr,y+Math.sin(bis)*lr+6,17,'#17395c','center','800');
        }
        cum+=a[i];
      }

      if(S.sum){
        panel(100,6,320,36,'rgba(23,57,92,.9)',null);
        txt(S.sum,260,32,20,'#ffffff','center','800');
      }
    });
    api.cleanup=function(){S.phase=0;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='line')return 'You said a straight line. Yes! Side by side, the three corners fit along a straight edge, as neat as a drawer.';
      if(E.pred==='circle')return 'You said a full circle. Interesting! Let us check. The three corners did not go round: they fit along a straight line.';
      return 'You said it depends on the triangle. Interesting! Let us check. We tried four very different triangles, and all four gave a straight line.';
    }},
    {who:'narrator',say:'Big or small, fat or thin, with a square corner or without: every triangle in the toy gives the same answer. The three corners fill a straight line, a half turn.'},
    {who:'dot',face:'think',say:'We measure a turn in {{degree|degrees}}, written °. A full turn is 360°, a half turn is 180° and a quarter turn is 90°. So the corners of every triangle make 180°.'},
    {who:'juno',face:'smug',say:'The Comet triangle gave 40° + 110° + 30° = 180°. The same sum as the thin one, 20° + 20° + 140°. When one corner grows, the other two together must shrink.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! Then angles on a straight line make 180° too! And angles all the way round a point must make a full turn: 360°!'},
    {who:'dot',face:'happy',say:'Exactly. Now Ottoline’s kite shape has four straight sides: a {{quadrilateral}}. Cut it from top to bottom and you get two triangles: 180° + 180° = 360°.'},
    {who:'narrator',say:'With the kite shape switched on, its four corners meet round a point. 80° + 110° + 60° + 110° = 360°, a full circle.'}
  ],
  why:[
    {q:'But WHY do the corners of every triangle make a straight line?',a:'Try the toy: fat, thin, big or small, the three corners fill a half turn exactly. If one corner gets bigger, the other two together must get smaller. In the thin triangle, one corner is 140°, so the other two share the last 40°: 20° each.'},
    {q:'But WHY does a bigger triangle not have more degrees?',a:'Degrees measure turn, not size. Longer sides do not change how much each corner turns. A huge triangle and a tiny one with the same corners both make 180°.'},
    {q:'But WHY does the kite shape make 360°?',a:'Cut it from top to bottom and you get two triangles. Each triangle has corners that make 180°, so the kite shape makes 180 + 180 = 360.'},
    {q:'But WHY do angles all the way round a point make 360°?',a:'Going all the way round is a full turn, and a full turn is 360°. The four kite corners meet round one point and fill the whole circle.'}
  ],
  worked:{q:'A triangle has corners of 50° and 60°. How big is the third corner?',
    steps:['All three corners make 180°.','The two we know: 50 + 60 = 110.','Count on from 110 to 180 in tens: 70.','The third corner is 70°.'],
    a:'70°'},
  fade:[
    {q:'A triangle has corners of 90° and 40°. How big is the third corner?',
      steps:['All three make 180°.','Known: 90 + 40 = 130.','Count on from 130 to 180: 50.','The third corner is 50°.'],blank:2,
      ask:{type:'num',q:'How big is the third corner?',a:50,unit:'°',min:30,max:70,step:10,hint:'Count on in tens from 130 to 180.',why:'90 + 40 = 130, and 130 to 180 is 50.'}},
    {q:'Two angles sit side by side on a straight line. One is 130°. How big is the other?',
      steps:['A straight line is 180°.','Count on from 130 to 180: 50.','The other angle is 50°.'],
      ask:{c:'tri-line',q:'How big is the other angle?',opts:['50°: 180 take away 130',{t:'230°: 360 take away 130',m:'tri-linepoint'},{t:'310°: add 180 on to 130',m:'tri-addon'}],a:0,hint:'A straight line is a half turn.',why:'A straight line is 180°. From 130 to 180 is 50.'}}
  ],
  turn:[
    {type:'teach',c:'tri-sum',q:'Nibs says: "This HUGE triangle still has 180° in its corners! Squawk." Pip says a bigger one must have more. Who is right?',
      opts:['Nibs: size does not change the 180°',{t:'Pip: a bigger one has more degrees',m:'tri-bigger'},{t:'Neither: every triangle makes 360°',m:'tri-360'}],a:0,
      why:'Nibs is right. Corners measure turn, not size. Tear the corners off a huge triangle or a tiny one and they still fit a straight line: 180°.'},
    {type:'num',c:'tri-line',q:'Three angles fit round a point. Two are 150° and 120°. How big is the third?',a:90,unit:'°',min:0,max:180,step:10,hint:'All the way round is 360°. Count on from 270.',
      why:'150 + 120 = 270. From 270 to 360 is 90.'},
    {c:'tri-sum',q:'A kite shape has corners of 70°, 120°, 50° and 120°. What do they add up to?',
      opts:['360°, two lots of 180°',{t:'180°, like a triangle',m:'tri-quad180'},{t:'It depends on its size'}],a:0,
      why:'The kite shape cuts into two triangles: 180 + 180 = 360. Check: 70 + 120 + 50 + 120 = 360.'},
    {c:'tri-sum',q:'Which triangles have corners that add up to 180°?',
      opts:['Every triangle',{t:'Only right-angled ones',m:'tri-onlyright'},{t:'Only the big ones',m:'tri-bigger'}],a:0,
      why:'Tear the corners off any triangle and they fit a straight line, 180°. A square corner is not needed.'},
    {type:'fill',c:'tri-line',q:'Angles on a straight line add up to ___.',bank:['180°',{t:'360°',m:'tri-linepoint'},{t:'90°'}],a:'180°',
      why:'A straight line is a half turn: 180°. A full turn, all the way round a point, is 360°.'},
    {c:'tri-line',transfer:true,q:'A ladder leans on a wall. The flat ground is a straight line, and the ladder makes 70° with it on one side of its foot. What is the angle on the other side? (Nobody is on the ladder.)',
      opts:['110°',{t:'290°',m:'tri-linepoint'},{t:'250°',m:'tri-addon'}],a:0,hint:'The ground is a straight line: 180°.',
      why:'The two angles share a straight line: 180°. From 70 to 180 is 110.'},
    {type:'num',c:'tri-sum',hard:true,q:'A triangle has one corner of 40°. Its other two corners are equal. How big is each?',a:70,unit:'°',min:50,max:90,step:10,hint:'Take 40 from 180, then share what is left between two corners.',
      why:'180 − 40 = 140, and 140 ÷ 2 = 70.'}
  ],
  more:[
    {type:'num',c:'tri-line',q:'Three angles sit side by side on a straight line. Two are 45° and 75°. How big is the third?',a:60,unit:'°',min:0,max:360,step:5,wrong:{'240':'tri-linepoint','300':'tri-addon'},hint:'A straight line is 180°.',
      why:'45 + 75 = 120. From 120 to 180 is 60.'},
    {c:'tri-line',q:'A round pie is cut from its middle into 6 equal slices. How big is the angle at the tip of each slice?',
      opts:[{t:'30°, as 6 × 30 = 180',m:'tri-linepoint'},'60°, as 6 × 60 = 360',{t:'6°, as there are 6 slices'}],a:1,
      why:'The tips go all the way round a point, so they make 360°. 6 × 60 = 360.'},
    {type:'num',c:'tri-sum',q:'A triangle has corners of 35° and 65°. How big is the third corner?',a:80,unit:'°',min:0,max:360,step:5,wrong:{'260':'tri-360'},hint:'All three corners make 180°.',
      why:'35 + 65 = 100. From 100 to 180 is 80.'},
    {c:'tri-sum',q:'A square of paper is cut from corner to corner into two triangles. What do the three corners of ONE triangle add up to?',
      opts:[{t:'360°, like the whole square',m:'tri-360'},{t:'90°, as it has a square corner'},'180°, like any triangle'],a:2,
      why:'Each piece is a triangle, and the corners of every triangle make 180°.'}
  ],
  recall:[
    {type:'num',c:'mov-slide',q:'A flag covers across 1 to 3. A slid copy covers across 7 to 9. How many squares right did it slide?',a:6,unit:'squares',min:0,max:10,step:1,wrong:{'4':'mov-gap'},hint:'Follow the left edge.',
      why:'The left edge went from 1 to 7: 6 squares. The gap of 4 is only empty space.'},
    {c:'mov-turn',q:'An arrow points up. Give it a quarter turn clockwise. Where does it point?',
      opts:['To the right',{t:'To the left',m:'mov-clock'},{t:'Straight down',m:'ang-halfquarter'}],a:0,
      why:'Clockwise goes the way a clock hand goes. From pointing at 12, a quarter turn points at 3: right.'},
    {c:'ang-types',q:'Which angle is obtuse?',
      opts:['120°',{t:'60°',m:'ang-acuteobtuse'},{t:'90°'}],a:0,
      why:'Obtuse means bigger than a square corner but smaller than a straight line. 120° fits. 60° is acute and 90° is a right angle.'}
  ],
  gadget:{id:'corner-fan',name:'Corner Fan',line:'Three corners, one straight line. Somebody keeps nibbling the edges.'},
  next:{beats:[
    {who:'narrator',say:'The three paper corners sit side by side along a straight edge: 40°, 110° and 30°. Together they make 180°, a straight line.'},
    {who:'ottoline',face:'wow',say:'And those are exactly the corners of my Comet triangle! Somebody tore up my template.'},
    {who:'juno',face:'think',say:'Not tore. Look at the edges. They have been... nibbled.'},
    {who:'nibs',face:'worry',say:'Not me. Squawk.'},
    {who:'pip',face:'wow',scene:'kitefield',say:'Everybody, outside! A GIANT Comet is going up over the hill!'}
  ],teaser:'A giant Comet'}
});
})();
