/* Maths Lab, World 2 "Market Day", chapter 5 (room 2.5): Out of a Hundred. Canvas toy: a 10 by 10 tray of shells.
   Numbers the story quotes (all produced by the toy): 50 out of 100 = 50% = 1/2; 25 out of 100 = 25% = 1/4; 10 out of 100 = 10% = 1/10;
   1 shell = 1%; tray of 40: 50% = 20, 25% = 10, 10% = 4; Plum's 100 bags: 50% light + 40% heavy + 10% exact = 100%. */
(function(){
PL.word({id:'per-cent',w:'per cent',say:'per SENT',room:'2.5',
  mean:'Per cent means “out of 100”. We write it with the sign %.',
  ex:'50 per cent is 50 out of 100, which is one half.',
  root:'It comes from the Latin “per centum”, which means “by the hundred”. A century is 100 years.',
  formal:'Per cent means parts per hundred. The symbol % stands for “out of 100”.'});
PL.word({id:'percentage',w:'percentage',say:'per-SEN-tij',room:'2.5',
  mean:'A number written out of 100, with the % sign. It tells you how big a part is, whatever the size of the whole.',
  ex:'If 25 out of 100 shells are pink, the percentage of pink shells is 25%.',
  root:'Percentage is “per cent” plus “age”, like “mileage” for miles. It is a count of hundredths.',
  formal:'A percentage is a fraction with denominator 100, written with the % symbol.'});

NEXT.concept({id:'pct-hundred',name:'Per cent means out of 100',world:'market',room:'2.5',
  sum:'Per cent means out of 100. So 50% is 50 out of 100, one half. 25% is a quarter, 10% is a tenth, and 1% is one square of a hundred-square.',
  dinner:'What does 50% mean? And what is 25% as a fraction?',
  home:'Draw a 10 by 10 grid on paper. Colour 25 squares and say what per cent and what fraction you coloured.'});
NEXT.concept({id:'pct-of',name:'Finding 50%, 25% and 10% of an amount',world:'market',room:'2.5',
  sum:'50% is half, 25% is a quarter and 10% is a tenth. To find 10% of 40, share 40 into 10 equal groups: 4 in each.',
  dinner:'What is 10% of 60? How did you find it?',
  home:'Line up 40 raisins. Make 4 equal groups for 25%, then 10 equal groups for 10%. Count one group each time.'});

NEXT.misc({id:'pct-number',c:'pct-of',
  kid:'The number in front of % is not the answer. 50% of 30 is half of 30, which is 15, not 50.',
  parent:'Your child answers “50% of 30” with 50, using the percentage as if it were a count of things.',
  talk:'Ask: what fraction is 50%? So what is half of 30?'});
NEXT.misc({id:'pct-alwaysten',c:'pct-of',
  kid:'10% is a tenth of the amount, so it changes with the amount. 10% of 40 is 4 and 10% of 50 is 5.',
  parent:'Your child says 10% of anything is 10.',
  talk:'Ask: what is 10% of 100? What is 10% of 20? Why are they different?'});
NEXT.misc({id:'pct-25half',c:'pct-hundred',
  kid:'25 out of 100 is a quarter, not a half. Four groups of 25 make 100, but only two groups of 50 do.',
  parent:'Your child thinks 25% is one half.',
  talk:'Ask: how many 25s fit into 100? And how many 50s?'});
NEXT.misc({id:'pct-nothundred',c:'pct-hundred',
  kid:'Per cent is always out of 100. 30 out of 50 is 60 out of 100, so it is 60%, not 30%.',
  parent:'Your child reads 30 out of 50 as 30% without changing the whole to 100.',
  talk:'Ask: if the tray had 100 spaces instead of 50, how many shells would be pink?'});
NEXT.misc({id:'pct-rest',c:'pct-hundred',
  kid:'All the parts together make 100%. To find the rest, take away every group, not just one.',
  parent:'Your child forgets one of the groups when finding “the rest”, such as taking away only the red apples.',
  talk:'Ask: if 25% are red and 10% are green, what do the red and green make together? What is left?'});
NEXT.misc({id:'pct-onesquare',c:'pct-hundred',
  kid:'One square out of 100 is 1%. It takes 10 squares, a whole row, to make 10%.',
  parent:'Your child says one square of a hundred-square is 10%.',
  talk:'Ask: how many squares are in the whole grid? So how much is one square?'});

NEXT.episode({
  id:'mkt-hundred',title:'Out of a Hundred',world:'market',room:'2.5',age:'10+',scene:'cafe',
  concepts:['pct-hundred','pct-of'],words:['per-cent','percentage'],

  hook:[
    {who:'narrator',say:'Pip counted every bag aloud, so the weighing took all morning. Dot chalks the results on the café board: <b>50 light, 40 heavy, 10 exactly 500 g.</b>'},
    {who:'pip',face:'worry',say:'50 light out of 100! Is that a lot?'},
    {who:'nibs',face:'smug',say:'50 is a big number. Squawk.'},
    {who:'juno',face:'think',say:'Look beside the board: the café’s jar of 100 shells, and a tray with 10 rows of 10 spaces. Exactly 100 spaces. Interesting.'},
    {who:'dot',face:'happy',say:'My teapot is 50... out of 100 full. I wish there was a shorter way to say that.'},
    {who:'juno',face:'smug',say:'A short way to say “out of 100”, and a way to see how big a part is. How do we do both?'}
  ],

  predict:{q:'The tray has 100 spaces. How many shells make a quarter of the tray?',c:'pct-hundred',truth:'twentyfive',opts:[
    {k:'twentyfive',label:'25 shells',icon:'<svg viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" fill="#fff6dc" stroke="#7a5a12" stroke-width="5"/><rect x="10" y="10" width="40" height="40" fill="#e86a8a"/></svg>'},
    {k:'four',label:'4 shells',icon:'<svg viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" fill="#fff6dc" stroke="#7a5a12" stroke-width="5"/><rect x="10" y="10" width="12" height="12" fill="#e86a8a"/></svg>'},
    {k:'fifty',label:'50 shells',m:'pct-25half',icon:'<svg viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" fill="#fff6dc" stroke="#7a5a12" stroke-width="5"/><rect x="10" y="10" width="80" height="40" fill="#e86a8a"/></svg>'}]},

  toyTip:'Tap 25 out of 100, then press Count them. Then try Plum’s 100 bags and A tray of 40.',

  toy:function(api){
    var S=api.state;
    S.sh=[];S.forty=false;S.bags=false;S.pct=0;S.cnt=false;S.t=0;S.has=false;S.res=null;
    var CS=22,OX=24,OY=58;
    function total(){return S.forty?40:100;}
    function rows(){return S.forty?4:10;}
    function clear(){S.sh=[];for(var i=0;i<100;i++)S.sh.push(false);S.has=false;S.cnt=false;S.t=0;S.res=null;S.pct=0;}
    function num(){var n=0;for(var i=0;i<total();i++)if(S.sh[i])n++;return n;}
    function pick(p){
      clear();S.pct=p;
      var i,r,c;
      if(!S.forty){
        if(p===50){for(i=0;i<50;i++)S.sh[i]=true;}
        else if(p===25){for(r=0;r<5;r++)for(c=0;c<5;c++)S.sh[r*10+c]=true;}
        else{for(i=0;i<10;i++)S.sh[i]=true;}
      }else{
        if(p===50){for(i=0;i<20;i++)S.sh[i]=true;}
        else if(p===25){for(i=0;i<10;i++)S.sh[i]=true;}
        else{for(r=0;r<4;r++)S.sh[r*10]=true;}
      }
      if(window.SFX&&SFX.pop)SFX.pop();
      api.say(S.bags?'Switch off Plum’s bags to see the shell tray.':(S.forty?'The same share as <b>'+p+' out of 100</b>, on a tray of 40. Press <b>Count them</b>.':'<b>'+p+' out of 100</b> shells are shaded. Press <b>Count them</b>.'),'dot');
    }
    api.button('50 out of 100',function(){pick(50);});
    api.button('25 out of 100',function(){pick(25);});
    api.button('10 out of 100',function(){pick(10);});
    api.button('Count them ▶',function(){
      if(!S.bags&&num()===0)pick(50);
      S.cnt=true;S.has=false;S.t=0;S.res=null;
      if(window.SFX&&SFX.whoosh)SFX.whoosh();
    },'go big');
    api.toggle('Plum’s 100 bags',function(on){
      S.bags=on;
      if(on)api.say('Plum’s bags: <b>50% light, 40% heavy, 10% exact</b>. Together that makes 100%.','juno');
    });
    api.toggle('A tray of 40',function(on){
      S.forty=on;var p=S.pct;
      if(p)pick(p);else clear();
      api.say(on?'A tray of 40 shells. The same share now means fewer shells.':'Back to the tray of 100.','dot');
    });
    api.button('Start again',function(){S.forty=false;S.bags=false;clear();});
    clear();

    api.onPointer({down:function(x,y){
      if(S.cnt||S.bags)return;
      var c=Math.floor((x-OX)/CS),r=Math.floor((y-OY)/CS);
      if(c<0||c>9||r<0||r>=rows())return;
      var i=r*10+c;S.sh[i]=!S.sh[i];S.pct=0;S.has=false;S.res=null;
      if(window.SFX&&SFX.tap)SFX.tap();
    }});

    function name(n,t){
      if(t===100){var m={50:'1/2',25:'1/4',10:'1/10',1:'1/100'};return m[n]?(' = '+n+'% = '+m[n]):(' = '+n+'%');}
      return '';
    }
    api.onTick(function(dt){
      if(!S.cnt)return;
      S.t+=dt;
      if(S.t>=2.2){
        S.cnt=false;S.has=true;
        if(window.SFX&&SFX.ding)SFX.ding();
        if(S.bags){S.has=false;api.ran({mode:'bags',shaded:100,total:100,pct:100});api.say('Every bag counted: 50 light + 40 heavy + 10 exact = <b>100 bags</b>. That is 100%.','juno');return;}
        var n=num(),t=total();
        S.res={mode:S.forty?'forty':'hundred',shaded:n,total:t,pct:Math.round(n*100/t)};
        api.ran(S.res);
        if(S.forty)api.say('<b>'+n+' out of 40</b> shells are shaded.'+((n*100)%40===0?' That is '+S.res.pct+'% of the tray.':''),'dot');
        else api.say('<b>'+n+' out of 100</b> shells'+(name(n,100)||'')+'.','dot');
      }
    });

    function shell(x,y,on,faint){
      circ(x,y,CS*.38,on?'#e86a8a':'#f3e8cf',on?'#a8304f':'#c9b88a',2);
      if(faint)line2(x-5,y,x+5,y,'rgba(255,255,255,.7)',2);
    }
    api.onDraw(function(){
      var i,r,c,t=S.bags?100:total(),R=S.bags?10:rows();
      ctx.fillStyle='#f6ecd2';ctx.fillRect(0,0,520,340);
      txt(S.bags?'Plum’s 100 bags':(S.forty?'A tray of 40 shells':'A tray of 100 shells'),OX,34,22,'#17395c','left','800');
      panel(OX-6,OY-8,CS*10+12,CS*R+12,'#fffdf3','#c9a96a');
      var shown=R;
      if(S.cnt)shown=Math.min(R,Math.floor(S.t/2.2*R)+1);
      for(i=0;i<t;i++){
        r=Math.floor(i/10);c=i%10;
        var x=OX+c*CS+CS/2,y=OY+r*CS+CS/2;
        if(S.bags){
          var col=i<50?'#e2574c':(i<90?'#4cc46a':'#ffffff');
          rr2(x-8,y-8,16,16,4);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=1.5;ctx.stroke();
        }else{
          var on=S.sh[i]&&(!S.cnt||r<shown);
          shell(x,y,on,false);
        }
      }
      if(S.cnt&&!S.bags){var ly=OY+Math.min(shown,R)*CS;line2(OX-4,ly,OX+CS*10+4,ly,'#3f87c9',3);}
      var rx=270;
      panel(rx,OY-8,238,236,'#fffdf3','#e0cfa0');
      if(S.bags){
        txt('Re-weighed bags',rx+119,OY+22,19,'#17395c','center','800');
        rr2(rx+16,OY+44,20,20,5);ctx.fillStyle='#e2574c';ctx.fill();
        txt('50% light',rx+46,OY+62,20,'#17395c','left','800');
        rr2(rx+16,OY+78,20,20,5);ctx.fillStyle='#4cc46a';ctx.fill();
        txt('40% heavy',rx+46,OY+96,20,'#17395c','left','800');
        rr2(rx+16,OY+112,20,20,5);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=1.5;ctx.stroke();
        txt('10% exact',rx+46,OY+130,20,'#17395c','left','800');
        txt('50% + 40% + 10%',rx+119,OY+170,19,'#46647f','center','800');
        txt('= 100%',rx+119,OY+202,26,'#17395c','center','800');
      }else{
        var n=num();
        txt('Shaded: '+(S.cnt?'counting...':n),rx+119,OY+30,22,'#17395c','center','800');
        txt('out of '+t,rx+119,OY+58,20,'#46647f','center','700');
        if(S.has&&S.res){
          var p=S.res.pct,ok=(S.res.shaded*100%t===0);
          txt(S.res.shaded+' out of '+t,rx+119,OY+104,26,'#17395c','center','800');
          if(!S.forty)txt(name(S.res.shaded,100).replace(/^ = /,'= '),rx+119,OY+138,22,'#2a6a3a','center','800');
          else if(ok)txt('= '+p+'% of 40',rx+119,OY+138,22,'#2a6a3a','center','800');
          if(!S.forty&&S.res.shaded===1)txt('One shell is 1%',rx+119,OY+170,19,'#46647f','center','700');
        }else if(!S.cnt){
          txt('Pick a share, then',rx+119,OY+120,19,'#8a7a5a','center','700');
          txt('press Count them',rx+119,OY+146,19,'#8a7a5a','center','700');
          txt('Or tap shells',rx+119,OY+182,19,'#8a7a5a','center','700');
        }
      }
    });
  },

  reveal:[
    {who:'dot',face:'think',say:function(E){return E.pred==='twentyfive'?'You said 25 shells for a quarter of the tray. Count the shaded shells and see.':(E.pred==='fifty'?'You said 50 shells. Look at the tray: 50 shells shade the top half, not a quarter.':'You said 4 shells. Look at the tray: 4 shells are a tiny speck, not a quarter.');}},
    {who:'pip',face:'cheer',say:'A quarter of the tray is a 5 by 5 block. Four of those blocks fill the tray. So a quarter is 25 shells out of 100.'},
    {who:'dot',face:'happy',say:'Out of 100 is so handy that it has a name: {{per-cent}}. It means “out of 100”, and we write it with the sign %. 50 out of 100 is 50%, and that is one half.'},
    {who:'dot',face:'happy',say:'A {{percentage}} is a number out of 100. 25% is a quarter, 10% is a tenth, and one single shell is 1%.'},
    {who:'juno',face:'think',say:function(E){var L=E.last||{};
      if(!L.total)return 'Press Count them to see a share. 25 out of 100 is 25%.';
      if(L.mode==='bags')return 'On your last count, you counted all 100 bags: 100%. A smaller tray of 40 would need fewer shells for the same per cent.';
      return L.mode==='forty'?'On your last count, '+L.shaded+' out of 40 shells were shaded. A smaller tray needs fewer shells for the same per cent: 10% of 40 is only 4.':'On your last count, '+L.shaded+' out of 100 shells were shaded. That is '+L.pct+'%.';}},
    {who:'juno',face:'smug',say:'Now Plum’s bags: 50% light, 40% heavy, 10% exactly 500 g. 50 + 40 + 10 = 100, so that is every bag: 100%.'},
    {who:'dot',face:'think',say:'Half light, but nearly half heavy too. Interesting. Hold on to that.'}
  ],

  why:[
    {q:'But WHY do we say “out of 100”? Why not out of 50 or 8?',a:'Because out of 100 is easy to compare. 50% of any amount is always half of it, whether it is 100 shells or 40 or 30.'},
    {q:'But WHY is 25% a quarter?',a:'Four blocks of 25 fill the tray of 100. So each block is one of 4 equal parts, and one of 4 equal parts is a quarter.'},
    {q:'But WHY is 10% of 40 not 10?',a:'10% is a tenth, not the number 10. A tenth of 40 means 40 shared into 10 equal groups: 4 in each group.'}
  ],

  worked:{intro:'Watch me find a per cent of an amount. Then you help me with one. Then you do one on your own!',
    q:'What is 25% of 40 shells?',
    steps:['25% means 25 out of 100: a quarter.','Share 40 shells into 4 equal groups.','40 ÷ 4 = 10, so 25% of 40 is 10.'],
    a:'25% of 40 = 10 shells.'},
  fade:[
    {q:'What is 10% of 40 shells?',
      steps:['10% means 10 out of 100: a tenth.','Share 40 shells into 10 equal groups.','40 ÷ 10 = 4, so 10% of 40 is 4.'],blank:2,
      ask:{type:'num',c:'pct-of',q:'Finish the last step: what is 10% of 40 shells?',a:4,min:0,max:40,step:1,wrong:{'10':'pct-alwaysten'},
        hint:'A tenth: share 40 into 10 equal groups.',why:'40 ÷ 10 = 4. So 10% of 40 is 4, not 10.'}},
    {q:'What is 50% of 30 shells?',
      steps:['50% is a half.','Half of 30 is 15.'],
      ask:{type:'num',c:'pct-of',q:'What is 50% of 30 shells?',a:15,min:0,max:50,step:1,wrong:{'50':'pct-number'},
        hint:'50% is a half.',why:'50% is a half, and half of 30 is 15. The 50 in 50% is not the answer.'}}
  ],

  turn:[
    {type:'teach',c:'pct-hundred',uses:['per-cent'],
      q:'Nibs says: “25% is a quarter, not a half! Squawk.” Pip thinks 25% is half. Who is right?',
      opts:['Nibs: 25 out of 100 is a quarter',{t:'Pip: 25% of something is half of it',m:'pct-25half'},{t:'Neither: 25% is always 25 shells',m:'pct-number'}],a:0,
      why:'Nibs is right. Four groups of 25 make 100, so 25 out of 100 is a quarter. A half would be 50 out of 100. And 25% of a tray of 40 is 10 shells, not 25.'},
    {type:'num',c:'pct-hundred',q:'In a box of 100 apples, 25% are red and 10% are green. The rest are yellow. What per cent are yellow?',unit:'%',a:65,min:0,max:100,step:5,wrong:{'75':'pct-rest'},
      hint:'All the apples make 100%. Take away BOTH the red and the green.',
      why:'Red and green together are 25% + 10% = 35%. All apples are 100%, so yellow is 100% − 35% = 65%.'},
    {c:'pct-of',q:'What is 10% of 50 shells?',
      opts:['5, because 10% is a tenth',{t:'10, because it says 10%',m:'pct-alwaysten'},'40, 50 take away 10'],a:0,
      why:'10% is a tenth. 50 shells shared into 10 equal groups is 5 in each group.'},
    {c:'pct-hundred',q:'30 shells out of 50 are pink. What per cent is that?',
      opts:['60%, as 30 of 50 is 60 of 100',{t:'30%, the number of pink shells',m:'pct-nothundred'},'50%, the size of the tray'],a:0,
      why:'Per cent is out of 100. 50 × 2 = 100, so 30 × 2 = 60 out of 100. That is 60%.'},
    {type:'fill',c:'pct-hundred',uses:['per-cent'],q:'One shell on the hundred-square is ___ of the tray.',bank:['1%',{t:'10%',m:'pct-onesquare'},'100%'],a:'1%',
      why:'The tray has 100 spaces, so one shell is 1 out of 100: 1%. It takes a whole row of 10 shells to make 10%.'},
    {type:'num',c:'pct-of',hard:true,q:'Brain-buster: what is 75% of 40 shells?',unit:'shells',a:30,min:0,max:80,step:5,wrong:{'75':'pct-number','10':'shr-unit'},
      hint:'Find 25% first, then take three of them.',
      why:'25% of 40 is 10. 75% is three of those quarters: 10 + 10 + 10 = 30. The 10 is only one quarter, and 75 is not the answer.'},
    {type:'num',c:'pct-of',transfer:true,q:'A £20 game has 10% off. How many pounds off?',a:2,unit:'pounds',min:0,max:20,step:1,wrong:{'10':'pct-alwaysten'},
      hint:'10% is a tenth. What is a tenth of £20?',
      why:'10% is a tenth. £20 shared into 10 equal parts is £2 each, so the game is £2 cheaper. The 10 in 10% is not £10.'}
  ],

  more:[
    {type:'num',c:'pct-hundred',q:'On a hundred-square, Juno colours 3 whole rows of 10 and then 7 more squares. What per cent is coloured?',a:37,unit:'%',min:0,max:100,step:1,
      why:'3 rows of 10 are 30 squares. 30 and 7 make 37 squares out of 100, which is 37%.'},
    {c:'pct-hundred',q:'Out of 20 pencils, 7 are red. What per cent of the pencils are red?',
      opts:[{t:'7%, the number of red pencils',m:'pct-nothundred'},'35%, as 7 of 20 is 35 of 100',{t:'65%, the share that is not red'}],a:1,
      why:'Per cent is out of 100. 20 × 5 = 100, so 7 × 5 = 35 out of 100. That is 35%.'},
    {type:'num',c:'pct-of',q:'What is 25% of 60 shells?',a:15,unit:'shells',min:0,max:60,step:1,wrong:{'25':'pct-number'},
      why:'25% is a quarter. 60 shells shared into 4 equal groups is 15 in each group.'},
    {c:'pct-of',q:'Is 10% of 90 the same amount as 10% of 70?',
      opts:[{t:'Yes: 10% is always 10',m:'pct-alwaysten'},{t:'No: it is 80 against 60'},'No: it is 9 against 7'],a:2,
      why:'10% is a tenth of the amount. A tenth of 90 is 9, but a tenth of 70 is 7.'}
  ],
  recall:[
    {c:'eqv-same',q:'Which fraction is the same as 1/2?',
      opts:['4/8, double the top and bottom twice',{t:'2/3, add 1 to the top and bottom',m:'eqv-addsame'},{t:'1/4, only the bottom changes',m:'eqv-onlyone'}],a:0,
      why:'Fold 1/2 twice: the parts double to 4, then to 8, and the shaded parts double too, so 1/2 = 4/8. Adding 1 to both numbers changes the amount.'},
    {c:'dec-tenths',q:'Which coin is a tenth of £1?',
      opts:['10p, ten make £1',{t:'1p, the smallest coin',m:'dec-tenp1p'},'50p, it is a big coin'],a:0,
      why:'£1 is 100p, and a tenth of 100p is 10p. A 1p coin is a hundredth of a pound.'},
    {c:'cmp-half',q:'Is 3/8 of a pizza more than a half?',
      opts:['No, 3 is less than half of 8',{t:'Yes, because 8 is a big number',m:'cmp-bigbottom'},'Exactly a half, as 3 is near 4'],a:0,
      why:'Half of 8 is 4, and 3 is less than 4. So 3/8 is less than a half.'}
  ],

  gadget:{id:'hundred-square-grid',name:'Hundred-Square Grid',line:'One hundred little squares. Every one is 1%. Nibs sat on 3% of it.'},

  next:{beats:[
    {who:'nibs',face:'smug',say:'Half the bags are light! A cheat! Squawk.'},
    {who:'dot',face:'think',say:'Interesting! But 40% are heavy. A cheat would not give extra cherries away.'},
    {who:'narrator',scene:'market',say:'Back at the stall, Mr Plum puts a bag on his old weighing scales. The pointer wobbles, wobbles... and stops at 500 g.'},
    {who:'juno',face:'wow',say:'It wobbled! How does the pointer decide where to stop?'}
  ],teaser:'Where does the wobbly pointer stop?'}
});
})();
