/* Maths Lab, World 1 "The Lighthouse Locks", chapter 6 (the finale): The Lamp's Last Lock.
   Covers C1.6: the order of operations and brackets. Toy: two calculating machines (Left-to-Right and Rule). */
(function(){
PL.word({id:'order-of-operations',w:'order of operations',say:'OR-der of op-er-AY-shunz',room:'1.6',
  mean:'The agreed order for the jobs in a sum: brackets first, then × and ÷, then + and −. Jobs of the same rank go from left to right.',
  ex:'The order of operations says 3 × 4 goes before the + in 2 + 3 × 4.',
  root:'An operation is a job you do to numbers, like adding or multiplying. The order tells you which job goes first.',
  formal:'The order of operations: brackets first, then powers, then multiplication and division, then addition and subtraction, working from left to right.'});
PL.word({id:'brackets',w:'brackets',say:'BRACK-its',room:'1.6',
  mean:'Curved marks ( ) around part of a sum. They mean: do this part first.',
  ex:'In (2 + 3) × 4, the brackets say to add first.',
  root:'A bracket is also the small metal support that holds up a shelf. Brackets in a sum hold one part of it together.',
  formal:'Brackets show which part of a calculation is done first. Work out the bracket, then carry on.'});

NEXT.concept({id:'ops-order',name:'The order of operations',world:'number',room:'1.6',
  sum:'In a sum with several jobs, × and ÷ go before + and −. Jobs of the same rank go from left to right. So 2 + 3 × 4 is 14, not 20.',
  dinner:'What is 5 + 2 × 10? Why is it not 70?',
  home:'Buy 3 single sweets and 2 bags with 5 sweets in each bag. Write it as 3 + 2 × 5, then count the real sweets to check (13).'});
NEXT.concept({id:'ops-brackets',name:'Brackets go first',world:'number',room:'1.6',
  sum:'Brackets say: do this part first. (2 + 3) × 4 is 20, but 2 + 3 × 4 is 14.',
  dinner:'Where would you put brackets in 2 + 3 × 4 to make the answer 20?',
  home:'Write two sums with the same numbers, one with brackets and one without, such as 10 − 2 × 3 and (10 − 2) × 3. Work out both.'});

NEXT.misc({id:'ops-ltr',c:'ops-order',
  kid:'Lots of people read a sum like a sentence, from left to right. But × and ÷ have a higher rank than + and −, so they go first.',
  parent:'Your child works every sum strictly from left to right, even when a × or ÷ comes later.',
  talk:'Ask: if you buy 2 single fish and 3 boxes of 4, how many fish? Which part did you count first?'});
NEXT.misc({id:'ops-addfirst',c:'ops-order',
  kid:'+ and − share the same rank, so we go from left to right. In 9 − 3 + 2 we do 9 − 3 = 6 first, then 6 + 2 = 8.',
  parent:'Your child always adds before subtracting, instead of working left to right.',
  talk:'Ask: what is 9 − 3 + 2? Which sign did you do first, and why?'});
NEXT.misc({id:'ops-nobrackets',c:'ops-brackets',
  kid:'Brackets can change the answer! They say do this part first. (10 − 2) × 3 is not the same as 10 − 2 × 3.',
  parent:'Your child ignores brackets and uses the usual order anyway.',
  talk:'Ask: what do brackets tell you to do? Try the same numbers with brackets and without.'});
NEXT.misc({id:'ops-timesfirst',c:'ops-order',
  kid:'× and ÷ share the same rank, so they go from left to right. 12 ÷ 4 × 3 is 3 × 3, which is 9.',
  parent:'Your child does × before ÷ every time, even when the ÷ comes first.',
  talk:'Ask: in 12 ÷ 4 × 3, which sign is on the left? What happens if you do the right-hand one first?'});
NEXT.misc({id:'ops-power',c:'ops-order',
  kid:'A square stays with its own number. 4² is 16 before anything else, so 3 × 4² is 3 × 16.',
  parent:'Your child multiplies first and then squares the whole answer, instead of squaring the small number first.',
  talk:'Ask: what is 4² on its own? Then put that number back into the sum.'});
NEXT.misc({id:'ops-bigfirst',c:'ops-order',
  kid:'It is not about which numbers are bigger. The sign decides: × and ÷ go before + and −.',
  parent:'Your child picks the first job by looking for the biggest numbers instead of the signs.',
  talk:'Ask: in 20 − 4 × 2, which part goes first? Is that because of the numbers or because of the sign?'});

NEXT.episode({
  id:'num-order',title:'The Lamp’s Last Lock',world:'number',room:'1.6',age:'10+',scene:'lamproom',sky:'night',guest:'orla',
  concepts:['ops-order','ops-brackets'],words:['order-of-operations','brackets'],

  hook:[
    {who:'pip',face:'cheer',say:'Twenty! I added 2 and 3, then times 4. Reading in order is how I read everything. I even counted 64 steps twice, so I know numbers!'},
    {who:'juno',face:'smug',say:'A sum is not always read like a sentence, Pip. One sum, two answers, and the lock takes only one. Code name: Operation Fourteen.'},
    {who:'orla',face:'happy',say:'Ahoy, you two! I know a fishy sum. Yesterday I bought 2 single fish and 3 boxes with 4 fish in each box. How many fish did I carry home?'},
    {who:'pip',face:'worry',say:'Two singles, then three boxes, four in each... Twenty? Fourteen? Now even the fish are arguing! Wait, wait, wait!'},
    {who:'nibs',face:'happy',say:'Fish! I vote fish. Squawk.'},
    {who:'narrator',say:'Click, click! Two small brass machines slide out of the panel, each with cogs and a little screen. One is stamped LEFT-TO-RIGHT. The other is stamped RULE.'},
    {who:'dot',face:'think',say:'Interesting! Two machines, two ways of working. Let us test both. Now, where is my pencil... behind my ear. Of course.'},
    {who:'juno',face:'think',say:'Riddle me this: two machines, two answers, one sum. Which part of the sum should go first?'}
  ],

  predict:{q:'Which machine is right for 2 + 3 × 4?',c:'ops-order',truth:'rule',opts:[
    {k:'rule',label:'The Rule machine: 14',icon:'<svg viewBox="0 0 100 100"><g fill="#c9962a"><rect x="44" y="10" width="12" height="16"/><rect x="44" y="10" width="12" height="16" transform="rotate(45 50 50)"/><rect x="44" y="10" width="12" height="16" transform="rotate(90 50 50)"/><rect x="44" y="10" width="12" height="16" transform="rotate(135 50 50)"/><rect x="44" y="10" width="12" height="16" transform="rotate(180 50 50)"/><rect x="44" y="10" width="12" height="16" transform="rotate(225 50 50)"/><rect x="44" y="10" width="12" height="16" transform="rotate(270 50 50)"/><rect x="44" y="10" width="12" height="16" transform="rotate(315 50 50)"/></g><circle cx="50" cy="50" r="28" fill="#f2c14e" stroke="#7a5a12" stroke-width="5"/><circle cx="50" cy="50" r="9" fill="#fff6dc" stroke="#7a5a12" stroke-width="4"/></svg>'},
    {k:'ltr',label:'The Left-to-Right machine: 20',icon:'<svg viewBox="0 0 100 100"><path d="M12 50 H80 M60 30 L84 50 L60 70" fill="none" stroke="#3f87c9" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'ops-ltr'}]},

  toyTip:'Pick a sum, press Run both to watch the two machines work, then tap Show the fish.',

  toy:function(api){
    var S=api.state;
    S.sum=0;S.t=0;S.run=false;S.has=false;S.fish=false;S.cog=0;
    /* the four sums and what each machine does with them (the Rule machine follows the order of operations) */
    var SUMS=[
      {s:'2 + 3 × 4',L:['First: 2 + 3 = 5','Then: 5 × 4 = 20'],lv:20,R:['× first: 3 × 4 = 12','Then +: 2 + 12 = 14'],rv:14},
      {s:'(2 + 3) × 4',L:['First: 2 + 3 = 5','Then: 5 × 4 = 20'],lv:20,R:['Brackets: 2 + 3 = 5','Then ×: 5 × 4 = 20'],rv:20},
      {s:'10 − 2 × 3',L:['First: 10 − 2 = 8','Then: 8 × 3 = 24'],lv:24,R:['× first: 2 × 3 = 6','Then −: 10 − 6 = 4'],rv:4},
      {s:'12 ÷ 4 + 2',L:['First: 12 ÷ 4 = 3','Then: 3 + 2 = 5'],lv:5,R:['÷ first: 12 ÷ 4 = 3','Then +: 3 + 2 = 5'],rv:5}
    ];
    var sb=[];
    function mark(){sb.forEach(function(b,i){if(b&&b.style)b.style.background=(i===S.sum)?'#ffe9a8':'';});}
    function pick(i){S.sum=i;S.run=false;S.has=false;S.t=0;mark();api.say('Sum chosen: <b>'+SUMS[i].s+'</b>. Now press <b>Run both</b>.','dot');}
    SUMS.forEach(function(m,i){sb[i]=api.button(m.s,function(){pick(i);});});
    api.button('Run both ▶',function(){S.run=true;S.has=false;S.t=0;if(window.SFX&&SFX.whoosh)SFX.whoosh();},'go big');
    api.toggle('Show the fish',function(on){
      S.fish=on;
      if(on){var k=S.sum;api.say(k===0?'3 boxes of 4 make 12 fish. Add the 2 single fish: <b>14</b>.':k===1?'4 rows of 5 fish. That is <b>20</b> fish.':k===2?'Take away 2 bags of 3. That is 6 counters, so <b>4</b> are left.':'12 counters in bags of 4 make 3 bags. Add 2 more bags: <b>5</b>.','dot');}
    });
    api.button('Start again',function(){S.sum=0;S.run=false;S.has=false;S.t=0;mark();});
    mark();

    api.onTick(function(dt){
      S.cog+=dt*(S.run?4:.5);
      if(!S.run)return;
      var b=S.t;S.t+=dt;
      if(window.SFX){
        if((b<.6&&S.t>=.6)||(b<1.8&&S.t>=1.8))if(SFX.pop)SFX.pop();
        if(b<2.6&&S.t>=2.6&&SFX.ding)SFX.ding();
      }
      if(S.t>=3.1){
        S.run=false;S.has=true;
        var m=SUMS[S.sum];
        api.ran({sum:m.s,rule:m.rv,ltr:m.lv});
        if(m.lv!==m.rv)api.say('Left-to-Right says <b>'+m.lv+'</b>. The Rule machine says <b>'+m.rv+'</b>. Same sum, two answers!','juno');
        else api.say('Both machines say <b>'+m.rv+'</b>. Same answer this time. Try another sum!','dot');
      }
    });

    function gear(x,y,r,n,ang,col){
      ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.fillStyle=col;
      for(var i=0;i<n;i++){ctx.save();ctx.rotate(i*Math.PI*2/n);ctx.fillRect(-r*.22,-r-5,r*.44,9);ctx.restore();}
      ctx.restore();
      circ(x,y,r,col,'#7a5a12',2);
      ctx.save();ctx.translate(x,y);ctx.rotate(ang);line2(0,-r*.72,0,r*.72,'#7a5a12',2);line2(-r*.72,0,r*.72,0,'#7a5a12',2);ctx.restore();
      circ(x,y,r*.28,'#fff6dc','#7a5a12',2);
    }
    function machine(x,steps,ans,col,title){
      var y=44,w=248,h=182,t=S.run?S.t:(S.has?9:0),cx=x+w/2;
      panel(x,y,w,h,'#fff8e6','#c9a96a');
      ctx.fillStyle=col;rr2(x,y,w,34,10);ctx.fill();
      txt(title,cx,y+25,20,'#ffffff','center','800');
      var lamp=S.has?'#4cc46a':(S.run?(Math.floor(S.t*6)%2?'#ffd24a':'#e8a020'):'#b9b2a0');
      circ(x+w-18,y+17,7,lamp,'#ffffff',2);
      gear(cx-42,y+64,15,8,S.cog,'#e2b84a');
      gear(cx-8,y+72,11,6,-S.cog*1.4+.3,'#d6a53a');
      gear(cx+30,y+64,15,8,S.cog*.93+.5,'#e2b84a');
      if(!S.has&&!S.run){
        txt('Press Run both',cx,y+126,19,'#8a7a5a','center','700');
      }else{
        for(var i=0;i<2;i++){
          var at=i?1.8:.6;
          if(t>=at){
            ctx.globalAlpha=Math.min(1,(t-at)*4);
            dot(x+20,y+100+i*25,5,col);
            txt(steps[i],x+32,y+106+i*25,18,'#17395c','left','800');
            ctx.globalAlpha=1;
          }
        }
      }
      var sy=y+142,show=S.has||(S.run&&t>=2.6);
      rr2(x+24,sy,w-48,32,8);ctx.fillStyle='#0f3b2e';ctx.fill();
      txt(show?String(ans):(S.run?'...':'?'),cx,sy+25,26,show?'#7dff9b':'#3f7a5e','center','800');
    }
    function plus(x,y){line2(x-7,y,x+7,y,'#17395c',4);line2(x,y-7,x,y+7,'#17395c',4);}
    function fishAt(x,y,s,col){
      ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,11*s,6.5*s,0,0,7);ctx.fill();
      ctx.beginPath();ctx.moveTo(x+8*s,y);ctx.lineTo(x+18*s,y-7*s);ctx.lineTo(x+18*s,y+7*s);ctx.closePath();ctx.fill();
      dot(x-5*s,y-1.5*s,1.8*s,'#17395c');
    }
    function box(x,y,w,h,full){
      ctx.setLineDash(full?[]:[6,4]);rr2(x,y,w,h,8);
      ctx.fillStyle=full?'#e8c88e':'rgba(232,200,142,.25)';ctx.fill();
      ctx.strokeStyle=full?'#8a5a2a':'#c98a5a';ctx.lineWidth=2.5;ctx.stroke();ctx.setLineDash([]);
    }
    function picture(){
      var k=S.sum,FC='#f08a4b',i,r;
      if(k===0){
        fishAt(40,262,1.1,FC);fishAt(40,298,1.1,FC);plus(88,280);
        for(i=0;i<3;i++){
          var bx=110+i*98;box(bx,246,88,66,true);
          [[20,20],[58,20],[20,46],[58,46]].forEach(function(p){fishAt(bx+p[0],246+p[1],.9,FC);});
        }
        txt('= 14',458,286,32,'#17395c','center','800');txt('fish',458,312,20,'#46647f','center','700');
        txt('2 single fish + 3 boxes of 4 fish',260,332,18,'#46647f','center','700');
      }else if(k===1){
        for(r=0;r<4;r++){
          var ry=252+r*22;
          fishAt(40,ry,.85,FC);fishAt(72,ry,.85,FC);plus(103,ry);
          fishAt(134,ry,.85,'#4aa3d8');fishAt(166,ry,.85,'#4aa3d8');fishAt(198,ry,.85,'#4aa3d8');
        }
        txt('4 rows of (2 + 3)',372,276,22,'#17395c','center','800');
        txt('= 4 × 5 = 20 fish',372,314,26,'#17395c','center','800');
      }else if(k===2){
        [34,78,122,166,210,254,298,342,386,430].forEach(function(cx,j){
          var gone=j>=4;circ(cx,272,13,gone?'#cfc8b8':'#f2c14e',gone?'#a39b88':'#a67b1c',2);
        });
        [[192,316],[324,448]].forEach(function(b){
          ctx.setLineDash([6,4]);rr2(b[0],250,b[1]-b[0],44,8);ctx.strokeStyle='#e2574c';ctx.lineWidth=3;ctx.stroke();ctx.setLineDash([]);
        });
        txt('2 bags of 3 go: 10 − 6 = 4 left',260,326,20,'#17395c','center','800');
      }else{
        for(i=0;i<5;i++){
          var gx=24+i*86+(i>2?24:0),full=i<3;
          box(gx,250,70,56,full);
          if(full)[[19,17],[49,17],[19,39],[49,39]].forEach(function(p){circ(gx+p[0],250+p[1],8,'#f2c14e','#a67b1c',2);});
        }
        plus(286,278);
        txt('12 ÷ 4 = 3 bags, then + 2 more bags = 5',260,328,19,'#17395c','center','800');
      }
    }
    function verdict(){
      var m=SUMS[S.sum],l1,l2='';
      if(S.run){l1='The machines are working...';}
      else if(!S.has){l1='Two machines, one sum.';l2='Which one will you trust?';}
      else if(m.lv!==m.rv){l1='They disagree: '+m.lv+' or '+m.rv+'.';l2='Tap Show the fish to check.';}
      else{l1='Both machines say '+m.rv+'.';l2='Same answer this time. Try another sum!';}
      txt(l1,260,276,24,'#17395c','center','800');
      if(l2)txt(l2,260,312,19,'#46647f','center','700');
    }

    api.onDraw(function(){
      var m=SUMS[S.sum];
      ctx.fillStyle='#f3e6c8';ctx.fillRect(0,0,520,340);
      txt(m.s+' = ?',260,33,28,'#17395c','center','800');
      machine(8,m.L,m.lv,'#3f87c9','Left-to-Right');
      machine(264,m.R,m.rv,'#b8801c','Rule machine');
      panel(8,232,504,106,'#fffdf3','#e0cfa0');
      if(S.fish)picture();else verdict();
    });
  },

  reveal:[
    {who:'dot',face:'think',say:function(E){return E.pred==='rule'?'You picked the Rule machine. Interesting! Let us check it against Orla’s fish.':'You picked the Left-to-Right machine. Interesting! Let us check it against Orla’s fish.';}},
    {who:'orla',face:'cheer',say:'Count my fish, number-crew! 3 boxes of 4 make 12 fish. Add my 2 single fish and I carry home 14. That is 14, not 20.'},
    {who:'juno',face:'smug',say:'So the Rule machine is right. 3 × 4 is one group: three boxes of four. A group belongs together, so we count it first. Then we add the singles.'},
    {who:'dot',face:'happy',say:'People agreed on one {{order-of-operations}}: the order for the jobs +, −, × and ÷. First × and ÷, then + and −. Jobs of the same rank go from left to right.'},
    {who:'juno',face:'think',say:function(E){var L=E.last||{};
      if(!L.sum)return 'Only the Rule machine follows the order of operations.';
      return L.rule!==L.ltr?'On your last sum, '+L.sum+', the machines disagreed. Only the Rule machine follows the order of operations.':'On your last sum, '+L.sum+', the machines agreed. That happens when the job on the left is also the job that must go first.';}},
    {who:'pip',face:'think',say:'Wait, wait, wait! What if I really WANT the 2 + 3 to go first? Can I make that happen?'},
    {who:'dot',face:'happy',say:'Yes! Use {{brackets}}, the curved marks ( ). They say: do this part first. In (2 + 3) × 4 we add first, then multiply. That is 4 rows of 5 fish.'},
    {who:'narrator',scene:'lamplit',fx:'tada',say:'Dot taps 14 into the brass panel. Click, click, CLUNK! The last lock springs open. Dot flips the big switch, and the great lamp glows, warm and golden.'},
    {who:'pip',face:'cheer',say:'It glows! Six locks open! I counted them: one, two, three, four, five, six... forty-one seagulls!'}
  ],

  why:[
    {q:'But WHY do we multiply first? Why not just read from the left?',a:'Because 3 × 4 means three boxes of four: one group that belongs together. Count the group first, then add the single fish: 12 + 2 = 14.'},
    {q:'But WHY do people use brackets?',a:'To say “do this part first” without any arguing. Without brackets, 2 + 3 × 4 means 14. With brackets, (2 + 3) × 4 means 20.'},
    {q:'But WHY do the machines sometimes agree, like on 12 ÷ 4 + 2?',a:'The ÷ is already on the left, so going left to right does it first anyway. The Left-to-Right machine only gets lucky then. The Rule machine follows the order every time.'},
    {q:'But WHY does 10 − 4 + 3 not add first?',a:'+ and − have the same rank, so we go from left to right: 10 − 4 = 6, then 6 + 3 = 9. The same is true for × and ÷.'}
  ],

  /* faded worked examples (optional): watch one, help with one, then solve one alone. Nothing here is recorded */
  worked:{intro:'Watch me use the order of operations. Then you help me with one. Then you do one on your own!',
    q:'Work out 20 − 3 × 4.',
    steps:['Look for × or ÷ first. Here it is 3 × 4.','3 × 4 = 12.','Then the −: 20 − 12 = 8.'],
    a:'× goes before −, so 20 − 3 × 4 = 8. Going left to right would give 68, which is wrong.'},
  fade:[
    {q:'Work out 30 − 4 × 5.',
      steps:['Look for × or ÷ first. Here it is 4 × 5.','4 × 5 = 20.','Then the −: 30 − 20 = 10.'],blank:2,
      ask:{type:'num',c:'ops-order',q:'Finish the last step: what is 30 − 4 × 5?',a:10,min:0,max:150,step:1,wrong:{'130':'ops-ltr'},
        hint:'The × part is done already: 4 × 5 = 20. Now take it away from 30.',why:'30 − 20 = 10. So 30 − 4 × 5 = 10. Going left to right would give 26 × 5 = 130.'}},
    {q:'Work out 8 + 12 ÷ 4.',
      steps:['Look for × or ÷ first. Here it is 12 ÷ 4.','12 ÷ 4 = 3.','Then the +: 8 + 3 = 11.'],
      ask:{type:'num',c:'ops-order',q:'What is 8 + 12 ÷ 4?',a:11,min:0,max:30,step:1,wrong:{'5':'ops-ltr'},
        hint:'Which sign ranks higher, + or ÷? Do that job first.',why:'÷ goes before +: 12 ÷ 4 = 3, then 8 + 3 = 11. Going left to right would give 20 ÷ 4 = 5.'}}
  ],

  turn:[
    {type:'teach',c:'ops-order',uses:['order-of-operations'],
      q:'Nibs shows his working: “2 + 3 × 4. First 2 + 3 = 5. Then 5 × 4 = 20. Squawk.” Where is the slip?',
      opts:['He added first, but the × sign ranks above +',{t:'No slip: left to right, so 2 + 3 goes first',m:'ops-ltr'},{t:'Do 3 × 4 first, as its numbers are bigger',m:'ops-bigfirst'}],a:0,
      why:'The sign decides, not the reading order or the size of the numbers. × ranks above +, so 3 × 4 = 12 goes first, and then 2 + 12 = 14.'},
    {type:'num',c:'ops-order',q:'Work out 10 − 2 × 3.',a:4,min:0,max:30,step:1,wrong:{'24':'ops-ltr'},
      why:'× goes first: 2 × 3 = 6. Then 10 − 6 = 4. Going left to right gives 24, the Left-to-Right machine’s answer.'},
    {c:'ops-brackets',uses:['brackets'],q:'Work out (10 − 2) × 3. Which answer is right?',
      opts:['24, because brackets go first',{t:'4, because × goes first',m:'ops-nobrackets'},'28, because 10 × 3 comes first'],a:0,
      why:'Brackets first: 10 − 2 = 8. Then 8 × 3 = 24. Without the brackets, 10 − 2 × 3 would be 4.'},
    {c:'ops-order',q:'Which pair of answers is right: 9 − 3 + 2, and 12 ÷ 4 × 3?',
      opts:['8 and 9, going left to right',{t:'4 and 9, because + comes first',m:'ops-addfirst'},{t:'8 and 1, because × comes first',m:'ops-timesfirst'}],a:0,
      why:'+ and − share a rank, so 9 − 3 + 2 goes left to right: 6 + 2 = 8. × and ÷ share a rank too, so 12 ÷ 4 × 3 is 3 × 3 = 9.'},
    {type:'order',c:'ops-order',q:'Put the steps for 2 + 3 × 4 in order.',items:['Find the × part','Work out 3 × 4 = 12','Add the 2 to get 14'],
      why:'The × part goes first. Then the single 2 is added to the 12.'},
    {type:'num',c:'ops-order',hard:true,q:'Brain-buster: work out 2 + 3 × 4². (4² means 4 squared, which is 4 × 4.)',a:50,min:0,max:160,step:1,wrong:{'146':'ops-power','80':'ops-ltr'},
      why:'Squared first: 4 × 4 = 16. Then 3 × 16 = 48. Then 2 + 48 = 50.'},
    /* transfer: the same idea in a new, everyday place ("New situation!") */
    {type:'num',c:'ops-order',transfer:true,q:'At the funfair, one ride costs 5 tokens and one hot drink costs 3 tokens. You go on 1 ride and buy 4 drinks: 5 + 4 × 3. How many tokens?',a:17,unit:'tokens',min:0,max:40,step:1,wrong:{'27':'ops-ltr'},
      hint:'4 × 3 is one group: four drinks at 3 tokens each. Work that out first.',
      why:'4 drinks at 3 tokens is 4 × 3 = 12. Add the 5-token ride: 12 + 5 = 17. Going left to right gives 27, as if you bought 9 drinks!'}
  ],

  more:[
    {type:'num',c:'ops-order',q:'Work out 20 − 12 ÷ 4.',a:17,min:0,max:40,step:1,wrong:{'2':'ops-ltr'},
      why:'÷ goes before −. 12 ÷ 4 = 3, then 20 − 3 = 17.'},
    {c:'ops-order',q:'In 30 + 40 × 2 − 5, which part do you work out first?',
      opts:[{t:'30 + 40, because it comes first in line',m:'ops-ltr'},'40 × 2, because × ranks above + and −',{t:'30 + 40, as those numbers are bigger',m:'ops-bigfirst'}],a:1,
      why:'The sign decides what goes first. × ranks above + and −, so 40 × 2 is worked out first.'},
    {type:'num',c:'ops-brackets',q:'Work out 5 × (9 − 3).',a:30,min:0,max:60,step:1,wrong:{'42':'ops-nobrackets'},
      why:'Brackets first: 9 − 3 = 6. Then 5 × 6 = 30.'},
    {c:'ops-brackets',q:'Which of these sums gives 35?',
      opts:[{t:'3 + 4 × 5',m:'ops-nobrackets'},{t:'3 × (4 + 5)'},'(3 + 4) × 5'],a:2,
      why:'(3 + 4) × 5 is 7 × 5 = 35. 3 + 4 × 5 is 23, and 3 × (4 + 5) is 27.'}
  ],
  recall:[
    {type:'num',c:'sqc-square',q:'36 tiles make a square floor. How many tiles long is each side? (That is the square root of 36.)',a:6,unit:'tiles',min:0,max:20,step:1,wrong:{'18':'sqc-roothalf'},
      why:'Try sides: 5 × 5 = 25 is too few, 6 × 6 = 36 is just right. So each side is 6 tiles long. Half of 36 is 18, and 18 × 18 is far too many.'},
    {c:'mul-common',q:'Two bells ring together at the start. Then one rings every 2 minutes, the other every 3 minutes. When do they next ring together?',
      opts:['After 6 minutes',{t:'After 5 minutes, 2 + 3',m:'mul-add'},{t:'After 2 minutes',m:'mul-smaller'}],a:0,
      why:'One bell rings at 2, 4, 6. The other rings at 3, 6. The first shared time is 6.'},
    {type:'num',c:'neg-steps',q:'A lift in the car park goes from floor 3 down to floor -2. Floor 0 is the street. How many floors does it go down?',a:5,unit:'floors',min:0,max:10,step:1,wrong:{'1':'neg-diff','6':'neg-marks'},
      why:'From 3 down to 0 is 3 floors. Then from 0 down to -2 is 2 more. 3 + 2 = 5.'}
  ],

  gadget:{id:'brass-bracket-key',name:'Brass Bracket Key',line:'Shaped like a bracket. It means: do this part first.'},

  next:{beats:[
    {who:'narrator',scene:'quaylit',say:'The great lamp blazes. Its beam sweeps across the bay, and Orla’s ferry chugs home under it.'},
    {who:'orla',face:'cheer',say:'Ahoy! There comes my ferry, safe and sound. Thank you, number-crew!'},
    {who:'narrator',scene:'workshop',say:'Back in the workshop, one last note drops out of the lock: <b>To whoever solves my locks: well done. Signed, Dot, age 15.</b>'},
    {who:'dot',face:'wow',say:'Me? I built these locks fifty years ago... and forgot all about them!'},
    {who:'nibs',face:'wow',say:'A seagull! I knew it was a seagull. A very tall seagull. Squawk.'},
    {who:'pip',face:'think',say:'You are the Keeper of the Locks! But WHY did you build them?'},
    {who:'dot',face:'happy',say:'Because puzzles are more fun than keys. Now, fish pie for everyone. Tomorrow is market day, and Mr Plum says his weighing scales have gone wobbly.'},
    {who:'nibs',face:'smug',say:'Chips? Squawk.'},
    {who:'juno',face:'smug',say:'Fish, Nibs.'}
  ],teaser:'Next: Market Day'}
});
})();
