/* Maths Lab, World 6, chapter 1 (room 6.1): Lamp Posts in a Row. Sequences, the term-to-term rule and the first term. NO letters for numbers.
   Toy numbers: a gold star lamp on the gate (1 light) and 3 round lanterns on each lamp post. Lights up to post 1..8: 4, 7, 10, 13, 16, 19, 22, 25.
   Rule: add 3, first term 4. 6 posts = 19 = 1 + 3 + 3 + 3 + 3 + 3 + 3. 10 posts (Brain-buster) = 31. */
(function(){
PL.word({id:'sequence',w:'sequence',say:'SEE-kwunss',room:'6.1',
  mean:'A list of numbers that follows a pattern, one after another. The lights on the pier made the sequence 4, 7, 10, 13 and so on.',
  ex:'4, 7, 10, 13, 16, 19 is a sequence: each number is 3 more than the one before.',
  root:'From a Latin word for "follow": each number follows the one before it.',
  formal:'A sequence is an ordered list of numbers that follows a rule.'});
PL.word({id:'term',w:'term',say:'TURM',room:'6.1',
  mean:'One number in a sequence. In 4, 7, 10, the first term is 4, the second term is 7 and the third term is 10.',
  ex:'The sixth term of 4, 7, 10, 13, 16, 19 is 19.',
  root:'From a Latin word for "an end or a limit": each number is one stop along the list.',
  formal:'A term is one of the numbers in a sequence.'});
PL.word({id:'term-to-term-rule',w:'term-to-term rule',say:'turm too turm rool',room:'6.1',
  mean:'The rule that tells you how to get from one term to the next, like "add 3". You also need to know the first term to start.',
  ex:'The rule "add 3" with first term 4 gives 4, 7, 10, 13.',
  root:'It says how to go from one term to the next term, so the name says it twice.',
  formal:'A term-to-term rule describes how each term is found from the term before it.'});

NEXT.concept({id:'seq-continue',name:'Continue a pattern',world:'recipe',room:'6.1',
  sum:'Find what changes from one step to the next, then keep doing it. The lamp posts brought 3 lights each: 4, 7, 10, 13, 16, 19.',
  dinner:'A staircase has 2 blocks on step 1, 5 on step 2 and 8 on step 3. How many on step 5? How did you work it out?',
  home:'Build a pattern from toy bricks that grows by the same amount each time. Predict the 6th step before you build it.'});
NEXT.concept({id:'seq-rule',name:'The term-to-term rule',world:'recipe',room:'6.1',
  sum:'A term-to-term rule says how to get the next term from the one before, like "add 3". You also need the first term, because the same rule from a different start makes a different pattern.',
  dinner:'Start at 1 and keep adding 2. Now start at 4 and keep adding 2. Same rule: are the patterns the same?',
  home:'Pick a rule such as "add 5" and a first number. Write the first six numbers. Change the first number and write them again.'});

NEXT.misc({id:'seq-counton1',c:'seq-continue',
  kid:'The next number is not just 1 more. Look at how much the pattern jumps each time, then jump by that much.',
  parent:'Children count on by ones instead of finding the step size of the pattern.',
  talk:'Ask: in 5, 9, 13, how far is it from 5 to 9? Do we add 1 to get 17?'});
NEXT.misc({id:'seq-firstterm',c:'seq-rule',
  kid:'The rule alone is not enough. "Add 2" from 1 makes 1, 3, 5, but from 4 it makes 4, 6, 8. You need the first term too.',
  parent:'Children think the rule fixes the pattern and forget that the starting number matters.',
  talk:'Ask: if I say "add 2", can you tell me the third number? What else do you need?'});
NEXT.misc({id:'seq-scalefirst',c:'seq-continue',
  kid:'At post 1 there are 4 lights in all: 3 lanterns and the gate star. Every later post adds only 3, so 6 posts do not have 6 × 4 lights.',
  parent:'Children multiply the first term by the position number, as if the pattern were a times table.',
  talk:'Ask: at the first post there are 4 lights in all. At the second post, are there 8 in all? Count them.'});
NEXT.misc({id:'seq-double',c:'seq-continue',
  kid:'Twice as many posts does not give twice as many lights, because the gate star is only there once.',
  parent:'Children assume doubling the position doubles the term.',
  talk:'Ask: 3 posts have 10 lights. Do 6 posts have 20? Count on from 10.'});
NEXT.misc({id:'seq-sixjumps',c:'seq-rule',
  kid:'To reach the 6th term you make only 5 jumps, because the 1st term is already there. 4 + 5 × 3 = 19.',
  parent:'Children count one jump per position, including the first, and overshoot by one step.',
  talk:'Ask: to get from the 1st to the 2nd term is one jump. How many jumps from the 1st to the 6th?'});
NEXT.misc({id:'seq-downup',c:'seq-rule',
  kid:'If the numbers go down, the rule takes away. 30, 26, 22 is "take away 4", not "add 4".',
  parent:'Children say "add" for every pattern, even when the numbers shrink.',
  talk:'Ask: 20, 17, 14. Are the numbers growing or shrinking? So do we add or take away?'});

NEXT.episode({
  id:'alg-patterns',title:'Lamp Posts in a Row',world:'recipe',room:'6.1',age:'8+',scene:'pier',
  guest:'crumb',serial:'The Case of the Secret Recipe',
  opener:'A famous recipe, scrambled into number puzzles. The contest is at four. Can we crack it?',
  concepts:['seq-continue','seq-rule'],words:['sequence','term','term-to-term-rule'],
  hook:[
    {who:'narrator',scene:'bakery',say:'Next morning, Pebblewick wakes up white. A surprise snow fell in the night, and the bakery windows glow gold.'},
    {who:'dot',face:'think',say:'Snow in spring. Interesting! There are 4 cm of it on the workshop window sill. I measured.'},
    {who:'crumb',face:'worry',holds:{crumb:'recipe-page'},say:'The contest is on the first snowy day, so it is TODAY at four! Someone peeks in my window, so I wrote my snow buns as number puzzles. La la! Now I cannot remember one single amount, and THE SECRET corner is torn off!'},
    {who:'juno',face:'smug',say:'A puzzle recipe, a torn corner and a window-peeker. Operation Rolling Pin begins.'},
    {who:'narrator',say:'At the word "window-peeker", Nibs looks hard at the ceiling.'},
    {who:'crumb',face:'happy',holds:{crumb:'recipe-page'},say:'Line 1! Sugar stars: one for every light on the pier, from the gate to the sixth lamp post.'},
    {who:'narrator',scene:'pier',say:'Snow falls so thickly that only the gate star and the first three lamp posts show, each post with 3 lanterns. Small three-toed footprints zigzag away from the bakery.'},
    {who:'pip',face:'worry',say:'Four, seven, ten... and then just snow!'},
    {who:'juno',face:'think',say:'How can we count the lights on posts we cannot even see?'}
  ],
  predict:{q:'With 6 lamp posts, how many lights are there in all, with the gate star?',c:'seq-continue',truth:'n19',opts:[
    {k:'n19',label:'19',icon:ART.prop('pier-lamp')},
    {k:'n24',label:'24: 6 lots of 4',icon:ART.prop('pattern-stamp'),m:'seq-scalefirst'},
    {k:'n22',label:'22',icon:ART.prop('pier-lamp'),m:'seq-sixjumps'}]},
  toyTip:'Press Add a lamp post a few times, or Build to 6 posts. The two switches show the jumps and the groups.',
  toy:function(api){
    var S=api.state;
    var COLS=['#ff7a6b','#4fc3a1','#6aa6ff','#ff9ed2','#b48cff','#ffb347','#7ed957','#5ad1e8'];
    var X0=104,DX=50,BASE=224;
    S.t=0;S.n=0;S.go=false;S.clock=0;S.jumps=false;S.groups=false;S.born=[];
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function term(k){return 4+3*k;}
    function px(i){return X0+i*DX;}
    function lights(){return S.n>0?1+3*S.n:1;}
    function reset(){S.n=0;S.go=false;S.clock=0;S.born=[];}
    function addPost(){S.born[S.n]=S.t;S.n++;}
    api.button('Add a lamp post',function(){
      if(S.go){snd('thud');return;}
      if(S.n>=8){snd('thud');api.say('That is the end of the pier.','juno');return;}
      addPost();snd('tap');
    });
    api.button('Build to 6 posts ▶',function(){
      reset();S.go=true;snd('whoosh');
    },'go big');
    api.toggle('Show the jumps',function(on){S.jumps=on;});
    api.toggle('Colour the groups',function(on){S.groups=on;});
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      S.t+=dt;
      if(!S.go)return;
      S.clock+=dt;
      while(S.n<6&&S.clock>=(S.n+1)*0.8){addPost();snd('tap');}
      if(S.n>=6){
        S.go=false;snd('ding');
        api.ran({posts:6,lights:19});
        api.say('19 lights: add 3 each time!','juno');
      }
    });

    function lantern(x,y,r,col){
      circ(x,y,r+5,'rgba(255,226,122,.25)');
      circ(x,y,r,col,'#3b3f4a',2);
    }
    function star(cx,cy,R){
      var k,a,rr;
      ctx.beginPath();
      for(k=0;k<10;k++){
        a=-Math.PI/2+k*Math.PI/5;rr=k%2===0?R:R*0.45;
        if(k===0)ctx.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);else ctx.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);
      }
      ctx.closePath();ctx.fillStyle='#ffc933';ctx.fill();ctx.strokeStyle='#a87800';ctx.lineWidth=2;ctx.stroke();
    }
    function post(x,i,scale){
      var col=S.groups?COLS[i%COLS.length]:'#ffe27a';
      var r=8*scale;
      ctx.fillStyle='#3b3f4a';ctx.fillRect(x-4,150,8,BASE-150);
      ctx.fillRect(x-12,BASE-6,24,7);
      lantern(x,150,r,col);
      lantern(x-14,176,r,col);
      lantern(x+14,176,r,col);
      ctx.fillStyle='#ffffff';ctx.fillRect(x-14,138,28,5);
      txt(String(i+1),x,BASE+19,17,'#3b3f4a','center','800');
    }

    api.onDraw(function(){
      var i,k,x,g=ctx.createLinearGradient(0,0,0,BASE);
      g.addColorStop(0,'#b7c6d8');g.addColorStop(1,'#e8eef5');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      /* pier boards */
      ctx.fillStyle='#b89c7c';ctx.fillRect(0,BASE,520,116);
      ctx.fillStyle='#f4f7fb';ctx.fillRect(0,BASE-4,520,8);
      for(i=0;i<11;i++)line2(i*52,BASE+4,i*52,246,'rgba(90,60,30,.35)',2);
      /* faint posts hidden in the snow */
      for(i=S.n;i<8;i++){
        ctx.globalAlpha=Math.max(0.08,0.32-i*0.03);
        ctx.fillStyle='#8a97a8';ctx.fillRect(px(i)-4,150,8,BASE-150);
        circ(px(i),150,8,'#c8d2de');circ(px(i)-14,176,8,'#c8d2de');circ(px(i)+14,176,8,'#c8d2de');
        ctx.globalAlpha=1;
      }
      /* gate lamp with the star */
      ctx.fillStyle='#3b3f4a';ctx.fillRect(34,134,8,BASE-134);ctx.fillRect(26,BASE-6,24,7);
      circ(38,124,26,'rgba(255,214,90,.28)');
      star(38,124,18);
      txt('gate',38,BASE+19,17,'#3b3f4a','center','800');
      /* built posts */
      for(i=0;i<S.n;i++){
        k=Math.min(1,(S.t-(S.born[i]||0))*4);
        post(px(i),i,0.4+0.6*k);
      }
      /* snow */
      for(i=0;i<34;i++){
        x=((i*83)+Math.sin(S.t*0.8+i)*14+i*7)%520;
        k=((i*47)+S.t*(26+(i%5)*9))%340;
        dot(x,k,i%4===0?3:2,'rgba(255,255,255,.95)');
      }
      /* count panel */
      panel(10,8,240,36,'rgba(255,253,246,.92)',null);
      txt('Posts: '+S.n+'   Lights: '+lights(),20,33,20,'#17395c','left','800');
      if(S.groups&&S.n>0){
        var s=lights()+' = 1';
        for(i=0;i<S.n;i++)s+=' + 3';
        panel(10,50,500,32,'rgba(255,253,246,.92)',null);
        txt(s,20,74,17,'#17395c','left','800');
      }
      /* number row */
      panel(6,252,508,84,'rgba(23,57,92,.92)',null);
      txt('Lights',14,326,17,'#bfe6ff','left','700');
      for(i=0;i<S.n;i++){
        x=px(i);
        txt(String(term(i)),x,326,19,'#ffe27a','center','800');
        if(S.jumps&&i>0){
          var ax=px(i-1)+12,bx=x-12;
          ctx.strokeStyle='#ffffff';ctx.lineWidth=2;
          ctx.beginPath();ctx.moveTo(ax,308);ctx.quadraticCurveTo((ax+bx)/2,276,bx,306);ctx.stroke();
          ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(bx,310);ctx.lineTo(bx-7,301);ctx.lineTo(bx+2,300);ctx.fill();
          txt('+ 3',(ax+bx)/2,286,17,'#ffffff','center','800');
        }
      }
    });
    api.cleanup=function(){S.go=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='n19')return 'You said 19. Yes! Let us see why it works. The gate star gives 1 light, then each lamp post adds 3 lanterns.';
      if(E.pred==='n24')return 'You said 24, six lots of 4. Interesting! Let us check. Only the gate has a star, so there are 4 lights at the first post, and each post after it adds only 3.';
      return 'You said 22. Interesting! Let us check. There are already 4 lights in all at the first post, so from post 1 to post 6 there are 5 jumps of 3, not 6.';
    }},
    {who:'narrator',say:'On the toy, the lights run 4, 7, 10, 13, 16, 19. Six posts make 19 lights. You never needed to see the posts in the snow.'},
    {who:'juno',face:'smug',say:'A list of numbers that follows a pattern is a {{sequence}}. Each number in it is a {{term}}. Post 6 gives the sixth term: 19.'},
    {who:'dot',face:'think',say:'The rule that gets you from one term to the next is the {{term-to-term-rule}}. Here it is "add 3", because each post brings 3 lanterns.'},
    {who:'pip',face:'wow',say:'So I can count lights on a post I cannot see. Just keep adding 3!'},
    {who:'nibs',face:'smug',say:'Add 3 fish each time. Squawk.'},
    {who:'crumb',face:'cheer',say:'Nineteen sugar stars! La la la! Line 1 is cracked, my little dumplings.'}
  ],
  why:[
    {q:'But WHY is it not 6 × 4 = 24?',a:'Only the gate has a star, so there are 4 lights in all at the first post. Every post after it brings just 3 lanterns. Counting 4 lights for each post would count the gate star again and again.'},
    {q:'But WHY do we need the first term as well as the rule?',a:'The rule "add 3" starting at 1 gives 1, 4, 7. Starting at 4 it gives 4, 7, 10. Same rule, different pattern. The rule tells you the jumps, and the first term tells you where to start.'},
    {q:'But WHY can a rule go down?',a:'A rule is just the step from one term to the next. If the step makes the number smaller, the rule takes away. "Take away 3" starting at 20 gives 20, 17, 14.'}
  ],
  worked:{q:'Snowmen in a row. Snowman 1 has 2 buttons, snowman 2 has 6, snowman 3 has 10. How many buttons does snowman 5 have?',
    steps:['What changes each time? 2 to 6 to 10: add 4.','Snowman 4: 10 + 4 = 14.','Snowman 5: 14 + 4 = 18.'],
    a:'18 buttons'},
  fade:[
    {q:'Icicles on a roof: 3, 8, 13. How many on the 5th?',
      steps:['The rule: add 5.','4th: 13 + 5 = 18.','5th: 18 + 5 = 23.'],blank:1,
      ask:{type:'num',q:'How many icicles on the 4th?',a:18,min:0,max:30,step:1,wrong:{'14':'seq-counton1','26':'seq-double'},hint:'What is added each time?',
        why:'The rule is add 5: 13 + 5 = 18. Adding 1 gives 14, and doubling 13 gives 26.'}},
    {q:'Sledge tracks: 20, 17, 14, 11. What comes next?',
      steps:['20 to 17 to 14: take away 3.','11 − 3 = 8.'],
      ask:{type:'num',q:'What comes next?',a:8,min:0,max:20,step:1,wrong:{'14':'seq-downup','12':'seq-counton1'},hint:'The numbers go DOWN. By how much?',
        why:'The numbers go down by 3 each time: 11 − 3 = 8.'}}
  ],
  turn:[
    {type:'teach',c:'seq-continue',q:'Nibs shows his working: "1 lamp post has 4 lights. So 6 posts have 6 × 4 = 24." Where is the slip?',
      opts:['New posts add 3, not 4: it is 19',{t:'No slip: 6 lots of 4 is 24',m:'seq-scalefirst'},{t:'6 posts, 6 more lights: it is 10',m:'seq-counton1'}],a:0,
      why:'The gate star counts once. At the first post there are 4 lights in all, and each new post adds 3: 4, 7, 10, 13, 16, 19.'},
    {type:'num',c:'seq-continue',q:'Bun trays in a pattern: 5, 9, 13, 17. What is the next term?',a:21,min:0,max:40,step:1,wrong:{'18':'seq-counton1','34':'seq-double'},hint:'What is added each time?',
      why:'The numbers jump by 4 each time: 17 + 4 = 21.'},
    {c:'seq-rule',q:'A sequence goes 30, 26, 22, 18. What is the term-to-term rule?',
      opts:['Take away 4',{t:'Add 4',m:'seq-downup'},{t:'Take away 1 each time',m:'seq-counton1'}],a:0,
      why:'30 to 26 to 22 to 18: the numbers go down by 4 each time, so the rule is take away 4.'},
    {type:'fill',c:'seq-rule',q:'Two patterns both use "add 2", but one starts at 1 and one at 4. To know a pattern you need the rule and the first ___.',
      bank:['term',{t:'rule',m:'seq-firstterm'},'jump'],a:'term',
      why:'Same rule, different start: 1, 3, 5 and 4, 6, 8. You need the first term as well as the rule.'},
    {c:'seq-continue',q:'3 posts give 10 lights. Pip says 6 posts must give 20, double. True?',
      opts:['No: 6 posts give 19',{t:'Yes: double the posts, double the lights',m:'seq-double'},{t:'No: 6 posts give 24',m:'seq-scalefirst'}],a:0,
      why:'From 10 lights on 3 posts, add 3 for each of 3 more posts: 13, 16, 19. The gate star is only there once.'},
    {type:'num',c:'seq-continue',transfer:true,q:'A staircase of blocks: step 1 uses 3 blocks, step 2 uses 5, step 3 uses 7. How many blocks for step 6?',a:13,min:0,max:30,step:1,wrong:{'18':'seq-scalefirst','15':'seq-sixjumps'},hint:'Add 2 for each new step.',
      why:'The rule is add 2. After step 3 (7 blocks): step 4 is 9, step 5 is 11, step 6 is 13. That is 5 jumps of 2 from the 3 blocks of step 1.'},
    {type:'num',c:'seq-continue',hard:true,q:'With 10 lamp posts, how many lights are there in all, with the gate star?',a:31,min:0,max:40,step:1,wrong:{'40':'seq-scalefirst','34':'seq-sixjumps'},hint:'One gate star, and 3 on every post.',
      why:'3 × 10 = 30 lanterns, plus the gate star: 31.'}
  ],
  more:[
    {type:'num',c:'seq-continue',q:'1 table seats 6 people, 2 tables in a row seat 10 and 3 seat 14. The pattern goes on. How many can 5 tables seat?',a:22,unit:'people',min:0,max:50,step:1,hint:'What changes each time?',
      why:'Each new table adds 4 seats. 4 tables seat 14 + 4 = 18, and 5 tables seat 18 + 4 = 22.'},
    {c:'seq-continue',q:'The numbers go 40, 34, 28, 22. What comes next?',
      opts:[{t:'23, one more than 22',m:'seq-counton1'},'18, by taking away 4','16, by taking away 6'],a:2,
      why:'Each number is 6 less than the one before, so 22 − 6 = 16.'},
    {c:'seq-rule',q:'Which pattern has first term 7 and the rule “add 4”?',
      opts:[{t:'4, 8, 12, 16',m:'seq-firstterm'},'7, 11, 15, 19',{t:'11, 15, 19, 23',m:'seq-firstterm'}],a:1,
      why:'Start at 7, then keep adding 4: 7, 11, 15, 19. The other two add 4 but start in the wrong place.'},
    {type:'num',c:'seq-rule',q:'The first term is 50. The rule is “take away 8”. What is the 4th term?',a:26,min:0,max:60,step:1,wrong:{'18':'seq-sixjumps'},hint:'The 1st term is 50.',
      why:'The terms are 50, 42, 34, 26. You only need 3 jumps to reach the 4th term.'}
  ],
  recall:[
    {c:'mul-multiple',q:'Which list shows multiples of 3?',
      opts:['3, 6, 9, 12',{t:'1 and 3',m:'mul-factor'},{t:'3, 6, 9, then they stop',m:'mul-stop'}],a:0,
      why:'Multiples of 3 are the 3 times table, and they go on for ever: 3, 6, 9, 12 and more. 1 and 3 are factors of 3.'},
    {type:'num',c:'ops-order',q:'What is 2 + 4 × 3?',a:14,min:0,max:30,step:1,wrong:{'18':'ops-ltr'},hint:'Times before plus.',
      why:'Times first: 4 × 3 = 12. Then 2 + 12 = 14.'},
    {c:'avg-middle',q:'Scores 4, 9, 4, 6. What is the mode?',
      opts:['4, it comes up most',{t:'9, the biggest',m:'avg-modebig'},{t:'2, as 4 comes 2 times',m:'avg-modecount'}],a:0,
      why:'The mode is the score that comes up most often. 4 comes up twice, so the mode is 4. The 2 only tells you how many times it came.'}
  ],
  gadget:{id:'pattern-stamp',name:'Pattern Stamp',line:'Stamp, add 3, stamp again. Pip stamped his own hand. Twice.'},
  next:{beats:[
    {who:'narrator',scene:'bakery',say:'Back in the warm bakery, Pip counts out 19 sugar stars. Madame Crumb sings as she reads the next line.'},
    {who:'crumb',face:'happy',say:'Line 2! For every 3 scoops of flour, 1 scoop of snow sugar, and 2 eggs. That makes ONE tray of 6 buns. But I need two trays!'},
    {who:'nibs',face:'smug',say:'Easy. One more scoop of everything! Squawk.'},
    {who:'juno',face:'think',say:'Riddle me this: would the buns still taste the same?'}
  ],teaser:'One tray or two?'}
});
})();
