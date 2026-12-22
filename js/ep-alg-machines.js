/* Maths Lab, World 6 "The Secret Recipe", chapter 4 (room 6.4): The Recipe Machine. Function machines and their inverse. NO letters as numbers.
   Toy numbers: 18 -> + 7 -> 25 and backwards 25 -> - 7 -> 18; 5 -> 12; 10 -> 17; 9 -> double -> 18; 18 -> halve -> 9; 12 -> - 3 -> 9.
   Cards forwards: + 7, - 3, double, halve. Backwards the card shows the undo: - 7, + 3, halve, double. */
(function(){
PL.word({id:'function-machine',ur:'فنکشن مشین',w:'function machine',say:'FUNK-shun muh-SHEEN',room:'6.4',
  mean:'A machine that does the same step to every number that goes IN, and the new number comes OUT. A "+ 7" machine turns 18 into 25, and it turns 3 into 10.',
  ex:'The brass Recipe Machine added 7 to every tile: 5 came out 12, and 10 came out 17.',
  root:'A function is a job that something does. The machine is the picture we draw of that job.',
  formal:'A function machine applies the same rule to each input to give an output.'});
PL.word({id:'inverse',ur:'الٹا عمل',w:'inverse',say:'IN-verse',room:'6.4',
  mean:'The undo step. It puts a number back to where it was before the step. The undo of + 7 is − 7, and the undo of double is halve.',
  ex:'The machine added 7 to make 25, so the inverse took 7 away: 25 − 7 = 18.',
  root:'From a Latin word for "turned the other way".',
  formal:'The inverse of an operation reverses it: addition and subtraction are inverses, and so are multiplication and division.'});

NEXT.concept({id:'fnm-machine',name:'A machine does the same step every time',world:'recipe',room:'6.4',
  sum:'A function machine does the same step to every number that goes IN. A "+ 7" card turns 3 into 10 and 18 into 25. The step never changes.',
  dinner:'A machine card says "double". What comes OUT if 6 goes IN? What if 20 goes IN?',
  home:'Be the machine for a friend. Pick a secret step, such as "add 2", and say the OUT number for each IN number they give you. Can they guess the step?'});
NEXT.concept({id:'fnm-inverse',name:'Run the machine backwards',world:'recipe',room:'6.4',
  sum:'To find a lost IN number, run the machine backwards with the undo step. + 7 is undone by − 7, and double is undone by halve. With two steps, undo the last one first.',
  dinner:'A machine card says "+ 9" and 20 came OUT. What went IN? How can you check?',
  home:'Think of a number, add 5, and tell a friend the answer. Can they get your number back? Try it with doubling too.'});

NEXT.misc({id:'fnm-samestep',c:'fnm-inverse',
  kid:'Backwards, the machine must UNDO its step. If it added 7 to make 25, adding 7 again gives 32, not the number that went in.',
  parent:'Your child repeats the machine step when running backwards instead of using the undo step.',
  talk:'Ask: if I add 7 to a number and get 25, am I further or nearer from the start if I add 7 again?'});
NEXT.misc({id:'fnm-outin',c:'fnm-machine',
  kid:'IN is what goes into the machine, and OUT is what comes out. They are different numbers, because the machine changes them.',
  parent:'Your child mixes up the IN and OUT numbers or thinks the machine leaves the number as it was.',
  talk:'Ask: a card says "+ 6". Is the number that comes out the same as the number that went in?'});
NEXT.misc({id:'fnm-doublehalf',c:'fnm-inverse',
  kid:'Doubling and halving undo each other. Taking 2 away from a doubled number does not give the start back: 9 doubled is 18, and 18 − 2 is 16.',
  parent:'Your child thinks the undo of double is "take 2 away", reading double as a small step.',
  talk:'Ask: double 9, then halve the answer. Do you get 9 back? What about double 9 then take 2 away?'});
NEXT.misc({id:'fnm-addtwo',c:'fnm-machine',
  kid:'Double means two lots of the number. Double 7 is 7 + 7 = 14, not 7 + 2 = 9.',
  parent:'Your child reads "double" as "add 2" instead of "two lots of the number".',
  talk:'Ask: what is double 10? Is it 12 or 20? How do you know?'});
NEXT.misc({id:'fnm-changerule',c:'fnm-machine',
  kid:'A machine does the same step whatever number goes in. A "+ 7" machine adds 7 to a little number and to a big number.',
  parent:'Your child thinks the machine does a bigger step to a bigger number.',
  talk:'Ask: a card says "+ 7". Does it add more for 3 or for 30?'});
NEXT.misc({id:'fnm-orderfwd',c:'fnm-inverse',
  kid:'With two steps, undo the LAST one first. Think of taking off shoes and socks: socks went on first, so shoes come off first.',
  parent:'Your child undoes two machine steps in the same order as the machine did them.',
  talk:'Ask: if you put on socks and then shoes, which do you take off first? Is it the same with machine cards?'});

NEXT.episode({
  id:'alg-machines',title:'The Recipe Machine',world:'recipe',room:'6.4',age:'8+',scene:'bakery',
  concepts:['fnm-machine','fnm-inverse'],words:['function-machine','inverse'],
  hook:[
    {who:'narrator',say:'On the counter there is a floury note. It says: <b>Gone for eggs. Back soon. Nobody touch the Duchess!</b> Nobody does.'},
    {who:'pip',face:'cheer',say:'Look, look! I put the 5 tile in the IN slot and the card says + 7. Clunk! Out comes 12. Now 10. It comes out 17!'},
    {who:'nibs',face:'smug',say:'Machine, eat this sardine. Squawk.'},
    {who:'narrator',say:'The machine hums. A small brass flap opens, and the sardine slides straight back out onto the counter. Polite, but firm.'},
    {who:'juno',face:'think',say:'Elementary, Pip. But line 4 is the other way round. We know the OUT number, 25. The IN number is the one under the flour blob.'},
    {who:'dot',face:'happy',say:'Interesting! The machine adds 7 to every tile, big or small. Let us test it. I measured the slot too. Exactly one tile wide.'},
    {who:'juno',face:'smug',say:'Riddle me this. We know what came OUT. How do we find what went IN?'}
  ],
  predict:{q:'OUT is 25 and the card says + 7. What went IN?',c:'fnm-inverse',truth:'in18',opts:[
    {k:'in18',label:'18',icon:'<svg viewBox="0 0 100 100"><text x="50" y="66" font-size="44" font-weight="700" text-anchor="middle" fill="#17395c">18</text></svg>'},
    {k:'in32',label:'32',icon:'<svg viewBox="0 0 100 100"><text x="50" y="66" font-size="44" font-weight="700" text-anchor="middle" fill="#17395c">32</text></svg>',m:'fnm-samestep'},
    {k:'in25',label:'25',icon:'<svg viewBox="0 0 100 100"><text x="50" y="66" font-size="44" font-weight="700" text-anchor="middle" fill="#17395c">25</text></svg>',m:'fnm-outin'}]},
  toyTip:'Press Run to send a tile through. Then switch on Run it backwards, set the tile to 25 (the last dot) and run it again.',
  toy:function(api){
    var S=api.state;
    var FWD=['+ 7','− 3','double','halve'];
    var BCK=['− 7','+ 3','halve','double'];
    /* the stepper picks one of these tiles, so it fits a small screen */
    var VALS=[3,5,9,10,12,16,18,25];
    S.i=2;S.v=5;S.card=0;S.back=false;S.run=false;S.t=0;S.done=false;S.res=null;S.clock=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    /* what the machine (or the undo step) does to a number; ok:false means a jam */
    function calc(v,card,back){
      var r;
      if(!back){
        if(card===0)return {ok:true,out:v+7};
        if(card===1){if(v<3)return {ok:false,msg:'The tile would drop below zero. Try 3 or more.'};return {ok:true,out:v-3};}
        if(card===2)return {ok:true,out:v*2};
        if(v%2)return {ok:false,msg:'Odd numbers jam the halver: try an even one.'};
        return {ok:true,out:v/2};
      }
      if(card===0){if(v<7)return {ok:false,msg:'Nothing went in to make that: try 7 or more.'};return {ok:true,out:v-7};}
      if(card===1)return {ok:true,out:v+3};
      if(card===2){if(v%2)return {ok:false,msg:'Odd numbers jam the halver: try an even one.'};return {ok:true,out:v/2};}
      return {ok:true,out:v*2};
    }
    function cardName(){return S.back?BCK[S.card]:FWD[S.card];}
    function stop(){S.run=false;S.done=false;S.t=0;}
    var st=api.stepper('Tile number',1,VALS.length,2,function(i){S.i=i;S.v=VALS[i-1];stop();});
    api.button('Change the card',function(){S.card=(S.card+1)%4;stop();snd('tap');});
    var tg=api.toggle('Run it backwards',function(on){S.back=on;stop();snd('swish');});
    /* "Start again" puts the stepper back on 5 and the toggle off by pressing their own buttons */
    function nudge(cur,target){
      try{
        var bs=st&&st.querySelectorAll?st.querySelectorAll('.step'):null,n=0;
        if(!bs||bs.length<2)return;
        while(cur<target&&n++<20){bs[1].onclick();cur++;}
        while(cur>target&&n++<20){bs[0].onclick();cur--;}
      }catch(e){}
    }
    api.button('Run ▶',function(){
      var c=calc(S.v,S.card,S.back);
      if(!c.ok){stop();snd('thud');api.say(c.msg,'dot');return;}
      S.res=c.out;S.run=true;S.done=false;S.t=0;snd('whoosh');
    },'go big');
    api.button('Start again',function(){
      nudge(S.i,2);
      try{if(S.back&&tg&&typeof tg.onclick==='function')tg.onclick();}catch(e){}
      S.i=2;S.v=5;S.card=0;S.back=false;stop();S.res=null;
    });

    api.onTick(function(dt){
      S.clock+=dt;
      if(!S.run)return;
      S.t+=dt;
      if(S.t>=2){
        S.run=false;S.done=true;snd('ding');
        var inn=S.back?S.res:S.v,out=S.back?S.v:S.res;
        api.ran({dir:S.back?'backwards':'forwards',card:cardName(),input:inn,output:out});
        if(S.back)api.say('Backwards: '+S.v+' '+cardName()+' = '+S.res+'. The undo step finds the IN number!','juno');
        else api.say('Forwards: '+S.v+' '+cardName()+' makes '+S.res+'.','dot');
      }
    });

    function tile(x,y,val){
      rr2(x-30,y-23,60,46,8);ctx.fillStyle='#d9a45b';ctx.fill();
      ctx.strokeStyle='#7a4f20';ctx.lineWidth=3;ctx.stroke();
      txt(String(val),x,y+8,24,'#3a2410','center','800');
    }
    function lineText(){
      var c=calc(S.v,S.card,S.back);
      if(!c.ok)return c.msg;
      var res=(S.done||S.run&&S.t>1)?String(S.res):'?';
      return S.v+'  →  '+cardName()+'  →  '+res;
    }
    api.onDraw(function(){
      var xs=S.back?460:60,xe=S.back?60:460,p=S.run?Math.min(1,S.t/2):(S.done?1:0);
      var x=xs+(xe-xs)*p,val=(p>=.5)?(S.res===null?S.v:S.res):S.v;
      ctx.fillStyle='#f6e7c9';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#b98a4b';ctx.fillRect(0,214,520,126);
      ctx.fillStyle='#8f6a34';ctx.fillRect(0,214,520,8);
      if(S.done||S.run||p===0)tile(x,170,val);
      /* the machine body hides the tile while it is inside */
      rr2(150,70,220,140,14);ctx.fillStyle='#c9962a';ctx.fill();ctx.strokeStyle='#7a5a12';ctx.lineWidth=4;ctx.stroke();
      rr2(140,150,20,40,6);ctx.fillStyle='#3a2a10';ctx.fill();
      rr2(360,150,20,40,6);ctx.fillStyle='#3a2a10';ctx.fill();
      var gl=S.run?(Math.floor(S.clock*8)%2?'#ffd24a':'#e8a020'):(S.done?'#4cc46a':'#b9b2a0');
      circ(350,88,8,gl,'#ffffff',2);
      rr2(200,92,120,56,8);ctx.fillStyle='#fff8e6';ctx.fill();ctx.strokeStyle='#7a5a12';ctx.lineWidth=3;ctx.stroke();
      txt(cardName(),260,129,28,'#17395c','center','800');
      txt(S.back?'undo card':'card',260,172,17,'#3a2a10','center','700');
      txt('IN',70,100,22,'#17395c','center','800');
      txt('OUT',460,100,22,'#17395c','center','800');
      if(S.back){arrow(410,128,384,128,'#17395c',3);arrow(136,128,104,128,'#17395c',3);}
      else{arrow(100,128,134,128,'#17395c',3);arrow(386,128,420,128,'#17395c',3);}
      if(S.back)txt('backwards',260,60,20,'#b8401c','center','800');
      else txt('forwards',260,60,20,'#17395c','center','800');
      panel(20,240,480,56,'#fffdf3','#e0cfa0');
      txt(lineText(),260,277,22,'#17395c','center','800');
      txt(S.back?'The stepper is the OUT number':'The stepper is the IN number',260,324,17,'#3a2a10','center','700');
    });
    api.cleanup=function(){S.run=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='in18')return 'You said 18. Yes! Let us see why. Run the machine backwards and watch the tile go the other way.';
      if(E.pred==='in32')return 'You said 32. Interesting! Let us check: 32 + 7 is 39, not 25. Run the machine backwards and see.';
      return 'You said 25. Interesting! But the machine changes the number, so IN and OUT are different. Run it backwards and see.';
    }},
    {who:'narrator',scene:'workshop',say:function(E){
      var L=E.last||{};
      if(L.input===18&&L.output===25)return 'Back in the workshop, Juno copies the machine onto the chalkboard. You ran it: 18 → + 7 → 25 forwards, and 25 → − 7 → 18 backwards.';
      return 'Back in the workshop, Juno copies the machine onto the chalkboard. Forwards, 18 → + 7 → 25. Backwards, 25 → − 7 → 18.';
    }},
    {who:'juno',face:'smug',say:'I chalk it big: <b>+ 7 forwards, − 7 backwards</b>. The machine added 7 to make 25, so we take 7 away. 25 − 7 = 18. Line 4 says: bake for 18 minutes.'},
    {who:'dot',face:'think',say:'A {{function-machine}} does the same step to every number that goes IN. It added 7 to 5, to 10 and to 18. To find a lost IN number, run it backwards with the undo step.'},
    {who:'dot',face:'happy',say:'That undo step has a name: the {{inverse}}. The inverse of + 7 is − 7. The inverse of double is halve, and the inverse of halve is double.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! So the machine goes forwards, and the inverse puts everything back where it started!'},
    {who:'nibs',face:'smug',say:'I would put a sardine IN and get a whole fish OUT. Squawk.'}
  ],
  why:[
    {q:'But WHY do we take 7 away when the card says add 7?',a:'Going backwards, we undo what the machine did. The machine added 7 to make 25, so taking 7 away gets the start back: 25 − 7 = 18.'},
    {q:'But WHY does the machine add 7 to 5 AND to 18?',a:'A machine does the same step every time, whatever number goes in. 5 + 7 = 12, 10 + 7 = 17 and 18 + 7 = 25. The card never changes its mind.'},
    {q:'But WHY is the undo of double not "take 2 away"?',a:'Double 9 is 18. Halving 18 gives 9 back, but 18 − 2 gives 16. Doubling and halving undo each other, like + 7 and − 7.'}
  ],
  worked:{q:'A machine card says "double". 16 came OUT. What went IN?',
    steps:['Run it backwards.','The undo of double is halve.','Half of 16 is 8.','Check: double 8 is 16.'],
    a:'8'},
  fade:[
    {q:'A machine card says "− 5". 9 came OUT. What went IN?',
      steps:['Run it backwards.','The undo of − 5 is + 5.','9 + 5 = 14.'],blank:2,
      ask:{type:'num',q:'What went IN?',a:14,min:0,max:20,step:1,wrong:{'4':'fnm-samestep'},hint:'Backwards, the machine adds 5 back.',
        why:'The undo of − 5 is + 5, so 9 + 5 = 14. Check: 14 − 5 = 9.'}},
    {q:'A machine card says "halve". 6 came OUT. What went IN?',
      steps:['The undo of halve is double.','Double 6 is 12.'],
      ask:{type:'num',q:'What went IN?',a:12,min:0,max:20,step:1,wrong:{'3':'fnm-samestep','8':'fnm-doublehalf'},hint:'What undoes halving?',
        why:'The undo of halve is double: 6 + 6 = 12. Check: half of 12 is 6.'}}
  ],
  turn:[
    {type:'teach',c:'fnm-inverse',q:'Nibs says: "OUT is 25, the card is + 7. Backwards I add 7 again: 32! Squawk." What do you tell him?',
      opts:['18: undo the step and take 7 away from 25',{t:'32: add 7 again, the same as before',m:'fnm-samestep'},{t:'25: IN and OUT are the same number',m:'fnm-outin'}],a:0,
      why:'Backwards, the machine undoes its step. It added 7 to make 25, so we take 7 away: 25 − 7 = 18. Adding 7 again would give 32.'},
    {type:'num',c:'fnm-machine',q:'The card says "+ 6". The number 9 goes IN. What comes OUT?',a:15,min:0,max:20,step:1,wrong:{'3':'fnm-outin'},hint:'Forwards: do what the card says.',
      why:'Forwards, the machine does what the card says: 9 + 6 = 15.'},
    {c:'fnm-inverse',q:'What is the undo step for "double"?',
      opts:['Halve the number',{t:'Take 2 off it',m:'fnm-doublehalf'},{t:'Double it again',m:'fnm-samestep'}],a:0,
      why:'Doubling 9 gives 18, and halving 18 gives 9 back. Taking 2 away gives 16, and doubling again gives 36.'},
    {type:'num',c:'fnm-machine',q:'The card says "double". The number 7 goes IN. What comes OUT?',a:14,min:0,max:20,step:1,wrong:{'9':'fnm-addtwo'},hint:'Double means two lots of it.',
      why:'Double 7 is two lots of 7: 7 + 7 = 14. Adding 2 would only give 9.'},
    {c:'fnm-machine',q:'Card "+ 7". The number 3 went in and 10 came out. Now 30 goes in. What does the machine add?',
      opts:['7: the step stays the same',{t:'70: big numbers get a big step',m:'fnm-changerule'},{t:'Nothing: 30 comes out as 30',m:'fnm-outin'}],a:0,
      why:'A machine does the same step to every number. It added 7 to 3, so it adds 7 to 30 too: 30 + 7 = 37.'},
    {type:'num',c:'fnm-inverse',transfer:true,q:'A lift goes up 4 floors in one ride. After the ride it stops at floor 11. Which floor did it start on?',a:7,min:0,max:20,step:1,wrong:{'15':'fnm-samestep'},hint:'Run the ride backwards.',
      why:'The ride added 4 floors, so we undo it: 11 − 4 = 7. Check: 7 + 4 = 11.'},
    {type:'num',c:'fnm-inverse',hard:true,q:'Two cards: "+ 4", then "double". The number 18 comes OUT. What went IN?',a:5,min:0,max:20,step:1,wrong:{'7':'fnm-orderfwd'},hint:'Undo the last card first.',
      why:'Undo the last card first: halve 18 = 9. Then undo + 4: 9 − 4 = 5. Check: 5 + 4 = 9, and double 9 is 18.'}
  ],
  more:[
    {type:'num',c:'fnm-machine',q:'A machine card says “double”. The number 35 goes IN. What comes OUT?',a:70,min:0,max:120,step:1,wrong:{'37':'fnm-addtwo'},hint:'Two lots of 35.',
      why:'Double means two lots of the number: 35 + 35 = 70.'},
    {c:'fnm-machine',q:'A machine turns 4 into 9, 10 into 15 and 20 into 25. What is it doing?',
      opts:[{t:'It changes its step each time',m:'fnm-changerule'},'It doubles every number','It adds 5 every time'],a:2,
      why:'4 + 5 = 9, 10 + 5 = 15 and 20 + 5 = 25. The machine does the same step to every number.'},
    {type:'num',c:'fnm-inverse',q:'A machine card says “− 6”. The number 19 comes OUT. What went IN?',a:25,min:0,max:50,step:1,wrong:{'13':'fnm-samestep'},hint:'Undo the − 6.',
      why:'The undo of − 6 is + 6, so 19 + 6 = 25. Check: 25 − 6 = 19.'},
    {c:'fnm-inverse',q:'A machine does “double”, then “+ 3”. How do you run it backwards?',
      opts:[{t:'Halve, then take away 3',m:'fnm-orderfwd'},'Take away 3, then halve',{t:'Double, then add 3',m:'fnm-samestep'}],a:1,
      why:'Undo the last step first. 5 goes to 10 and then 13. Back again: 13 − 3 = 10, and half of 10 is 5.'}
  ],
  recall:[
    {type:'num',c:'mys-cup',q:'cup + 7 = 16. How many are in the cup?',a:9,min:0,max:25,step:1,wrong:{'23':'mys-addall','16':'mys-total'},hint:'Take 7 from 16.',
      why:'Take the 7 loose ones away: 16 − 7 = 9. Check: 9 + 7 = 16.'},
    {c:'mys-equals',q:'Juno writes 15 = cup + 5. Is that allowed?',
      opts:['Yes: the two sides still match',{t:'No: the answer must come last',m:'mys-equalsnext'},{t:'Yes, but only if the cup holds 15',m:'mys-total'}],a:0,
      why:'The equals sign means both sides are the same amount. It does not matter which side the total is on.'},
    {c:'rat-parts',q:'Squash is 1 : 4, squash to water. Which is right?',
      opts:['1 cup of squash for every 4 of water',{t:'4 cups of squash for every 1 of water',m:'rat-order'},{t:'Squash is 1 cup out of 4 cups',m:'rat-partwhole'}],a:0,
      why:'The first number is squash and the second is water, in that order. 1 : 4 means 1 cup of squash for every 4 of water.'}
  ],
  gadget:{id:'recipe-machine',name:'Recipe Machine',line:'Forwards it adds 7. Backwards it takes 7. It does not take sardines.'},
  next:{beats:[
    {who:'narrator',say:'Backwards, the machine turns 25 into 18. Line 4 says: bake for 18 minutes.'},
    {who:'narrator',say:'Madame Crumb bustles in with a basket of eggs and snow on her hat. She claps, and flour puffs up.'},
    {who:'juno',face:'think',say:'Line 5 shows a balancing tray: a paper bag of cherries and 5 cherries on one side, 17 cherries on the other. Level.'},
    {who:'nibs',face:'smug',say:'A bag is just one thing. One bag and 5 cherries is 6. Squawk.'}
  ],teaser:'How many cherries in the bag?'}
});
})();
