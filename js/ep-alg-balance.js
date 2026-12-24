/* Maths Lab, World 6, chapter 5 (room 6.5): The Balancing Tray. A level tray = same weight; do the same to BOTH sides; take the loose
   cherries off both sides until the bag is alone. No letters for numbers in this chapter.
   Toy numbers: P1 bag + 5 vs 17 -> 5 off both, bag alone vs 12, bag holds 12. P2 bag + 3 vs 9 -> 3 off both, bag vs 6, bag holds 6.
   P3 two bags + 2 vs 14 -> 2 off both, two bags vs 12, 6 each. The toy treats every cherry as the same weight and the paper bag as weightless. */
(function(){
PL.word({id:'solve',w:'solve',say:'SOLV',room:'6.5',
  mean:'To find the hidden number in a puzzle. On the tray, you take the same loose things off both sides until the bag is alone, and the other side shows what is in it.',
  ex:'We took 5 cherries off both sides, and the bag balanced 12 cherries. That solved the puzzle.',
  root:'From a Latin word meaning "to loosen" or "to untie", like undoing a knot.',
  formal:'To solve a problem is to find the value that makes it true.'});

NEXT.concept({id:'bal-same',name:'Level means the same weight',world:'recipe',room:'6.5',
  sum:'A level tray means both sides weigh the same. If you do the same thing to both sides, such as taking 5 cherries off each, it stays level. Taking from one side only tips it.',
  dinner:'A level tray has 8 coins on the left and 8 on the right. Take 3 off the left only. What happens? What keeps it level?',
  home:'Hold a ruler on a pencil as a seesaw, with a pile of the same kind of coin on each end, equally far from the pencil. Take the same number off each side and watch.'});
NEXT.concept({id:'bal-solve',name:'Take the same off both sides',world:'recipe',room:'6.5',
  sum:'To find what is in a bag, take the same loose cherries off both sides until the bag is alone. The other side then shows what the bag holds.',
  dinner:'A bag and 4 plums balance 10 plums. How many plums are in the bag? What did you take away from each side?',
  home:'Hide some coins in a small bag, put the bag and 3 loose coins on one end of a seesaw. Add coins to the other end until it is level. Use one kind of coin. How many are hidden?'});

NEXT.misc({id:'bal-oneside',c:'bal-same',
  kid:'Taking from only one side tips the tray. To keep it level, take the same from BOTH sides.',
  parent:'Children think an operation on one side leaves a balance unchanged.',
  talk:'Ask: a level tray, and you lift 5 cherries off the left. Is the left side now heavier or lighter than before?'});
NEXT.misc({id:'bal-addside',c:'bal-same',
  kid:'If the left got lighter, adding to the right tips it even more. To keep a tray level, do the same to both sides.',
  parent:'Children respond to an imbalance by adding or removing on the wrong side instead of doing the same to both sides.',
  talk:'Ask: if the left is lighter after you take cherries away, does taking cherries off the right help, or make it worse?'});
NEXT.misc({id:'bal-tiltbag',c:'bal-solve',
  kid:'A paper bag can hold lots of cherries. When the tray is level, the bag weighs as much as the extra things on the other side.',
  parent:'Children think the hidden quantity must be zero or tiny because it looks like one object.',
  talk:'Ask: if a bag and 2 buns balance 9 buns, can the bag be empty? Why not?'});
NEXT.misc({id:'bal-bagall',c:'bal-solve',
  kid:'The bag does not hold the whole other side. The 5 loose cherries on the left are part of the weight, so take them off both sides first.',
  parent:'Children give the total of the other side (17) as the hidden amount and ignore the loose items.',
  talk:'Ask: if a bag and 5 cherries balance 17 cherries, can the bag hold all 17? What about the 5 beside it?'});
NEXT.misc({id:'bal-addall',c:'bal-solve',
  kid:'We take the loose cherries away, we do not add them. Adding 5 and 17 gives a number bigger than anything on the tray.',
  parent:'Children add the two numbers they see instead of subtracting the loose items.',
  talk:'Ask: can a bag hold more than the whole 17 cherries on the other side?'});
NEXT.misc({id:'bal-twobags',c:'bal-solve',
  kid:'Two same bags share the weight. After taking the loose cherries off, the two bags together balance the other side, so each bag holds half.',
  parent:'Children assign the whole remainder to each of two bags.',
  talk:'Ask: two same bags balance 12 cherries. Does each bag hold 12, or do the two together hold 12?'});
NEXT.misc({id:'bal-heavyside',c:'bal-same',
  kid:'A tray weighs weight, not things. A side with fewer things can be just as heavy if one thing, like a bag, holds a lot.',
  parent:'Children assume that the side with more objects must be heavier.',
  talk:'Ask: is one bag of apples always lighter than 3 loose grapes? What do we count, things or weight?'});

NEXT.episode({
  id:'alg-balance',title:'The Balancing Tray',world:'recipe',room:'6.5',age:'8+',scene:'bakery',guest:'crumb',
  concepts:['bal-same','bal-solve'],words:['solve'],
  hook:[
    {who:'narrator',say:'Madame Crumb lifts her old brass balancing tray onto the counter. Pip puts a paper bag and 5 cherries on the left, and 17 cherries on the right.'},
    {who:'crumb',face:'happy',holds:{crumb:'recipe-page'},say:'Line 5, just as drawn! Level as a pond, la la la. Both sides weigh the same, my little dumplings.'},
    {who:'dot',face:'think',say:'One rule first. Here the toy treats every cherry as the same weight, and the paper bag weighs almost nothing.'},
    {who:'nibs',face:'smug',say:'Six things on the left, seventeen on the right. The right must be heavier! Squawk.'},
    {who:'narrator',say:'The tray stays perfectly level. Madame Crumb claps, and flour puffs up like a small cloud.'},
    {who:'juno',face:'think',say:'Riddle me this: the left has only 6 things, yet it balances 17. So how many cherries are hiding in the bag?'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! I will lift the 5 cherries off the left side. Then the bag is alone! ...forty-two snowflakes on the window.'},
    {who:'dot',face:'think',say:'Hold on, Pip. Can we get the bag alone without the tray tipping? Let us guess first.'}
  ],
  predict:{q:'Take the 5 cherries off the LEFT side only. What happens to the tray?',c:'bal-same',truth:'up',opts:[
    {k:'up',label:'The left side goes up',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="48" font-weight="700" text-anchor="middle" fill="#17395c">↑</text></svg>'},
    {k:'level',label:'It stays level',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="48" font-weight="700" text-anchor="middle" fill="#17395c">=</text></svg>',m:'bal-oneside'},
    {k:'down',label:'The left side goes down',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="48" font-weight="700" text-anchor="middle" fill="#17395c">↓</text></svg>'}]},
  toyTip:'Take cherries off one side and watch the tray. Then try taking from both sides. Open the bag ▶ does it all for you.',
  toy:function(api){
    var S=api.state;
    var PZ=[{n:1,l:5,r:17,bag:12},{n:1,l:3,r:9,bag:6},{n:2,l:2,r:14,bag:6}];
    S.t=0;S.p=0;S.ang=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function load(){
      var z=PZ[S.p];
      S.l=z.l;S.r=z.r;S.open=false;S.auto=false;S.timer=0;S.msg='';
    }
    load();
    function wl(){return PZ[S.p].n*PZ[S.p].bag+S.l;}
    function wr(){return S.r;}
    function busy(){return S.auto;}
    function opened(){S.msg='Bag open! Press Next puzzle or Start again.';snd('thud');}
    api.button('Take 1 from the left',function(){
      if(busy()){snd('thud');return;}
      if(S.open){opened();return;}
      if(S.l<=0){S.msg='No loose cherries left on the left.';snd('thud');return;}
      S.l--;S.msg='';snd('tap');
      api.say(wl()===wr()?'Level!':'Tipped! The two sides no longer weigh the same.','juno');
    });
    api.button('Take 1 from the right',function(){
      if(busy()){snd('thud');return;}
      if(S.open){opened();return;}
      if(S.r<=0){S.msg='No cherries left on the right.';snd('thud');return;}
      S.r--;S.msg='';snd('tap');
      api.say(wl()===wr()?'Level!':'Tipped! The two sides no longer weigh the same.','juno');
    });
    api.button('Take 1 from both',function(){
      if(busy()){snd('thud');return;}
      if(S.open){opened();return;}
      if(S.l<=0||S.r<=0){S.msg=S.l<=0?'No more loose cherries on the left.':'No more cherries on the right.';snd('thud');return;}
      S.l--;S.r--;S.msg='';snd('tap');
      if(S.l===0)api.say(wl()===wr()?'The bag is alone on the left, and the tray is still level!':'The bag is alone, but the tray is tipped. Press Start again, then take from both sides.','dot');
    });
    api.button('Next puzzle',function(){
      S.p=(S.p+1)%PZ.length;load();snd('swish');
    });
    api.button('Open the bag ▶',function(){
      if(busy()){snd('thud');return;}
      load();S.auto=true;S.timer=0;snd('whoosh');
    },'go big');
    api.button('Start again',function(){S.p=0;load();snd('swish');});

    api.onTick(function(dt){
      S.t+=dt;
      var target=clamp((wl()-wr())*0.02,-0.22,0.22);
      S.ang+=(target-S.ang)*Math.min(1,dt*5);
      if(!S.auto)return;
      S.timer+=dt;
      if(S.timer<0.5)return;
      S.timer=0;
      var z=PZ[S.p];
      if(S.l>0&&S.r>0){S.l--;S.r--;snd('tap');}
      else{
        S.open=true;S.auto=false;snd('ding');
        api.ran({puzzle:S.p+1,bag:z.bag,took:z.l});
        if(z.n===1)api.say('The bag alone balances '+S.r+' cherries, so the bag holds '+z.bag+'.','juno');
        else api.say('Two bags balance '+S.r+' cherries, so each bag holds '+z.bag+'.','juno');
      }
    });

    function cherry(x,y){
      line2(x,y-6,x+4,y-13,'#4c7a34',2);
      circ(x,y,8,'#c8302e','#8a1d1b',1.5);
      dot(x-3,y-3,2,'rgba(255,255,255,.7)');
    }
    function pan(cx,ey,bags,loose,label){
      var py=ey+120,i,c,r,x,y,bagVal=PZ[S.p].bag;
      line2(cx,ey,cx-68,py,'#8a6a2a',2);line2(cx,ey,cx+68,py,'#8a6a2a',2);
      rr2(cx-72,py,144,12,6);ctx.fillStyle='#c9a14a';ctx.fill();ctx.strokeStyle='#8a6a2a';ctx.lineWidth=2;ctx.stroke();
      for(i=0;i<bags;i++){
        x=cx-68+i*44;
        rr2(x,py-38,42,38,6);ctx.fillStyle='#d9b27c';ctx.fill();ctx.strokeStyle='#8a6330';ctx.lineWidth=2;ctx.stroke();
        txt(S.open?String(bagVal):'?',x+21,py-12,19,'#3b2a1d','center','800');
      }
      var cols=Math.min(loose,6);
      for(i=0;i<loose;i++){
        c=i%6;r=Math.floor(i/6);
        if(bags>0)x=cx+68-9-c*17;else x=cx-(cols-1)*8.5+c*17;
        y=py-10-r*17;
        cherry(x,y);
      }
      txt(label,cx,py+36,18,'#3b2a1d','center','700');
    }
    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340),a=S.ang,ex=150*Math.cos(a),ey=150*Math.sin(a);
      g.addColorStop(0,'#fff3dc');g.addColorStop(1,'#f3d9a8');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#c79a63';ctx.fillRect(0,304,520,36);
      rr2(254,70,12,226,4);ctx.fillStyle='#b8902f';ctx.fill();
      rr2(200,290,120,16,6);ctx.fillStyle='#8a6a2a';ctx.fill();
      var z=PZ[S.p];
      pan(260-ex,70+ey,z.n,S.l,(z.n===1?'bag':'2 bags')+(S.l>0?' + '+S.l:''));
      pan(260+ex,70-ey,0,S.r,String(S.r));
      line2(260-ex,70+ey,260+ex,70-ey,'#d6a933',9);
      circ(260,70,9,'#8a6a2a','#5a4318',2);
      var level=(wl()===wr());
      if(S.msg)txt(S.msg,260,22,17,'#8a1d1b','center','700');
      else txt('Puzzle '+(S.p+1)+' of '+PZ.length,260,22,17,'#5a4318','center','700');
      txt(level?'Level!':'Tipped!',260,330,22,level?'#1d6b2f':'#8a1d1b','center','800');
    });
    api.cleanup=function(){S.auto=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='up')return 'You said the left side goes up. Yes! Take weight from one side only, and the two sides stop matching.';
      if(E.pred==='level')return 'You said it stays level. Interesting! Let us check. The tray tips: the left lost weight, but the right did not.';
      return 'You said the left side goes down. Interesting! Let us check. It goes up, because the left side got lighter.';
    }},
    {who:'narrator',say:function(E){
      var L=E.last||{};
      if(L.bag===12)return 'Take 5 cherries off BOTH sides, and the tray stays level. The bag sits alone on the left, and the right holds 12 cherries.';
      return 'Take the same number of cherries off both sides, and the tray stays level. The bag sits alone, balanced by the cherries left on the right.';
    }},
    {who:'juno',face:'smug',say:'So the bag holds the same as 12 cherries. Finding a hidden number like this is to {{solve}} the puzzle: take the same off both sides until the bag is alone.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! On the left it looked like only 6 things. But the bag was hiding 12 cherries!'},
    {who:'dot',face:'happy',say:'We count weight, not things. A bag can hold many cherries, and the tray tells us how many.'},
    {who:'nibs',face:'smug',say:'I knew it. Bags are secretly full of fish. Squawk.'},
    {who:'crumb',face:'cheer',say:'Twelve cherries for my buns! Clap, clap, clap! Oh, the flour!'}
  ],
  why:[
    {q:'But WHY do we take cherries off BOTH sides?',a:'Both sides weigh the same. If you take the same weight from each, they still match, so the tray stays level. Taking from one side only breaks the match: 5 off the left tips it.'},
    {q:'But WHY is a bag and 5 cherries not just 6 things?',a:'The tray weighs what is inside the bag, not how many things there are. The bag holds 12, and 12 + 5 = 17. That is why the left balances the 17 cherries.'},
    {q:'But WHY must the bag hold 12?',a:'With the 5 loose cherries gone from both sides, the bag alone balances 12 cherries. Same weight, so the bag holds 12. Check: 12 + 5 = 17.'}
  ],
  worked:{q:'A bag of marbles and 4 marbles balance 10 marbles. How many marbles are in the bag?',
    steps:['Level: both sides weigh the same.','Take 4 marbles off BOTH sides.','Left: just the bag. Right: 10 − 4 = 6.','The bag holds 6.'],
    a:'6 marbles'},
  fade:[
    {q:'A bag and 7 beads balance 15 beads.',
      steps:['Take 7 off both sides.','Left: the bag. Right: 15 − 7 = 8.','The bag holds 8.'],blank:1,
      ask:{type:'num',q:'How many beads are in the bag?',a:8,unit:'beads',min:0,max:25,step:1,wrong:{'22':'bal-addall','15':'bal-bagall'},hint:'What is left on the right after taking 7 away?',
        why:'Take 7 off both sides: 15 − 7 = 8. The 22 adds the numbers and the 15 forgets the loose beads.'}},
    {q:'A bag and 2 plums balance 11 plums.',
      steps:['Take 2 off both sides.','11 − 2 = 9.'],
      ask:{type:'num',q:'How many plums are in the bag?',a:9,unit:'plums',min:0,max:20,step:1,wrong:{'13':'bal-addall','11':'bal-bagall'},hint:'Take the 2 loose ones off both sides.',
        why:'Take 2 off both sides: 11 − 2 = 9.'}}
  ],
  turn:[
    {type:'teach',c:'bal-same',q:'Nibs says: "Take 5 cherries off the left side only, and a level tray tips. Squawk!" Pip says it stays level. Who is right?',
      opts:['Nibs: only one side lost weight',{t:'Pip: 5 cherries are too few to matter',m:'bal-oneside'},{t:'Nibs: so add 5 to the right to fix it',m:'bal-addside'}],a:0,
      why:'Nibs is right. The left lost 5 cherries of weight and the right lost none, so the left goes up. To stay level, take 5 off both sides.'},
    {type:'num',c:'bal-solve',q:'A bag and 6 sugar cubes balance 13 sugar cubes. How many cubes are in the bag?',a:7,unit:'cubes',min:0,max:25,step:1,wrong:{'19':'bal-addall','13':'bal-bagall'},hint:'Take 6 off both sides.',
      why:'Take 6 off both sides. The bag is alone, and 13 − 6 = 7.'},
    {c:'bal-same',q:'Left: a bag and 2 buns (3 things). Right: 9 buns. The tray is level. What does that tell you?',
      opts:['The bag weighs as much as 7 buns',{t:'The right is heavier: it has more things',m:'bal-heavyside'},{t:'The bag must be empty',m:'bal-tiltbag'}],a:0,
      why:'Level means the same weight. Take 2 buns off both sides: the bag balances 9 − 2 = 7 buns. We count weight, not things.'},
    {type:'order',c:'bal-solve',q:'Put Pip’s steps in order for a bag and 5 cherries balancing 17 cherries.',
      items:['Check the tray is level','Take 5 off both sides','See the bag alone on the left','Read the right side: 12'],
      why:'First check it is level. Then take 5 off both sides, so the bag is alone. The right side then shows what the bag holds.'},
    {c:'bal-same',q:'The tray is level. Juno adds 3 cherries to the left. What keeps it level?',
      opts:['Add 3 to the right too',{t:'Nothing: it stays level',m:'bal-oneside'},{t:'Take 3 off the right',m:'bal-addside'}],a:0,
      why:'The left got 3 cherries heavier. Adding 3 to the right as well does the same to both sides, so they still match.'},
    {type:'num',c:'bal-solve',transfer:true,q:'An old shop balance: a tin and 4 weights balance 13 weights (all weights the same). How many weights is the tin worth?',a:9,unit:'weights',min:0,max:20,step:1,wrong:{'17':'bal-addall','13':'bal-bagall'},hint:'Take 4 weights off both sides.',
      why:'Take 4 off both sides. The tin is alone, and 13 − 4 = 9.'},
    {type:'num',c:'bal-solve',hard:true,q:'Two same bags and 4 cherries balance 16 cherries. How many cherries are in each bag?',a:6,unit:'cherries',min:0,max:20,step:1,wrong:{'12':'bal-twobags'},hint:'Take the 4 loose cherries off both sides first.',
      why:'Take 4 off both sides: two bags balance 12. Share 12 between 2 bags: 6 each.'}
  ],
  more:[
    {c:'bal-same',q:'Juno’s tray is level. Which move keeps it level?',
      opts:[{t:'Add 6 grapes to the left only',m:'bal-oneside'},{t:'Add 6 left, take 6 off the right',m:'bal-addside'},'Add 6 grapes to each of the sides'],a:2,
      why:'Adding the same to both sides keeps the weights matching. Changing just one side, or both in different ways, tips the tray.'},
    {type:'num',c:'bal-same',q:'A tray is level and all the shells weigh the same. The left has 8 shells and then 5 more. The right has only shells. How many are on the right?',a:13,unit:'shells',min:0,max:30,step:1,
      why:'Level means both sides weigh the same. The left has 8 + 5 = 13 shells, so the right has 13 too.'},
    {type:'num',c:'bal-solve',q:'A jar and 9 shells balance 24 shells. The shells all weigh the same. How many shells does the jar weigh as much as?',a:15,unit:'shells',min:0,max:40,step:1,wrong:{'33':'bal-addall','24':'bal-bagall'},hint:'Take 9 off both sides.',
      why:'Take 9 shells off both sides. The jar is alone, and 24 − 9 = 15.'},
    {c:'bal-solve',q:'A bag and 8 marbles balance 20 marbles. How do you find what the bag holds?',
      opts:[{t:'Add the 8 marbles on to the 20',m:'bal-addall'},'Take 8 loose marbles off both sides',{t:'Say the bag holds all 20 marbles',m:'bal-bagall'}],a:1,
      why:'Take 8 off both sides so the bag is alone. It balances 20 − 8 = 12 marbles.'}
  ],
  recall:[
    {c:'fnm-inverse',q:'What undoes "− 6"?',
      opts:['+ 6',{t:'− 6 again',m:'fnm-samestep'},{t:'Halve',m:'fnm-doublehalf'}],a:0,
      why:'Adding 6 puts back what taking away 6 removed. Taking 6 away again would make the number smaller still.'},
    {type:'num',c:'fnm-machine',q:'A machine card says "double". 8 goes IN. What comes OUT?',a:16,min:0,max:20,step:1,wrong:{'10':'fnm-addtwo'},hint:'Two lots of 8.',
      why:'Double means two lots of 8: 8 + 8 = 16. It does not mean add 2.'},
    {type:'num',c:'mys-cup',q:'cup − 3 = 9. How many were in the cup?',a:12,min:0,max:20,step:1,wrong:{'6':'mys-takeorder'},hint:'Put the 3 back.',
      why:'The cup lost 3 and 9 are left, so put the 3 back: 9 + 3 = 12.'}
  ],
  gadget:{id:'balancing-tray',name:'Balancing Tray',line:'Same off both sides, and it stays level. Nibs is not allowed to sit on it.'},
  next:{beats:[
    {who:'narrator',say:'Five cherries off each side, and the bag sits alone, level with 12 cherries. Line 5: 12 cherries.'},
    {who:'crumb',face:'worry',say:'Line 6 is cups again: cup + 6 = 15, spoons of icing sugar. And look! An orange smudge on my window, very low down.'},
    {who:'nibs',face:'worry',say:'Orange? Low down? No idea. Squawk.'},
    {who:'juno',face:'smug',scene:'workshop',say:'Back at the workshop, I am tired of drawing cups. There must be a shorter way to write them.'}
  ],teaser:'A shorter way to write a cup'}
});
})();
