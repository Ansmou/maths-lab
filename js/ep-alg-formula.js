/* Maths Lab, World 6, chapter 7 (room 6.7): Buns for Everyone. Formulas, variables and substituting a number for a letter.
   Toy numbers: b = 6t. One tray holds 6 buns. t = 0 -> 0; 1 -> 6; 2 -> 12; 3 -> 18; 4 -> 24; 5 -> 30; 6 -> 36. 24 tasters need 4 trays. */
(function(){
PL.word({id:'formula',ur:'فارمولا',w:'formula',say:'FOR-myoo-la',room:'6.7',
  mean:'A rule written in short with letters, that works for every number. b = 6t says: the buns are 6 times the trays, whether there is 1 tray or 100.',
  ex:'The formula b = 6t gave 24 buns for 4 trays and 36 buns for 6 trays.',
  root:'Latin for "a little rule".',
  formal:'A formula is a rule that links quantities, written using letters (variables).'});
PL.word({id:'variable',ur:'متغیر',w:'variable',say:'VAIR-ee-uh-bul',room:'6.7',
  mean:'A letter whose number can change. In b = 6t, the number of trays t can be 1, 2, 3 or more, and the buns b change with it.',
  ex:'In b = 6t, both b and t are variables: when t changes from 2 to 3, b changes from 12 to 18.',
  root:'From a word meaning "something that can vary", or change.',
  formal:'A variable is a letter that stands for a number that can take different values.'});
PL.word({id:'substitute',ur:'حرف کی جگہ عدد رکھنا',w:'substitute',say:'SUB-sti-tyoot',room:'6.7',
  mean:'To put a number in place of the letter, and then work it out. With t = 4, 6t becomes 6 × 4, which is 24.',
  ex:'Substituting t = 5 into b = 6t gives b = 6 × 5 = 30.',
  root:'From a Latin word for "to put in the place of another".',
  formal:'To substitute is to replace a letter in an expression or formula with a number, then evaluate it.'});

NEXT.concept({id:'fml-sub',name:'Substitute a number for a letter',world:'recipe',room:'6.7',
  sum:'To use a formula, put the number in place of the letter and work it out. With b = 6t and t = 4: b = 6 × 4 = 24. 6t means 6 × t, not 64.',
  dinner:'A formula says c = 4d. If d = 3, what is c? Did you write 43, or 4 × 3?',
  home:'Make up a formula such as w = 2n for the wheels on n bikes. Try it for 3 bikes, then 5 bikes.'});
NEXT.concept({id:'fml-write',name:'A formula is a short rule',world:'recipe',room:'6.7',
  sum:'A formula is a rule written short with letters. It works for every number, and its letters (variables) can change. b = 6t works for 1 tray, 4 trays or 100.',
  dinner:'Each car has 4 wheels. Can you write a formula for the wheels w on c cars? Does it work for 10 cars?',
  home:'Find something that repeats, like 2 socks in a pair. Write its formula with letters, then test it with three different numbers.'});

NEXT.misc({id:'fml-joindigit',c:'fml-sub',
  kid:'6t means 6 × t. It does not mean 6 and 4 side by side. With t = 4, 6t is 6 × 4 = 24, not 64.',
  parent:'Children read a number next to a letter as two digits joined, instead of a multiplication.',
  talk:'Ask: if t is 4, what is 6t? Is it a two-digit number, or 6 lots of 4?'});
NEXT.misc({id:'fml-add',c:'fml-sub',
  kid:'The times sign is left out, but it is still there. 6t is 6 × t, not 6 + t.',
  parent:'Children read a number next to a letter as an addition.',
  talk:'Ask: 2b means two cups. If b is 5, do we add 2 + 5 or find 2 lots of 5?'});
NEXT.misc({id:'fml-swap',c:'fml-write',
  kid:'Say it in words first: the buns are 6 times the trays. So b = 6 × t, written b = 6t. Writing t = 6b says the trays are 6 times the buns.',
  parent:'Children put the letters the wrong way round when turning a sentence into a formula.',
  talk:'Ask: 3 wheels for each tricycle. Are there more wheels or more tricycles? So which letter gets the 3 ×?'});
NEXT.misc({id:'fml-onlyone',c:'fml-write',
  kid:'A formula works for every number. b = 6t is not only for 4 trays: try 1 tray, 5 trays or 100 trays.',
  parent:'Children think a formula describes one fixed case, instead of a rule for any value.',
  talk:'Ask: does b = 6t work for 2 trays as well as 4 trays? Do the letters have to stay the same?'});
NEXT.misc({id:'fml-letterval',c:'fml-sub',
  kid:'A letter is not worth its place in the alphabet. The number for t is whatever the puzzle gives it, like 4 trays.',
  parent:'Children give a letter a fixed value based on its position in the alphabet.',
  talk:'Ask: where is t in the alphabet? Does that tell us how many trays Madame Crumb baked?'});
NEXT.misc({id:'fml-orderops',c:'fml-sub',
  kid:'In 6t + 2, times comes first. Do 6 × t, then add the 2. Adding the 2 first changes the answer.',
  parent:'Children add before multiplying when a formula has both, ignoring the order of operations.',
  talk:'Ask: for 6t + 2 with t = 3, which do we do first, 6 × 3 or 3 + 2?'});

NEXT.episode({
  id:'alg-formula',title:'Buns for Everyone',world:'recipe',room:'6.7',age:'10+',scene:'pier',
  concepts:['fml-sub','fml-write'],words:['formula','variable','substitute'],
  hook:[
    {who:'narrator',say:'On the snowy pier by the contest tent, Juno has written b = 6t in the snow with a stick. Everyone walks in the middle, away from the edge.'},
    {who:'juno',face:'think',say:'Line 7 says buns = 6 × trays. The short way: b for buns, t for trays. 6t means 6 × t: we leave the times sign out.'},
    {who:'nibs',face:'smug',say:'Easy. 6t with t = 4 trays. Put them side by side: 64 buns! Squawk.'},
    {who:'pip',face:'worry',holds:{pip:'secret-strip'},say:'But this morning b was a cup of 7! Now b is buns? How can a letter keep changing?'},
    {who:'dot',face:'think',say:'Interesting! The letter takes the number its puzzle gives it. Let us test it. The poster wants a bun for each of the 24 tasters.'},
    {who:'juno',face:'smug',say:'Riddle me this: how many buns do 4 trays really make, and is that enough for 24 tasters?'}
  ],
  predict:{q:'b = 6t. With t = 4 trays, how many buns are there?',c:'fml-sub',truth:'b24',opts:[
    {k:'b24',label:'24',icon:ART.prop('bun-formula-card')},
    {k:'b64',label:'64',icon:ART.prop('bun'),m:'fml-joindigit'},
    {k:'b10',label:'10',icon:'<svg viewBox="0 0 100 100"><text x="50" y="66" font-size="40" font-weight="700" text-anchor="middle" fill="#17395c">6 + 4</text></svg>',m:'fml-add'}]},
  toyTip:'Press the plus and minus on Trays t, then Fill the trays. The two switches show a table and Nibs’s card.',
  toy:function(api){
    var S=api.state;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    S.t=1;S.fill=1;S.go=false;S.clock=0;S.clk=0;S.table=false;S.nibs=false;S.born=[];
    function reset(){S.fill=S.t;S.go=false;S.clock=0;S.born=[];}
    api.stepper('Trays t',0,6,1,function(v){
      S.t=v;S.fill=v;S.go=false;S.born=[];snd('tap');
    });
    api.button('Fill the trays ▶',function(){
      S.go=true;S.clock=0;S.fill=0;S.born=[];snd('whoosh');
    },'go big');
    api.toggle('Show the table',function(on){S.table=on;});
    api.toggle('Nibs’s card',function(on){S.nibs=on;});
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      S.clk+=dt;
      if(!S.go)return;
      S.clock+=dt;
      var want=Math.min(S.t,Math.floor(S.clock/0.6)+1);
      while(S.fill<want){S.born[S.fill]=S.clk;S.fill++;snd('pop');}
      if(S.clock>=Math.max(S.t,1)*0.6){
        S.go=false;S.fill=S.t;snd('ding');
        api.ran({t:S.t,b:6*S.t});
        api.say(S.t+' trays make '+(6*S.t)+' buns: b = 6 × '+S.t+' = '+(6*S.t)+'.','juno');
      }
    });

    function bun(x,y,r){
      circ(x,y,r,'#fff3dc','#c99a5b',2);
      circ(x-2,y-3,r*0.4,'#ffffff');
    }
    function strike(s,x,y,size){
      var w=s.length*size*0.55;
      line2(x-2,y-size*0.3,x+w,y-size*0.3,'#c0392b',3);
    }

    api.onDraw(function(){
      var i,j,x,y,k,t=S.t,b=6*t;
      var g=ctx.createLinearGradient(0,0,0,340);
      g.addColorStop(0,'#c9d6e6');g.addColorStop(1,'#eef3f8');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      /* long contest table */
      ctx.fillStyle='#a8794a';ctx.fillRect(0,96,520,86);
      ctx.fillStyle='#c79a68';ctx.fillRect(0,96,520,8);
      /* trays and buns */
      for(i=0;i<6;i++){
        x=10+i*84;
        ctx.fillStyle='#d4dade';ctx.fillRect(x,110,76,60);
        ctx.strokeStyle='#8e979e';ctx.lineWidth=2;ctx.strokeRect(x,110,76,60);
        txt(String(i+1),x+8,106,17,'#ffffff','left','800');
        if(i<S.fill){
          k=Math.min(1,(S.clk-(S.born[i]||-9))*4);
          for(j=0;j<6;j++){
            bun(x+16+(j%3)*22,128+Math.floor(j/3)*26,(4+5*k));
          }
        }
      }
      /* formula card */
      panel(8,8,504,80,'rgba(255,248,232,.96)','#c99a5b');
      txt('b = 6t',24,52,32,'#17395c','left','800');
      txt('b = 6 × '+t+' = '+b,496,48,24,'#a0521d','right','800');
      txt('6t means 6 × t',24,78,17,'#4a5a6b','left','700');
      /* counter */
      txt('Buns on the trays',14,204,17,'#17395c','left','700');
      txt(String(6*S.fill),14,244,38,'#a0521d','left','800');
      /* snow */
      for(i=0;i<30;i++){
        x=((i*83)+Math.sin(S.clk*0.8+i)*14+i*7)%520;
        y=((i*47)+S.clk*(26+(i%5)*9))%340;
        dot(x,y,i%4===0?3:2,'rgba(255,255,255,.95)');
      }
      /* Nibs's card */
      if(S.nibs){
        panel(250,188,260,80,'rgba(255,253,246,.95)','#c0392b');
        var a='6t = 6'+t+' ?',c='6 + '+t+' = '+(6+t)+' ?';
        txt(a,262,212,17,'#7a3b3b','left','700');strike(a,262,212,17);
        txt(c,262,236,17,'#7a3b3b','left','700');strike(c,262,236,17);
        txt('6 × '+t+' = '+b,262,260,19,'#1f7a3d','left','800');
      }
      /* table of t and b */
      if(S.table){
        panel(6,272,508,62,'rgba(23,57,92,.94)',null);
        txt('t',16,298,18,'#bfe6ff','left','800');
        txt('b',16,326,18,'#bfe6ff','left','800');
        for(i=0;i<6;i++){
          x=70+i*74;
          if(t===i+1){ctx.strokeStyle='#ffd36b';ctx.lineWidth=3;ctx.strokeRect(x-30,278,60,52);}
          txt(String(i+1),x,298,18,'#ffffff','center','800');
          txt(String(6*(i+1)),x,326,18,'#ffe27a','center','800');
        }
      }
    });
    api.cleanup=function(){S.go=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='b24')return 'You said 24. Yes! 6t is not two digits side by side. It means 6 × t.';
      if(E.pred==='b64')return 'You said 64. Interesting! Let us check. 6t is not a 6 and a 4 side by side. It means 6 × t.';
      return 'You said 10. Interesting! Let us check. 6t is not 6 + t. The times sign is left out, but it is still there: 6 × t.';
    }},
    {who:'narrator',scene:'bakery',say:function(E){
      var L=E.last||{};
      if(L.t===4)return 'At the bakery, Madame Crumb scales the dough to 4 trays. She sings: "12 scoops of flour, 4 of sugar, 8 eggs, la la la!" She claps, and flour puffs all over Nibs. Your toy filled 4 trays with 24 buns.';
      return 'At the bakery, Madame Crumb scales the dough to 4 trays. She sings: "12 scoops of flour, 4 of sugar, 8 eggs, la la la!" She claps, and flour puffs all over Nibs. Four trays of 6 make 24 buns.';
    }},
    {who:'juno',face:'smug',say:'With t = 4, 6t is 6 × 4 = 24: one bun for every taster. Putting the number in place of the letter, then working it out, is to {{substitute}}.'},
    {who:'dot',face:'think',say:'b = 6t is a short rule, and it works for 1 tray, 4 trays or 100 trays. A rule written short like that, with letters, is a {{formula}}.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! 1 tray gives 6 buns, 4 trays give 24. When t changes, b changes too!'},
    {who:'dot',face:'happy',say:'Yes. In b = 6t, t can be 1, 4 or 100, and b changes with it. A letter whose number can change is a {{variable}}.'},
    {who:'nibs',face:'smug',say:'f = 6t. Six fish a tray. Squawk.'}
  ],
  why:[
    {q:'But WHY is b 24 now, when b was 7 this morning?',a:'Each puzzle gives its letters their own numbers. This morning b was a cup of 7. In a formula the letters can change: with 4 trays b is 24, and with 5 trays b is 30.'},
    {q:'But WHY is 6t not 64?',a:'6t means 6 × t, with the times sign left out. With t = 4 it is 6 × 4 = 24. Two digits side by side, like 64, is a different thing.'},
    {q:'But WHY write a formula at all?',a:'One short line works for 1 tray, 4 trays or 100 trays. You do not need a new sum or a new picture each time. Just put the number in place of t.'}
  ],
  worked:{q:'Snowman buttons: u = 3s, for s snowmen. How many buttons for 5 snowmen?',
    steps:['3s means 3 × s.','Put 5 in place of s: u = 3 × 5.','u = 15.'],
    a:'15 buttons'},
  fade:[
    {q:'Bike wheels: w = 2n, for n bikes. How many wheels for 7 bikes?',
      steps:['2n means 2 × n.','w = 2 × 7.','w = 14.'],blank:2,
      ask:{type:'num',q:'What is w?',a:14,min:0,max:30,step:1,wrong:{'27':'fml-joindigit','9':'fml-add'},hint:'2 × 7.',why:'2n means 2 × n, so w = 2 × 7 = 14. It is not 27 or 9.'}},
    {q:'Chair legs: l = 4c, for c chairs. How many legs for 6 chairs?',
      steps:['4c means 4 × c.','l = 4 × 6 = 24.'],
      ask:{q:'How many legs?',opts:['24',{t:'46: side by side',m:'fml-joindigit'},{t:'10: 4 + 6',m:'fml-add'}],a:0,hint:'4 × 6.',why:'4c means 4 × c, so l = 4 × 6 = 24.'}}
  ],
  turn:[
    {type:'teach',c:'fml-sub',q:'Nibs says: "b = 6t and t = 4. Put them side by side: 64 buns! Squawk." What do you tell him?',
      opts:['24: 6t means 6 × t',{t:'64: put 6 and 4 side by side',m:'fml-joindigit'},{t:'6 + 4 = 10 buns',m:'fml-add'}],a:0,
      why:'6t means 6 × t. With t = 4: 6 × 4 = 24. The times sign is left out, but it is still there.'},
    {type:'num',c:'fml-sub',q:'b = 6t. Pip fills 2 trays. How many buns?',a:12,min:0,max:30,step:1,wrong:{'8':'fml-add'},hint:'6 × 2.',
      why:'Put 2 in place of t: b = 6 × 2 = 12.'},
    {type:'order',c:'fml-sub',q:'Put the steps in order to find b when t = 5.',
      items:['Write the formula: b = 6t','Put 5 in place of t','Work out 6 × 5','b = 30'],
      why:'Start with the formula, put the 5 in place of t, then work out 6 × 5 = 30.'},
    {type:'fill',c:'fml-write',q:'In b = 6t, the letters can stand for a different number each time, so b and t are ___.',
      bank:['variables',{t:'fixed numbers',m:'fml-onlyone'},'units'],a:'variables',
      why:'The letters can change: 1 tray gives 6 buns, 2 trays give 12. A letter that can change is a variable.'},
    {c:'fml-sub',q:'In b = 6t, what is t?',
      opts:['The number of trays',{t:'20: t is the 20th letter',m:'fml-letterval'},{t:'Always 4',m:'fml-onlyone'}],a:0,
      why:'t stands for the number of trays, and it can change. Its place in the alphabet does not matter, and it is not always 4.'},
    {c:'fml-write',transfer:true,q:'Each tricycle has 3 wheels. Which formula gives w wheels for t tricycles?',
      opts:['w = 3t',{t:'t = 3w',m:'fml-swap'},{t:'w = 3 + t',m:'fml-add'}],a:0,
      why:'Wheels are 3 times the tricycles: w = 3 × t, written w = 3t. With 5 tricycles, w = 3 × 5 = 15.'},
    {type:'num',c:'fml-sub',hard:true,q:'Madame Crumb adds 2 spare buns: b = 6t + 2. How many buns for t = 3?',a:20,min:0,max:40,step:1,wrong:{'30':'fml-orderops'},hint:'Times first, then add the 2.',
      why:'Times first: 6 × 3 = 18. Then 18 + 2 = 20.'}
  ],
  more:[
    {type:'num',c:'fml-sub',q:'The formula e = 4c gives the eggs for c cakes. How many eggs for 7 cakes?',a:28,unit:'eggs',min:0,max:60,step:1,wrong:{'11':'fml-add','47':'fml-joindigit'},hint:'4c means 4 × c.',
      why:'Put 7 in place of c: e = 4 × 7 = 28.'},
    {c:'fml-sub',q:'p = 5n + 3. What is p when n = 4?',
      opts:[{t:'35: do 4 + 3, then times 5',m:'fml-orderops'},{t:'57: put 5 by 4, then add 3',m:'fml-joindigit'},'23: do 5 × 4, and then add 3'],a:2,
      why:'5n means 5 × n, and times comes first: 5 × 4 = 20. Then 20 + 3 = 23.'},
    {c:'fml-write',q:'The rule j = 2s gives the jars on s shelves. When does this formula work?',
      opts:['For any number of shelves at all',{t:'Only for 2 shelves, as it has a 2',m:'fml-onlyone'},{t:'Only for the first number you try',m:'fml-onlyone'}],a:0,
      why:'A formula is a rule for every number. For 5 shelves, j = 2 × 5 = 10. For 9 shelves, j = 18.'},
    {c:'fml-write',q:'1 vase holds 7 flowers, 2 vases hold 14 and 3 vases hold 21. Which formula gives f flowers for v vases?',
      opts:[{t:'v = 7f, 7 for each flower',m:'fml-swap'},'f = 7v, as each vase has 7',{t:'f = v + 6, 6 more than v'}],a:1,
      why:'Each vase holds 7, so f = 7 × v. Check: 7 × 3 = 21. The rule v + 6 only works for 1 vase.'}
  ],
  recall:[
    {c:'let-label',q:'b + 4 = 11. What is b?',opts:['7',{t:'2',m:'let-letterpos'},{t:'15',m:'let-ignoreletter'}],a:0,
      why:'b is a label for a number. Undo the + 4: 11 − 4 = 7. Check: 7 + 4 = 11.'},
    {c:'let-expr',q:'"A bag of shells and 6 more", using k. Which is the short way?',opts:['k + 6',{t:'k6, joined up',m:'let-joinup'},{t:'6, the bag does not count',m:'let-ignoreletter'}],a:0,
      why:'k is the number of shells in the bag, and 6 more is + 6. So k + 6.'},
    {type:'num',c:'ops-order',q:'What is 5 + 2 × 3?',a:11,min:0,max:30,step:1,wrong:{'21':'ops-ltr'},hint:'Times first.',
      why:'Times before plus: 2 × 3 = 6. Then 5 + 6 = 11.'}
  ],
  gadget:{id:'bun-formula-card',name:'Bun Formula Card',line:'b = 6t. Six buns a tray, every tray, every time.'},
  next:{beats:[
    {who:'narrator',say:'4 trays of 6 make 24 buns: one for every taster. Line 7 is cracked.'},
    {who:'juno',face:'think',say:'Only THE SECRET is left. Three clues, all about one secret number, s. s + 9 = 14. 4s = 20. s − 2 = 3.'},
    {who:'pip',face:'worry',say:'Three clues for one number? What if they give three different answers?'},
    {who:'narrator',scene:'bakery',say:'The bakery clock says two o’clock. The contest starts at four.'}
  ],teaser:'One number for every clue?'}
});
})();
