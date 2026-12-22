/* Maths Lab, World 6, chapter 6 (room 6.6): Why Not Just Write b? The first letter that stands for a number.
   Toy numbers: P1 cup + 3 = 10 -> b = 7; P2 cup + 6 = 15 -> b = 9; P3 cup - 2 = 4 -> b = 6; P4 cup + cup = 12 -> b = 6 (6 + 6 = 12).
   Check drops the "Try b" number into every b: 7 + 3 = 10 ok, 5 + 3 = 8 not 10. Letter toggle swaps b for n; answers stay the same. */
(function(){
PL.word({id:'algebra',ur:'الجبرا',w:'algebra',say:'AL-jeh-bruh',room:'6.6',
  mean:'Maths where a letter stands for a number. The letter is a label for a number we do not know yet, so b + 3 = 10 is a cup puzzle written the short way.',
  ex:'Juno stuck the label b on the cup and wrote b + 3 = 10. That was algebra.',
  root:'From the Arabic al-jabr, "putting broken parts back together", in a book written about 1200 years ago.',
  formal:'Algebra is the branch of mathematics that uses letters and symbols to stand for numbers.'});
PL.word({id:'expression',ur:'الجبری جملہ',w:'expression',say:'ik-SPRESH-un',room:'6.6',
  mean:'A short piece of maths made of numbers and letters, like b + 4. It means "the number b, and 4 more".',
  ex:'The cup and 4 more pebbles is the expression b + 4.',
  root:'From a Latin word for "pressing out", as if the idea is squeezed into a few signs.',
  formal:'An expression is a combination of numbers, letters and operation signs, such as b + 4 or 2b, with no equals sign.'});

NEXT.concept({id:'let-label',name:'A letter can stand for a number',world:'recipe',room:'6.6',
  sum:'A letter can be a label for a number we do not know yet. b + 3 = 10 is the cup puzzle written the short way, and b = 7.',
  dinner:'A cup and 5 pebbles make 12 pebbles. Write it with a letter. What number does the letter stand for?',
  home:'Hide some coins under a cup. Tell a friend how many are loose beside it and how many there are in all. Let them write the puzzle with a letter and find the hidden coins.'});
NEXT.concept({id:'let-expr',name:'An expression like b + 4',world:'recipe',room:'6.6',
  sum:'b + 4 means the number b, and 4 more. Any letter works, and in one puzzle the same letter is the same number.',
  dinner:'A bag of shells and 6 more shells: how do you write that the short way? Why not write it joined up?',
  home:'Pick any letter for a mystery number. Write three short sentences about it, like "the number and 2 more", using the letter.'});

NEXT.misc({id:'let-letterpos',c:'let-label',
  kid:'A letter is a label, not a number. b is not 2 because it is the 2nd letter. The number is whatever hides under the cup.',
  parent:'Children link a letter to its place in the alphabet and give that as its value.',
  talk:'Ask: if we call the cup n instead of b, does the number under the cup change?'});
NEXT.misc({id:'let-object',c:'let-label',
  kid:'The letter b does not mean a bun or a cup. It is a label for a number, such as 7.',
  parent:'Children read a letter as an object (b for bun) instead of a number.',
  talk:'Ask: when we write b + 3 = 10, are we adding a bun and 3, or a number and 3?'});
NEXT.misc({id:'let-joinup',c:'let-expr',
  kid:'b + 4 has a plus sign in it. Writing b4 would look like one number with two digits, so we keep the plus.',
  parent:'Children write b + 4 as b4, or read 2b as 27 when b is 7, instead of 2 × 7.',
  talk:'Ask: if b is 7, would b4 be 74 or 7 + 4? Why does the plus sign help?'});
NEXT.misc({id:'let-ignoreletter',c:'let-label',
  kid:'The letter is a number too, so we cannot skip it. In b + 3 = 10, adding 3 and 10 gives 13, but b + 3 already makes 10.',
  parent:'Children ignore the letter and just add the numbers they can see.',
  talk:'Ask: in b + 3 = 10, is the answer bigger or smaller than 10? How do you know?'});
NEXT.misc({id:'let-differentletter',c:'let-label',
  kid:'Changing the letter does not change the number. n + 3 = 10 and b + 3 = 10 are the same puzzle with the same answer, 7.',
  parent:'Children think that a new letter makes a new answer.',
  talk:'Ask: if we rename the cup from b to n, does the cup hold different pebbles?'});
NEXT.misc({id:'let-alwaysb',c:'let-label',
  kid:'A letter keeps its number only inside one puzzle. b was 7 in b + 3 = 10, but in b + 6 = 15 it is 9.',
  parent:'Children assume a letter has one fixed value in every puzzle.',
  talk:'Ask: in b + 6 = 15, is b still 7? What changed?'});
NEXT.misc({id:'let-two-b',c:'let-expr',
  kid:'In one puzzle, two b labels stick on the same cup, so they are the same number. In b + b = 12, both b are 6.',
  parent:'Children let the same letter take two different values in one puzzle.',
  talk:'Ask: if both b are the same cup, what two equal numbers make 12?'});

NEXT.episode({
  id:'alg-letters',title:'Why Not Just Write b?',world:'recipe',room:'6.6',age:'8+',scene:'workshop',
  concepts:['let-label','let-expr'],words:['algebra','expression'],
  hook:[
    {who:'narrator',say:'In the workshop, Dot’s chalkboard is covered with drawn cups. Cups with 3 pebbles beside them, cups with 6, cups with pebbles tipped out. Snow drifts past the window.'},
    {who:'juno',face:'smug',say:'Operation Rolling Pin, morning report: seven cups drawn, and my chalk is now the size of a pea. My hand aches. And line 6 needs another cup.'},
    {who:'dot',face:'think',say:'Then let us give the cup a name. A small label on the cup, instead of a whole drawing every time.'},
    {who:'pip',face:'cheer',say:'Call it x! Treasure maps use x for the secret spot!'},
    {who:'juno',face:'smug',say:'x looks like a times sign, so we pick b.'},
    {who:'pip',face:'happy',say:'b for bun! ...forty-two buns.'},
    {who:'nibs',face:'smug',say:'f for fish. Squawk.'},
    {who:'dot',face:'happy',say:'Any letter works. Today it is b.'},
    {who:'juno',face:'think',say:'But if the cup is called b, is b still a number? And how would we ever find it?'}
  ],
  predict:{q:'The cup puzzle “cup + 3 = 10” is now written b + 3 = 10. What number is b?',c:'let-label',truth:'b7',opts:[
    {k:'b7',label:'7',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="52" font-weight="700" text-anchor="middle" fill="#17395c">7</text></svg>'},
    {k:'b2',label:'2: b is the 2nd letter',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="52" font-weight="700" text-anchor="middle" fill="#17395c">2</text></svg>',m:'let-letterpos'},
    {k:'b13',label:'13',icon:'<svg viewBox="0 0 100 100"><text x="50" y="66" font-size="40" font-weight="700" text-anchor="middle" fill="#17395c">13</text></svg>',m:'let-ignoreletter'}]},
  toyTip:'Press Stick on a label, pick a number with Try b, then press Check; Next puzzle brings new cups.',
  toy:function(api){
    var S=api.state;
    var P=[
      {two:false,op:'+',n:3,tot:10,ans:7},
      {two:false,op:'+',n:6,tot:15,ans:9},
      {two:false,op:'−',n:2,tot:4,ans:6},
      {two:true,op:'+',n:0,tot:12,ans:6}
    ];
    var COLS=['#c9b79c','#a99a85','#d6c6aa','#b8a58c'];
    S.t=0;S.p=0;S.lab=false;S.letter='b';S.tryB=0;S.pop=9;S.chk=null;S.res=null;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function words(p){
      var q=P[p];
      return q.two?'cup + cup = '+q.tot:'cup '+q.op+' '+q.n+' = '+q.tot;
    }
    function short(p,sym){
      var q=P[p];
      return q.two?sym+' + '+sym+' = '+q.tot:sym+' '+q.op+' '+q.n+' = '+q.tot;
    }
    function tryLine(p,t){
      var q=P[p],v=q.two?t+t:(q.op==='+'?t+q.n:t-q.n);
      var left=q.two?t+' + '+t:t+' '+q.op+' '+q.n;
      if(v<0)return {ok:false,txt:'Cannot tip '+q.n+' out of '+t};
      return {ok:v===q.tot,txt:v===q.tot?left+' = '+q.tot+' ✓':left+' = '+v+', not '+q.tot};
    }
    api.button('Stick on a label',function(){
      S.lab=true;S.pop=0;S.chk=null;S.res=null;snd('pop');
    });
    api.button('Next puzzle',function(){
      S.p=(S.p+1)%4;S.chk=null;S.res=null;snd('tap');
    });
    var tg=api.toggle('Change the letter',function(on){
      S.letter=on?'n':'b';S.lab=true;S.pop=0;S.chk=null;S.res=null;snd('pop');
    });
    api.stepper('Try b =',0,12,0,function(v){
      S.tryB=v;S.chk=null;S.res=null;snd('tap');
    });
    api.button('Check ▶',function(){
      if(S.chk&&!S.chk.done){snd('thud');return;}
      if(!S.lab){S.lab=true;S.pop=0;}
      S.chk={t:0,done:false};S.res=null;snd('whoosh');
    },'go big');
    api.button('Start again',function(){
      try{if(S.letter==='n'&&tg&&typeof tg.onclick==='function')tg.onclick();}catch(e){}
      S.p=0;S.lab=false;S.letter='b';S.pop=9;S.chk=null;S.res=null;snd('tap');
    });

    api.onTick(function(dt){
      S.t+=dt;
      if(S.pop<1)S.pop+=dt*3;
      if(S.chk&&!S.chk.done){
        S.chk.t+=dt;
        if(S.chk.t>=1.6){
          var r=tryLine(S.p,S.tryB);
          S.chk.done=true;S.res=r;
          snd(r.ok?'ding':'boing');
          api.ran({puzzle:S.p+1,tryB:S.tryB,ok:r.ok});
          if(r.ok)api.say('Yes! '+S.tryB+' fits. The letter is a label, and '+S.tryB+' is the number under it.','juno');
          else api.say('Not that number. Try another one for '+S.letter+'.','juno');
        }
      }
    });

    function cup(cx,yc){
      var base=yc+32,top=yc-18,s=S.pop<1?0.6+0.4*Math.min(1,S.pop)+Math.sin(Math.min(1,S.pop)*Math.PI)*0.25:1;
      ctx.fillStyle='#4a86c8';
      ctx.beginPath();ctx.moveTo(cx-20,top);ctx.lineTo(cx+20,top);ctx.lineTo(cx+28,base);ctx.lineTo(cx-28,base);ctx.closePath();ctx.fill();
      ctx.fillStyle='#386ba3';ctx.fillRect(cx-30,base-4,60,8);
      var show=S.lab;
      var label=S.letter;
      if(S.chk&&S.chk.t>0.4)label=String(S.tryB);
      if(show){
        ctx.save();ctx.translate(cx,yc+10);ctx.scale(s,s);
        ctx.fillStyle='#ffffff';rr2(-17,-17,34,34,6);ctx.fill();
        ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
        txt(label,0,8,label.length>1?20:26,'#17395c','center','800');
        ctx.restore();
      }else txt('?',cx,yc+20,32,'#ffffff','center','800');
    }
    function pebs(x0,yc,n){
      var cols=n>4?Math.ceil(n/2):n,i,c,r,rows=n>4?2:1;
      for(i=0;i<n;i++){
        c=i%cols;r=Math.floor(i/cols);
        dot(x0+c*22+11,yc+(rows===2?(r?12:-12):0),9,COLS[i%4]);
      }
    }
    function pebW(n){return (n>4?Math.ceil(n/2):n)*22;}

    api.onDraw(function(){
      var q=P[S.p],items=[],i,w=0,x,it;
      ctx.fillStyle='#efe6d2';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#7a5535';rr2(6,6,508,196,12);ctx.fill();
      ctx.fillStyle='#2f4a3d';rr2(12,12,496,184,8);ctx.fill();
      items.push({k:'cup',w:64});
      items.push({k:'op',s:q.two?'+':q.op,w:44});
      if(q.two)items.push({k:'cup',w:64});
      else items.push({k:'peb',n:q.n,w:pebW(q.n)});
      items.push({k:'op',s:'=',w:44});
      items.push({k:'peb',n:q.tot,w:pebW(q.tot)});
      for(i=0;i<items.length;i++)w+=items[i].w;
      x=(520-w)/2;
      for(i=0;i<items.length;i++){
        it=items[i];
        if(it.k==='cup')cup(x+it.w/2,104);
        else if(it.k==='op')txt(it.s,x+it.w/2,118,38,'#ffffff','center','800');
        else pebs(x,104,it.n);
        x+=it.w;
      }
      txt('Puzzle '+(S.p+1)+' of 4',22,38,17,'#cfe3d6','left','700');
      txt('In pictures:  '+words(S.p),260,232,20,'#6b5a45','center','700');
      if(S.lab){
        txt(short(S.p,S.letter),260,282,36,'#17395c','center','800');
      }else{
        txt('Stick on a label to write it short',260,278,20,'#a89878','center','700');
      }
      if(S.chk){
        if(!S.chk.done)txt('Trying '+S.tryB+' in every '+S.letter+' ...',260,324,22,'#8a6340','center','700');
        else txt(S.res.txt,260,324,24,S.res.ok?'#2d8a4e':'#c8553d','center','800');
      }else{
        txt('Try '+S.letter+' = '+S.tryB,260,324,20,'#a89878','center','700');
      }
    });
    api.cleanup=function(){S.chk=null;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='b7')return 'You said 7. Yes! The label b sits on the cup, and under the cup hide 7 pebbles: 7 + 3 = 10.';
      if(E.pred==='b2')return 'You said 2, because b is the 2nd letter. Interesting! Let us check. The letter is only a label on the cup. The cup hides 7, and 7 + 3 = 10.';
      return 'You said 13. Interesting! Let us check. b + 3 already makes 10, so b must be smaller than 10. Take the 3 away: 10 − 3 = 7.';
    }},
    {who:'juno',face:'smug',say:'A letter that stands for a number we do not know yet is where {{algebra}} begins. We find b exactly as with the cup: undo the + 3. 10 − 3 = 7, so b = 7.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! So b + 4 means the number b, and 4 more! And we do not write it b4, because that looks like one number with two digits.'},
    {who:'dot',face:'happy',say:'Right. A short piece like b + 4 is an {{expression}}: the number b, and 4 more. Press Next puzzle. Line 6 is b + 6 = 15.'},
    {who:'juno',face:'think',say:'Any letter works. n + 3 = 10 gives 7 too. In one puzzle, the same letter is the same number. In a new puzzle, it can be a different number.'},
    {who:'nibs',face:'smug',say:'So b is a bun, and I eat it. Squawk.'},
    {who:'dot',face:'happy',say:'b is a number, Nibs. You cannot eat a 7. Nice try.'}
  ],
  why:[
    {q:'But WHY not just use x for the cup?',a:'x looks a lot like the times sign ×, and 3 × 4 and 3 x 4 are easy to mix up. Lots of people do use x, but here we pick b to keep it clear.'},
    {q:'But WHY is b not 2, since b is the 2nd letter?',a:'The letter is only a label stuck on the cup. What counts is the number under the cup. We could call it n or k, and the cup would still hold 7 pebbles.'},
    {q:'But WHY is b 7 in one puzzle and 9 in another?',a:'Each puzzle has its own cup. In b + 3 = 10 the cup holds 7. In b + 6 = 15 it holds 9, because 15 − 6 = 9. In one puzzle a letter is one number; a new puzzle can give a new number.'},
    {q:'But WHY write b + 4 and not b4?',a:'b4 looks like one number with two digits, like 74. The plus sign in b + 4 says: the number b, and 4 more.'}
  ],
  worked:{q:'A box of crayons and 5 more crayons make 12 crayons. Write it the short way and find the number in the box.',
    steps:['Put a label on the box: k.','k + 5 = 12.','Undo the + 5: 12 − 5 = 7.','k = 7. Check: 7 + 5 = 12.'],
    a:'k = 7'},
  fade:[
    {q:'n + 8 = 11',
      steps:['Undo the + 8.','11 − 8 = 3.','n = 3. Check: 3 + 8 = 11.'],blank:1,
      ask:{type:'num',q:'What is n?',a:3,min:0,max:20,step:1,wrong:{'19':'let-ignoreletter','14':'let-letterpos'},hint:'Take 8 away from 11.',why:'Undo the + 8: 11 − 8 = 3. The 19 adds the numbers, and 14 is the place of n in the alphabet.'}},
    {q:'Write “a jar of shells and 4 more” the short way, using j.',
      steps:['The jar’s number is j.','4 more: + 4.','j + 4.'],
      ask:{q:'Which is the short way?',opts:['j + 4, jar plus 4',{t:'j4, joined up',m:'let-joinup'},{t:'4, the jar does not count',m:'let-ignoreletter'}],a:0,hint:'The jar is j. Then 4 more.',why:'The jar is j, and 4 more makes j + 4. Joined up, j4 looks like one number.'}}
  ],
  turn:[
    {type:'teach',c:'let-label',q:'Nibs says: "b is the 2nd letter, so b is 2! Squawk." In b + 3 = 10, what do you tell him?',
      opts:['No: b is 7, a label for the cup',{t:'Yes: b is always the 2nd letter, so 2',m:'let-letterpos'},{t:'No: b is short for bun, not a number',m:'let-object'}],a:0,
      why:'b is a label for a number. Undo the + 3: 10 − 3 = 7. The place of b in the alphabet does not matter, and b is not a bun.'},
    {type:'num',c:'let-label',uses:['algebra'],q:'b + 5 = 13. What is b?',a:8,min:0,max:20,step:1,wrong:{'18':'let-ignoreletter','2':'let-letterpos'},hint:'Undo the + 5.',
      why:'13 − 5 = 8, and 8 + 5 = 13. The 18 adds the numbers, and 2 is the place of b in the alphabet.'},
    {c:'let-expr',uses:['expression'],q:'“A cup of pebbles and 4 more”, written the short way:',
      opts:['b + 4, with a plus',{t:'b4, joined up',m:'let-joinup'},{t:'4, drop the cup',m:'let-ignoreletter'}],a:0,
      why:'The cup is b, and 4 more is + 4: b + 4. Joined up, b4 looks like one number, and the cup does count.'},
    {type:'fill',c:'let-label',q:'Juno writes n + 3 = 10 instead of b + 3 = 10. Then n is ___.',bank:['7',{t:'14',m:'let-letterpos'},{t:'a new number',m:'let-differentletter'}],a:'7',
      why:'The letter is only a name. It is the same puzzle, so 10 − 3 = 7 again. The 14 is the place of n in the alphabet.'},
    {c:'let-expr',q:'In b + b = 12, both b are the same cup. What is b?',
      opts:['6, both cups match',{t:'5 and 7, they make 12',m:'let-two-b'},{t:'7, like last time',m:'let-alwaysb'}],a:0,
      why:'Two equal numbers make 12: 6 + 6 = 12. In one puzzle the same letter is the same number, and a new puzzle can have a new number.'},
    {c:'let-label',transfer:true,q:'A treasure note says: walk s steps, then 6 more, 20 steps in all. Which is right?',
      opts:['s + 6 = 20, so s = 14: take 6',{t:'s + 6 = 20, so s = 26: add 6',m:'let-ignoreletter'},{t:'s6 = 20, joined up',m:'let-joinup'}],a:0,
      why:'The note says s and 6 more make 20: s + 6 = 20. Undo the + 6: 20 − 6 = 14. Check: 14 + 6 = 20.'},
    {type:'num',c:'let-expr',hard:true,q:'2b means 2 × b, two cups. If b = 7, what is 2b?',a:14,min:0,max:30,step:1,wrong:{'27':'let-joinup'},hint:'Two cups of 7.',
      why:'2b = 2 × 7 = 14. The times sign is left out, but it is still there.'}
  ],
  more:[
    {type:'num',c:'let-label',q:'k + 9 = 16. What number is k?',a:7,min:0,max:30,step:1,wrong:{'25':'let-ignoreletter'},hint:'Undo the + 9.',
      why:'Take 9 from 16: k = 7. Check: 7 + 9 = 16.'},
    {c:'let-label',q:'One puzzle says m + 4 = 12. A new puzzle says m + 4 = 20. What is m?',
      opts:[{t:'m is 8 in both puzzles, it stays',m:'let-alwaysb'},'m is 8 first, then 16 in the new one',{t:'m is 13, as m is the 13th letter',m:'let-letterpos'}],a:1,
      why:'12 − 4 = 8, and 20 − 4 = 16. A letter keeps its number only inside one puzzle.'},
    {type:'num',c:'let-expr',q:'In one puzzle, k is 8. What is k + k?',a:16,min:0,max:30,step:1,hint:'Both k are the same number.',
      why:'The same letter is the same number, so k + k = 8 + 8 = 16.'},
    {c:'let-expr',q:'What does y + 9 mean?',
      opts:['The number y, and 9 more',{t:'The two digits y and 9, joined up',m:'let-joinup'},'The number y, taken 9 times'],a:0,
      why:'The plus sign says add: take the number y and put 9 more with it.'}
  ],
  recall:[
    {type:'num',c:'bal-solve',q:'A bag and 4 cubes balance 11 cubes. How many cubes are in the bag?',a:7,unit:'cubes',min:0,max:20,step:1,wrong:{'15':'bal-addall','11':'bal-bagall'},hint:'Take 4 off both sides.',
      why:'Take 4 off both sides: the bag is alone, and the other side has 11 − 4 = 7 cubes.'},
    {c:'bal-same',q:'A level tray. You take 2 off the left side only. What happens?',
      opts:['The left goes up',{t:'It stays level',m:'bal-oneside'},{t:'The left goes down'}],a:0,
      why:'The left side now weighs less, so it goes up. To stay level, take the same from both sides.'},
    {type:'num',c:'fnm-inverse',q:'A machine card says "+ 5". 12 came OUT. What went IN?',a:7,min:0,max:20,step:1,wrong:{'17':'fnm-samestep'},hint:'Backwards, take 5.',
      why:'Run it backwards with the undo step: 12 − 5 = 7.'}
  ],
  gadget:{id:'label-maker',name:'Label Maker',line:'Any letter will do. Pip voted b, for bun. Nibs voted f, for fish.'},
  next:{beats:[
    {who:'narrator',say:'b + 6 = 15, so b is 9. Line 6: 9 spoons of icing sugar. Six lines cracked.'},
    {who:'narrator',scene:'pier',say:'On the snowy pier, Pip spots a scrap of paper frozen into the snow, right beside the three-toed footprints.'},
    {who:'pip',face:'cheer',holds:{pip:'secret-strip'},say:'The torn corner! It says THE SECRET. And just above the tear, line 7: buns = 6 × trays.'},
    {who:'juno',face:'think',say:'And the poster on the lamp post says each baker brings a bun for every taster. 24 tasters.'}
  ],teaser:'Buns for 24 tasters'}
});
})();
