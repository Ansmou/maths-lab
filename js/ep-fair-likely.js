/* Maths Lab, World 4, chapter 3 (room 4.3): Spinner Words. The chance ladder from impossible (0) to certain (1).
   Toy numbers: wheel of 8 parts; 7 red -> "likely", scripted 8 spins RRRBRRBR = 6 red, 2 blue (blue on spins 4 and 7);
   4 red -> even chance; 0 red -> impossible; 8 red -> certain; 1 red -> unlikely. */
(function(){
PL.word({id:'probability',ur:'امکان',w:'probability',say:'prob-uh-BIL-ih-tee',room:'4.3',
  mean:'How likely something is, written as a number on a line from 0 to 1. 0 means it cannot happen. 1 means it is certain to happen.',
  ex:'The wheel has 7 red parts out of 8, so the probability of red is close to 1.',
  root:'From the Latin word probare, which means to test or to prove.',
  formal:'Probability is a measure of the chance that an event happens, on a scale from 0 to 1.'});
PL.word({id:'even-chance',ur:'برابر کا امکان',w:'even chance',say:'EE-ven chans',room:'4.3',
  mean:'A chance halfway between impossible and certain: one half. It is as likely to happen as not to happen.',
  ex:'A wheel with 4 red parts out of 8 gives red an even chance.',
  root:'"Even" here means level or equal: the two sides are level.',
  formal:'An even chance is a probability of one half.'});

NEXT.concept({id:'lik-words',name:'Chance words',world:'fair',room:'4.3',
  sum:'We describe chance with words: impossible, unlikely, even chance, likely and certain. The more parts a colour has on the wheel, the more likely it is.',
  dinner:'A bag holds 1 red sweet and 7 green sweets. You pick one without looking. Is red unlikely or impossible?',
  home:'Put 8 coloured counters in a bag, 6 of one colour and 2 of another. Guess the chance word, then pull one out 8 times and see.'});
NEXT.concept({id:'lik-scale',name:'The chance line',world:'fair',room:'4.3',
  sum:'Chance sits on a line from 0 (impossible) to 1 (certain). Even chance is halfway, at one half. A chance is never below 0 or above 1.',
  dinner:'Where on the line from 0 to 1 would you put "even chance"? Why not at the very top?',
  home:'Draw a line from 0 to 1 and pin small notes on it: the sun rises tomorrow, a coin lands heads, a cat can fly.'});

NEXT.misc({id:'lik-likelycertain',c:'lik-words',
  kid:'Likely is not the same as certain. Likely means it will probably happen, but it might not. Only certain means it always happens.',
  parent:'Children often hear "likely" as "sure", so one miss feels like a broken prediction.',
  talk:'Ask: a wheel is 7 parts red out of 8. Can it land on blue? Is red certain?'});
NEXT.misc({id:'lik-unlikelyimpossible',c:'lik-words',
  kid:'Unlikely is not impossible. If a colour has even one part on the wheel, it can still come up. Impossible means no part at all.',
  parent:'Children merge "unlikely" and "impossible", or call something that cannot happen "unlikely".',
  talk:'Ask: a wheel has 1 blue part out of 8. Can it land on blue? What if it has 0 blue parts?'});
NEXT.misc({id:'lik-colourwins',c:'lik-words',
  kid:'A lucky or favourite colour makes no difference. Only the size of its part on the wheel matters.',
  parent:'Children link luck to favourites and think a wish can change a chance.',
  talk:'Ask: if your favourite colour has 1 part out of 8, is it likely? Does wishing change the wheel?'});
NEXT.misc({id:'lik-due',c:'lik-words',
  kid:'After a run of one result, the other result is not "due". The wheel and the coin do not remember. Each spin has the same chance as before.',
  parent:'Children believe the chances balance out in the very next turn.',
  talk:'Ask: a coin lands heads 3 times. Does it know? What is the chance of heads on the next toss?'});
NEXT.misc({id:'lik-biggerthan1',c:'lik-scale',
  kid:'A chance is never more than 1. 1 is certain, and nothing is more sure than certain. Numbers like 4 or 8 are counts of parts, not chances.',
  parent:'Children put the number of parts on the chance line instead of a position between 0 and 1.',
  talk:'Ask: can something be more than certain? Where does the line stop?'});
NEXT.misc({id:'lik-evenany',c:'lik-words',
  kid:'Two colours do not always mean even chance. It is even chance only when the two colours have equal parts, like 4 and 4 out of 8.',
  parent:'Children say "half and half" whenever there are two possible results.',
  talk:'Ask: a wheel is 7 red and 1 blue. Is it even chance? What would make it even chance?'});
NEXT.misc({id:'lik-evenend',c:'lik-scale',
  kid:'Even chance is halfway along the line, at one half. The ends are for impossible (0) and certain (1).',
  parent:'Children put "even chance" at an end of the scale, or treat it as the top.',
  talk:'Ask: draw a line from 0 to 1. Where does "as likely as not" go?'});

NEXT.episode({
  id:'fair-likely',title:'Spinner Words',world:'fair',room:'4.3',age:'8+',scene:'fair',sky:'dusk',guest:'fortunato',
  concepts:['lik-words','lik-scale'],words:['probability','even-chance'],
  hook:[
    {who:'fortunato',face:'cheer',say:'Behold! My big spinning wheel! I predict... <b>RED!</b>'},
    {who:'narrator',say:'The wheel whirrs round, clicks slower and slower, and stops on red. He does it again. And again. Red, red, red.'},
    {who:'pip',face:'wow',say:'Three right in a row! Wait, wait, wait! He really CAN predict! ...ninety-one fairy lights.'},
    {who:'nibs',face:'smug',say:'Blue is my lucky colour. I predict blue! Squawk.'},
    {who:'juno',face:'think',say:'Operation Top Hat. Riddle me this: before he spins, how many parts are red, and how many are blue? I am counting.'},
    {who:'juno',face:'smug',say:'The wheel has 8 equal parts. Seven are red. One is blue.'},
    {who:'dot',face:'think',say:'Interesting! Mostly red. So here is the question: if he says red, will he be right EVERY time?'},
    {who:'pip',face:'worry',say:'And how do we say how likely something is, when "maybe" is not good enough?'}
  ],
  predict:{q:'Fortunato always says red. Will he be right every single time?',c:'lik-words',truth:'most',opts:[
    {k:'every',label:'Yes, every time',icon:ART.prop('spinner'),m:'lik-likelycertain'},
    {k:'most',label:'Most times, but not every time',icon:'<svg viewBox="0 0 100 100"><path d="M18 52l20 22 44-46" fill="none" stroke="#2a9d8f" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>'},
    {k:'half',label:'About half the time',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="#fff" stroke="#17395c" stroke-width="5"/><path d="M50 16a34 34 0 0 1 0 68z" fill="#e2574c"/></svg>',m:'lik-evenany'}]},
  toyTip:'Change the red parts, then press Spin 8 times. Turn on the chance ladder to see the words.',
  toy:function(api){
    var S=api.state;
    var L={0:'BBBBBBBB',1:'BBBBBRBB',2:'BRBBBRBB',3:'BRBBRBRB',4:'RBBRRBRB',5:'RRBRBRRB',6:'RRRBRRRB',7:'RRRBRRBR',8:'RRRRRRRR'};
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function word(r){
      if(r===0)return 'impossible';
      if(r===8)return 'certain';
      if(r===4)return 'even chance';
      return r<4?'unlikely':'likely';
    }
    S.red=7;S.rot=0;S.ticks=[];S.idx=0;S.sp=null;S.run=false;S.showLadder=false;S.t=0;S.nR=0;S.nB=0;S.cr=0;S.cb=0;S.mark=7/8;
    function reset(){S.ticks=[];S.idx=0;S.sp=null;S.run=false;S.nR=0;S.nB=0;S.cr=0;S.cb=0;}
    function Yl(v){return 300-260*v;}
    function startSpin(){
      var col=L[S.red].charAt(S.idx%8);
      S.idx++;
      var i,rs=S.red;
      if(col==='R')i=S.cr++%Math.max(1,rs);else i=rs+(S.cb++%Math.max(1,8-rs));
      var target=-(i*45+22.5);
      var delta=(((target-S.rot)%360)+360)%360;
      S.sp={t:0,dur:S.run?0.7:1.2,from:S.rot,to:S.rot+720+delta,col:col};
      snd('whoosh');
    }
    function finish(){
      var col=S.sp.col;S.rot=S.sp.to%360;S.sp=null;
      S.ticks.push(col);if(S.ticks.length>8)S.ticks.shift();
      if(col==='R')S.nR++;else S.nB++;
      snd(col==='R'?'tap':'pop');
      if(S.run){
        if(S.idx<8)startSpin();
        else{
          S.run=false;snd('ding');
          api.ran({red:S.nR,reds:S.red,blues:8-S.red,word:word(S.red)});
          if(S.red===7)api.say('Likely, but not certain!','juno');
          else api.say('With '+S.red+' red parts out of 8, red is '+word(S.red)+'.','dot');
        }
      }
    }
    api.stepper('Red parts',0,8,7,function(v){S.red=v;reset();snd('tap');});
    api.button('Spin once',function(){
      if(S.sp||S.run)return;
      startSpin();
    });
    api.button('Spin 8 times ▶',function(){
      reset();S.run=true;startSpin();
    },'go big');
    api.toggle('Show the chance ladder',function(on){S.showLadder=on;snd('tap');});
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      S.t+=dt;
      S.mark+=(S.red/8-S.mark)*Math.min(1,dt*8);
      if(S.sp){
        S.sp.t+=dt;
        var p=Math.min(1,S.sp.t/S.sp.dur),e=1-Math.pow(1-p,3);
        S.rot=S.sp.from+(S.sp.to-S.sp.from)*e;
        if(p>=1)finish();
      }
    });

    api.onDraw(function(){
      var i,cx=140,cy=168,R=100;
      ctx.fillStyle='#2b2a5c';ctx.fillRect(0,0,520,340);
      for(i=0;i<9;i++)dot(20+i*62,14+(i%2)*8,4,'rgba(255,224,130,'+(0.6+0.4*Math.sin(S.t*3+i)).toFixed(2)+')');
      /* wheel */
      circ(cx,cy,R+8,'#f2b134');
      for(i=0;i<8;i++){
        var a0=(S.rot+i*45-90)*Math.PI/180,a1=(S.rot+(i+1)*45-90)*Math.PI/180;
        ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,a0,a1);ctx.closePath();
        ctx.fillStyle=i<S.red?'#e2574c':'#3b7bd6';ctx.fill();
        ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();
      }
      circ(cx,cy,12,'#f2b134','#fff',3);
      ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(cx,cy-R-2);ctx.lineTo(cx-12,cy-R-24);ctx.lineTo(cx+12,cy-R-24);ctx.closePath();ctx.fill();
      txt(S.red+' red, '+(8-S.red)+' blue',cx,cy+R+34,20,'#ffffff','center','800');
      /* spin record */
      for(i=0;i<S.ticks.length;i++)circ(32+i*30,322,11,S.ticks[i]==='R'?'#e2574c':'#3b7bd6','#fff',2);
      if(S.nR+S.nB>0)txt('red '+S.nR+', blue '+S.nB,272,328,17,'#ffd36b','left','800');
      /* ladder */
      var x=400;
      line2(x,Yl(0),x,Yl(1),'#f6efe0',6);
      for(i=0;i<=8;i++)line2(x-8,Yl(i/8),x+8,Yl(i/8),'#f6efe0',2);
      var my=Yl(S.mark);
      ctx.fillStyle='#ffd36b';ctx.beginPath();ctx.moveTo(x-6,my);ctx.lineTo(x-26,my-11);ctx.lineTo(x-26,my+11);ctx.closePath();ctx.fill();
      txt(word(S.red),x-32,my+6,17,'#ffd36b','right','800');
      if(S.showLadder){
        txt('1  certain',x+14,Yl(1)+6,17,'#ffffff','left','800');
        txt('likely',x+14,Yl(.75)+6,17,'#ffffff','left','700');
        txt('one half',x+14,Yl(.5)-4,17,'#ffffff','left','800');
        txt('even chance',x+14,Yl(.5)+16,17,'#ffffff','left','700');
        txt('unlikely',x+14,Yl(.25)+6,17,'#ffffff','left','700');
        txt('0  impossible',x+14,Yl(0)+6,17,'#ffffff','left','800');
      }else{
        txt('1',x+14,Yl(1)+6,17,'#ffffff','left','800');
        txt('0',x+14,Yl(0)+6,17,'#ffffff','left','800');
      }
    });
    api.cleanup=function(){S.sp=null;S.run=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='most')return 'You said most times, but not every time. Yes! Let us look at how the toy shows it.';
      if(E.pred==='every')return 'You said every time. Interesting! Let us check the spins: the wheel still has a blue part, so blue can come up.';
      return 'You said about half the time. Interesting! Let us check: with 7 red parts out of 8, red comes up far more than half the time.';
    }},
    {who:'juno',face:'smug',say:function(E){
      var l=E.last||{};
      if(l.reds===7&&l.red===6)return 'You watched 8 spins on the 7-red wheel: 6 red and 2 blue. Blue came up on spin 4 and on spin 7. Six out of 8, not 8 out of 8.';
      return 'On the 7-red wheel the toy spins 8 times: 6 red and 2 blue, with blue on spin 4 and spin 7. Six out of 8, not 8 out of 8.';
    }},
    {who:'fortunato',face:'smug',say:'Ahem. I did choose a wheel that is mostly red. A magician must be careful with his wheels.'},
    {who:'narrator',scene:'prizetent',say:'In the prize tent, Dot chalks a ladder on the scoreboard. At the bottom: impossible. At the top: certain. Between them, the chance words.'},
    {who:'dot',face:'think',say:'No red parts: impossible. 1, 2 or 3 red parts out of 8: unlikely. 4 out of 8: even chance. 5, 6 or 7: likely. All 8: certain.'},
    {who:'dot',face:'happy',say:'We can give chance a number. {{probability}} runs along a line from 0 to 1. Impossible is 0. Certain is 1. Nothing goes above 1.'},
    {who:'dot',face:'think',say:'Halfway along the line is one half. That is an {{even-chance}}: 4 red parts out of 8, as likely to happen as not to happen.'},
    {who:'pip',face:'wow',say:'So likely is near the top, but not AT the top. Blue is unlikely, not impossible. It was waiting all along!'},
    {who:'dot',face:'think',say:'One more thing. The toy’s 8 spins follow a fixed list, so we can talk about them. On a real wheel, spin it again and the counts can change.'}
  ],
  why:[
    {q:'But WHY was he wrong on spin 4 if red is likely?',a:'Likely means it will probably happen, not that it must. The blue part is still on the wheel, so some spins land on blue. Only a wheel with all 8 parts red makes red certain.'},
    {q:'But WHY is certain at 1, and not at 8?',a:'The line shows how sure we are, not how many parts there are. 1 means "every time", whatever the number of parts. A 5 or an 8 on the line would be more than certain, and nothing is.'},
    {q:'But WHY does a lucky colour not help?',a:'The wheel cannot see colours or wishes. Only the size of a colour\'s part counts. Blue is 1 part out of 8, so blue stays unlikely, lucky or not.'}
  ],
  turn:[
    {type:'teach',c:'lik-words',q:'Nibs says: "Blue is my lucky colour, so blue is likely on this wheel! Squawk." (The wheel has 7 red parts and 1 blue part.) What do you tell him?',
      opts:['Blue is only 1 part in 8: unlikely',{t:'Lucky colours come up more often',m:'lik-colourwins'},{t:'Two colours, so it is an even chance',m:'lik-evenany'}],a:0,
      why:'Only the size of the part matters. Blue is 1 part out of 8, so it is unlikely, lucky or not. Two colours are an even chance only if their parts are equal.'},
    {c:'lik-words',uses:['probability'],q:'What does "likely" mean?',
      opts:['Probably, but not for sure',{t:'It will certainly happen, every time',m:'lik-likelycertain'},{t:'It cannot happen at all, not ever'}],a:0,
      why:'Likely means it will probably happen, but it might not. Only certain means it always happens.'},
    {c:'lik-words',q:'A wheel has 1 red part out of 8. Can it land on red?',
      opts:['Yes, but it is unlikely',{t:'No, it is impossible',m:'lik-unlikelyimpossible'},{t:'Yes, and it is likely'}],a:0,
      why:'The red part is on the wheel, so red can come up. But it is small, so it is unlikely. Only 0 red parts makes red impossible.'},
    {type:'order',c:'lik-words',q:'Put these wheels in order, from impossible to certain for red.',items:['0 red parts out of 8','1 red part out of 8','4 red parts out of 8','8 red parts out of 8'],
      why:'0 red parts: impossible. 1 part: unlikely. 4 parts: even chance. 8 parts: certain.'},
    {c:'lik-scale',uses:['even-chance'],q:'Where does even chance go on the line from 0 to 1?',
      opts:['At one half, the middle',{t:'At 1, the very top',m:'lik-evenend'},{t:'At 4, the red parts',m:'lik-biggerthan1'}],a:0,
      why:'Even chance is halfway between 0 and 1: one half. 1 is for certain, and a chance is never more than 1.'},
    {c:'lik-words',transfer:true,q:'A coin lands heads 3 times in a row. What about the next toss?',
      opts:['Still an even chance, like every toss',{t:'Tails is due now, so tails is likelier',m:'lik-due'},{t:'Heads again, it is on a run'}],a:0,
      why:'The coin does not remember. Heads and tails have the same chance on every toss, whatever came before.'},
    {c:'lik-words',transfer:true,q:'A drawer holds only blue socks. You pull one out without looking. How likely is a red sock?',
      opts:['Impossible',{t:'Unlikely',m:'lik-unlikelyimpossible'},{t:'Even chance: blue or red',m:'lik-evenany'}],a:0,
      why:'There are no red socks in the drawer, so red has no part at all. That makes it impossible, not just unlikely.'}
  ],
  more:[
    {c:'lik-words',q:'A wheel has 6 yellow parts and 2 purple parts. How likely is yellow?',
      opts:['Likely, but it is not certain',{t:'Certain: yellow has the most',m:'lik-likelycertain'},{t:'Even chance: there are two colours',m:'lik-evenany'}],a:0,
      why:'Yellow has most of the wheel, so it is likely. Purple can still come up, so yellow is not certain.'},
    {type:'num',c:'lik-words',q:'A wheel has 12 equal parts, only red and green. How many parts must be red for an even chance of red?',a:6,unit:'parts',min:0,max:20,step:1,
      why:'Even chance needs equal parts. 6 red and 6 green make 12.'},
    {c:'lik-scale',q:'Bilal says, “I am so sure that my chance is 2.” What is wrong?',
      opts:[{t:'Nothing: 2 just means he is very sure',m:'lik-biggerthan1'},'The line ends at 1, which is certain',{t:'It should be 10, which is very sure',m:'lik-biggerthan1'}],a:1,
      why:'The chance line runs from 0 to 1. Nothing is more sure than certain, which is 1.'},
    {c:'lik-scale',q:'A mark on the chance line is just above 0. What does it tell you?',
      opts:[{t:'Even chance, as it is at one end',m:'lik-evenend'},'Likely, as any mark above 0 is likely','Unlikely, but it could still happen'],a:2,
      why:'0 is impossible. A little above 0 means it can happen, but it probably will not.'}
  ],
  recall:[
    {type:'num',c:'ven-count',q:'Pet hoops: dogs only 4, both dogs and cats 3, cats only 2. How many children like dogs?',a:7,unit:'children',min:0,max:12,step:1,wrong:{'4':'ven-noboth'},hint:'Dog fans are in the dogs-only part AND in the overlap.',
      why:'Dogs only is 4, and the overlap has 3 more who like dogs too. 4 + 3 = 7.'},
    {c:'ven-hoops',q:'Someone likes neither dogs nor cats. Where does their card go?',
      opts:['Outside both of the hoops',{t:'In the overlap, between them',m:'ven-overlapneither'},{t:'Nowhere: leave them out',m:'ven-outside'}],a:0,
      why:'Neither means outside both hoops, but still inside the box of the picture. The overlap is for people who like both.'},
    {c:'tly-tally',q:'Which tally shows 7?',
      opts:['1 gate and 2 loose sticks',{t:'1 gate and 3 loose sticks',m:'tly-gate4'},{t:'1 gate and 1 loose stick',m:'tly-gate6'}],a:0,
      why:'A gate is 5. Then 2 more sticks make 7. Three loose sticks would be 8, and one would be 6.'}
  ],
  gadget:{id:'chance-ladder',name:'Chance Ladder',line:'From impossible to certain. Fish for Nibs is at the very top.'},
  next:{beats:[
    {who:'fortunato',face:'happy',say:'Six right out of eight! Not bad for a magician, eh?'},
    {who:'juno',face:'think',say:'You chose a wheel that is mostly red. Likely is not the same as certain.'},
    {who:'fortunato',face:'smug',say:'Then try my duck pond, clever detectives. Ten ducks, and some have a gold star underneath. I predict my duck has a star!'}
  ],teaser:'Ten ducks, some with stars'}
});
})();
