/* Maths Lab, World 4, chapter 5 (room 4.5): The Middle of the Queue. Mode, median, range and mean on towers of cubes.
   Toy numbers: hoopla scores in queue order Pip 5, Juno 7, Nibs 3, Dot 8, Orla 12, Plum 3, Hector 4. Total 42; lined up 3 3 4 5 7 8 12;
   median 5 (Pip), most common 3 (twice), range 12 - 3 = 9, levelled 7 towers of 6 (9 cubes move: 12 gives 6, 8 gives 2, 7 gives 1). */
(function(){
PL.word({id:'median',w:'median',say:'MEE-dee-un',room:'4.5',
  mean:'The middle score when you line the scores up from smallest to biggest. With seven scores, it is the fourth one.',
  ex:'Lined up, the middle tower had 5 cubes, so the median was 5.',
  root:'From a Latin word meaning "in the middle".',
  formal:'The median is the middle value of a set of data that has been put in order.'});
PL.word({id:'mode',w:'mode',say:'MOHD',room:'4.5',
  mean:'The score that comes up most often. It is the score itself, not how many times it came up.',
  ex:'Two players scored 3, and every other score came up once, so the mode was 3.',
  root:'From a French word meaning "fashion": the most popular one.',
  formal:'The mode is the value that occurs most often in a set of data.'});
PL.word({id:'range',w:'range',say:'RAYNJ',room:'4.5',
  mean:'How spread out the scores are: the biggest score take away the smallest score.',
  ex:'The best score was 12 and the lowest was 3, so the range was 12 − 3 = 9.',
  root:'From an old French word for a row or a line of things.',
  formal:'The range is the largest value minus the smallest value.'});
PL.word({id:'mean',w:'mean',say:'MEEN',room:'4.5',
  mean:'The average that shares the total equally. Add all the scores, then split the total into equal shares, one for each score.',
  ex:'42 cubes shared between 7 towers gave 6 each, so the mean was 6.',
  root:'From an old word for "middle".',
  formal:'The mean is the sum of all the values divided by how many values there are.'});

NEXT.concept({id:'avg-middle',name:'Mode, median and range',world:'fair',room:'4.5',
  sum:'The mode is the score that comes up most. The median is the middle score once they are lined up. The range is the biggest score take away the smallest.',
  dinner:'Scores 2, 9, 4, 4 and 6: what is the mode? Line them up: what is the median?',
  home:'Write down the ages of five people you know. Line them up from youngest to oldest and find the middle age.'});
NEXT.concept({id:'avg-level',name:'The mean levels the towers',world:'fair',room:'4.5',
  sum:'The mean is what every tower would be if the cubes were shared equally. Add all the cubes, then divide by the number of towers.',
  dinner:'Three piles hold 2, 4 and 9 coins. If you share them out equally, how many in each pile? Did any pile start with that many?',
  home:'Use 12 blocks to build three towers of different heights. Move blocks from tall to short until all are level, then count one tower.'});

NEXT.misc({id:'avg-modebig',c:'avg-middle',
  kid:'The mode is not the biggest score. It is the score that comes up most often, even if it is a small one.',
  parent:'Children treat the mode as the largest value instead of the most common one.',
  talk:'Ask: in 2, 7, 7, 9, which number is there twice? Is it the biggest?'});
NEXT.misc({id:'avg-modecount',c:'avg-middle',
  kid:'Give the score itself as the mode, not how many times it came up. If 5 shows up twice, the mode is 5, not 2.',
  parent:'Children give the frequency (how many times) instead of the value that is the mode.',
  talk:'Ask: if three players score 4, is the mode 3 or 4?'});
NEXT.misc({id:'avg-nosort',c:'avg-middle',
  kid:'The queue order is only who came first. Line the scores up from smallest to biggest, then pick the middle one.',
  parent:'Children pick the middle item of the list as given, without putting the values in order first.',
  talk:'Ask: if we shuffle the list, does the middle in the queue change? Does the middle in a lined-up list change?'});
NEXT.misc({id:'avg-rangebig',c:'avg-middle',
  kid:'The range is not the biggest score. It is how far the biggest score is from the smallest: biggest take away smallest.',
  parent:'Children name the largest value as the range, instead of subtracting the smallest from it.',
  talk:'Ask: if the tallest tower is 11 and the shortest is 3, how far apart are they?'});
NEXT.misc({id:'avg-rangeadd',c:'avg-middle',
  kid:'Picture the range as a gap, so we take away. Adding the biggest and the smallest does not measure how far apart they are.',
  parent:'Children add the largest and smallest values instead of finding their difference.',
  talk:'Ask: how far is it from 3 up to 11? Do we add or take away to find that?'});
NEXT.misc({id:'avg-meantotal',c:'avg-level',
  kid:'The total is all the cubes together. The mean is what ONE tower gets after the cubes are shared, so we divide the total.',
  parent:'Children stop after adding and give the total as the mean, forgetting to share it equally.',
  talk:'Ask: 12 cubes shared between 3 towers: how many does each tower get?'});
NEXT.misc({id:'avg-meanmid',c:'avg-level',
  kid:'The mean is not always the middle score. Tall towers give cubes away, so a very tall tower pulls the mean up.',
  parent:'Children confuse the mean with the median and assume the mean is the middle value.',
  talk:'Ask: for 1, 2 and 9, which is the middle score? What is the level after sharing? Are they the same?'});
NEXT.misc({id:'avg-meanmust',c:'avg-level',
  kid:'Nobody has to score the mean. It is the level after sharing, so it can be a number that no one got.',
  parent:'Children assume that the mean must be one of the actual values in the data.',
  talk:'Ask: if 1, 2 and 9 level out at 4, did any tower start at 4?'});

NEXT.episode({
  id:'fair-averages',title:'The Middle of the Queue',world:'fair',room:'4.5',age:'10+',scene:'fair',sky:'night',
  concepts:['avg-middle','avg-level'],words:['median','mode','range','mean'],
  hook:[
    {who:'narrator',say:'Fairy lights glow along the pier. At the hoopla stall, seven players each threw 12 rings at the pegs. Dot chalks every score on a board.'},
    {who:'pip',face:'worry',say:'Five, seven, three, eight, twelve, three, four. Nobody got 6! So Fortunato is wrong! ...forty-one fairy lights so far.'},
    {who:'juno',face:'smug',say:'Or is he? Riddle me this. Code name: Operation Top Hat. What does "typical" even mean? The usual score?'},
    {who:'dot',face:'think',say:'Interesting! Let us check. Orla landed all 12 rings, because she throws ropes all day. Pip, build each score as a tower of cubes.'},
    {who:'nibs',face:'smug',say:'A tower of fish would be tastier. Squawk.'},
    {who:'fortunato',radio:true,face:'smug',say:'Check my gold envelope, my dear detectives! One number sums up the whole queue. Which number, though? Ah, that is the trick.'},
    {who:'juno',face:'think',say:'One number for seven players. Could it be the biggest, the most common, the middle, or something else? How do we pick the right one?'}
  ],
  predict:{q:'Share all the rings landed equally between the 7 players. Would each player get more or less than Pip’s 5?',c:'avg-level',truth:'more',opts:[
    {k:'more',label:'More than 5',icon:ART.prop('levelling-towers')},
    {k:'same',label:'Exactly 5',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="48" font-weight="700" text-anchor="middle" fill="#17395c">=</text></svg>',m:'avg-meanmid'},
    {k:'less',label:'Less than 5',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="44" font-weight="700" text-anchor="middle" fill="#17395c">&lt;</text></svg>'}]},
  toyTip:'Press Line them up first, then Level them to move cubes from tall towers to short ones. The two switches show more.',
  toy:function(api){
    var S=api.state;
    var NAMES=['Pip','Juno','Nibs','Dot','Orla','Plum','Hector'];
    var START=[5,7,3,8,12,3,4];
    var COLS=['#e8795f','#2a9d8f','#6c8ee8','#d65f8a','#f2b134','#9b72cf','#58b368'];
    var CUBE=16,BASE=292;
    S.t=0;S.same=false;S.spread=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function slotX(i){return 42+i*72;}
    function reset(){
      var i;
      S.h=START.slice();S.slot=[];S.x=[];
      for(i=0;i<7;i++){S.slot.push(i);S.x.push(slotX(i));}
      S.lined=false;S.leveling=false;S.done=false;S.moves=[];S.mi=0;S.fly=null;S.clock=0;
    }
    reset();
    function total(){var s=0,i;for(i=0;i<7;i++)s+=S.h[i];return s;}
    api.button('Line them up',function(){
      if(S.leveling||S.done){snd('thud');return;}
      var ids=[0,1,2,3,4,5,6],i;
      ids.sort(function(a,b){return S.h[a]-S.h[b]||a-b;});
      for(i=0;i<7;i++)S.slot[ids[i]]=i;
      S.lined=true;snd('swish');
    });
    api.button('Level them ▶',function(){
      if(S.leveling||S.done){snd('thud');return;}
      var h=S.h.slice(),mv=[],i,mx,mn;
      for(var guard=0;guard<60;guard++){
        mx=0;mn=0;
        for(i=1;i<7;i++){if(h[i]>h[mx])mx=i;if(h[i]<h[mn])mn=i;}
        if(h[mx]===h[mn])break;
        mv.push([mx,mn]);h[mx]--;h[mn]++;
      }
      S.moves=mv;S.mi=0;S.clock=0;S.fly=null;S.leveling=true;S.lined=false;snd('whoosh');
    },'go big');
    api.toggle('Same heights',function(on){S.same=on;});
    api.toggle('Tallest minus shortest',function(on){S.spread=on;});
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      var i;
      S.t+=dt;
      for(i=0;i<7;i++)S.x[i]+=(slotX(S.slot[i])-S.x[i])*Math.min(1,dt*6);
      if(!S.leveling)return;
      S.clock+=dt;
      if(S.fly){
        S.fly.t+=dt;
        if(S.fly.t>=.3){S.h[S.fly.to]++;S.fly=null;snd('pop');}
      }
      if(!S.fly&&S.mi<S.moves.length&&S.clock>=S.mi*.35){
        var m=S.moves[S.mi];S.mi++;
        S.h[m[0]]--;S.fly={from:m[0],to:m[1],t:0};snd('tap');
      }
      if(!S.fly&&S.mi>=S.moves.length){
        S.leveling=false;S.done=true;snd('ding');
        api.ran({towers:7,total:42,mean:6,median:5,most:3,spread:9});
        api.say('Seven towers, all 6 tall. Nobody started at 6!','juno');
      }
    });

    api.onDraw(function(){
      var i,k,cx,h,y,g=ctx.createLinearGradient(0,0,0,340);
      g.addColorStop(0,'#141c46');g.addColorStop(1,'#2e3d78');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      for(i=0;i<12;i++)dot(20+(i*97)%490,10+(i*41)%70,i%3===0?2.2:1.4,'rgba(255,255,255,'+(0.55+0.4*Math.sin(S.t*2+i)).toFixed(2)+')');
      ctx.fillStyle='#6b4a2f';ctx.fillRect(0,BASE,520,48);
      ctx.fillStyle='#8a6340';ctx.fillRect(0,BASE,520,6);

      /* most common height (for the Same heights switch) */
      var cnt={},best=0,bv=-1;
      for(i=0;i<7;i++){cnt[S.h[i]]=(cnt[S.h[i]]||0)+1;}
      for(i=0;i<7;i++){if(cnt[S.h[i]]>best){best=cnt[S.h[i]];bv=S.h[i];}}
      var mx=0,mn=99;
      for(i=0;i<7;i++){if(S.h[i]>mx)mx=S.h[i];if(S.h[i]<mn)mn=S.h[i];}

      if(S.leveling||S.done){
        line2(8,BASE-6*CUBE,512,BASE-6*CUBE,'#ffd36b',3,[8,6]);
      }
      if(S.spread){
        line2(8,BASE-mx*CUBE,512,BASE-mx*CUBE,'#ff9f7a',2,[5,5]);
        line2(8,BASE-mn*CUBE,512,BASE-mn*CUBE,'#8fd8ff',2,[5,5]);
        line2(508,BASE-mx*CUBE,508,BASE-mn*CUBE,'#ffffff',3);
      }

      for(i=0;i<7;i++){
        cx=S.x[i];h=S.h[i];
        for(k=0;k<h;k++){
          ctx.fillStyle=COLS[i];ctx.fillRect(cx-14,BASE-(k+1)*CUBE+1,28,CUBE-2);
          ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;ctx.strokeRect(cx-14,BASE-(k+1)*CUBE+1,28,CUBE-2);
        }
        txt(String(h),cx,BASE-h*CUBE-8,17,'#ffffff','center','800');
        txt(NAMES[i],cx,BASE+26,17,'#ffffff','center','700');
        if(S.same&&best>1&&S.h[i]===bv){
          ctx.strokeStyle='#ff7ac0';ctx.lineWidth=3;ctx.strokeRect(cx-19,BASE-h*CUBE-2,38,h*CUBE+4);
        }
        if(S.lined&&!S.leveling&&!S.done&&S.slot[i]===3){
          ctx.strokeStyle='#ffd36b';ctx.lineWidth=4;ctx.strokeRect(cx-19,BASE-h*CUBE-2,38,h*CUBE+4);
          txt('middle',cx,BASE-h*CUBE-30,17,'#ffd36b','center','800');
        }
      }
      if(S.fly){
        var f=S.fly,p=Math.min(1,f.t/.3);
        var x1=S.x[f.from],y1=BASE-S.h[f.from]*CUBE-8;
        var x2=S.x[f.to],y2=BASE-S.h[f.to]*CUBE-8;
        var fx=x1+(x2-x1)*p,fy=y1+(y2-y1)*p-Math.sin(p*Math.PI)*50;
        ctx.fillStyle='#ffd36b';ctx.fillRect(fx-14,fy-8,28,CUBE-2);
        ctx.strokeStyle='#8a6a1a';ctx.lineWidth=2;ctx.strokeRect(fx-14,fy-8,28,CUBE-2);
      }

      panel(10,10,236,S.spread?96:70,'rgba(8,14,40,.78)',null);
      txt('Cubes in all: '+total(),20,38,20,'#ffffff','left','800');
      txt(S.done?'Each tower: 6 cubes':(S.leveling?'Cubes are hopping...':'Seven towers'),20,62,17,'#bfe6ff','left','700');
      if(S.spread)txt(mx+' − '+mn+' = '+(mx-mn),20,90,20,'#ffd36b','left','800');
    });
    api.cleanup=function(){S.leveling=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='more')return 'You said more than 5. Yes! The cubes are shared out, and a very tall tower pushes the share up.';
      if(E.pred==='same')return 'You said exactly 5. Interesting! Let us check the towers. When the cubes are shared out, each player gets more than 5.';
      return 'You said less than 5. Interesting! Let us check. Orla’s tall tower gives away lots of cubes, so each player gets more than 5.';
    }},
    {who:'narrator',scene:'prizetent',say:function(E){
      var L=E.last||{};
      if(L.total===42)return 'The towers stand on the scoreboard table. You levelled them: 42 cubes shared between 7 towers makes 6 cubes each.';
      return 'The towers stand on the scoreboard table. Level them and 42 cubes are shared between 7 towers: 6 cubes each.';
    }},
    {who:'juno',face:'smug',say:'Nobody scored 6, but the level is 6. That level is the {{mean}}: add all the scores, then share the total equally. So Fortunato’s 6 is right!'},
    {who:'dot',face:'think',say:'Now line the towers up from shortest to tallest. The one in the middle is the {{median}}. Here it is Pip’s tower, with 5.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! In the queue I was first in line. Lined up, my tower is the middle one: 3, 3, 4 on one side and 7, 8, 12 on the other!'},
    {who:'dot',face:'happy',say:'The score that comes up most is the {{mode}}. Two players scored 3, so the mode is 3. And the {{range}} is tallest take away shortest: 12 − 3 = 9.'},
    {who:'nibs',face:'smug',say:'The mode is the fish that shows up most. Squawk.'},
    {who:'juno',face:'think',say:'Four different answers: 6, 5, 3 and 9. Each one tells you something else about the same seven players.'}
  ],
  why:[
    {q:'But WHY line them up before finding the middle?',a:'The queue order is only who came first. A middle of the queue has nothing to do with the scores. Lined up from shortest to tallest, the middle one has as many scores below it as above it.'},
    {q:'But WHY can the mean be a score that nobody got?',a:'The mean is the level after sharing: 42 ÷ 7 = 6. It is made by moving cubes, not by anybody throwing. Tall towers give cubes to short ones, so the level can be a score nobody got.'},
    {q:'But WHY do we need the range as well?',a:'Two groups can have the same mean but very different spreads. One group could all score 6. Another could score 0 and 12. The range, tallest take away shortest, shows how spread out they are.'}
  ],
  worked:{q:'Three towers of cubes: 2, 5 and 8 cubes tall. Level them. How tall is each tower?',
    steps:['Count all the cubes: 2 + 5 + 8 = 15.','Share them between 3 towers: 15 ÷ 3 = 5.','Check by moving: the 8 gives 3 cubes to the 2. Now all three are 5.','Each tower is 5 cubes tall. That is the mean.'],
    a:'5 cubes'},
  fade:[
    {q:'Towers of 4, 6 and 11 cubes. Level them.',
      steps:['All the cubes: 4 + 6 + 11 = 21.','Share between 3 towers: 21 ÷ 3 = 7.','Check: the 11 gives 3 to the 4 and 1 to the 6.','The mean is 7.'],blank:1,
      ask:{type:'num',q:'How tall is each tower after levelling?',a:7,unit:'cubes',min:0,max:25,step:1,wrong:{'21':'avg-meantotal','6':'avg-meanmid'},hint:'21 cubes shared by 3 towers. How many 3s make 21?',why:'21 ÷ 3 = 7. The 21 is the total, and 6 is the middle tower.'}},
    {q:'Four towers: 2, 3, 5 and 10 cubes. Level them.',
      steps:['All the cubes: 2 + 3 + 5 + 10 = 20.','Share between 4 towers: 20 ÷ 4 = 5.','The mean is 5.'],
      ask:{type:'num',q:'How tall is each tower after levelling?',a:5,unit:'cubes',min:0,max:25,step:1,wrong:{'20':'avg-meantotal','4':'avg-meanmid'},hint:'Add all four towers, then share between 4.',why:'2 + 3 + 5 + 10 = 20, and 20 ÷ 4 = 5. The 20 is the total. The 4 is halfway between the two middle towers, 3 and 5.'}}
  ],
  turn:[
    {type:'teach',c:'avg-middle',uses:['mode'],q:'Nibs counts fish in buckets: 3, 5, 5 and 9. He says: "The mode is the biggest: 9! Squawk." What do you tell him?',
      opts:['No, the mode is 5: it comes up most',{t:'Yes, 9 is the mode: it is biggest',m:'avg-modebig'},{t:'The mode is 2: 5 comes up 2 times',m:'avg-modecount'}],a:0,
      why:'The mode is the score that comes up most often. 5 shows up twice and the others once. The answer is 5 itself, not the 2 times.'},
    {type:'num',c:'avg-middle',uses:['median'],q:'Five sandcastles in queue order: 7, 2, 9, 4 and 5 buckets tall. What is the median?',a:5,unit:'buckets',min:0,max:12,step:1,wrong:{'9':'avg-nosort'},hint:'Line them up first, shortest to tallest.',
      why:'Lined up: 2, 4, 5, 7, 9. The middle one is 5. The middle of the queue was 9, but that is only the order they stood in.'},
    {type:'num',c:'avg-middle',uses:['range'],q:'Scores 3, 8, 6 and 11. What is the range?',a:8,min:0,max:20,step:1,wrong:{'11':'avg-rangebig','14':'avg-rangeadd'},hint:'Biggest take away smallest.',
      why:'The biggest is 11 and the smallest is 3. 11 − 3 = 8.'},
    {c:'avg-level',uses:['mean'],q:'Towers of 1, 2 and 9 cubes are levelled. How tall is each tower?',
      opts:['4 cubes',{t:'12 cubes',m:'avg-meantotal'},{t:'2 cubes',m:'avg-meanmid'}],a:0,
      why:'1 + 2 + 9 = 12 cubes. Shared between 3 towers: 12 ÷ 3 = 4. The 12 is the total and the 2 is the middle tower.'},
    {c:'avg-level',uses:['mean'],q:'Those towers of 1, 2 and 9 level out at 4. Did one tower have to start at 4?',
      opts:['No: none of them started at 4',{t:'Yes, one of them must be 4',m:'avg-meanmust'},{t:'Only if they are lined up first'}],a:0,
      why:'The towers start at 1, 2 and 9. The level of 4 is made by sharing the cubes, so nobody has to start there.'},
    {type:'num',c:'avg-middle',transfer:true,q:'The warmest part of each day for 5 days: 14 °C, 18 °C, 15 °C, 18 °C and 20 °C. What is the range?',a:6,unit:'°C',min:0,max:40,step:1,wrong:{'20':'avg-rangebig','34':'avg-rangeadd'},hint:'Warmest take away coolest.',
      why:'The warmest is 20 °C and the coolest is 14 °C. 20 − 14 = 6 °C.'},
    {type:'num',c:'avg-level',hard:true,uses:['mean'],q:'Scores 2, 3, 4, 7 and 9. Find the mean by adding and sharing.',a:5,min:0,max:30,step:1,wrong:{'25':'avg-meantotal','4':'avg-meanmid'},hint:'Add all five scores, then share between 5.',
      why:'2 + 3 + 4 + 7 + 9 = 25, and 25 ÷ 5 = 5.'}
  ],
  more:[
    {type:'num',c:'avg-middle',q:'Five frogs jump in turn: 14, 5, 11, 6 and 8 hops. What is the median?',a:8,unit:'hops',min:0,max:25,step:1,wrong:{'11':'avg-nosort'},hint:'Line the numbers up first.',
      why:'Lined up: 5, 6, 8, 11, 14. The middle one is 8.'},
    {c:'avg-middle',q:'Four plants are 20, 35, 28 and 41 cm tall. What is the range?',
      opts:[{t:'41 + 20, so 61 cm',m:'avg-rangeadd'},'41 − 20, so 21 cm',{t:'The tallest: 41 cm',m:'avg-rangebig'}],a:1,
      why:'The range is the biggest take away the smallest: 41 − 20 = 21 cm.'},
    {type:'num',c:'avg-level',q:'Four jars hold 2, 5, 9 and 12 sweets. They are shared so all jars match. How many sweets go in each jar?',a:7,unit:'sweets',min:0,max:30,step:1,wrong:{'28':'avg-meantotal'},hint:'Add them all, then share by 4.',
      why:'2 + 5 + 9 + 12 = 28, and 28 ÷ 4 = 7.'},
    {c:'avg-level',q:'Four players score 4, 5, 5 and 14. Is the mean the same as the middle score, 5?',
      opts:[{t:'Yes: the mean is the middle one',m:'avg-meanmid'},{t:'No: it is 28, all added together',m:'avg-meantotal'},'No: it is 7, as 14 pulls it up'],a:2,
      why:'4 + 5 + 5 + 14 = 28, and 28 ÷ 4 = 7. The big score of 14 lifts the level above 5.'}
  ],
  recall:[
    {c:'prb-outof',q:'A box has 10 shells and 4 of them are pink. You pick one without looking. What is the chance of pink?',
      opts:['4 out of 10, pink out of all',{t:'10 out of 4, biggest number first',m:'prb-flip'},{t:'4 out of 6, the other shells only',m:'prb-outofother'}],a:0,
      why:'The chance is the pink shells out of ALL the shells: 4 out of 10. The top number counts pink and the bottom counts every shell.'},
    {type:'num',c:'prb-not',q:'A bag has 8 sweets and 3 are lemon. How many sweets are NOT lemon?',a:5,unit:'sweets',min:0,max:12,step:1,wrong:{'3':'prb-notsame','11':'prb-notadd'},hint:'Take the lemon sweets away from all 8.',
      why:'Not lemon means all the rest: 8 − 3 = 5 sweets.'},
    {c:'lik-words',q:'A spinner has 1 yellow part out of 10. Can it land on yellow?',
      opts:['Yes, but it is unlikely',{t:'No, it is impossible',m:'lik-unlikelyimpossible'},{t:'Yes, it is certain'}],a:0,
      why:'One part of ten is small, so yellow is unlikely. But it is not impossible, because the part is really there.'}
  ],
  gadget:{id:'levelling-towers',name:'Levelling Towers',line:'Tall ones give, short ones get. Nibs tried to eat a cube.'},
  next:{beats:[
    {who:'narrator',scene:'prizetent',say:'Seven level towers of 6 cubes stand on the scoreboard table. Nobody scored 6, but the mean is 6.'},
    {who:'juno',face:'think',say:'He predicts crowds, not people. Crowds are easier.'},
    {who:'fortunato',radio:true,face:'cheer',say:'Ladies, gentlemen and puffins! My grand Prediction Show begins. I shall predict every throw of my golden dice!'},
    {who:'dot',face:'happy',say:'Every throw? Then we count every throw. Pip, fetch the clicker.'}
  ],teaser:'Can anyone predict a dice?'}
});
})();
