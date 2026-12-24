/* Maths Lab, World 4, chapter 6 (room 4.6): Is the Dice Fair? Finale of The Case of the Summer Fair.
   Toy numbers (scripted, never random): fair 6 -> 2,0,1,1,0,2; fair 60 -> 8,11,9,12,10,10; fair 600 -> 97,104,101,96,99,103;
   lopsided 6 -> 0,1,1,0,0,4 (throws 6 6 2 6 6 3); lopsided 60 -> 6,5,7,6,6,30; lopsided 600 -> 60,62,58,61,59,300.
   Expected: 1, 10, 100 for every set (throws / 6). */
(function(){
PL.word({id:'fair-dice',w:'fair dice',say:'fair DICE',room:'4.6',
  mean:'A dice where every number has the same chance, 1 out of 6. Over many throws, every number comes up about equally often.',
  ex:'The golden dice gave about 100 of each number in 600 throws, so it is a fair dice.',
  root:'"Fair" is a very old English word. One of its meanings is even-handed: a fair dice plays no favourites.',
  formal:'A fair dice is one where all outcomes are equally likely.'});
PL.word({id:'bias',w:'bias',say:'BY-us',room:'4.6',
  mean:'When a dice or a game favours some outcomes more than others. A biased dice lands on one number more often than the rest.',
  ex:'The old wooden dice has a bias: it lands on 6 about half the time.',
  root:'From an old French word that meant slanting or sideways, like a ball that rolls to one side.',
  formal:'Bias is when the outcomes are not equally likely.'});
PL.word({id:'expected-frequency',w:'expected frequency',say:'ex-PEK-tid FREE-kwen-see',room:'4.6',
  mean:'How many times you expect something to happen. For a fair dice, it is the number of throws shared by 6. Real counts land near it, and only sometimes exactly on it.',
  ex:'In 600 throws of a fair dice, the expected frequency of each number is 600 ÷ 6 = 100.',
  root:'Expected means looked forward to. Frequency comes from a Latin word meaning crowded or often.',
  formal:'The expected frequency is the probability of an outcome multiplied by the number of trials.'});

NEXT.concept({id:'frq-fair',name:'Fair dice and many throws',world:'fair',room:'4.6',
  sum:'A fair dice gives every number the same chance. A few throws can look odd, but hundreds of throws show the truth, and a biased dice stands out.',
  dinner:'A new dice shows no 4s in its first 6 throws. Is it biased? What would you do to find out?',
  home:'Throw one dice 60 times and tally each number. The tallies will still wobble: 6 of one number and 14 of another is normal. Then ask: what could we have said after only 6 throws?'});
NEXT.concept({id:'frq-expect',name:'Expected frequency',world:'fair',room:'4.6',
  sum:'For a fair dice the expected frequency of each number is the throws shared by 6: 600 throws give about 100 each. No single throw can be predicted.',
  dinner:'A fair dice is thrown 120 times. About how many 3s do you expect? Can you say what the next throw will be?',
  home:'Toss a coin 40 times and count the heads. Is it near 20? Is it exactly 20? What does that tell you about the next toss?'});

NEXT.misc({id:'frq-few',c:'frq-fair',
  kid:'A few throws are not enough to judge. With only 6 throws, some numbers easily miss out. Throw many times before you decide.',
  parent:'Children judge a dice from a tiny sample, so a gap in the first few throws looks like proof of bias.',
  talk:'Ask: after 6 throws no 2 came up. Does that mean 2 is hard to throw? What would you do to find out?'});
NEXT.misc({id:'frq-exact',c:'frq-fair',
  kid:'A fair dice does not give exactly the same count each time. Chance wobbles, so counts land near the expected number, and only sometimes exactly on it.',
  parent:'Children expect a fair dice to give perfectly equal counts and call small differences unfair.',
  talk:'Ask: if you toss a coin 10 times, do you always get exactly 5 heads? Is the coin broken when you do not?'});
NEXT.misc({id:'frq-sixhard',c:'frq-fair',
  kid:'On a fair dice 6 is no harder than any other number. Every face has the same chance.',
  parent:'Children think the 6 is a special or rare number, perhaps because it is the one everybody wants.',
  talk:'Ask: why would 6 be harder than 3? What is different about the faces of a fair dice?'});
NEXT.misc({id:'frq-predict',c:'frq-expect',
  kid:'Even after hundreds of throws, the next throw is still a 1 in 6 chance for every number. You can predict the crowd, but not the next throw.',
  parent:'Children think a long record lets them predict the next single result.',
  talk:'Ask: a dice has just come up 2 a lot. Does that tell us what comes next? Why or why not?'});
NEXT.misc({id:'frq-due',c:'frq-expect',
  kid:'A dice has no memory. A number that has not come up lately is not due. Every throw starts fresh with the same chance.',
  parent:'This is a very common mistake: believing a number that is missing is more likely next.',
  talk:'Ask: does the dice remember what it threw before? Who is keeping the score, the dice or us?'});
NEXT.misc({id:'frq-expecttimes',c:'frq-expect',
  kid:'To share the throws between 6 numbers you divide by 6, not multiply. 60 ÷ 6 = 10, and a count cannot be bigger than the throws.',
  parent:'Children pick the operation by habit and multiply, getting an answer bigger than the number of throws.',
  talk:'Ask: could you get 360 fours from 60 throws? Does the answer make sense?'});
NEXT.misc({id:'frq-faces',c:'frq-expect',
  kid:'The 6 is how many numbers share the throws. It is not the answer. Share the throws between them: 60 ÷ 6.',
  parent:'Children quote a number from the problem, here the number of faces, instead of working out a count.',
  talk:'Ask: if every number comes up about equally, about how many of each in 60 throws?'});
NEXT.misc({id:'frq-biaslook',c:'frq-fair',
  kid:'Looking is not enough. A biased dice can look perfectly normal. Test it with many throws and look at the counts.',
  parent:'Children think a trick dice would look different, so an ordinary-looking dice must be fair.',
  talk:'Ask: how could a dice that looks normal be tested? How many throws would you want?'});

NEXT.episode({
  id:'fair-dice',title:'Is the Dice Fair?',world:'fair',room:'4.6',age:'10+',scene:'prizetent',sky:'night',guest:'fortunato',
  concepts:['frq-fair','frq-expect'],words:['fair-dice','bias','expected-frequency'],
  hook:[
    {who:'narrator',say:'Night has fallen. Inside the striped prize tent, a little stage has a curtain and a gold-star backdrop. A crowd squeezes in.'},
    {who:'fortunato',face:'cheer',holds:{fortunato:'golddice'},say:'Behold! One throw of my golden dice. I predict... SIX! It tumbles... and it IS a six!'},
    {who:'pip',face:'wow',say:'He did it! He really can predict a dice!'},
    {who:'juno',face:'smug',say:'Once, Pip. One throw proves nothing.'},
    {who:'fortunato',face:'happy',say:'Then six more throws, dear detectives! I shall say "six" every time. Throwing now...'},
    {who:'narrator',say:'Six throws come up <b>6, 1, 3, 6, 4, 1</b>. No 2s at all, and no 5s.'},
    {who:'pip',face:'worry',say:'The dice hates 2s and 5s! It is not fair! ...ninety-one gold stars on the wall.'},
    {who:'nibs',face:'smug',say:'No fish on the dice at all. Unfair. Squawk.'},
    {who:'dot',face:'think',say:'Interesting! But six throws is not many. How could we tell if this dice is fair, with every number the same chance? Let us check.'}
  ],
  predict:{q:'We throw the golden dice 600 times and count each number. What will the six bars look like?',c:'frq-fair',truth:'same',opts:[
    {k:'same',label:'All about the same height',icon:'<svg viewBox="0 0 100 100"><rect x="8" y="40" width="12" height="52" fill="#4c86c6"/><rect x="24" y="38" width="12" height="54" fill="#4c86c6"/><rect x="40" y="42" width="12" height="50" fill="#4c86c6"/><rect x="56" y="39" width="12" height="53" fill="#4c86c6"/><rect x="72" y="41" width="12" height="51" fill="#4c86c6"/><rect x="88" y="40" width="8" height="52" fill="#4c86c6"/></svg>'},
    {k:'onebig',label:'One number much taller',icon:'<svg viewBox="0 0 100 100"><rect x="8" y="70" width="12" height="22" fill="#4c86c6"/><rect x="24" y="72" width="12" height="20" fill="#4c86c6"/><rect x="40" y="20" width="12" height="72" fill="#e2574c"/><rect x="56" y="71" width="12" height="21" fill="#4c86c6"/><rect x="72" y="73" width="12" height="19" fill="#4c86c6"/><rect x="88" y="72" width="8" height="20" fill="#4c86c6"/></svg>',m:'frq-few'},
    {k:'exact',label:'Exactly 100 each',icon:ART.prop('golddice'),m:'frq-exact'}]},
  toyTip:'Press Throw 6, Throw 60 and Throw 600. Then try the lopsided dice and the expected line.',
  toy:function(api){
    var S=api.state;
    var SETS={
      fair:{6:[2,0,1,1,0,2],60:[8,11,9,12,10,10],600:[97,104,101,96,99,103]},
      lop:{6:[0,1,1,0,0,4],60:[6,5,7,6,6,30],600:[60,62,58,61,59,300]}
    };
    var DUR={6:.6,60:1.2,600:4};
    S.lop=false;S.line=false;S.throws=0;S.target=[0,0,0,0,0,0];S.shown=[0,0,0,0,0,0];
    S.prog=1;S.anim=false;S.clock=0;S.dur=1;S.t=0;S.scale=6;S.kind='fair';
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function scaleFor(n,lop){return n===6?6:(n===60?40:(lop?320:120));}
    function clearAll(){S.throws=0;S.target=[0,0,0,0,0,0];S.shown=[0,0,0,0,0,0];S.anim=false;S.prog=1;S.scale=6;}
    function throwSet(n){
      var arr=SETS[S.lop?'lop':'fair'][n];
      S.kind=S.lop?'lopsided':'fair';
      S.throws=n;S.target=arr.slice();S.scale=scaleFor(n,S.lop);
      S.prog=0;S.clock=0;S.dur=DUR[n];S.anim=true;
      snd(n===600?'whoosh':'tap');
    }
    function finish(){
      var i,n=S.throws;
      S.anim=false;S.prog=1;
      for(i=0;i<6;i++)S.shown[i]=S.target[i];
      snd('ding');
      api.ran({throws:n,counts:S.target.slice(),expected:n/6,dice:S.kind});
      if(n===600){
        if(S.kind==='fair')api.say('All close to 100. Fair!','juno');
        else api.say('300 sixes! That dice is biased.','juno');
      }
    }
    api.button('Throw 6',function(){throwSet(6);});
    api.button('Throw 60',function(){throwSet(60);});
    api.button('Throw 600 ▶',function(){throwSet(600);},'go big');
    api.toggle('The lopsided dice',function(on){S.lop=on;clearAll();});
    api.toggle('Show the expected line',function(on){S.line=on;});
    api.button('Start again',function(){clearAll();});

    api.onTick(function(dt){
      S.t+=dt;
      if(!S.anim)return;
      S.clock+=dt;
      S.prog=Math.min(1,S.clock/S.dur);
      var i,e=1-Math.pow(1-S.prog,2);
      for(i=0;i<6;i++)S.shown[i]=Math.floor(S.target[i]*e);
      if(S.prog>=1)finish();
    });

    api.onDraw(function(){
      var i,x,y,h,c,sum=0;
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#141c46');g.addColorStop(1,'#2e3d78');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      for(i=0;i<12;i++)dot(20+(i*79)%490,10+(i*43)%50,i%3===0?2.2:1.4,'rgba(255,255,255,'+(0.5+0.4*Math.sin(S.t*2+i)).toFixed(2)+')');
      for(i=0;i<6;i++)sum+=S.shown[i];
      /* clicker panel */
      panel(10,8,170,58,'rgba(8,14,40,.8)',null);
      txt(S.lop?'Lopsided dice':'Golden dice',20,30,17,S.lop?'#d9b070':'#ffd36b','left','800');
      txt('Throws: '+(S.anim?Math.round(S.throws*S.prog):S.throws),20,54,22,'#8ff0a0','left','800');
      /* the bars */
      var base=290,top=96,bx0=52,bw=52,gap=18,sc=S.scale;
      line2(bx0-8,base,bx0+6*(bw+gap)-8,base,'#f6efe0',3);
      line2(bx0-8,top-10,bx0-8,base,'#f6efe0',2);
      txt(String(sc),bx0-12,top+2,17,'#ffffff','right','700');
      txt('0',bx0-12,base+6,17,'#ffffff','right','700');
      if(S.throws===0)txt('Press a Throw button!',270,190,22,'#bfe6ff','center','800');
      for(i=0;i<6;i++){
        x=bx0+i*(bw+gap);
        h=(base-top)*Math.min(1,S.shown[i]/sc);
        c=(S.lop&&i===5)?'#e2574c':'#4c86c6';
        if(h>0){rr2(x,base-h,bw,h,4);ctx.fillStyle=c;ctx.fill();}
        if(S.throws>0)txt(String(S.shown[i]),x+bw/2,base-h-6,17,'#ffffff','center','800');
        txt(String(i+1),x+bw/2,base+26,20,'#ffd36b','center','800');
      }
      if(S.line&&S.throws>0){
        var ey=base-(base-top)*Math.min(1,(S.throws/6)/sc);
        line2(bx0-8,ey,bx0+6*(bw+gap)-8,ey,'#ffe27a',3,[8,6]);
        txt('expected '+(S.throws/6),bx0+6*(bw+gap)-12,ey-8,17,'#ffe27a','right','800');
      }
    });
    api.cleanup=function(){S.anim=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='same')return 'You said all about the same height. Yes! In 600 throws the bars are 97, 104, 101, 96, 99 and 103.';
      if(E.pred==='onebig')return 'You said one number would stand out. With 6 throws that can happen. But in 600 throws the bars are 97, 104, 101, 96, 99 and 103.';
      return 'You said exactly 100 each. Very close! The bars are 97, 104, 101, 96, 99 and 103: near 100, but not exactly.';
    }},
    {who:'juno',face:'think',say:'Our six throws had no 2s and no 5s. That was too few throws. The toy shows 600 in a moment. It follows a fixed list, so throw a real dice and the counts will change.'},
    {who:'dot',face:'happy',say:'Every number has the same chance, 1 out of 6. A dice that does this is a {{fair-dice|fair dice}}. A few throws can look odd. Hundreds show the truth.'},
    {who:'pip',face:'wow',say:'And the old wooden dice from the tombola tub? Its 6 bar shot up to 300 out of 600! Half the throws!'},
    {who:'dot',face:'think',say:'That dice favours the 6. We say it has a {{bias}}. Notice that we needed many throws to see it.'},
    {who:'dot',face:'happy',say:'How many do we expect? Share 600 throws between 6 numbers: 600 ÷ 6 = 100. That is the {{expected-frequency}}. Real counts land near it, and only sometimes exactly on it.'},
    {who:'fortunato',face:'wow',say:'Hmm! So I can say "about 100 sixes in 600". But the next single throw? Nobody can say that!'}
  ],
  why:[
    {q:'But WHY did 6 throws look unfair?',a:'Six throws are too few. With only 6 throws, some numbers easily miss out, even on a fair dice. Many throws smooth this out.'},
    {q:'But WHY is it not exactly 100 each?',a:'Chance wobbles a little each time. A fair dice gives counts near 100, like 96 or 104. Exactly 100 each would be the odd result.'},
    {q:'But WHY can we not just look at a dice to see if it is biased?',a:'Some biased dice look odd, like the worn wooden one. Many look like any other dice. To be sure, throw it many times and compare the counts.'}
  ],
  worked:{intro:'Let us find an expected frequency, one step at a time.',
    q:'A fair dice is thrown 60 times. About how many 5s do you expect?',
    steps:['A fair dice has 6 numbers, each with the same chance.','So each number comes up about 1 time in every 6 throws.','60 throws make 10 lots of 6: 60 ÷ 6 = 10.','Expect about 10 fives. The real count is usually close to 10, not exactly 10.'],
    a:'About 10'},
  fade:[
    {q:'A fair dice is thrown 300 times. About how many 2s?',
      steps:['6 numbers, the same chance each.','About 1 time in every 6 throws.','300 ÷ 6 = 50.','Expect about 50 twos.'],blank:2,
      ask:{type:'num',q:'About how many 2s?',a:50,min:0,max:60,step:1,wrong:{'6':'frq-faces'},hint:'6 × 5 = 30, so 6 × 50 = 300.',why:'300 ÷ 6 = 50.'}},
    {q:'A spinner has 5 equal parts, numbered 1 to 5. It is spun 50 times. About how many 3s?',
      steps:['5 parts, the same chance each.','50 ÷ 5 = 10.','Expect about 10 threes.'],
      ask:{type:'num',q:'About how many 3s?',a:10,min:0,max:30,step:1,wrong:{'5':'frq-faces'},hint:'Share 50 throws between 5 parts.',why:'50 ÷ 5 = 10.'}}
  ],
  turn:[
    {type:'teach',c:'frq-expect',uses:['expected-frequency'],q:'Nibs shows his working for 60 throws: “There are 6 numbers. 60 × 6 = 360 fours. Squawk.” Where is the slip?',
      opts:['He should share: 60 ÷ 6, about 10 fours',{t:'No slip: 60 × 6 = 360 fours is right',m:'frq-expecttimes'},{t:'He needs just 6 fours, one per face',m:'frq-faces'}],a:0,
      why:'Share the 60 throws between the 6 numbers: 60 ÷ 6 = 10. You cannot get 360 fours from only 60 throws.'},
    {type:'num',c:'frq-expect',q:'A fair dice is thrown 30 times. About how many 6s do you expect?',a:5,unit:'sixes',min:0,max:30,step:1,wrong:{'6':'frq-faces'},hint:'How many 6s fit in 30?',
      why:'Share 30 throws between 6 numbers: 30 ÷ 6 = 5. The 6 is the number of faces, not the answer.'},
    {c:'frq-fair',uses:['bias'],q:'A new dice showed no 2s in its first 6 throws. Is it biased?',
      opts:['Cannot tell yet: throw it more',{t:'Yes, no 2s at all means it is biased',m:'frq-few'},{t:'Look at the dice: biased ones look odd',m:'frq-biaslook'}],a:0,
      why:'Six throws are too few to say. And a biased dice can look normal. Throw it hundreds of times, then compare the counts.'},
    {c:'frq-fair',uses:['fair-dice'],q:'A dice thrown 300 times gave 48, 52, 51, 47, 53 and 49. Is it fair or biased?',
      opts:['Looks fair: all are close to 50',{t:'Biased: they are not exactly 50 each',m:'frq-exact'},{t:'Biased: 6 should come up least',m:'frq-sixhard'}],a:0,
      why:'300 ÷ 6 = 50 is expected. Every count is near 50, and chance wobbles a little. The 6 has no special rule.'},
    {c:'frq-expect',q:'After 600 throws of a fair dice, what will the next throw be?',
      opts:['No one can say: each number is 1 in 6',{t:'A 2, because 2 came up the most so far',m:'frq-predict'},{t:'A 4, because 4 is due after a long wait',m:'frq-due'}],a:0,
      why:'Each throw has the same 1 in 6 chance for every number. The dice has no memory, so the past cannot tell us the next throw.'},
    {type:'num',c:'frq-expect',transfer:true,q:'A coin is tossed 50 times. About how many heads do you expect?',a:25,unit:'heads',min:0,max:100,step:1,wrong:{'2':'frq-faces','100':'frq-expecttimes'},hint:'A coin has 2 sides, so share 50 into 2.',
      why:'Heads and tails have the same chance, so share 50 between 2: 50 ÷ 2 = 25.'},
    {c:'frq-fair',hard:true,q:'The lopsided dice showed 6 in 300 of its 600 throws. About what chance of a 6 is that?',
      opts:['About 1 out of 2, half the throws','1 out of 6, like any dice',{t:'About 300, the number of sixes',m:'prb-count'}],a:0,
      why:'300 out of 600 is a half. A fair dice gives about 100 out of 600, so this dice is biased.'}
  ],
  more:[
    {type:'num',c:'frq-expect',q:'A fair dice is thrown 120 times. About how many 4s do you expect?',a:20,unit:'fours',min:0,max:100,step:1,wrong:{'6':'frq-faces'},
      why:'Share the 120 throws between the 6 numbers: 120 ÷ 6 = 20.'},
    {c:'frq-expect',q:'A fair dice has just shown three 5s in a row. What is the chance of a 5 next time?',
      opts:[{t:'Less than 1 in 6: 5 has had its turns',m:'frq-due'},'It is still 1 in 6, as on every throw',{t:'More than 1 in 6: 5 is on a run',m:'frq-predict'}],a:1,
      why:'The dice has no memory. Every throw starts fresh, so each number is still 1 in 6.'},
    {c:'frq-fair',q:'Bilal says a dice looks fair. Aisha threw it 600 times and got 240 ones. Who should you trust?',
      opts:[{t:'Bilal: it looks normal, so it is fair',m:'frq-biaslook'},'Bilal: counts never come out exact','Aisha: many throws show it favours 1'],a:2,
      why:'A fair dice gives about 100 ones in 600 throws. 240 is much more than a small wobble. A biased dice can look normal.'},
    {type:'num',c:'frq-fair',q:'A dice showed 3 in 250 of 600 throws. How many more 3s is that than you expect from a fair dice?',a:150,unit:'more threes',min:0,max:400,step:10,
      why:'A fair dice gives about 600 ÷ 6 = 100 threes. 250 − 100 = 150 more, so it looks biased.'}
  ],
  recall:[
    {c:'avg-middle',q:'Scores at the hoopla: 3, 9, 5, 5, 7. Which score is the mode?',
      opts:['5, as it appears twice',{t:'9, the biggest score',m:'avg-modebig'},{t:'2, it appears two times',m:'avg-modecount'}],a:0,
      why:'The mode is the score that comes up most. 5 appears twice, so the mode is 5. It is the score, not the count.'},
    {type:'num',c:'avg-level',q:'Towers of 3, 4 and 8 cubes are levelled so that all are the same. How tall is each tower?',a:5,unit:'cubes',min:0,max:15,step:1,wrong:{'15':'avg-meantotal','4':'avg-meanmid'},hint:'Add all the cubes, then share them between the 3 towers.',
      why:'3 + 4 + 8 = 15 cubes. Shared between 3 towers: 15 ÷ 3 = 5 cubes each.'},
    {c:'prb-not',q:'A spinner has 1 green part out of 4. What is the chance of NOT green?',
      opts:['3 out of 4, all the rest',{t:'The same, 1 out of 4',m:'prb-notsame'},{t:'1 out of the 3 others',m:'prb-outofother'}],a:0,
      why:'Not green is all the rest: 4 − 1 = 3 parts, out of all 4 parts. So 3 out of 4.'}
  ],
  gadget:{id:'tally-clicker',name:'Tally Clicker',line:'Six hundred clicks. Pip counted every one out loud.'},
  next:{beats:[
    {who:'fortunato',face:'cheer',say:'Six hundred throws, and my 6 came up 103 times. About 1 time in 6, just like anybody guessing!'},
    {who:'fortunato',face:'happy',say:'I confess, dear detectives. Nobody can predict one throw, not even me. I predict crowds, and I peek at prize tables. It is called showmanship!'},
    {who:'nibs',face:'smug',say:'I predict fish for supper. Squawk.'},
    {who:'narrator',scene:'fair',say:'Fortunato gives everyone a gold star sticker. High above the pier, a big white balloon drifts past on a long trailing string.'},
    {who:'narrator',scene:'workshop',say:'Back at the workshop, a note is pinned to the door: <b>My weather balloon has slipped its string! Please help. Professor Gale.</b>'},
    {who:'pip',face:'wow',say:'A runaway balloon! But WHY did it run away?'},
    {who:'dot',face:'happy',say:'Tomorrow we find out. Tonight, fish pie.'},
    {who:'nibs',face:'smug',say:'Chips? Squawk.'},
    {who:'juno',face:'smug',say:'Fish, Nibs. You predicted it.'}
  ],teaser:'Next: The Runaway Balloon'}
});
})();
