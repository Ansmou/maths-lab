/* Maths Lab, World 2 "Market Day", chapter 6 (the finale): The Wobbly Scales.
   Covers C1.9.1 rounding and C1.9.2 estimates (bounds as a Brain-buster). Toy: Plum's old weighing scales and a gram strip. */
(function(){
PL.word({id:'rounding',ur:'راؤنڈ کرنا',w:'rounding',say:'ROUND-ing',room:'2.6',
  mean:'Changing a number to a nearby, tidier one, like the nearest 10. To round 496 to the nearest 10, find the tens either side (490 and 500) and pick the nearer one: 500.',
  ex:'Rounding 493 g to the nearest 10 g gives 490 g. A number exactly halfway, like 485, rounds up to 490.',
  root:'Something round has no sharp corners. Rounding takes the sharp, awkward corners off a number and leaves a tidy one.',
  formal:'Rounding to the nearest 10 means giving the multiple of 10 that is closest. A number exactly halfway between two tens is rounded up.'});
PL.word({id:'estimate',ur:'اندازہ',w:'estimate',say:'ES-tih-mate',room:'2.6',
  mean:'A quick answer that is close but not exact. To estimate a sum, round each number first, then work it out.',
  ex:'496 + 504 + 493 is about 500 + 500 + 490 = 1490. The estimate is 1490 g.',
  root:'To estimate is to make a sensible guess about how much, using numbers that are easy to work with.',
  formal:'An estimate is found by rounding the numbers in a calculation to easy values, such as the nearest 10, then calculating with the rounded numbers.'});

NEXT.concept({id:'rnd-nearest',name:'Rounding to the nearest 10',world:'market',room:'2.6',
  sum:'To round to the nearest 10, find the tens either side and pick the nearer one. 496 rounds to 500, and 493 rounds to 490. Halfway rounds up: 485 rounds to 490.',
  dinner:'What is 247 to the nearest 10? And what is 245?',
  home:'Weigh three things in the kitchen. Say each weight to the nearest 10 g, and say which ten you picked and why.'});
NEXT.concept({id:'rnd-estimate',name:'Estimating by rounding first',world:'market',room:'2.6',
  sum:'To estimate, round each number first, then work out the sum. A rounded reading hides a small difference: weighing scales that show 500 g could hold a bag of any whole-gram weight from 495 g to 504 g.',
  dinner:'Estimate 496 + 504 + 493 by rounding to the nearest 10 first. Is the exact answer close?',
  home:'At the shops, round each price to the nearest pound and estimate the total before the till tells you the real one.'});

NEXT.misc({id:'rnd-down',c:'rnd-nearest',
  kid:'Chopping the last digit off always rounds down. But rounding picks the NEAREST ten: 496 is closer to 500 than to 490.',
  parent:'Your child rounds every number down to the ten below it (496 to 490), ignoring which ten is nearer.',
  talk:'Ask: is 496 nearer to 490 or 500? How many steps away is each?'});
NEXT.misc({id:'rnd-up',c:'rnd-nearest',
  kid:'Rounding does not always go up. 512 is only 2 from 510 but 8 from 520, so it goes DOWN to 510.',
  parent:'Your child rounds every number up to the next ten (512 to 520).',
  talk:'Ask: how far is 512 from 510? How far from 520? Which is nearer?'});
NEXT.misc({id:'rnd-halfdown',c:'rnd-nearest',
  kid:'Halfway is exactly as near to both tens. People agreed one rule so everyone gets the same answer: halfway rounds UP. So 485 goes to 490.',
  parent:'Your child rounds numbers ending in 5 down (485 to 480) instead of using the agreed rule to round up.',
  talk:'Ask: 485 is 5 from 480 and 5 from 490. What do we agree to do when it is a tie?'});
NEXT.misc({id:'rnd-hundred',c:'rnd-nearest',
  kid:'Nearest 10 means a ten like 490 or 500, not a hundred. Look at the tens either side of the number.',
  parent:'Your child rounds to the nearest hundred when asked for the nearest 10, or rounds to a ten that is not the closest.',
  talk:'Ask: what are the two tens either side of 496? Which one is closer?'});
NEXT.misc({id:'rnd-exact',c:'rnd-estimate',
  kid:'A rounded reading is not the exact weight. Weighing scales that show 500 g could hold a bag of any whole-gram weight from 495 g to 504 g.',
  parent:'Your child treats a rounded reading as the exact value, so weighing scales showing 500 g must mean exactly 500 g.',
  talk:'Ask: these weighing scales only show tens. What real weights might all show 500 g?'});
NEXT.misc({id:'rnd-cheat',c:'rnd-estimate',
  kid:'Rounding is not cheating. It is a quick, tidy way of saying about how much. A seller who needs the exact weight should use scales that show every gram.',
  parent:'Your child thinks that rounding, or a rounded reading, means someone has been dishonest.',
  talk:'Ask: when is a rounded number fine, and when do we need the exact one?'});
NEXT.misc({id:'rnd-bounds',c:'rnd-estimate',
  kid:'Weights from 495 g up to 504 g all show 500 g. So the lightest whole-gram bag showing 500 g is 495 g, not 490 g.',
  parent:'Your child thinks the lightest weight that rounds to 500 g is 490 g (the ten below) instead of 495 g (halfway).',
  talk:'Ask: which is the smallest whole number that rounds UP to 500? Why not 494?'});

NEXT.episode({
  id:'mkt-rounding',title:'The Wobbly Scales',world:'market',room:'2.6',age:'8+',scene:'market',guest:'plum',
  concepts:['rnd-nearest','rnd-estimate'],words:['rounding','estimate'],

  hook:[
    {who:'plum',face:'worry',say:'Oh dear, oh dear. I call my old weighing scales Wobbly Winnie, and now look at her. Is she a cheat? Have a plum. Have two.'},
    {who:'nibs',face:'smug',say:'A seagull fiddled with her. A very tall seagull. Squawk.'},
    {who:'juno',face:'think',say:'Operation Cherry. Riddle me this: Ms Kipper’s bag really weighs 496 g, but Winnie said 500 g. Is Winnie a fibber?'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! Look at the marks on the strip. There are only 480, 490, 500, 510 and 520. Where did 496 go?'},
    {who:'dot',face:'think',say:'Interesting! The pointer has marks only every 10 g. And a bag can weigh any number of grams in between.'},
    {who:'narrator',say:'Mr Plum puts the bag on the pan. The pointer wobbles to the left, wobbles to the right, and then rolls into one notch, like a ball in a dip.'},
    {who:'juno',face:'think',say:'Ms Kipper’s bag weighs 496 g. Which notch will it roll into, and why?'}
  ],

  predict:{q:'Ms Kipper’s bag really weighs 496 g. What will Mr Plum’s old weighing scales show?',c:'rnd-nearest',truth:'fivehundred',opts:[
    {k:'fivehundred',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#9fdc9f" stroke="#2a7a3a" stroke-width="5"/><text x="50" y="58" font-size="26" text-anchor="middle" fill="#17395c" font-weight="800">500</text></svg>',label:'500 g'},
    {k:'fourninety',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#f2c14e" stroke="#7a5a12" stroke-width="5"/><text x="50" y="58" font-size="26" text-anchor="middle" fill="#17395c" font-weight="800">490</text></svg>',label:'490 g',m:'rnd-down'},
    {k:'exact',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#cfe4f7" stroke="#3f87c9" stroke-width="5"/><text x="50" y="58" font-size="26" text-anchor="middle" fill="#17395c" font-weight="800">496</text></svg>',label:'496 g',m:'rnd-exact'}]},

  toyTip:'Pick a bag, press Weigh, then watch the pointer roll. Try +1 g and −1 g to move the weight, and turn on the 500 g zone.',

  toy:function(api){
    var S=api.state;
    S.real=496;S.shown=0;S.t=0;S.run=false;S.has=false;S.zone=false;S.p=500;S.wob=0;
    function X(g){return 20+(g-480)*12;}
    function CY(g){return 200+12*Math.cos(Math.PI*2*(g-480)/10);}
    function roundTen(g){return Math.floor((g+5)/10)*10;}
    function reset(r){S.real=r;S.run=false;S.has=false;S.t=0;S.p=500;}
    api.button('Ms Kipper’s bag',function(){reset(496);api.say('Ms Kipper’s bag: careful weight <b>496 g</b>. Press Weigh.','dot');});
    api.button('Mr Tern’s bag',function(){reset(504);api.say('Mr Tern’s bag: careful weight <b>504 g</b>. Press Weigh.','dot');});
    api.button('+1 g',function(){reset(Math.min(519,S.real+1));});
    api.button('−1 g',function(){reset(Math.max(481,S.real-1));});
    api.button('Weigh ▶',function(){
      S.shown=roundTen(S.real);S.run=true;S.has=false;S.t=0;S.p=500;
      if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    api.toggle('Show the 500 g zone',function(on){
      S.zone=on;
      if(on)api.say('Every weight from 495 g to 504 g shows 500 g. That is 10 weights: <b>5 light, 1 exact, 4 heavy</b>.','dot');
    });
    api.button('Start again',function(){reset(496);S.zone=false;});

    api.onTick(function(dt){
      if(!S.run)return;
      var b=S.t;S.t+=dt;
      var t=S.t,r=S.real,s=S.shown;
      if(t<.7){var e=t/.7;e=e*e*(3-2*e);S.p=500+(r-500)*e;}
      else if(t<1.4){S.p=r+Math.sin((t-.7)*18)*(1-(t-.7)/.7)*1.4;}
      else if(t<2){var f=(t-1.4)/.6;S.p=r+(s-r)*f*f;}
      else S.p=s;
      if(window.SFX&&b<1.4&&t>=1.4&&SFX.tap)SFX.tap();
      if(t>=2){
        S.run=false;S.has=true;S.p=s;
        api.ran({real:r,shown:s,diff:s-r});
        if(s===r)api.say('Plum’s scales show <b>'+s+' g</b>. Exactly right!','dot');
        else if(s>r)api.say('Plum’s scales show <b>'+s+' g</b>. The bag is light by <b>'+(s-r)+' g</b>.','juno');
        else api.say('Plum’s scales show <b>'+s+' g</b>. The bag is heavy by <b>'+(r-s)+' g</b>.','juno');
      }
    });

    api.onDraw(function(){
      var g,r=S.real;
      ctx.fillStyle='#fdf3d8';ctx.fillRect(0,0,520,340);
      txt('Careful weight: '+r+' g',260,24,24,'#17395c','center','800');
      /* pan with a bag */
      rr2(190,56,140,16,8);ctx.fillStyle='#cfd5db';ctx.fill();
      rr2(222,72,76,8,3);ctx.fillStyle='#9aa5ad';ctx.fill();
      circ(244,47,9,'#c8222e','#8a1018',2);circ(274,47,9,'#c8222e','#8a1018',2);
      /* result line */
      var l1='',l2='';
      if(S.run)l1='Wobble, wobble...';
      else if(S.has){
        l1='Plum’s scales: '+S.shown+' g';
        l2=S.shown===r?'Exactly right':(S.shown>r?'Light by '+(S.shown-r)+' g':'Heavy by '+(r-S.shown)+' g');
      }else{l1='Press Weigh';}
      txt(l1,260,102,24,'#17395c','center','800');
      if(l2)txt(l2,260,128,22,S.shown>r?'#b02a2a':(S.shown<r?'#2a7a3a':'#17395c'),'center','800');
      /* zone colours */
      if(S.zone){
        for(g=495;g<=504;g++){
          ctx.fillStyle=g<500?'#f2a0a0':(g===500?'#ffffff':'#9fdc9f');
          ctx.fillRect(X(g)-6,262,12,20);
        }
        ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.strokeRect(X(495)-6,262,120,20);
        txt('10 weights all show 500 g:',260,308,19,'#17395c','center','800');
        txt('5 light, 1 exact, 4 heavy',260,332,19,'#17395c','center','800');
      }
      /* gram strip: dips at tens, hilltops at halfway */
      ctx.beginPath();
      for(g=480;g<=520;g+=.25){var px=X(g),py=CY(g);if(g===480)ctx.moveTo(px,py);else ctx.lineTo(px,py);}
      ctx.strokeStyle='#8a5a2a';ctx.lineWidth=4;ctx.stroke();
      for(g=480;g<=520;g++){line2(X(g),CY(g)+6,X(g),CY(g)+(g%5===0?16:11),'#8a5a2a',g%5===0?3:1.5);}
      for(g=480;g<=520;g+=10)txt(String(g),X(g),244,19,'#17395c','center','800');
      /* the real weight flag */
      line2(X(r),CY(r)-28,X(r),CY(r)-6,'#3f87c9',3);
      txt(String(r),X(r),CY(r)-32,18,'#3f87c9','center','800');
      /* the pointer ball */
      if(S.run||S.has){
        var pp=Math.max(480,Math.min(520,S.p));
        circ(X(pp),CY(pp)-9,9,'#e2574c','#8a1018',2);
      }
    });
  },

  reveal:[
    {who:'dot',face:'think',say:function(E){return E.pred==='fivehundred'?'You said 500 g. Interesting! Let us see why the pointer chose it.':(E.pred==='fourninety'?'You said 490 g. Interesting! Let us see how near each notch is.':'You said 496 g. Interesting! But the pointer can only stop on a notch. Let us see which one.');}},
    {who:'pip',face:'wow',say:'It stopped at 500! But the bag is 496 g. The pointer fibbed!'},
    {who:'juno',face:'smug',say:'No fibbing, Pip. Count the steps: 496 is 6 g from 490 but only 4 g from 500. The pointer rolls to the NEAREST notch.'},
    {who:'dot',face:'happy',say:'That is {{rounding}} to the nearest 10 g. And if a weight is exactly halfway, like 495 g? It is as near to both. We agree on one rule: halfway rounds up.'},
    {who:'juno',face:'think',say:function(E){var L=E.last||{};
      if(!L.shown)return 'Every bag from 495 g to 504 g shows 500 g. That is 10 different weights, all hiding behind one number.';
      return 'On your last weigh, '+L.real+' g showed '+L.shown+' g. Every bag from 495 g to 504 g shows 500 g: 10 different weights, one number.';}},
    {who:'dot',face:'happy',say:'Count them: 495, 496, 497, 498, 499 are light. 500 is exact. 501, 502, 503, 504 are heavy. That is 5 light, 1 exact, 4 heavy.'},
    {who:'pip',face:'cheer',say:'So if the bags are spread out evenly, 100 bags give about 50 light, 10 exact and 40 heavy! That is what we found!'},
    {who:'dot',face:'happy',say:'Rounding also helps us {{estimate}}: round first, then work out about how much. 496 + 504 + 493 is about 500 + 500 + 490 = 1490 g. A quick check!'},
    {who:'narrator',scene:'cafe',fx:'tada',say:'At the café they check once more. Ms Kipper’s bag on the careful kitchen scales: 496 g. On Wobbly Winnie: 500 g. Nobody cheated. The old weighing scales rounded.'}
  ],

  why:[
    {q:'But WHY does halfway go up? Why not down?',a:'495 is exactly as near to 490 as to 500, so there is no nearer one. People agreed on one rule, go up, so that everybody gets the same answer.'},
    {q:'But WHY is rounding not cheating? Ms Kipper still got less!',a:'Rounding is a quick way to say about how much. Some bags were light and some were heavy, so they nearly balance out. But a seller should know the true weight, so Mr Plum gets scales that show every gram.'},
    {q:'But WHY do we estimate?',a:'To check an answer fast. If you estimate about 1490 g, then 1493 g is sensible, but 149 g or 14930 g is clearly wrong.'}
  ],

  worked:{intro:'Watch me round a weight. Then you help me with one. Then you do one on your own!',
    q:'Round 493 g to the nearest 10 g.',
    steps:['The tens either side: 490 and 500.','493 is 3 g from 490 and 7 g from 500.','490 is nearer, so 493 g rounds to 490 g.'],
    a:'493 g -> 490 g.'},
  fade:[
    {q:'Round 496 g to the nearest 10 g.',
      steps:['The tens either side: 490 and 500.','496 is 6 g from 490 and 4 g from 500.','500 is nearer, so 496 g rounds to 500 g.'],blank:2,
      ask:{type:'num',c:'rnd-nearest',q:'Finish the last step: what is 496 g to the nearest 10 g?',a:500,unit:'g',min:480,max:520,step:10,wrong:{'490':'rnd-down'},
        hint:'Which is nearer: 4 g away or 6 g away?',why:'496 is 4 g from 500 and 6 g from 490. The nearer ten is 500.'}},
    {q:'Round 485 g to the nearest 10 g.',
      steps:['Tens either side: 480 and 490.','485 is 5 g from each: exactly halfway.','Halfway rounds up: 490 g.'],
      ask:{type:'num',c:'rnd-nearest',q:'What is 485 g to the nearest 10 g?',a:490,unit:'g',min:470,max:510,step:10,wrong:{'480':'rnd-halfdown'},
        hint:'485 is exactly halfway. What do we agree to do at halfway?',why:'485 is 5 g from 480 and 5 g from 490. Halfway rounds up, so the answer is 490 g.'}}
  ],

  turn:[
    {type:'teach',c:'rnd-nearest',uses:['rounding'],
      q:'Nibs says: “496 g rounds to 490 g. Just chop the 6 off! Squawk.” What do we teach him?',
      opts:['500 g: 496 is nearer 500 than 490',{t:'He is right: chop off the 6',m:'rnd-down'},{t:'400 g: look at the hundreds',m:'rnd-hundred'}],a:0,
      why:'We pick the nearer ten. 496 is 4 from 500 and 6 from 490, so it rounds to 500. We want a ten, not a hundred.'},
    {type:'num',c:'rnd-nearest',q:'Round 512 g to the nearest 10 g.',a:510,unit:'g',min:480,max:530,step:10,wrong:{'520':'rnd-up'},
      hint:'512 is 2 g from 510 and 8 g from 520.',
      why:'512 is only 2 g from 510 but 8 g from 520. Rounding does not always go up: 510 is nearer.'},
    {c:'rnd-nearest',q:'A bag weighs exactly 505 g. What do Plum’s old weighing scales show?',
      opts:['510 g, because halfway goes up',{t:'500 g, because halfway goes down',m:'rnd-halfdown'},{t:'505 g, the exact weight shown',m:'rnd-exact'}],a:0,
      why:'505 is halfway between 500 and 510. Halfway rounds up, so the old weighing scales show 510 g. They only stop on tens.'},
    {c:'rnd-estimate',uses:['estimate'],q:'Estimate 496 g + 504 g + 493 g. Round each to the nearest 10 g first.',
      opts:['1490 g, rounding each one',{t:'1480 g, rounding every one down',m:'rnd-down'},{t:'1510 g, rounding every one up',m:'rnd-up'}],a:0,
      why:'496 rounds to 500, 504 rounds to 500, and 493 rounds to 490. 500 + 500 + 490 = 1490 g.'},
    {type:'fill',c:'rnd-estimate',uses:['rounding'],q:'Plum’s scales did not cheat. They used ___ to the nearest 10 g.',
      bank:['rounding',{t:'cheating',m:'rnd-cheat'},'adding'],a:'rounding',
      why:'The pointer rolls to the nearest 10 g notch. That is rounding, and it is not cheating.'},
    {type:'num',c:'rnd-estimate',hard:true,q:'Brain-buster: Plum’s old weighing scales show 500 g. What is the lightest whole-gram weight the bag could really be?',a:495,unit:'g',min:480,max:510,step:1,wrong:{'490':'rnd-bounds','500':'rnd-exact'},
      hint:'Which weights roll to the 500 mark? Use the 500 g zone.',
      why:'495 g is halfway, so it rounds up to 500. 494 g is nearer to 490. So 495 g is the lightest, not 490 g.'},
    /* transfer: the same idea in a new, everyday place */
    {type:'num',c:'rnd-nearest',transfer:true,q:'A car park has 247 cars. To the nearest 10, about how many cars is that?',a:250,unit:'cars',min:200,max:300,step:10,wrong:{'240':'rnd-down'},
      hint:'247 is 7 from 240 and 3 from 250.',
      why:'247 is 3 from 250 but 7 from 240. The nearer ten is 250, so there are about 250 cars.'}
  ],

  more:[
    {type:'num',c:'rnd-nearest',q:'Round 374 g to the nearest 10 g.',a:370,unit:'g',min:0,max:1000,step:10,wrong:{'380':'rnd-up','400':'rnd-hundred'},
      why:'374 is 4 g from 370 and 6 g from 380. The nearer ten is 370.'},
    {c:'rnd-nearest',q:'What is 865 g rounded to the nearest 10 g?',
      opts:[{t:'860 g, as halfway goes down',m:'rnd-halfdown'},'870 g, as halfway goes up',{t:'900 g, the nearest hundred',m:'rnd-hundred'}],a:1,
      why:'865 is halfway between 860 and 870. Halfway rounds up, so it is 870 g.'},
    {type:'num',c:'rnd-estimate',q:'A basket holds three fish: 302 g, 199 g and 148 g. Round each to the nearest 10 g. About how much do they weigh together?',a:650,unit:'g',min:0,max:2000,step:10,wrong:{'630':'rnd-down'},
      why:'The weights round to 300 g, 200 g and 150 g. 300 + 200 + 150 = 650 g.'},
    {c:'rnd-estimate',q:'Mr Plum’s old weighing scales only show tens. They show 320 g. What could be true about the bag?',
      opts:[{t:'It must be exactly 320 g, as it shows',m:'rnd-exact'},{t:'It could be 311 g, which is near 320 g',m:'rnd-bounds'},'It could be 318 g, which rounds up to 320'],a:2,
      why:'318 is nearer to 320 than to 310, so it shows 320 g. But 311 is nearer to 310.'}
  ],
  recall:[
    {type:'num',c:'pct-of',q:'What is 10% of 30 crabs?',a:3,unit:'crabs',min:0,max:30,step:1,wrong:{'10':'pct-alwaysten'},
      hint:'10% is a tenth.',
      why:'10% is a tenth. Share 30 into 10 equal groups: 3 in each. So 10% of 30 is 3.'},
    {c:'cmp-signs',q:'Which of these is true?',
      opts:['0.4 < 0.5, 4 tenths is under 5 tenths',{t:'0.4 > 0.5, the point faces the bigger',m:'cmp-signflip'},'0.4 = 0.5, both are under 1'],a:0,
      why:'0.4 is 40 hundredths and 0.5 is 50 hundredths. 40 is less than 50, so 0.4 < 0.5. The open side of the sign faces the bigger number, not the point.'},
    {c:'dec-hundredths',q:'Write 9p in pounds.',
      opts:['£0.09, 9 hundredths',{t:'£0.9, no zero needed',m:'dec-zeroplace'},{t:'£9, the same digit',m:'dec-nopoint'}],a:0,
      hint:'0 pounds, 0 ten-pences, 9 pennies.',
      why:'9p is 0 pounds, 0 tenths and 9 hundredths: £0.09. The 0 holds the empty tenths place.'}
  ],

  gadget:{id:'honest-scales',name:'Honest Scales',line:'Shows every gram, and the nearest 10 g underneath. No more wobbles.'},

  next:{beats:[
    {who:'plum',face:'cheer',say:'Nobody cheated! My old scales round to the nearest 10 g. From now on: the Honest Scales, and if in doubt, one extra cherry.'},
    {who:'narrator',say:'Mr Plum ticks the last complaint. He gives every customer in the book a free plum, and Nibs a free fish.'},
    {who:'nibs',face:'happy',say:'A fish! Not chips. Still very good. Squawk.'},
    {who:'pip',face:'think',say:'What is that poster on the stall? <b>Sandcastle Contest next Saturday. Judge: Hector Pail.</b>'},
    {who:'dot',face:'happy',say:'Hector measures everything, even more than I do. Bring your buckets!'}
  ],teaser:'Coming soon: The Sandcastle Contest'}
});
})();
