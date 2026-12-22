/* Maths Lab, World 3 "The Sandcastle Contest", chapter 5 (room 3.5): Mirror Fish.
   Line symmetry (fold lines) and order of rotational symmetry. Toy: fold or spin five beach shapes.
   Toy numbers: fish 1 line, order 1; square 4 lines, order 4; rectangle 2 lines, order 2 (corner lines do not match);
   starfish 5 lines, order 5; windmill 0 lines, order 4. */
(function(){
PL.word({id:'line-of-symmetry',ur:'تشاکل کا خط',w:'line of symmetry',say:'LYNE of SIM-uh-tree',room:'3.5',
  mean:'A fold line that splits a shape into two halves that match exactly. A mirror stood on the line shows the whole shape again.',
  ex:'A square tower top has a line of symmetry straight down the middle.',
  root:'Symmetry comes from Greek words meaning measured together: both sides have the same measure.',
  formal:'A line of symmetry divides a shape into two parts that are mirror images of each other.'});
PL.word({id:'rotational-symmetry',ur:'گردشی تشاکل',w:'rotational symmetry',say:'roh-TAY-shun-ul SIM-uh-tree',room:'3.5',
  mean:'A shape has it if it looks exactly the same at some places while you spin it. The number of times it looks the same in one full turn is its order.',
  ex:'A square looks the same 4 times in one full turn, so its order of rotational symmetry is 4.',
  root:'Rotational comes from the Latin word for a wheel. The shape spins like a wheel.',
  formal:'The order of rotational symmetry is the number of times a shape fits onto itself during one full turn.'});

NEXT.concept({id:'sym-line',name:'Lines of symmetry',world:'measure',room:'3.5',
  sum:'A line of symmetry is a fold line where both halves match exactly. A square has 4, and a rectangle has 2: its corner-to-corner fold does not match.',
  dinner:'How many ways can you fold a square napkin so both halves match? What about a rectangular one?',
  home:'Cut a square and a rectangle from paper. Fold each one in every way you can think of, and count the folds where the edges match.'});
NEXT.concept({id:'sym-turn',name:'Order of rotational symmetry',world:'measure',room:'3.5',
  sum:'Spin a shape one full turn and count how many times it looks exactly the same. That count is its order. A square has order 4, and every shape has at least order 1.',
  dinner:'A windmill has 4 blades that all lean one way. Can you fold it so both halves match? Can you spin it so it looks the same?',
  home:'Trace a square on paper and keep the tracing under it. Spin the square slowly and count how many times it fits into the tracing in one full turn.'});

NEXT.misc({id:'sym-diagonal',c:'sym-line',
  kid:'A rectangle does not fold corner to corner. The long and short sides do not line up, so the corners stick out. Only the two middle folds match.',
  parent:'Your child counts the corner-to-corner line of a rectangle as a line of symmetry, because it works for a square.',
  talk:'Ask: cut a paper rectangle and fold it from corner to corner. Do the edges line up? What is different about a square?'});
NEXT.misc({id:'sym-onlytwo',c:'sym-line',
  kid:'The up-down and across folds are not the only ones. A square also folds corner to corner, both ways. That makes 4 lines.',
  parent:'Your child only checks folds that go up and down or across, and misses the corner-to-corner lines.',
  talk:'Ask: where else could you fold a square or a six-sided honeycomb cell so both halves match? Try a paper one.'});
NEXT.misc({id:'sym-orderzero',c:'sym-turn',
  kid:'After one full turn every shape is back where it began, so it looks the same at least once. A shape with no other match has order 1, not 0.',
  parent:'Your child says a shape with no turning match has order 0, forgetting that a full turn always brings it back.',
  talk:'Ask: if you spin an odd, lopsided shape one full turn, does it end up looking the way it started? So what is its order?'});
NEXT.misc({id:'sym-linesorder',c:'sym-turn',
  kid:'Lines of symmetry and order are different counts. The windmill has 4 spin matches but no fold line at all, because its blades all lean one way.',
  parent:'Your child thinks the number of mirror lines always equals the order, so a spinning shape gets lines it does not have.',
  talk:'Ask: a pinwheel spins to look the same 4 times. Could you fold it in half so both sides match? Why not?'});
NEXT.misc({id:'sym-tilted',c:'sym-line',
  kid:'Tilting a shape does not change its folds. A square tile standing on a corner still has 4 lines, because the shape is the same and only the picture is turned.',
  parent:'Your child thinks a shape stops being symmetric when it is tilted, because the lines no longer look straight up or across.',
  talk:'Ask: turn a paper square so it stands like a diamond. Fold it again. Do the same four folds still work?'});
NEXT.misc({id:'sym-nearly',c:'sym-line',
  kid:'Nearly matching is not matching. Every part on one side of the fold needs a partner on the other side. The top arm of an F has no partner below.',
  parent:'Your child accepts a fold where the halves almost match, so letters like E and F seem to have the same fold line.',
  talk:'Ask: write a big E and a big F, then fold each across the middle. Which one matches? What is missing on the other?'});
NEXT.misc({id:'sym-countstart',c:'sym-turn',
  kid:'Do not count the start AND the finish. The start is the same place as the end of the full turn, so it counts only once. A square is order 4, not 5.',
  parent:'Your child counts the starting position and the final return as two matches, so the order comes out one too big.',
  talk:'Ask: if you spin a square one full turn, how many times does it land looking the same? Does the start count twice?'});

NEXT.episode({
  id:'mes-symmetry',title:'Mirror Fish',world:'measure',room:'3.5',age:'8+',scene:'sandbeach',
  concepts:['sym-line','sym-turn'],words:['line-of-symmetry','rotational-symmetry'],
  hook:[
    {who:'narrator',say:'On the sand, Nibs has set a sand fish beside a sand starfish. A little beach windmill spins on top of the tower.'},
    {who:'nibs',face:'smug',say:'Judge Hector, please give my fish the style prize now. It saves time. Squawk.'},
    {who:'hector',face:'smug',say:'Pheep! Not so fast. Balanced means the halves match when you fold along a line. Prove it, little puffin.'},
    {who:'hector',face:'happy',say:'And whoever wins this one gets a ribbon. Oh, a crab is nibbling it. Well, the crab gets a ribbon too. Pheep!'},
    {who:'pip',face:'worry',say:'Wait, wait, wait! How do you test that? You cannot fold a castle in half!'},
    {who:'dot',face:'happy',say:'You use the Pocket Mirror. Stand it on the fold line. If the picture in the mirror looks whole, both halves match.'},
    {who:'nibs',face:'wow',say:'Hello, other puffin! You look just like me. Squawk.'},
    {who:'juno',face:'think',say:'Riddle me this. The tower top is a square. How many ways can you fold a square so both halves match?'}
  ],
  predict:{q:'How many ways can you fold the square tower top so both halves match?',c:'sym-line',truth:'four',opts:[
    {k:'four',label:'4 ways',icon:'<svg viewBox="0 0 100 100"><rect x="22" y="22" width="56" height="56" fill="#f0b95a" stroke="#8a5a2a" stroke-width="4"/><g stroke="#2f6fd0" stroke-width="3" stroke-dasharray="6 4"><path d="M50 10 V90 M10 50 H90 M12 12 L88 88 M88 12 L12 88"/></g></svg>'},
    {k:'two',label:'2 ways: up-down and across',icon:'<svg viewBox="0 0 100 100"><rect x="22" y="22" width="56" height="56" fill="#f0b95a" stroke="#8a5a2a" stroke-width="4"/><g stroke="#2f6fd0" stroke-width="3" stroke-dasharray="6 4"><path d="M50 10 V90 M10 50 H90"/></g></svg>',m:'sym-onlytwo'},
    {k:'one',label:'Only 1 way',icon:'<svg viewBox="0 0 100 100"><rect x="22" y="22" width="56" height="56" fill="#f0b95a" stroke="#8a5a2a" stroke-width="4"/><path d="M50 10 V90" stroke="#2f6fd0" stroke-width="3" stroke-dasharray="6 4"/></svg>'}]},
  toyTip:'Pick a shape. Press Fold to try the fold line, and Next fold line to try another. Press Spin to count the matches in one full turn.',
  toy:function(api){
    var S=api.state;
    var NAMES=['Nibs’s sand fish','Tower top: a square','Fort top: a rectangle','Sand starfish','Beach windmill'];
    var LNAME=['up-down line','across line','corner line ↘','corner line ↙'];
    var ANG=[90,0,45,135];
    var MATCH=[[1],[0,1,2,3],[0,1],[0],[]];
    var LINES=[1,4,2,5,0];
    var ORDER=[1,4,2,5,4];
    S.k=1;S.line=0;S.mode='idle';S.t=0;S.all=false;S.done=false;S.count=0;S.flash=0;S.clock=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function idle(){S.mode='idle';S.t=0;S.done=false;S.count=0;S.flash=0;}
    api.stepper('Shape',1,5,2,function(v){S.k=v-1;idle();});
    api.button('Next fold line',function(){S.line=(S.line+1)%4;idle();});
    api.button('Fold ▶',function(){S.mode='fold';S.t=0;S.done=false;snd('swish');},'go big');
    api.button('Spin ▶',function(){S.mode='spin';S.t=0;S.done=false;S.count=0;S.flash=0;snd('whoosh');});
    api.toggle('Show all the mirror lines',function(on){S.all=on;});
    api.button('Start again',function(){S.line=0;idle();});

    function hit(){return MATCH[S.k].indexOf(S.line)>=0;}
    /* the fold line's angle: a rectangle's corner lines really join its corners (180 by 90 drawn, so about 26.6°) */
    function lineAng(k,l){
      if(k===2&&l>=2)return l===2?26.565:153.435;
      return ANG[l];
    }
    api.onTick(function(dt){
      S.clock+=dt;
      if(S.flash>0)S.flash-=dt;
      if(S.mode==='fold'){
        var b=S.t;S.t+=dt;
        if(!S.done&&S.t>=1.5){
          S.done=true;
          snd(hit()?'ding':'thud');
          api.ran({shape:NAMES[S.k],line:LNAME[S.line],match:hit(),lines:LINES[S.k],order:ORDER[S.k]});
          api.say(hit()?'The halves match: that fold line is a line of symmetry.':'The parts stick out: that fold line is not a line of symmetry.','dot');
        }
      }else if(S.mode==='spin'){
        S.t+=dt;
        var n=Math.min(ORDER[S.k],Math.floor(Math.min(S.t,4)/4*ORDER[S.k]+1e-9));
        if(S.t>=4)n=ORDER[S.k];
        if(n>S.count){S.count=n;S.flash=.4;snd('ding');}
        if(S.t>=4&&!S.done){
          S.done=true;
          api.ran({shape:NAMES[S.k],line:'spin',match:true,lines:LINES[S.k],order:ORDER[S.k]});
          api.say('One full turn: it looked the same '+S.count+(S.count===1?' time.':' times.'),'juno');
        }
      }
    });

    var FILL='#f0b95a',EDGE='#8a5a2a';
    function poly(pts){ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();}
    function shape(k,fill,alpha){
      var i,a,r;
      ctx.globalAlpha=alpha;ctx.fillStyle=fill;ctx.strokeStyle=EDGE;ctx.lineWidth=4;ctx.lineJoin='round';
      if(k===0){
        ctx.beginPath();ctx.ellipse(-10,0,70,40,0,0,Math.PI*2);ctx.fill();ctx.stroke();
        poly([[55,0],[100,-38],[100,38]]);ctx.fill();ctx.stroke();
        poly([[-25,-36],[15,-36],[-5,-62]]);ctx.fill();ctx.stroke();
        poly([[-25,36],[15,36],[-5,62]]);ctx.fill();ctx.stroke();
        line2(-30,-34,-30,34,EDGE,4);
      }else if(k===1){
        ctx.beginPath();ctx.rect(-80,-80,160,160);ctx.fill();ctx.stroke();
      }else if(k===2){
        ctx.beginPath();ctx.rect(-90,-45,180,90);ctx.fill();ctx.stroke();
      }else if(k===3){
        var pts=[];
        for(i=0;i<10;i++){a=(-90+36*i)*Math.PI/180;r=i%2?38:92;pts.push([Math.cos(a)*r,Math.sin(a)*r]);}
        poly(pts);ctx.fill();ctx.stroke();
      }else{
        for(i=0;i<4;i++){
          ctx.save();ctx.rotate(i*Math.PI/2);
          poly([[0,0],[0,-88],[46,-56]]);ctx.fill();ctx.stroke();
          ctx.restore();
        }
        circ(0,0,9,'#fff6dc',EDGE,3);
      }
      ctx.globalAlpha=1;
    }
    function dashed(ang,col,w){
      var a=ang*Math.PI/180;
      line2(260-Math.cos(a)*125,178-Math.sin(a)*125,260+Math.cos(a)*125,178+Math.sin(a)*125,col,w,[8,6]);
    }
    function allAngles(k){
      if(k===0)return [0];
      if(k===1)return [0,45,90,135];
      if(k===2)return [0,90];
      if(k===3)return [-90,-18,54,126,198];
      return [];
    }

    api.onDraw(function(){
      var k=S.k,i;
      ctx.fillStyle='#f7e9c4';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#efd8a0';ctx.fillRect(0,300,520,40);
      txt(NAMES[k],260,30,22,'#17395c','center','800');
      if(S.mode==='spin'){
        var ang=Math.min(S.t,4)/4*Math.PI*2;
        if(S.flash>0)circ(260,178,118,'rgba(255,226,122,.5)');
        ctx.save();ctx.translate(260,178);ctx.rotate(ang);shape(k,FILL,1);ctx.restore();
        ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(250,44);ctx.lineTo(270,44);ctx.lineTo(260,60);ctx.closePath();ctx.fill();
        txt('Looks the same: '+S.count+(S.count===1?' time':' times'),260,326,20,'#17395c','center','800');
      }else if(S.mode==='fold'){
        var th=lineAng(k,S.line)*Math.PI/180,p=Math.min(1,S.t/1.5),s=Math.cos(p*Math.PI);
        ctx.save();ctx.translate(260,178);ctx.rotate(th);
        ctx.save();ctx.beginPath();ctx.rect(-220,-220,440,220);ctx.clip();ctx.rotate(-th);shape(k,FILL,1);ctx.restore();
        ctx.save();ctx.scale(1,s);ctx.beginPath();ctx.rect(-220,0,440,220);ctx.clip();ctx.rotate(-th);shape(k,'#8fc4ee',.8);ctx.restore();
        ctx.restore();
        dashed(lineAng(k,S.line),'#2f6fd0',3);
        txt(LNAME[S.line],260,300,17,'#17395c','center','800');
        if(S.done)txt(hit()?'Match! A line of symmetry':'No match: parts stick out',260,326,20,hit()?'#1f8a4c':'#c0392b','center','800');
        else txt('Folding...',260,326,20,'#46647f','center','800');
      }else{
        ctx.save();ctx.translate(260,178);shape(k,FILL,1);ctx.restore();
        if(S.all){
          var al=allAngles(k);
          for(i=0;i<al.length;i++)dashed(al[i],'#2f6fd0',2.5);
          txt('Lines of symmetry: '+LINES[k],260,326,20,'#17395c','center','800');
        }else{
          dashed(lineAng(k,S.line),'#2f6fd0',3);
          txt(LNAME[S.line],260,300,17,'#17395c','center','800');
          txt('Press Fold or Spin',260,326,20,'#46647f','center','800');
        }
      }
    });
    api.cleanup=function(){S.mode='idle';};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='four')return 'You said 4 ways. Yes! The up-down fold, the across fold, and both corner-to-corner folds all match.';
      if(E.pred==='two')return 'You said 2 ways. Interesting! Up-down and across both match, but a square also folds from corner to corner, both ways. That makes 4.';
      return 'You said only 1 way. Interesting! Try the Next fold line button: a square matches on four different fold lines.';
    }},
    {who:'dot',face:'think',say:'A fold line where both halves match exactly is a {{line-of-symmetry}}. The square tower top has 4 of them.'},
    {who:'juno',face:'smug',say:'The fort top is a rectangle, and it has only 2. Fold it from corner to corner and the corners stick out. That fold does not match.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! The windmill cannot fold at all. But when it spins, it looks the same again and again!'},
    {who:'dot',face:'happy',say:'Spin a shape one full turn and count how many times it looks exactly the same. That count is the order of its {{rotational-symmetry}}.'},
    {who:'dot',face:'think',say:'The square looks the same 4 times, so its order is 4. The rectangle looks the same 2 times, so its order is 2. The windmill has 0 fold lines, but its order is 4.'},
    {who:'pip',face:'cheer',say:'I spun until I was dizzy! My order is 1. ...forty-one seagulls.'},
    {who:'hector',face:'cheer',say:'Pheep! Both castle tops are balanced. Equal style points for Team Starfish and Team Limpet!'},
    {who:'juno',face:'think',say:'From the dune steps I can count the blocks on top. The tower top is 3 blocks by 3. The fort top is 6 blocks by 3.'}
  ],
  why:[
    {q:'But WHY is the corner line of a rectangle not a mirror line?',a:'Fold a rectangle from corner to corner. A long side lands on a short side, so the corners stick out. Only the two middle folds match.'},
    {q:'But WHY is the order never 0?',a:'After one full turn, every shape is back where it began, so it looks the same at least once. That is why the smallest order is 1.'},
    {q:'But WHY can the windmill spin-match but not fold?',a:'Its blades all lean the same way. A mirror flips the lean, so a fold does not match. A spin keeps the lean the same, so the windmill matches 4 times.'}
  ],
  turn:[
    {type:'teach',c:'sym-line',uses:['line-of-symmetry'],q:'Nibs says: "A rectangle folds corner to corner too, so it has 4 lines! Squawk." What do you tell him?',
      opts:['2 lines: folded corner to corner, it does not match',{t:'Yes, 4 lines: fold the corners and they match too',m:'sym-diagonal'},{t:'No lines at all, because it is not a square'}],a:0,
      why:'A rectangle matches on the up-down and across folds. Folded from corner to corner, the corners stick out. So it has 2 lines.'},
    {type:'num',c:'sym-turn',uses:['rotational-symmetry'],q:'Nibs’s sand starfish has 5 equal arms all the way round. What is its order of rotational symmetry?',a:5,min:0,max:10,step:1,wrong:{'6':'sym-countstart'},
      hint:'Count the arms that could point up, one by one.',
      why:'In one full turn, each of the 5 arms takes a turn at pointing up. The last match is the return to the start, which counts only once. So the order is 5.'},
    {c:'sym-turn',q:'The beach windmill has 4 blades that all lean the same way. How many lines of symmetry does it have?',
      opts:['0: a mirror flips the lean',{t:'4, because it spins to 4 places',m:'sym-linesorder'},'2: up-down and across both fit'],a:0,
      why:'A mirror flips the lean of the blades, so no fold matches. The windmill has 0 lines, but it matches 4 times when it spins.'},
    {type:'fill',c:'sym-turn',q:'The fish only looks the same after a full turn, so its order of rotational symmetry is ___.',bank:['1',{t:'0',m:'sym-orderzero'},'2'],a:'1',
      why:'After a full turn every shape is back where it began, so it looks the same at least once. That makes the fish order 1.'},
    {c:'sym-line',q:'A square tile stands on one corner like a diamond. How many lines of symmetry does it have?',
      opts:['4: tilting keeps every fold',{t:'None, as it is tilted now',m:'sym-tilted'},{t:'2: just up-down and across',m:'sym-onlytwo'}],a:0,
      why:'Tilting does not change the shape, only the way the picture is turned. A square still has its 4 fold lines.'},
    {type:'num',c:'sym-line',hard:true,q:'Brain-buster: a honeycomb cell has 6 equal sides. How many lines of symmetry does it have?',a:6,min:0,max:10,step:1,wrong:{'2':'sym-onlytwo'},
      hint:'Lines go corner to corner AND middle of side to middle of side.',
      why:'There are 3 lines that join opposite corners and 3 lines that join the middles of opposite sides. 3 + 3 = 6 lines.'},
    {c:'sym-line',transfer:true,q:'Which capital letter has a line of symmetry?',
      opts:['A, when folded down the middle',{t:'F, folded across the middle',m:'sym-nearly'},{t:'G, which is round, so it matches'}],a:0,
      why:'Fold the letter A down the middle and both halves match. Fold F across the middle and the top arm has nothing to match it. G has no matching fold either.'}
  ],
  more:[
    {type:'num',c:'sym-line',q:'A square and a long, thin rectangle are cut from card. How many more lines of symmetry does the square have than the rectangle?',a:2,unit:'lines',min:0,max:10,step:1,wrong:{'0':'sym-diagonal'},
      why:'The square has 4 lines. The rectangle has only 2, because its corner folds do not match. 4 − 2 = 2.'},
    {c:'sym-line',q:'Aisha folds a paper fish. Both halves match, except for one small fin on one side. Is that fold a line of symmetry?',
      opts:[{t:'Yes, as most of it matches',m:'sym-nearly'},'No, because the fin has no partner',{t:'Yes, as long as the fin is small',m:'sym-nearly'}],a:1,
      why:'On a line of symmetry, every part has a partner on the other side. Nearly matching is not matching.'},
    {type:'num',c:'sym-turn',q:'A sand wheel has 12 equal spokes, spread evenly. What is its order of rotational symmetry?',a:12,min:0,max:30,step:1,wrong:{'13':'sym-countstart'},
      why:'In one full turn the wheel looks the same 12 times, once for each spoke. The start and the finish count only once.'},
    {c:'sym-turn',q:'A toy windmill has 3 sails, spread evenly and all leaning the same way. How many times does it match in one full turn?',
      opts:[{t:'4 times, as the start counts too',m:'sym-countstart'},{t:'0 times: no fold lines',m:'sym-linesorder'},'3 times, once for each sail'],a:2,
      why:'Each sail takes one turn at each place, so it matches 3 times. The start and finish count once.'}
  ],

  recall:[
    {c:'ang-turn',q:'A clock hand goes from 12 to 6. What turn is that?',
      opts:['A half turn round',{t:'A quarter turn round',m:'ang-halfquarter'},'A full turn round'],a:0,
      why:'From 12 to 6 is halfway round the clock. That is a half turn, 180°.'},
    {c:'ang-types',q:'An angle measures 120°. What kind of angle is it?',
      opts:['Obtuse: between 90° and 180°',{t:'Acute: smaller than a square corner',m:'ang-acuteobtuse'},{t:'Reflex: more than a straight line'}],a:0,
      why:'A right angle is 90° and a straight line is 180°. 120° is between them, so it is obtuse.'},
    {type:'num',c:'are-rows',q:'A square rug is 4 m by 4 m. How many square metres does it cover?',a:16,unit:'m²',min:0,max:30,step:1,wrong:{'8':'are-addsides'},
      hint:'Count the rows, then the squares in each row.',
      why:'4 rows of 4 square metres make 4 × 4 = 16 square metres. Adding the sides, 4 + 4, gives only 8.'}
  ],
  gadget:{id:'pocket-mirror',name:'Pocket Mirror',line:'Stand it on a line. If the picture looks whole, it is a line of symmetry.'},
  next:{beats:[
    {who:'hector',face:'worry',say:'Equal style points. But I still think the tower used more sand. And Team Starfish made its blocks in a BLUE mould, not my red one!'},
    {who:'dot',face:'think',say:'Then we check both moulds. Bring them to the boatyard. There is card and a long bench.'},
    {who:'narrator',scene:'boatyard',say:'In the boatyard, the two moulds sit side by side on the bench: open boxes with no lids, one red and one blue.'},
    {who:'pip',face:'think',say:'But how can we check a box by making it flat?'}
  ],teaser:'Unfold the mould'}
});
})();
