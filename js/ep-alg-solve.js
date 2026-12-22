/* Maths Lab, World 6 "The Secret Recipe", chapter 8 (room 6.8): The Secret Number. FINALE. Equations: undo on BOTH sides, then check every clue.
   Toy numbers: E1 s + 9 = 14 -> 14 - 9 = 5; E2 4s = 20 -> 20 / 4 = 5; E3 s - 2 = 3 -> 3 + 2 = 5; bonus E4 6t = 24 -> 24 / 6 = 4.
   Check every clue: 5 + 9 = 14, 4 x 5 = 20, 5 - 2 = 3, all fit. The toy tray treats every cherry as the same weight and the bags as weighing almost nothing. */
(function(){
PL.word({id:'equation',ur:'مساوات',w:'equation',say:'ih-KWAY-zhun',room:'6.8',
  mean:'A puzzle with an equals sign and a letter for the number we want to find, like s + 9 = 14. It says both sides are the same amount.',
  ex:'The clue s + 9 = 14 is an equation. Taking 9 from both sides gave s = 5.',
  root:'From a Latin word for "make equal".',
  formal:'An equation is a statement that two expressions are equal, often with a letter standing for an unknown number.'});

NEXT.concept({id:'sol-undo',name:'Undo on both sides',world:'recipe',room:'6.8',
  sum:'To solve an equation, do the undo step to BOTH sides. For s + 9 = 14, take 9 from both sides: s = 5. For 4s = 20, share both sides into 4: s = 5.',
  dinner:'I think of a number, add 6, and get 11. What was my number? Which step did you use to find it?',
  home:'Write a number puzzle such as n + 5 = 12 or 3n = 18 for a friend. Can they undo it? Then ask them to put the answer back in to check.'});
NEXT.concept({id:'sol-check',name:'Check in every clue',world:'recipe',room:'6.8',
  sum:'Check your answer by putting the number back in every clue. If it fits them all, you have the secret number. One number can fit many clues.',
  dinner:'You found s = 5 for s + 9 = 14. How do you check it? Does 5 also fit s − 2 = 3?',
  home:'Make three clues that all have the same secret number, such as 6. Can someone guess the number from the clues, then check it?'});

NEXT.misc({id:'sol-sameop',c:'sol-undo',
  kid:'To undo a step we do the OPPOSITE. s + 9 = 14 is undone by taking 9 away, not by adding 9 again: 14 + 9 = 23 is far too big.',
  parent:'Your child repeats the step that is written in the equation instead of using the undo step.',
  talk:'Ask: if a number plus 9 gives 14, should the number be bigger or smaller than 14?'});
NEXT.misc({id:'sol-oneside',c:'sol-undo',
  kid:'Do the undo step to BOTH sides, like on the balancing tray. If you take 8 from one side only, the two sides no longer match.',
  parent:'Your child changes only one side of the equation, so it stops being fair.',
  talk:'Ask: if a tray is level and you take 8 off the left only, is it still level?'});
NEXT.misc({id:'sol-timessub',c:'sol-undo',
  kid:'4s means 4 lots of s. Taking 4 away is not the undo of "4 lots of". Sharing into 4 is. So 4s = 20 gives s = 20 ÷ 4 = 5, not 16.',
  parent:'Your child undoes a multiplication by subtracting the number in front of the letter.',
  talk:'Ask: 4 lots of 5 is 20. What do you do to 20 to get back to 5?'});
NEXT.misc({id:'sol-timesmult',c:'sol-undo',
  kid:'5n = 30 already has a times in it. To undo times, we divide: 30 ÷ 5 = 6. Multiplying again makes the number far too big.',
  parent:'Your child multiplies again instead of dividing to undo a multiplication.',
  talk:'Ask: if 5 lots of a number make 30, should the number be bigger than 30 or smaller?'});
NEXT.misc({id:'sol-subadd',c:'sol-undo',
  kid:'g − 7 = 8 means 7 was taken away from g. To undo it we ADD 7 back: 8 + 7 = 15. Taking away again gives 1.',
  parent:'Your child subtracts again to undo a subtraction instead of adding.',
  talk:'Ask: someone took 7 sweets from a bag and 8 are left. How many were in the bag?'});
NEXT.misc({id:'sol-equationanswer',c:'sol-check',
  kid:'An equals sign means both sides match, so the letter can be on the left or on the right. 18 = 3w says the same as 3w = 18.',
  parent:'Your child believes the letter must be on the left and the answer on the right.',
  talk:'Ask: is 10 = 7 + 3 true? Does it matter which side the 10 is on?'});

NEXT.episode({
  id:'alg-solve',title:'The Secret Number',world:'recipe',room:'6.8',age:'10+',scene:'bakery',guest:'crumb',
  concepts:['sol-undo','sol-check'],words:['equation'],
  hook:[
    {who:'narrator',holds:{crumb:'honey-jar'},say:'In the bakery, flour is everywhere. Madame Crumb stands in a white cloud, holding the honey jar. She claps, and more flour puffs up.'},
    {who:'crumb',face:'worry',say:'The last line, THE SECRET! The honey! Thirty years I baked without reading it! It says s spoons of honey, and three clues. La la, la la!'},
    {who:'nibs',face:'smug',say:'s + 9 = 14? Easy. Add 9, so s is 23. Squawk.'},
    {who:'crumb',face:'wow',say:'Twenty-three spoons of honey? The buns would float away, my little dumpling! Even the Duchess would blush.'},
    {who:'dot',face:'think',say:'Interesting! Let us check. Two hours until the contest. Madame Crumb, may we use your old brass tray?'},
    {who:'juno',face:'smug',say:'The tray never lies. For the clue s + 9 = 14, one bag marked s and 9 cherries balance 14 cherries.'},
    {who:'narrator',say:'Madame Crumb sets the tray on the counter. In this tray every cherry weighs the same, and the paper bags weigh almost nothing. Oven gloves are for Madame Crumb only.'},
    {who:'juno',face:'think',say:'Three clues, one honey jar. Can one number fit every clue?'}
  ],
  predict:{q:'Three clues about s: s + 9 = 14, 4s = 20 and s − 2 = 3. Will they all give the same number?',c:'sol-check',truth:'same',opts:[
    {k:'same',label:'Yes: one number fits all three',icon:ART.prop('recipe-key')},
    {k:'diff',label:'No: each clue has its own number',icon:'<svg viewBox="0 0 100 100"><text x="50" y="66" font-size="40" font-weight="700" text-anchor="middle" fill="#17395c">5 7 9</text></svg>'},
    {k:'trick',label:'No: one clue must be a trick',icon:'<svg viewBox="0 0 100 100"><text x="50" y="70" font-size="56" font-weight="700" text-anchor="middle" fill="#17395c">?!</text></svg>'}]},
  toyTip:'Press Next clue to pick a clue, then Undo on both sides. When you have seen all three, press Check every clue.',
  toy:function(api){
    var S=api.state;
    var LET=['s','s','s','t'];
    var CLUE=['s + 9 = 14','4s = 20','s − 2 = 3','6t = 24'];
    var STEP1=['Take 9 off both sides','Share both sides into 4 groups','Add 2 to both sides','Share both sides into 6 groups'];
    var STEP2=['s = 14 − 9 = 5','s = 20 ÷ 4 = 5','s = 3 + 2 = 5','t = 24 ÷ 6 = 4'];
    var CHK=['5 + 9 = 14 ✓','4 × 5 = 20 ✓','5 − 2 = 3 ✓'];
    /* tray contents: bags, loose cherries, a minus tag, on each side, before (0) and after (1) the undo */
    var LEFT=[[{b:1,c:9,tag:0},{b:1,c:0,tag:0}],[{b:4,c:0,tag:0},{b:1,c:0,tag:0}],[{b:1,c:0,tag:1},{b:1,c:0,tag:0}],[{b:6,c:0,tag:0},{b:1,c:0,tag:0}]];
    var RIGHT=[[14,5],[20,5],[3,5],[24,4]];
    S.t=0;S.show=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function reset(){S.e=0;S.stage=0;S.ck=-1;S.ckDone=false;S.flash=0;}
    reset();
    function cancelCheck(){S.ck=-1;S.ckDone=false;}
    api.button('Next clue',function(){S.e=(S.e+1)%4;S.stage=0;S.flash=.4;cancelCheck();snd('tap');});
    api.button('Undo on both sides',function(){
      cancelCheck();
      if(S.stage===1){snd('thud');api.say('Already undone. Press Next clue for another one.','dot');return;}
      S.stage=1;S.flash=.5;snd('swish');
      if(S.e===0)api.say('9 off both sides: the bag is alone, level with 14 − 9 = 5.','dot');
      else if(S.e===1)api.say('Both sides shared into 4: one bag is level with 20 ÷ 4 = 5.','dot');
      else if(S.e===2)api.say('2 added to both sides: the bag is level with 3 + 2 = 5.','dot');
      else api.say('Bonus clue: both sides shared into 6. One bag t is level with 24 ÷ 6 = 4. So t = 4 trays.','juno');
    });
    api.toggle('Show the steps',function(on){S.show=on;});
    api.button('Check every clue ▶',function(){S.ck=0;S.ckDone=false;snd('whoosh');},'go big');
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      S.t+=dt;
      if(S.flash>0)S.flash=Math.max(0,S.flash-dt);
      if(S.ck>=0){
        var before=Math.floor(S.ck/1.5);
        S.ck+=dt;
        var now=Math.floor(S.ck/1.5);
        if(now>before&&now<3)snd('ding');
        if(S.ck>=4.5){
          S.ck=-1;S.ckDone=true;snd('tada');
          api.ran({s:5,clues:3,allFit:true});
          api.say('One number fits every clue!','juno');
        }
      }
    });

    function bag(x,y,label){
      rr2(x-14,y-26,28,28,8);ctx.fillStyle='#e9d3a6';ctx.fill();
      ctx.strokeStyle='#8a6a3a';ctx.lineWidth=2;ctx.stroke();
      line2(x-8,y-26,x,y-33,'#8a6a3a',2);line2(x+8,y-26,x,y-33,'#8a6a3a',2);
      txt(label,x,y-6,20,'#3a2410','center','800');
    }
    function cherry(x,y){
      circ(x,y-9,9,'#d6283d','#7d0f1f',2);
      line2(x,y-18,x+3,y-24,'#2f7a3a',2);
    }
    function pile(cx,bags,cher,tag,label){
      var items=[],i;
      for(i=0;i<bags;i++)items.push('b');
      for(i=0;i<cher;i++)items.push('c');
      var per=6,cell=28;
      for(i=0;i<items.length;i++){
        var col=i%per,row=Math.floor(i/per);
        var inRow=Math.min(per,items.length-row*per);
        var x=cx+(col-(inRow-1)/2)*cell,y=256-row*30;
        if(items[i]==='b')bag(x,y,label);else cherry(x,y);
      }
      if(tag){
        circ(cx+40,208,17,'#fff3c4','#8a6a3a',2);
        txt('− 2',cx+40,214,17,'#7d0f1f','center','800');
      }
    }
    api.onDraw(function(){
      var lbl=LET[S.e],st=S.stage,L=LEFT[S.e][st],R=RIGHT[S.e][st];
      ctx.fillStyle='#fbefd7';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#b98a4b';ctx.fillRect(0,296,520,44);
      ctx.fillStyle='#8f6a34';ctx.fillRect(0,296,520,6);
      /* stand and level beam */
      ctx.fillStyle='#b8862b';ctx.fillRect(250,268,20,30);
      ctx.fillRect(215,292,90,6);
      rr2(70,264,380,10,5);ctx.fillStyle='#d4a237';ctx.fill();
      ctx.strokeStyle='#7a5a12';ctx.lineWidth=2;ctx.stroke();
      rr2(60,258,160,8,4);ctx.fillStyle='#e0b24a';ctx.fill();ctx.stroke();
      rr2(300,258,160,8,4);ctx.fillStyle='#e0b24a';ctx.fill();ctx.stroke();
      var bounce=S.flash>0?Math.sin(S.flash*20)*2:0;
      ctx.save();ctx.translate(0,bounce);
      pile(140,L.b,L.c,L.tag,lbl);
      pile(380,0,R,0,lbl);
      ctx.restore();
      txt('Level!',260,246,20,'#2a7a3a','center','800');
      panel(10,6,500,44,'rgba(255,255,255,.85)','#b98a4b');
      txt((S.e===3?'Bonus clue: ':'Clue '+(S.e+1)+': ')+CLUE[S.e],260,38,26,'#17395c','center','800');
      var l1=STEP1[S.e],l2=STEP2[S.e];
      if(S.show||st===1){
        panel(10,56,500,S.show?66:36,'rgba(23,57,92,.9)',null);
        if(S.show){
          txt(l1,260,82,20,'#ffffff','center','700');
          txt(l2,260,110,22,'#ffd36b','center','800');
        }else{
          txt(l2,260,82,22,'#ffd36b','center','800');
        }
      }
      if(S.ck>=0||S.ckDone){
        panel(40,70,440,170,'rgba(23,57,92,1)','#ffd36b');
        txt('Put s = 5 back into each clue',260,100,20,'#ffffff','center','700');
        var n=S.ckDone?3:Math.min(3,Math.floor(S.ck/1.5)+1);
        for(var i=0;i<n;i++)txt(CHK[i],260,138+i*32,24,'#9fe6a8','center','800');
        if(S.ckDone)txt('All three fit!',260,232,20,'#ffd36b','center','800');
      }
    });
    api.cleanup=function(){S.ck=-1;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='same')return 'You said one number fits all three. Yes! Watch the tray. Each clue is undone on both sides, and each one leaves a bag alone.';
      if(E.pred==='diff')return 'You said each clue has its own number. Interesting! Let us check. Each clue is undone on both sides on the tray, and look what is left.';
      return 'You said one clue must be a trick. Interesting! Let us check. Each clue is undone on both sides on the tray, and no clue lies.';
    }},
    {who:'narrator',say:function(E){
      var L=E.last||{};
      if(L.allFit)return 'You checked every clue. 5 + 9 = 14, 4 × 5 = 20 and 5 − 2 = 3. One number fits all of them.';
      return 'On the tray, 14 − 9 = 5, then 20 ÷ 4 = 5, then 3 + 2 = 5. Three different clues, and the very same number.';
    }},
    {who:'juno',face:'smug',say:'Elementary. A puzzle with an equals sign and a letter, like s + 9 = 14, is an {{equation}}. We solve it by doing the undo step to BOTH sides, just like the tray.'},
    {who:'dot',face:'think',say:'Adding 9 undone by taking 9. Times 4 undone by sharing into 4. Taking 2 undone by adding 2. Then we check by putting 5 back into every clue.'},
    {who:'crumb',face:'cheer',say:'THE SECRET is 5 spoons of honey! Five, five, five, my little dumplings! La la la!'},
    {who:'narrator',fx:'tada',say:'Madame Crumb claps so hard that flour puffs up to the ceiling. The last line is cracked, and the Secret Recipe is whole again.'},
    {who:'nibs',face:'worry',say:'Five. Not 23. I knew that. Squawk.'}
  ],
  why:[
    {q:'But WHY do we undo on BOTH sides?',a:'The two sides of an equals sign are the same amount, like a level tray. Do the same thing to both and they still match. Do it to one side only and the tray tips.'},
    {q:'But WHY do we share into 4 for 4s = 20?',a:'4s means 4 lots of s. Sharing into 4 undoes "4 lots of". So 4s = 20 gives s = 20 ÷ 4 = 5. Taking 4 away would not put the 5 back.'},
    {q:'But WHY check in every clue?',a:'If one clue disagreed with the others, there would be a mistake somewhere. Here 5 + 9 = 14, 4 × 5 = 20 and 5 − 2 = 3, so one number fits every clue.'}
  ],
  worked:{q:'Solve m + 6 = 15.',
    steps:['Spot what happens to m: + 6.','Undo it on both sides: take 6 away.','m = 15 − 6 = 9.','Check: 9 + 6 = 15.'],
    a:'m = 9'},
  fade:[
    {q:'Solve 3k = 21.',
      steps:['3k means 3 × k.','Undo × 3 on both sides: share into 3.','k = 21 ÷ 3 = 7.','Check: 3 × 7 = 21.'],blank:2,
      ask:{type:'num',q:'What is k?',a:7,min:0,max:30,step:1,wrong:{'18':'sol-timessub'},hint:'How many 3s make 21?',why:'Share both sides into 3: 21 ÷ 3 = 7. Taking 3 away would give 18.'}},
    {q:'Solve p − 4 = 6.',
      steps:['Undo − 4: add 4 to both sides.','p = 6 + 4 = 10.'],
      ask:{type:'num',q:'What is p?',a:10,min:0,max:20,step:1,wrong:{'2':'sol-subadd'},hint:'Undo the − 4: add 4 to both sides.',why:'Add 4 to both sides: 6 + 4 = 10. Check: 10 − 4 = 6.'}}
  ],
  turn:[
    {type:'teach',c:'sol-undo',q:'Nibs says: "k + 8 = 15. Do the same thing: add 8! k is 23. Squawk." What do you tell him?',
      opts:['k is 7: take 8 away from both sides',{t:'k is 23: add 8 once more, same step',m:'sol-sameop'},{t:'k is 15: take 8 from the left only',m:'sol-oneside'}],a:0,
      why:'The step is + 8, so the undo is − 8, done on BOTH sides: 15 − 8 = 7. Check: 7 + 8 = 15.'},
    {c:'sol-undo',q:'5n = 30. What is n?',
      opts:['6',{t:'25',m:'sol-timessub'},{t:'150',m:'sol-timesmult'}],a:0,
      why:'5n means 5 × n. Share both sides into 5: 30 ÷ 5 = 6. Check: 5 × 6 = 30.'},
    {type:'num',c:'sol-undo',q:'g − 7 = 8. What is g?',a:15,min:0,max:30,step:1,wrong:{'1':'sol-subadd'},hint:'Undo the − 7: add 7.',
      why:'Add 7 to both sides: g = 8 + 7 = 15. Check: 15 − 7 = 8.'},
    {c:'sol-check',q:'Juno writes 18 = 3w. Can you solve it with the letter on the right?',
      opts:['Yes: either side is fine, w = 6',{t:'No: the letter must be on the left',m:'sol-equationanswer'},{t:'Yes: take 3 from 18, w = 15',m:'sol-timessub'}],a:0,
      why:'Both sides are the same amount, so either side can come first. 18 ÷ 3 = 6. Check: 3 × 6 = 18.'},
    {type:'num',c:'sol-undo',transfer:true,q:'A plant grew 4 cm this week. Now it is 19 cm tall: h + 4 = 19. How tall was it before?',a:15,unit:'cm',min:0,max:30,step:1,wrong:{'23':'sol-sameop'},hint:'Undo the growing.',
      why:'Take 4 from both sides: h = 19 − 4 = 15 cm. Check: 15 + 4 = 19.'},
    {type:'num',c:'sol-undo',hard:true,q:'Solve 2s + 3 = 13.',a:5,min:0,max:20,step:1,wrong:{'8':'sol-timessub'},hint:'Two steps. Undo the last step first.',
      why:'Undo + 3: 13 − 3 = 10. Then undo × 2: 10 ÷ 2 = 5. Check: 2 × 5 + 3 = 13.'},
    {type:'num',c:'sol-check',hard:true,q:'The pier lights: l = 3p + 1 for p lamp posts. How many lights for 12 posts?',a:37,min:0,max:40,step:1,wrong:{'39':'fml-orderops'},hint:'Put 12 in place of p. Times first.',
      why:'3 × 12 = 36, then + 1 for the gate star: 37.'}
  ],
  more:[
    {type:'num',c:'sol-undo',q:'Solve d − 9 = 16. What is d?',a:25,min:0,max:50,step:1,wrong:{'7':'sol-subadd'},hint:'Put the 9 back.',
      why:'Add 9 to both sides: d = 16 + 9 = 25. Check: 25 − 9 = 16.'},
    {c:'sol-undo',q:'7m = 42. What should you do to both sides to find m?',
      opts:[{t:'Take 7 from both sides',m:'sol-timessub'},'Share both sides into 7',{t:'Times both sides by 7',m:'sol-timesmult'}],a:1,
      why:'7m means 7 lots of m. Sharing into 7 undoes it: m = 42 ÷ 7 = 6.'},
    {c:'sol-check',q:'Two clues are 11 = n + 4 and 2n = 14. Which is right?',
      opts:['7 fits both, making 11 and 14',{t:'No number: 11 cannot come first',m:'sol-equationanswer'},'15 fits both: it is 11 + 4'],a:0,
      why:'Put 7 back in: 7 + 4 = 11 and 2 × 7 = 14. The 11 may sit on either side of the equals sign.'},
    {type:'num',c:'sol-check',q:'Dot thinks k is 8. To check, Dot puts 8 into 3k + 2. What number comes out?',a:26,min:0,max:60,step:1,hint:'Times first, then add 2.',
      why:'Put 8 in place of k: 3 × 8 = 24, then 24 + 2 = 26.'}
  ],
  recall:[
    {c:'fml-sub',q:'c = 4d. If d = 3, what is c?',
      opts:['12: 4 × 3',{t:'43: side by side',m:'fml-joindigit'},{t:'7: 4 + 3',m:'fml-add'}],a:0,
      why:'4d means 4 × d. Put 3 in place of d: c = 4 × 3 = 12.'},
    {c:'fml-write',q:'Which formula says "legs are 4 times the dogs"?',
      opts:['l = 4d: 4 for each dog',{t:'d = 4l: swapped round',m:'fml-swap'},{t:'l = 4 + d: add 4 on',m:'fml-add'}],a:0,
      why:'Legs are 4 times the dogs, so legs l = 4 × d, written l = 4d.'},
    {type:'num',c:'bal-solve',q:'A bag and 8 cherries balance 15 cherries. How many cherries are in the bag?',a:7,unit:'cherries',min:0,max:25,step:1,wrong:{'23':'bal-addall','15':'bal-bagall'},hint:'Take 8 off both sides.',
      why:'Take 8 off both sides: the bag is level with 15 − 8 = 7 cherries.'}
  ],
  gadget:{id:'recipe-key',name:'Recipe Key',line:'One number fits every clue. Five spoons of honey, not a drop more.'},
  next:{beats:[
    {who:'narrator',scene:'pier',sky:'dusk',say:'Four o’clock. Lamps glow in the snowy dusk. Judge Hector tastes a snow bun and blows his whistle: Madame Crumb wins!'},
    {who:'crumb',face:'cheer',say:'Five spoons of honey! Thank you, my little dumplings. La la la!'},
    {who:'juno',face:'smug',say:'One mystery left. Three-toed footprints. An orange smudge, very low down. Someone peeked every night...'},
    {who:'nibs',face:'worry',say:'I only wanted to see if snow buns have fish inside. They do not. Squawk.'},
    {who:'crumb',face:'happy',say:'Then tomorrow I bake you a fish-shaped bun, with a real fish beside it!'},
    {who:'narrator',scene:'bakery',fx:'thud',say:'Back in the bakery, THUD! A kite bumps against the window and slides into the snow. The glass is fine.'},
    {who:'pip',face:'wow',holds:{pip:'flipped-kite'},say:'Its pattern is all back to front, as if it was flipped in a mirror!'},
    {who:'juno',face:'think',say:'There is a tag on the string. It says: Ottoline, Kite Festival.'},
    {who:'dot',face:'happy',say:'A flipped kite in the snow. Interesting! Tomorrow we find Ottoline.'},
    {who:'nibs',face:'smug',say:'Chips? Squawk.'},
    {who:'juno',face:'smug',say:'Fish, Nibs. And a fish-shaped bun.'}
  ],teaser:'Coming soon: The Kite Festival'}
});
})();
