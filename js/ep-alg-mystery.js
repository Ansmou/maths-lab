/* Maths Lab, World 6, chapter 3 (room 6.3): The Mystery Number. A cup hides pebbles; undo the + 3, then check. NO letters for numbers.
   Toy numbers: P1 cup + 3 = 10 -> 7 (10 - 3 = 7); P2 cup + 8 = 12 -> 4; P3 10 = cup + 4 -> 6 (the total comes first);
   P4 cup - 2 = 6 -> 8 (2 tipped out, 6 left inside). The toy treats every pebble as the same size. */
(function(){
PL.word({id:'unknown',ur:'نامعلوم عدد',w:'unknown',say:'un-NOHN',room:'6.3',
  mean:'A number we do not know yet. In the toy, the cup hides it. We can still work it out from the other numbers in the puzzle.',
  ex:'In cup + 3 = 10, the number of pebbles under the cup is the unknown. It turned out to be 7.',
  root:'From old English: "un" means not, and "known" means we know it.',
  formal:'An unknown is a quantity whose value has not been found yet.'});
PL.word({id:'equals-sign',ur:'برابر کا نشان',w:'equals sign',say:'EE-kwulz sine',room:'6.3',
  mean:'The sign = . It says that the two sides are the same amount. It does not mean "the answer comes next".',
  ex:'In 10 = cup + 4, the 10 comes first, and the puzzle still makes sense, because both sides are the same amount.',
  root:'First drawn in a book in 1557: two short lines of the same length, because nothing is more alike than two lines the same.',
  formal:'The equals sign shows that the expression on its left has the same value as the expression on its right.'});

NEXT.concept({id:'mys-cup',name:'The cup hides a number',world:'recipe',room:'6.3',
  sum:'A cup can hide a number we do not know yet. In cup + 3 = 10, take the 3 away from 10 to find it: 10 − 3 = 7. Check by putting the 3 back: 7 + 3 = 10.',
  dinner:'Hide some coins in a cup and add 4 loose ones: 11 in all. How many were in the cup? Check by putting 4 back.',
  home:'Put a pile of pebbles under a cup, add loose ones beside it, and tell a friend the total. Can they work out what is hidden before they lift the cup?'});
NEXT.concept({id:'mys-equals',name:'Equals means the same amount',world:'recipe',room:'6.3',
  sum:'The equals sign says both sides are the same amount. 10 = cup + 3 says exactly what cup + 3 = 10 says. The total may come first.',
  dinner:'Is 9 = 4 + 5 true? Is it still true if we write it the other way round, 4 + 5 = 9?',
  home:'Make a level tray with sticky notes: 9 on one side and 4 + 5 on the other. Swap the sides. Is it still level?'});

NEXT.misc({id:'mys-addall',c:'mys-cup',
  kid:'The cup is not the total of the two numbers you can see. If the cup held 13, then 13 and the 3 loose pebbles would make 16, not 10.',
  parent:'Children add the numbers they see (10 + 3 = 13) instead of undoing the loose amount.',
  talk:'Ask: if the cup held 13 and there are 3 loose pebbles, how many pebbles is that? Does it match 10?'});
NEXT.misc({id:'mys-total',c:'mys-cup',
  kid:'The 10 is the total of the cup AND the loose pebbles. The cup alone holds less, because the 3 loose pebbles are part of the 10.',
  parent:'Children say the hidden amount equals the total given in the puzzle.',
  talk:'Ask: if the cup held 10, and 3 more are beside it, how many pebbles would there be in all?'});
NEXT.misc({id:'mys-cupone',c:'mys-cup',
  kid:'A cup is not one pebble. It hides a pile of pebbles, and we have to find out how big the pile is.',
  parent:'Children treat the hidden thing as 1 and compute cup + 3 = 4.',
  talk:'Ask: if the cup hid 1 pebble, would cup + 3 make 10? What does the 10 tell us?'});
NEXT.misc({id:'mys-equalsnext',c:'mys-equals',
  kid:'The equals sign does not mean "the answer comes next". It means both sides are the same amount, so the total can come first.',
  parent:'Children read = as an instruction to calculate, so they reject puzzles with the total on the left.',
  talk:'Ask: 9 = 4 + 5. Is that true? Which side is bigger?'});
NEXT.misc({id:'mys-takeorder',c:'mys-cup',
  kid:'If 4 pebbles were tipped OUT of the cup and 6 are left, we put the 4 back: 6 + 4 = 10. Taking 4 from 6 does not make sense.',
  parent:'Children subtract in the order the numbers appear (6 − 4) when the cup minus a number is given.',
  talk:'Ask: you took 4 sweets out of a bag and 6 are left. How many were in the bag at the start?'});
NEXT.misc({id:'mys-twocups',c:'mys-equals',
  kid:'In one puzzle, two cups that look the same hide the same number. If they could hide different numbers, the puzzle could not be worked out.',
  parent:'Children allow two identical unknowns in one puzzle to take different values.',
  talk:'Ask: cup + cup = 10 and both cups are the same. How many in each?'});

function numIcon(t){return '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="48" font-weight="700" text-anchor="middle" fill="#17395c">'+t+'</text></svg>';}

NEXT.episode({
  id:'alg-mystery',title:'The Mystery Number',world:'recipe',room:'6.3',age:'8+',scene:'workshop',
  concepts:['mys-cup','mys-equals'],words:['unknown','equals-sign'],
  hook:[
    {who:'narrator',say:'In the workshop, Dot has turned a blue cup upside down on the bench, right next to Pip’s crab bucket. Beside the cup lie 3 loose pebbles. Across the bench lie 10 more in a row.'},
    {who:'dot',face:'happy',say:'I built line 3 with pebbles from Pip’s bucket. The cup hides some of them. How many? Also, 4 cm of snow on the sill. I measured.'},
    {who:'nibs',face:'smug',say:'I will just peek under it. Squawk.'},
    {who:'dot',face:'think',say:'No peeking until you have worked it out, Nibs.'},
    {who:'narrator',say:'Nibs looks very hard at the ceiling.'},
    {who:'pip',face:'cheer',say:'Easy! A cup plus 3 is 4. One cup, 3 pebbles. Four!'},
    {who:'juno',face:'think',say:'Hmm. Riddle me this: if the cup is just one thing, why does the other side show 10?'},
    {who:'pip',face:'worry',say:'The cup plus 3 pebbles makes 10 pebbles. But I cannot see inside the cup! How can we find out what is hidden?'}
  ],
  predict:{q:'cup + 3 = 10. How many pebbles hide in the cup?',c:'mys-cup',truth:'p7',opts:[
    {k:'p7',label:'7',icon:ART.prop('mystery-cup')},
    {k:'p13',label:'13',icon:numIcon('13'),m:'mys-addall'},
    {k:'p10',label:'10',icon:numIcon('10'),m:'mys-total'}]},
  toyTip:'Pick a number with Your guess, press Try my guess, then press Lift the cup. Next puzzle brings new cups.',
  toy:function(api){
    var S=api.state;
    var BENCH=214;
    var PZ=[
      {k:'add',n:3,t:10,a:7,title:'cup + 3 = 10',undo:'Undo: 10 − 3 = 7'},
      {k:'add',n:8,t:12,a:4,title:'cup + 8 = 12',undo:'Undo: 12 − 8 = 4'},
      {k:'swap',n:4,t:10,a:6,title:'10 = cup + 4',undo:'Undo: 10 − 4 = 6'},
      {k:'sub',n:2,t:6,a:8,title:'cup − 2 = 6',undo:'Undo: put 2 back. 6 + 2 = 8'}
    ];
    S.t=0;S.p=0;S.guess=0;S.undo=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function clear(){S.tried=null;S.lt=0;S.lifting=false;S.lifted=false;S.l1='Guess how many pebbles hide in the cup.';S.l2='Then try it, or lift the cup.';}
    clear();
    function peb(i){return ['#8d99a6','#a89a8a','#7f8c99'][i%3];}
    function pebs(n,x,yb,per,sp,r,dashFrom){
      var i,cx,cy;
      for(i=0;i<n;i++){
        cx=x+r+(i%per)*sp;cy=yb-Math.floor(i/per)*(sp+2);
        if(dashFrom!==undefined&&i>=dashFrom){circ(cx,cy,r,'rgba(255,255,255,.35)','#c0392b',2);}
        else circ(cx,cy,r,peb(i),'#55606c',2);
      }
    }
    api.stepper('Your guess',0,12,0,function(v){S.guess=v;});
    api.button('Try my guess',function(){
      if(S.lifting){snd('thud');return;}
      var P=PZ[S.p],g=S.guess,val,e;
      S.lifted=false;S.lt=0;S.tried=g;
      if(P.k==='sub'){
        if(g<P.n){S.l1='Only '+g+' in the cup, so '+P.n+' cannot tip out.';S.l2='Too few!';snd('boing');return;}
        val=g-P.n;e=g+' − '+P.n+' = '+val;
      }else{val=g+P.n;e=g+' + '+P.n+' = '+val;}
      S.l1=e+', and the other side is '+P.t+'.';
      if(val===P.t){S.l2='Same on both sides!';snd('ok');}
      else if(val<P.t){S.l2='Too few!';snd('boing');}
      else{S.l2='Too many!';snd('boing');}
    });
    api.button('Lift the cup ▶',function(){
      if(S.lifting){snd('thud');return;}
      S.tried=null;S.lifted=false;S.lt=0;S.lifting=true;
      S.l1='Lifting...';S.l2='';snd('whoosh');
    },'go big');
    api.button('Next puzzle',function(){S.p=(S.p+1)%PZ.length;clear();snd('tap');});
    api.toggle('Show the undo',function(on){S.undo=on;});
    api.button('Start again',function(){S.p=0;clear();snd('tap');});

    api.onTick(function(dt){
      S.t+=dt;
      if(S.lifting){
        S.lt+=dt;
        if(S.lt>=1){
          var P=PZ[S.p],e;
          S.lt=1;S.lifting=false;S.lifted=true;snd('ding');
          if(P.k==='sub')e=P.a+' − '+P.n+' = '+P.t;
          else if(P.k==='swap')e=P.t+' = '+P.a+' + '+P.n;
          else e=P.a+' + '+P.n+' = '+P.t;
          S.l1='The cup hid '+P.a+' pebbles.';S.l2=e+'. Checked!';
          api.ran({puzzle:S.p+1,hidden:P.a,guess:S.guess});
          api.say('The cup hid '+P.a+'. Did your guess match?','dot');
        }
      }
    });

    function drawCup(x,lift,alpha){
      ctx.save();ctx.globalAlpha=alpha;ctx.translate(0,-lift*56);
      ctx.beginPath();ctx.moveTo(x+12,BENCH-62);ctx.lineTo(x+58,BENCH-62);ctx.lineTo(x+70,BENCH);ctx.lineTo(x,BENCH);ctx.closePath();
      ctx.fillStyle='#4a86d8';ctx.fill();ctx.strokeStyle='#2d5da3';ctx.lineWidth=3;ctx.stroke();
      txt('?',x+35,BENCH-20,32,'#ffffff','center','800');
      ctx.restore();
    }
    function drawGlass(x,g){
      ctx.beginPath();ctx.moveTo(x,BENCH-62);ctx.lineTo(x+70,BENCH-62);ctx.lineTo(x+60,BENCH);ctx.lineTo(x+10,BENCH);ctx.closePath();
      ctx.fillStyle='rgba(120,170,230,.2)';ctx.fill();ctx.strokeStyle='#4a86d8';ctx.lineWidth=3;ctx.stroke();
      pebs(g,x+8,BENCH-8,5,13,6);
    }
    function drawCupSide(P,x){
      var lx=x+104,w=Math.min(4,P.n)*24;
      if(S.lifting||S.lifted){
        var a=P.a;
        pebs(a,x+4,BENCH-10,4,17,8,P.k==='sub'?a-P.n:undefined);
        drawCup(x,S.lt,1-S.lt*.55);
      }else if(S.tried!==null){drawGlass(x,S.tried);}
      else drawCup(x,0,1);
      txt(P.k==='sub'?'−':'+',x+87,BENCH-14,34,'#17395c','center','800');
      if(P.k==='sub'){
        pebs(P.n,lx,BENCH-12,4,24,9,0);
        txt('tip out '+P.n,lx+w/2,BENCH+28,17,'#3a2415','center','700');
      }else{
        pebs(P.n,lx,BENCH-12,4,24,9);
        txt(P.n+' loose',lx+w/2-4,BENCH+28,17,'#3a2415','center','700');
      }
      txt(S.lifted?'hid '+P.a:'cup',x+35,BENCH+28,17,'#3a2415','center','800');
    }
    function drawTotal(P,x){
      pebs(P.t,x,BENCH-12,6,24,9);
      txt(P.t+' pebbles',x+Math.min(6,P.t)*12-3,BENCH+28,17,'#3a2415','center','700');
    }
    api.onDraw(function(){
      var P=PZ[S.p],g=ctx.createLinearGradient(0,0,0,BENCH);
      g.addColorStop(0,'#e9f2f8');g.addColorStop(1,'#cfe3f1');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#d9b27c';ctx.fillRect(0,BENCH,520,46);
      ctx.fillStyle='#b98550';ctx.fillRect(0,BENCH,520,6);
      txt('Puzzle '+(S.p+1)+' of '+PZ.length,12,20,17,'#5b7391','left','700');
      txt(P.title,260,50,30,'#17395c','center','800');
      if(S.undo){panel(60,58,400,34,'rgba(255,248,214,.95)','#e0b84f');txt(P.undo,260,82,20,'#7a4a00','center','800');}
      if(P.k==='swap'){drawTotal(P,24);drawCupSide(P,290);}
      else{drawCupSide(P,24);drawTotal(P,292);}
      txt('=',262,BENCH-12,46,'#17395c','center','800');
      panel(10,272,500,60,'rgba(255,253,246,.95)',null);
      txt(S.l1,260,298,19,'#17395c','center','800');
      txt(S.l2,260,322,19,(S.l2.indexOf('Same')===0||S.l2.indexOf('Checked')>=0||S.l2.indexOf('Checked')>0)?'#1f8a4c':'#b0452d','center','800');
    });
    api.cleanup=function(){S.lifting=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='p7')return 'You said 7. Yes! Lift the cup and count: 7 pebbles, and 7 + 3 = 10.';
      if(E.pred==='p13')return 'You said 13. Interesting! Let us check. If the cup held 13, then 13 and 3 loose pebbles would be 16, not 10.';
      return 'You said 10. Interesting! Let us check. The 10 pebbles are the cup AND the 3 loose ones together, so the cup holds less than 10.';
    }},
    {who:'narrator',say:function(E){
      var L=E.last||{};
      if(L.hidden===7)return 'You lifted the cup on puzzle 1: 7 pebbles. The 7 and the 3 loose pebbles make the 10 on the other side.';
      return 'In puzzle 1, the cup hides 7 pebbles. The 7 and the 3 loose pebbles make the 10 on the other side.';
    }},
    {who:'juno',face:'think',say:'Here is how to find it without peeking. Take the 3 loose pebbles away from the 10: 10 − 3 = 7. Then check by putting them back: 7 + 3 = 10.'},
    {who:'dot',face:'happy',say:'A number that is hidden, like the pebbles under the cup, is called an {{unknown}}. We can work it out from the numbers we can see.'},
    {who:'pip',face:'wow',say:'And the = in the middle is a level tray! Both sides have the same amount.'},
    {who:'dot',face:'think',say:'Yes. The {{equals-sign}} says both sides are the same amount. It does not say "the answer comes next". Try puzzle 3: it starts with the 10. The cup still hides a number.'},
    {who:'nibs',face:'smug',say:'I knew it was pebbles all along. Squawk.'}
  ],
  why:[
    {q:'But WHY do we take the 3 away from the 10?',a:'The 10 pebbles are the cup’s pebbles and the 3 loose ones together. Take the 3 loose ones off, and the pebbles that are left are the cup’s: 10 − 3 = 7.'},
    {q:'But WHY can the 10 come first, like 10 = cup + 4?',a:'The equals sign is like a level tray. Both sides are the same amount, so it does not matter which side you read first. 10 = cup + 4 says the same as cup + 4 = 10.'},
    {q:'But WHY must two cups that look the same hold the same number?',a:'That is Madame Crumb’s rule: in one puzzle, the same cup means the same number. If two cups could be different, we could not work out what they hold.'}
  ],
  worked:{q:'A box hides some shells. box + 5 = 12. How many shells are in the box?',
    steps:['Both sides are the same amount: 12.','Take the 5 loose shells away: 12 − 5 = 7.','Check: 7 + 5 = 12.'],
    a:'7 shells'},
  fade:[
    {q:'box + 4 = 13',steps:['Both sides: 13.','Take the 4 away: 13 − 4 = 9.','Check: 9 + 4 = 13.'],blank:1,
      ask:{type:'num',q:'How many in the box?',a:9,min:0,max:20,step:1,wrong:{'17':'mys-addall','13':'mys-total'},hint:'Take the loose ones away from 13.',why:'13 − 4 = 9. Check: 9 + 4 = 13.'}},
    {q:'14 = bag + 6',steps:['Both sides: 14.','14 − 6 = 8.','Check: 8 + 6 = 14.'],
      ask:{type:'num',q:'How many in the bag?',a:8,min:0,max:20,step:1,wrong:{'20':'mys-addall','14':'mys-total'},hint:'The total is on the left this time.',why:'14 − 6 = 8. Check: 8 + 6 = 14.'}}
  ],
  turn:[
    {type:'teach',c:'mys-cup',uses:['unknown'],q:'Nibs says: "cup + 3 = 10. Add them: 13 in the cup! Squawk." What do you tell him?',
      opts:['7: undo the + 3, so 10 − 3',{t:'13: add the numbers',m:'mys-addall'},{t:'10: the cup is the total',m:'mys-total'},{t:'4: a cup is just 1',m:'mys-cupone'}],a:0,
      why:'The 3 loose pebbles are part of the 10. Take them away: 10 − 3 = 7. Check: 7 + 3 = 10.'},
    {type:'num',c:'mys-cup',uses:['unknown'],q:'cup + 9 = 15. How many in the cup?',a:6,min:0,max:25,step:1,wrong:{'24':'mys-addall','15':'mys-total'},hint:'What do you add to 9 to make 15?',
      why:'Take the 9 away from 15: 15 − 9 = 6. Check: 6 + 9 = 15.'},
    {c:'mys-equals',uses:['equals-sign'],q:'Juno writes 12 = cup + 5. Is that allowed?',
      opts:['Yes: both sides are the same',{t:'No: the answer must come last',m:'mys-equalsnext'},{t:'Only if the cup holds 12',m:'mys-total'}],a:0,
      why:'The equals sign means both sides are the same amount. 12 = cup + 5 says the same as cup + 5 = 12. The cup holds 12 − 5 = 7.'},
    {type:'num',c:'mys-cup',q:'Pip tips 4 pebbles out of a cup. 6 are left inside. How many were in the cup?',a:10,min:0,max:20,step:1,wrong:{'2':'mys-takeorder','6':'mys-total'},hint:'Put the 4 back.',
      why:'The 4 that came out and the 6 left inside were all in the cup: 6 + 4 = 10.'},
    {c:'mys-equals',q:'In one puzzle, cup + cup = 10, with two cups that look the same. What is in each?',
      opts:['5 in each cup',{t:'3 and 7 in them',m:'mys-twocups'},{t:'10 in each cup',m:'mys-total'}],a:0,
      why:'Two cups that look the same in one puzzle hold the same number. 5 + 5 = 10.'},
    {type:'num',c:'mys-cup',transfer:true,q:'A closed bag of marbles and 8 loose marbles make 20 marbles in all. How many are in the bag?',a:12,min:0,max:30,step:1,wrong:{'28':'mys-addall','20':'mys-total'},hint:'Take the loose marbles away from 20.',
      why:'20 − 8 = 12. Check: 12 + 8 = 20.'},
    {type:'num',c:'mys-cup',hard:true,q:'cup + cup + 3 = 11, with two cups that look the same. What is in each cup?',a:4,min:0,max:20,step:1,wrong:{'14':'mys-addall'},hint:'Take the 3 away first. Then share between the two cups.',
      why:'Take the 3 away: 11 − 3 = 8. Two cups share 8: 4 each. Check: 4 + 4 + 3 = 11.'}
  ],
  more:[
    {type:'num',c:'mys-cup',q:'cup + 14 = 30. How many pebbles are in the cup?',a:16,unit:'pebbles',min:0,max:50,step:1,wrong:{'44':'mys-addall','30':'mys-total'},hint:'Take the 14 away from 30.',
      why:'Take the 14 loose pebbles away: 30 − 14 = 16. Check: 16 + 14 = 30.'},
    {c:'mys-cup',q:'cup + 6 = 13. How do you find what is in the cup?',
      opts:[{t:'13 + 6, add the two numbers',m:'mys-addall'},'13 − 6, take the loose ones',{t:'No sum: the cup holds 13',m:'mys-total'}],a:1,
      why:'The 13 is the cup and the 6 loose pebbles together. 13 − 6 = 7 pebbles are in the cup.'},
    {type:'num',c:'mys-equals',q:'23 = cup + 8. How many pebbles are in the cup?',a:15,unit:'pebbles',min:0,max:40,step:1,wrong:{'31':'mys-addall','23':'mys-total'},hint:'Both sides are the same amount.',
      why:'23 = cup + 8 says the same as cup + 8 = 23. So the cup holds 23 − 8 = 15.'},
    {c:'mys-equals',q:'What does the = sign tell you in 17 = cup + 8?',
      opts:[{t:'The answer comes after it',m:'mys-equalsnext'},'The left side is the bigger one','Both sides are the same amount'],a:2,
      why:'The equals sign is like a level tray. 17 on one side is the same amount as the cup and 8 on the other.'}
  ],
  recall:[
    {type:'num',c:'rat-scale',q:'One tray needs 2 eggs. How many eggs for 3 trays?',a:6,min:0,max:12,step:1,wrong:{'4':'rat-addsame'},hint:'2 for every tray.',
      why:'3 trays need 3 lots of 2 eggs: 2 + 2 + 2 = 6.'},
    {c:'rat-parts',q:'Juice is 4 : 1, orange to water. What does the 4 mean?',
      opts:['4 cups of orange for every 1 of water',{t:'4 cups of water for every 1 cup of orange',m:'rat-order'},{t:'Water is 1 cup out of every 4 cups of juice',m:'rat-partwhole'}],a:0,
      why:'The order matters: orange first. 4 : 1 means 4 cups of orange for every 1 cup of water.'},
    {c:'seq-continue',q:'The numbers go 30, 25, 20... What comes next?',
      opts:['15: it goes down in 5s',{t:'35: the numbers go up',m:'seq-downup'},{t:'21: one more than 20',m:'seq-counton1'}],a:0,
      why:'Each number is 5 less than the one before: 20 − 5 = 15.'}
  ],
  gadget:{id:'mystery-cup',name:'Mystery Cup',line:'Work it out first, then lift. Pip lifts it first. Every time.'},
  next:{beats:[
    {who:'narrator',say:'The cup hides 7 pebbles, so line 3 says 7 spoons of milk. Juno writes it in her notebook.'},
    {who:'juno',face:'think',say:'Line 4 is a machine. A number goes IN, the card says + 7, and 25 comes OUT. The IN number is under a blob of flour.'},
    {who:'pip',face:'wow',say:'Madame Crumb has a real machine like that, by the oven!'},
    {who:'narrator',scene:'bakery',say:'At the bakery, an old brass Recipe Machine stands by the Duchess. It has an IN slot, a card slot and an OUT chute.'}
  ],teaser:'The machine that runs backwards'}
});
})();
