/* Chapter 1.4: Two Lamps, One Flash. Multiples, common multiples and the lowest common multiple (HCF only as a Brain-buster).
   Lamp A flashes every 4 s, lamp B (like Orla's beacon) every 6 s; together every 12 s. */
(function(){
PL.word({id:'multiple',ur:'اضعاف',w:'multiple',say:'MUL-tih-pul',room:'1.4',
  mean:'What you land on when you count in jumps of a number. The multiples of 4 are 4, 8, 12, 16 and on and on. It is the times table of that number.',
  ex:'The lamp flashed at 4, 8 and 12 seconds, which are all multiples of 4.',
  root:'From a Latin word meaning "many folds": many copies of the same number.',
  formal:'A multiple of a number is the answer you get when you multiply that number by a whole number such as 1, 2 or 3.'});
PL.word({id:'lowest-common-multiple',ur:'ذواضعاف اقل',w:'lowest common multiple',say:'LOW-est KOM-un MUL-tih-pul',room:'1.4',
  mean:'The first number that is in the times tables of BOTH numbers. For 4 and 6 it is 12.',
  ex:'The two lamps first flash together at 12 seconds, the lowest common multiple of 4 and 6.',
  root:'Lowest means smallest, common means shared, and multiple is a number from a times table.',
  formal:'The lowest common multiple (LCM) of two numbers is the smallest number that is a multiple of both of them.'});

NEXT.concept({id:'mul-multiple',name:'Multiples',world:'number',room:'1.4',
  sum:'The multiples of a number are its times table: 4, 8, 12, 16 and so on. They go on forever.',
  dinner:'Name three multiples of 7. Do you think the list ever stops?',
  home:'Count in 4s up to 40 with a friend, then count in 6s. Do some numbers show up in both lists?'});
NEXT.concept({id:'mul-common',name:'Common multiples and the lowest common multiple',world:'number',room:'1.4',
  sum:'A common multiple is a multiple that two numbers share. The first one is the lowest common multiple: 12 for 4 and 6, not 24.',
  dinner:'One bus leaves every 10 minutes and another every 15, and they leave together at noon. When do they next leave together?',
  home:'Stamp on every 4th count and clap on every 6th count, counting up to 24. When do you stamp and clap at the same time?'});

NEXT.misc({id:'mul-times',c:'mul-common',
  kid:'Multiplying the two numbers finds A time they meet, but not always the first. Lamps every 4 and 6 seconds meet at 24, but also earlier, at 12.',
  parent:'Children multiply the two numbers and call that the lowest common multiple, which can be a later meeting than the first one.',
  talk:'Ask: is there a smaller number in both times tables, like 12 for 4 and 6?'});
NEXT.misc({id:'mul-add',c:'mul-common',
  kid:'Adding does not find a meeting. For 4 and 6, 4 + 6 = 10, but 10 is not in the 4 times table or the 6 times table. Look for a number in BOTH lists.',
  parent:'Children add the two numbers instead of listing multiples and looking for the first shared one.',
  talk:'Ask: is 10 in the 4 times table? Is it in the 6 times table?'});
NEXT.misc({id:'mul-smaller',c:'mul-common',
  kid:'The smaller number is just the first flash of one lamp. The other lamp has not flashed there yet. The first shared number must be in BOTH lists.',
  parent:'Children name the smaller of the two numbers as the lowest common multiple.',
  talk:'Ask: does the other lamp flash at that time too?'});
NEXT.misc({id:'mul-factor',c:'mul-multiple',
  kid:'2 goes into 4, but that makes it a factor, not a multiple. Multiples are what you get when you multiply: 4, 8, 12 and on.',
  parent:'Children mix up multiples (the times table of a number) with factors (numbers that divide it).',
  talk:'Ask: is it 4 times something, or does 4 go into it?'});
NEXT.misc({id:'mul-stop',c:'mul-multiple',
  kid:'Multiples never stop. After 40 comes 44, then 48, and you can always add another 4.',
  parent:'Children think the list of multiples ends at a round number or at the end of the times table they learned.',
  talk:'Ask: what is the next multiple of 4 after 100?'});
NEXT.misc({id:'mul-hcflcm',c:'mul-common',
  kid:'36 is where the times tables of 12 and 18 first meet. Packing piles into crates asks for the BIGGEST size that fits into both piles.',
  parent:'Children mix up the highest common factor (a crate size that divides both) with the lowest common multiple (a meeting point of two times tables).',
  talk:'Ask: is the crate bigger than the piles, or smaller?'});
NEXT.misc({id:'mul-anycommon',c:'mul-common',
  kid:'3 packs both piles exactly, and so does 2, but there is a bigger crate that works too. Look for the BIGGEST size that fits into both.',
  parent:'Children stop at the first shared factor they find instead of looking for the highest one.',
  talk:'Ask: is there an even bigger crate size that packs both piles?'});

NEXT.episode({
  id:'num-multiples',title:'Two Lamps, One Flash',world:'number',room:'1.4',age:'10+',scene:'lamproom',sky:'night',
  concepts:['mul-multiple','mul-common'],words:['multiple','lowest-common-multiple'],
  hook:[
    {who:'narrator',say:'Dot’s radio crackles on the shelf beside the brass panel. A loud, cheerful voice comes out of it.'},
    {who:'orla',radio:true,face:'cheer',say:'Ahoy, number-crew! Orla here, on the old girl. Can you see my beacon? That is the little light on top of my ferry.'},
    {who:'narrator',say:'Out on the bay, the sea is very dark. Far away, a tiny light blinks. Blink... blink... blink...'},
    {who:'narrator',scene:'lamproom',say:'Back at the panel, a note is tucked under a small glass dome: <b>Press when both lamps flash together.</b> Signed, The Keeper of the Locks.'},
    {who:'pip',face:'cheer',fx:'tap',say:'Easy! I count the flashes and press when they match. One, two, forty-one seagulls... PRESS! ...Nothing happens.'},
    {who:'juno',face:'smug',say:'Elementary, Pip. They were not flashing together just then. Code name: Operation Blink. Lamp A flashes every 4 seconds. Lamp B, like Orla’s beacon, flashes every 6.'},
    {who:'nibs',face:'smug',say:'The Keeper of the Locks is a seagull. Seagulls like shiny blinking things. Is it chips time? Squawk.'},
    {who:'dot',face:'think',say:'Here is your fish, Nibs. Now, a plan. This room is eleven paces across, but flashes are harder to measure. When do both lamps FIRST flash together? Let us build them.'}
  ],
  predict:{q:'Lamp A flashes every 4 seconds, lamp B every 6. When do they first flash together?',c:'mul-common',truth:'twelve',opts:[
    {k:'twelve',label:'At 12 seconds',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#ffd27a"/><text x="50" y="62" font-size="34" font-weight="800" text-anchor="middle" fill="#3b2a1d">12</text></svg>'},
    {k:'ten',label:'At 10 seconds',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#ffd27a"/><text x="50" y="62" font-size="34" font-weight="800" text-anchor="middle" fill="#3b2a1d">10</text></svg>',m:'mul-add'},
    {k:'twentyfour',label:'At 24 seconds',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#ffd27a"/><text x="50" y="62" font-size="34" font-weight="800" text-anchor="middle" fill="#3b2a1d">24</text></svg>',m:'mul-times'}]},
  toyTip:'Choose how often each lamp flashes, then press GO and watch for the gold flash. The toy speeds time up, so 30 seconds goes by quickly.',
  toy:function(api){
    var S=api.state,END=30,SPEED=4,X0=46,X1=494,COLA='#ffc83d',COLB='#ff6b5e',GOLD='#ffe27a';
    S.a=4;S.b=6;S.show=false;S.idle=0;
    function reset(){S.t=0;S.last=0;S.run=false;S.done=false;S.ga=0;S.gb=0;S.gt=0;S.mA=[];S.mB=[];S.mT=[];}
    reset();
    function multiples(n){var r=[],k;for(k=n;k<=END;k+=n)r.push(k);return r;}
    function common(a,b){var r=[],k;for(k=1;k<=END;k++)if(k%a===0&&k%b===0)r.push(k);return r;}
    function listText(r){return r.length<2?r.join(''):r.slice(0,r.length-1).join(', ')+' and '+r[r.length-1];}
    function xOf(t){return X0+(X1-X0)*t/END;}
    function sfx(n){if(window.SFX&&SFX[n])SFX[n]();}
    var stA=api.stepper('Lamp A every',2,6,4,function(v){S.a=v;reset();});
    var stB=api.stepper('Lamp B every',2,6,6,function(v){S.b=v;reset();});
    api.button('GO ▶',function(){reset();S.run=true;},'go big');
    var tg=api.toggle('Show the times',function(on){S.show=on;});
    /* "Start again" also puts the two steppers back on 4 and 6 by pressing their own buttons */
    function nudge(el,cur,target){
      try{
        var bs=el&&el.querySelectorAll?el.querySelectorAll('.step'):null,n=0;
        if(!bs||bs.length<2)return;
        while(cur<target&&n++<10){bs[1].onclick();cur++;}
        while(cur>target&&n++<10){bs[0].onclick();cur--;}
      }catch(e){}
    }
    api.button('Start again',function(){
      nudge(stA,S.a,4);nudge(stB,S.b,6);
      S.a=4;S.b=6;reset();
      try{if(S.show&&tg&&typeof tg.onclick==='function')tg.onclick();}catch(e){}
      S.show=false;
    });
    api.onTick(function(dt){
      S.idle+=dt;
      S.ga=Math.max(0,S.ga-dt*2.2);S.gb=Math.max(0,S.gb-dt*2.2);S.gt=Math.max(0,S.gt-dt*1.4);
      if(!S.run)return;
      S.t=Math.min(END,S.t+dt*SPEED);
      var now=Math.floor(S.t+1e-9);
      while(S.last<now){
        S.last++;
        var k=S.last,fa=k%S.a===0,fb=k%S.b===0;
        if(fa){S.ga=1;S.mA.push(k);}
        if(fb){S.gb=1;S.mB.push(k);}
        if(fa&&fb){S.gt=1;S.mT.push(k);sfx('ding');}
        else if(fa||fb)sfx('pop');
      }
      if(S.t>=END&&S.last>=END){
        S.run=false;S.done=true;
        var tog=S.mT.slice();
        api.ran({a:S.a,b:S.b,together:tog,first:tog[0]});
        api.say('The lamps flashed together at '+listText(tog)+'. The first time was '+tog[0]+' seconds!','dot');
      }
    });
    function lamp(cx,col,glow,name,n){
      var cy=50;
      if(glow>0.02){ctx.globalAlpha=.4*glow;circ(cx,cy,24+30*glow,col);ctx.globalAlpha=1;}
      else if(!S.run&&!S.done){ctx.globalAlpha=.1+.08*Math.sin(S.idle*2.2+(cx>260?1.5:0));circ(cx,cy,38,col);ctx.globalAlpha=1;}
      rr2(cx-20,cy+22,40,12,4);ctx.fillStyle='#55627a';ctx.fill();
      circ(cx,cy,24,'#3a455c','#c7d2e4',3);
      if(glow>0.02){ctx.globalAlpha=Math.min(1,glow);circ(cx,cy,21,col);ctx.globalAlpha=Math.min(1,glow)*.8;circ(cx-7,cy-8,5,'#ffffff');ctx.globalAlpha=1;}
      txt(name+' every '+n+' s',cx,106,19,col,'center','800');
    }
    function lane(y,col,marks,label){
      line2(X0,y,X1,y,col,3);
      for(var k=0;k<=END;k++){var x=xOf(k);line2(x,y-5,x,y+5,'rgba(200,215,240,.45)',1);}
      marks.forEach(function(m){circ(xOf(m),y,9,col,'#ffffff',2);});
      txt(label,16,y+6,18,col,'center','800');
    }
    function row(y,label,list,col,mark){
      txt(label,10,y,18,col,'left','800');
      list.forEach(function(n,i){
        var x=84+i*28,both=mark.indexOf(n)>-1;
        if(both)circ(x,y-6,13,'rgba(255,226,122,.18)',GOLD,2);
        txt(String(n),x,y,17,both?GOLD:col,'center','800');
      });
    }
    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#0f1d3a');g.addColorStop(1,'#26406b');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      [[30,18],[84,34],[190,14],[330,16],[470,24],[500,70],[16,86],[245,36]].forEach(function(p,i){
        ctx.globalAlpha=.35+.25*Math.sin(S.idle*1.5+i);circ(p[0],p[1],1.6,'#ffffff');ctx.globalAlpha=1;});
      lamp(130,COLA,S.ga,'Lamp A',S.a);
      lamp(390,COLB,S.gb,'Lamp B',S.b);
      txt('Time',260,26,17,'#b8c7e0','center','700');
      txt(Math.floor(S.t)+' s',260,60,28,'#ffffff','center','800');
      if(S.gt>0.05){ctx.globalAlpha=Math.min(1,S.gt*1.5);txt('TOGETHER!',260,88,20,GOLD,'center','800');ctx.globalAlpha=1;}
      /* the time strip: two lanes, one for each lamp */
      S.mT.forEach(function(m){var x=xOf(m);circ(x,146,14,'rgba(255,226,122,.3)',GOLD,2);circ(x,186,14,'rgba(255,226,122,.3)',GOLD,2);
        rr2(x-3,134,6,64,3);ctx.fillStyle=GOLD;ctx.fill();});
      lane(146,COLA,S.mA,'A');
      lane(186,COLB,S.mB,'B');
      var k;for(k=0;k<=END;k+=5)txt(String(k),xOf(k),226,17,'#b8c7e0','center','700');
      txt('lamp seconds',260,248,17,'#8ea3c4','center','700');
      var px=xOf(S.t);
      line2(px,126,px,206,'#ffffff',2);
      ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(px-6,118);ctx.lineTo(px+6,118);ctx.lineTo(px,128);ctx.closePath();ctx.fill();
      /* the lower panel: the lists (toggle) or a short message */
      if(S.show){
        var la=multiples(S.a),lb=multiples(S.b),lt=common(S.a,S.b);
        row(274,'A:',la,COLA,lt);row(302,'B:',lb,COLB,lt);row(330,'Both:',lt,GOLD,lt);
      }else if(S.done){
        txt('Together at: '+(S.mT.length>5?S.mT.slice(0,5).join(', ')+' ...':S.mT.join(', ')),260,292,22,GOLD,'center','800');
        txt('The first time is '+S.mT[0]+' s',260,322,22,'#ffffff','center','800');
      }else if(S.run){
        txt('Watch for the gold flash...',260,292,20,'#b8c7e0','center','800');
      }else{
        txt('Press GO and watch both lamps',260,292,20,'#b8c7e0','center','800');
        txt('This toy speeds time up.',260,322,17,'#8ea3c4','center','700');
      }
    });
    api.cleanup=function(){};
  },
  reveal:[
    {who:'dot',face:'think',say:function(E){
      if(E.pred==='twelve')return 'You said 12 seconds. Let us check on the strip. Both lamps flash at 12. You were right!';
      if(E.pred==='ten')return 'You said 10 seconds. Interesting! Let us check. Lamp A flashes at 8, then 12. Lamp B flashes at 6, then 12. Neither lamp flashes at 10.';
      return 'You said 24 seconds. Interesting! Let us check. They do flash together at 24, but they also flashed together earlier, at 12.';}},
    {who:'dot',face:'happy',say:'Let me write that down. Where is my pencil? Behind my ear, of course. Lamp A flashes at 4, 8, 12, 16, 20, 24 and 28. Those are the {{multiple|multiples}} of 4: the 4 times table.'},
    {who:'juno',face:'think',say:'Lamp B flashes at 6, 12, 18, 24 and 30. Those are the multiples of 6. They never stop. The strip ends at 30, but the multiples go on: 36, 42, 48.'},
    {who:'dot',face:'smug',say:'Some numbers are in BOTH lists: 12 and 24. They are common multiples, which means shared multiples. The first shared one is the {{lowest-common-multiple}}. For 4 and 6 it is 12, not 24.'},
    {who:'juno',face:'smug',say:function(E){var L=E.last||{};
      if(!L.first||(L.a===4&&L.b===6)||(L.a===6&&L.b===4))return 'Riddle me this. When do two lamps that never agree finally agree? At their lowest common multiple! For our lamps, every 12 seconds.';
      return 'Look at your last try on the toy. Lamp A flashed every '+L.a+' seconds and Lamp B every '+L.b+'. They first flashed together at '+L.first+' seconds. That is their lowest common multiple.';}},
    {who:'orla',radio:true,face:'cheer',say:'Ahoy! My beacon and your lamp, flashing together every 12 seconds. Like a wink!'},
    {who:'pip',face:'cheer',fx:'ding',say:'Then I press at 12 seconds! Ready... steady... twelve! PRESS!'}
  ],
  why:[
    {q:'But WHY not just multiply 4 × 6 and say 24?',a:'The lamps do flash together at 24, so 24 is not a silly answer. But 4 and 6 both fit into 12, so they met earlier. Multiplying finds a meeting time, not always the first one.'},
    {q:'But WHY do multiples never stop?',a:'You can always add one more jump. After 28 comes 32, then 36. The toy only stops at 30 because the strip is that long.'},
    {q:'But WHY do 4 and 5 first meet at 4 × 5 = 20, when 4 and 6 first meet at 12, not 24?',a:'4 and 6 share a {{factor}}: 2 goes into both. So they meet sooner, at 12. 4 and 5 share no factor except 1. When two numbers share nothing but 1, multiplying gives the first meeting.'}
  ],
  turn:[
    {c:'mul-multiple',q:'Which number is a multiple of 4?',uses:['multiple'],opts:['10',{t:'2',m:'mul-factor'},'8','14'],a:2,why:'4 × 2 = 8, so 8 is in the 4 times table. 2 goes into 4, so 2 is a {{factor}} of 4, not a multiple. 10 and 14 are not in the 4 times table.'},
    {type:'teach',c:'mul-common',q:'Nibs says: "Lamps every 4 and every 6 seconds meet at 24, because 4 × 6 = 24. Just multiply! Squawk." What do you tell him?',
      opts:[{t:'Yes. Multiply them to find the first meeting.',m:'mul-times'},{t:'No. Add them: 4 + 6 = 10, so they meet at 10',m:'mul-add'},'No. They meet sooner, at 12: 4 and 6 both fit into it'],a:2,
      why:'They do meet at 24, but also earlier, at 12. 4 and 6 both fit into 12, so multiplying gave a later meeting than the first one.'},
    {type:'num',c:'mul-common',q:'Two lamps flash every 3 seconds and every 5 seconds. When do they first flash together?',uses:['lowest-common-multiple'],a:15,unit:'seconds',min:0,max:30,step:1,wrong:{'8':'mul-add','3':'mul-smaller'},
      why:'Every 3: 3, 6, 9, 12, 15. Every 5: 5, 10, 15. The first number in both lists is 15.'},
    {type:'fill',c:'mul-common',q:'Lamps flash every 2 and every 6 seconds. They first flash together at ___ seconds.',bank:['6',{t:'12',m:'mul-times'},{t:'8',m:'mul-add'},{t:'2',m:'mul-smaller'}],a:'6',
      why:'Every 2: 2, 4, 6. Every 6: 6. The first number in both lists is 6. Multiplying 2 × 6 = 12 would give a later meeting.'},
    {c:'mul-multiple',q:'Do the multiples of 4 stop at 40?',opts:['No, 44 comes next',{t:'Yes, 40 is the last one',m:'mul-stop'},'No, 41 comes next'],a:0,
      why:'After 40 comes 44, then 48. You can always add another 4, so the multiples of 4 never stop.'},
    {type:'num',hard:true,c:'mul-common',q:'You have 12 shells and 18 shells. What is the biggest crate size that packs each pile exactly, with none left over?',unit:'shells',a:6,min:1,max:40,step:1,wrong:{'36':'mul-hcflcm','3':'mul-anycommon','2':'mul-anycommon'},
      why:'Crate sizes that pack 12 exactly: 1, 2, 3, 4, 6, 12. For 18: 1, 2, 3, 6, 9, 18. The biggest size in both lists is 6. This is called the highest common factor. 36 is a meeting time, not a crate size.'}
  ],
  more:[
    {type:'num',c:'mul-multiple',q:'Count in 7s: 7, 14, 21 and so on. What is the 6th multiple of 7?',a:42,min:0,max:100,step:1,
      why:'The multiples of 7 are 7, 14, 21, 28, 35, 42. The 6th one is 6 × 7 = 42.'},
    {c:'mul-multiple',q:'Which list shows multiples of 8?',
      opts:[{t:'The list 1, 2, 4, 8',m:'mul-factor'},'The list 8, 16, 24, 32',{t:'The list 8, 18, 28, 38'}],a:1,
      why:'Multiples of 8 are the 8 times table: 8, 16, 24, 32. The numbers 1, 2 and 4 are factors of 8.'},
    {type:'num',c:'mul-common',q:'One bell rings every 6 seconds and another every 8 seconds. They have just rung together. After how many seconds do they next ring together?',a:24,unit:'seconds',min:0,max:60,step:1,wrong:{'48':'mul-times','14':'mul-add'},
      why:'6, 12, 18, 24 and 8, 16, 24. The first number in both lists is 24.'},
    {c:'mul-common',q:'What is the lowest common multiple of 10 and 15?',
      opts:[{t:'150, as 10 × 15 makes 150',m:'mul-times'},{t:'25, as 10 + 15 = 25',m:'mul-add'},'30, first in both lists'],a:2,
      why:'10, 20, 30 and 15, 30. The first shared number is 30. 150 is shared too, but it comes much later.'}
  ],
  recall:[
    {c:'pri-prime',q:'Is the number 2 a prime number?',opts:['Yes, it has just two factors, 1 and 2',{t:'No, a prime number cannot be even',m:'pri-twonot'},{t:'No, it has only one factor, the number 2',m:'pri-forgetone'}],a:0,
      why:'A prime number has exactly two factors. 2 has two: 1 and 2. It is the only even prime number.'},
    {c:'sqc-square',q:'Juno sticks stamps on a card in a square, with 4 stamps along each side. How many stamps are on the card?',opts:['16 stamps, 4 rows of 4',{t:'8 stamps, because 4 × 2 = 8',m:'sqc-double'},{t:'12 stamps, the ones round the edge',m:'sqc-edge'}],a:0,
      why:'There are 4 rows of 4 stamps: 4 × 4 = 16. 8 is 4 + 4, and 12 only counts the edge.'},
    {type:'fill',c:'sqc-cube',q:'3 × 3 × 3 = 27, so 27 is a ___ number.',bank:['cube','square','prime'],a:'cube',
      why:'3 × 3 × 3 uses the 3 three times, like a cube with sides of 3. A square number uses it only twice.'}
  ],
  gadget:{id:'twin-flash-timer',name:'Twin-Flash Timer',line:'Two lamps, one wink. Orla says it is the best clock on the coast.'},
  next:{beats:[
    {who:'narrator',say:'The panel slides open. Inside is a note, not a key: <b>My next key hangs below the harbour mark.</b>'},
    {who:'orla',radio:true,face:'happy',say:'Below the harbour mark? That is the tide pole on your quay. The tide is going out. I will row over and help!'},
    {who:'pip',face:'worry',say:'Below the mark? Below zero? Is that even a number?'}
  ],teaser:'A key below zero'}
});
})();
