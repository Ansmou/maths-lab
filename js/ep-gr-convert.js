/* Maths Lab, World 5, chapter 5 (room 5.5): Shells to Sea-Crowns. The Case of the Runaway Balloon.
   Toy numbers (scripted, never random): Swap Board line from (0, 0) to (10, 40), 1 sea-crown = 4 shells.
   Crowns -> shells: 0 -> 0, 1 -> 4, 2 -> 8, 3 -> 12, 4 -> 16, 5 -> 20, 10 -> 40.
   Shells -> crowns: 20 -> 5, 12 -> 3, 10 -> 2 and a half, 6 -> 1 and a half, 40 -> 10 (Shells stepper: 0, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40; the last stepper touched sets the direction).
   Pip: 20 shells - 12 shells = 8 left. Nibs's red line: 1 crown = 1 shell, so 3 crowns "= 3 shells". */
(function(){
PL.word({id:'conversion-graph',ur:'تبدیلی کا گراف',w:'conversion graph',say:'con-VER-zhun graf',room:'5.5',
  mean:'A graph that changes one kind of amount into another. For the Swap Board, go up from the sea-crowns to the line, then across to read the shells. It works backwards too.',
  ex:'On the conversion graph, 3 sea-crowns reach the line at 12 shells.',
  root:'"Convert" comes from a Latin word meaning "to turn around" or "to change": you turn one amount into another.',
  formal:'A conversion graph is a straight-line graph used to change between two units or currencies.'});
PL.word({id:'exchange-rate',ur:'شرح تبادلہ',w:'exchange rate',say:'ex-CHAYNJ rayt',room:'5.5',
  mean:'How many of one token you get for ONE of the other. On the Swap Board, 1 sea-crown = 4 shells, so the exchange rate is 4 shells for each sea-crown.',
  ex:'The exchange rate is 4 shells for 1 sea-crown, so 2 sea-crowns are 8 shells.',
  root:'"Exchange" comes from an old French word for swapping one thing for another. "Rate" comes from a Latin word for "worked out".',
  formal:'An exchange rate tells you how much of one currency you get for one unit of another currency.'});

NEXT.concept({id:'cnv-line',name:'Reading a conversion graph',world:'balloon',room:'5.5',
  sum:'A conversion graph is a straight line from (0, 0). Go up from one amount to the line, then across to read the other. Here 1 sea-crown = 4 shells.',
  dinner:'If 1 sea-crown is 4 shells, how many shells is 3 sea-crowns? Why is the number not the same on both sides?',
  home:'Make a swap chart for a made-up rule, such as 1 token = 5 buttons. Draw the straight line from 0 and read three amounts from it.'});
NEXT.concept({id:'cnv-both',name:'Both ways, and in between',world:'balloon',room:'5.5',
  sum:'A conversion graph works both ways: start on the shells line, go across to the line, then down. It also works between the lines, and double one amount means double the other.',
  dinner:'Using 1 sea-crown = 4 shells, how many sea-crowns is 12 shells? What about 10 shells? Is 12 shells worth more than 3 sea-crowns?',
  home:'Use your swap chart backwards: pick a number of buttons and find the tokens. Then try an amount between two lines.'});

NEXT.misc({id:'cnv-same',c:'cnv-line',
  kid:'The two numbers are not the same. Each sea-crown swaps for 4 shells, so 3 sea-crowns are 12 shells, not 3.',
  parent:'Children carry the number across unchanged, as if both tokens were worth the same.',
  talk:'Ask: if 1 sea-crown were only 1 shell, would the kiosk need a chart? What does the chart say about 1 sea-crown?'});
NEXT.misc({id:'cnv-addfour',c:'cnv-line',
  kid:'The 4 is for EACH sea-crown. Add four shells for every sea-crown: 3 sea-crowns are 4 + 4 + 4 = 12, not 3 + 4.',
  parent:'Children add the exchange rate once instead of using it for every unit, or take 4 away once when going backwards.',
  talk:'Ask: how many shells for 1 sea-crown? And for 2? Does 2 + 4 match that?'});
NEXT.misc({id:'cnv-wrongaxis',c:'cnv-both',
  kid:'Start on the line of the token you HAVE. For sea-crowns, start on the sea-crowns line. For shells, start on the shells line.',
  parent:'Children start at the wrong scale and so read the answer in the wrong unit.',
  talk:'Ask: you hold 12 shells. Which line do you find 12 on? Where do you go next?'});
NEXT.misc({id:'cnv-notzero',c:'cnv-line',
  kid:'The line starts at (0, 0). No sea-crowns swap for no shells.',
  parent:'Children think a conversion line starts above zero because the rate looks like a starting price.',
  talk:'Ask: if you bring nothing to a swap kiosk, what do you get?'});
NEXT.misc({id:'cnv-bigger',c:'cnv-both',
  kid:'A bigger number is not always worth more. A sea-crown is worth 4 shells, so 12 shells and 3 sea-crowns are worth the same.',
  parent:'Children compare the numbers and ignore what the units are worth.',
  talk:'Ask: is 100 pennies more than 1 pound just because 100 is bigger than 1? What is the real comparison?'});
NEXT.misc({id:'cnv-scale',c:'cnv-line',
  kid:'Check what each line stands for. When the shells lines go up in 4s, the 5th line is 20, not 5.',
  parent:'Children count every line as 1 when the scale goes up in steps of 4.',
  talk:'Ask: if the lines go up in 4s, what do the first three lines say? Where does 20 sit?'});

NEXT.episode({
  id:'gr-convert',title:'Shells to Sea-Crowns',world:'balloon',room:'5.5',age:'8+',scene:'quay',
  concepts:['cnv-line','cnv-both'],words:['conversion-graph','exchange-rate'],
  hook:[
    {who:'narrator',fx:'wind',say:'On the quay, the little ferry kiosk has a sign in its window: <b>Back in 10 minutes</b>. On the wall hangs the Swap Board, a chart with one straight line on squares.'},
    {who:'dot',face:'think',say:'The Tower Telescope costs 3 sea-crowns. Those are the brass tokens from Gull Island. The kiosk swaps them for shell tokens.'},
    {who:'pip',face:'cheer',holds:{pip:'shell-token'},say:'I have 20 shells. 20 is MUCH more than 3. Easy! Fifteen clouds, sixteen clouds.'},
    {who:'juno',face:'think',say:'Is it? A shell and a sea-crown are two different tokens. Riddle me this: when is a bigger number not worth more?'},
    {who:'nibs',face:'smug',say:'I will swap you this fish for the telescope. Fish is the best token. Squawk.'},
    {who:'gale',radio:true,face:'think',say:'Log entry: one puffin, bargaining. Detectives, Nimbus is still sinking, so do be quick. Read the Swap Board line carefully.'},
    {who:'pip',face:'worry',say:'The line? Wait, wait, wait. How many shells is 3 sea-crowns?'}
  ],
  predict:{q:'The telescope costs 3 sea-crowns. Pip has 20 shells. Is that enough?',c:'cnv-line',truth:'enough',opts:[
    {k:'enough',label:'Yes, with shells to spare',icon:ART.prop('shell-token')},
    {k:'exact',label:'Exactly enough: 20 shells for 3 crowns',icon:ART.prop('telescope')},
    {k:'short',label:'No: 3 crowns is far more than 20 shells',icon:ART.prop('sea-crown')}]},
  toyTip:'Pick a number of sea-crowns and press Swap. Then use the Shells stepper to go backwards, and try Nibs’s line.',
  toy:function(api){
    var S=api.state;
    var X0=56,PX=30,Y0=290,PY=6.25;
    S.crowns=3;S.shells=20;S.from=false;S.nibs=false;S.anim=false;S.clock=0;S.t=0;S.n1=0;S.n2=0;S.done=false;S.msg='';
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function X(c){return X0+c*PX;}
    function Y(s){return Y0-s*PY;}
    function word(sh){
      var w=Math.floor(sh/4),r=sh%4;
      if(r===0)return String(w);
      var f=r===2?'a half':(r===1?'a quarter':'three quarters');
      return w===0?f:w+' and '+f;
    }
    function cur(){
      if(S.from)return {c:S.shells/4,s:S.shells,w:word(S.shells)};
      return {c:S.crowns,s:S.crowns*4,w:String(S.crowns)};
    }
    function unit(w){if(w==='1')return ' sea-crown';if(isNaN(Number(w))&&w.indexOf(' and ')<0)return ' of a sea-crown';return ' sea-crowns';}
    var SH=[0,4,6,8,10,12,16,20,24,32,40];
    api.stepper('Sea-crowns',0,10,3,function(v){S.crowns=v;S.from=false;S.done=false;S.anim=false;snd('tap');});
    api.stepper('Shells (backwards)',0,10,7,function(v){S.shells=SH[v];S.from=true;S.done=false;S.anim=false;snd('tap');});
    api.toggle('Nibs’s line',function(on){S.nibs=on;});
    api.button('Swap ▶',function(){S.anim=true;S.clock=0;S.done=false;snd('whoosh');},'go big');
    api.button('Start again',function(){S.anim=false;S.done=false;S.clock=0;});

    api.onTick(function(dt){
      S.t+=dt;
      if(!S.anim)return;
      S.clock+=dt;
      if(S.clock>=2){
        var v=cur();
        S.anim=false;S.done=true;snd('ding');
        api.ran({crowns:v.w,shells:v.s});
        api.say(v.s+' shells for '+v.w+unit(v.w)+'!','pip');
      }
    });

    api.onDraw(function(){
      var i,v=cur();
      ctx.fillStyle='#e9f4fb';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#fffdf6';ctx.fillRect(X0,Y(40),10*PX,40*PY);
      /* grid */
      for(i=0;i<=10;i++){
        line2(X(i),Y(0),X(i),Y(40),i===0?'#2b3a4a':'#c9d6df',i===0?3:1);
        txt(String(i),X(i),Y0+22,17,'#2b3a4a','center','700');
      }
      for(i=0;i<=10;i++){
        line2(X(0),Y(i*4),X(10),Y(i*4),i===0?'#2b3a4a':'#c9d6df',i===0?3:1);
        if(i%2===0)txt(String(i*4),X0-6,Y(i*4)+6,17,'#2b3a4a','right','700');
      }
      txt('sea-crowns',X(5),334,17,'#8a5a00','center','800');
      txt('shells',6,26,17,'#b0485f','left','800');
      txt(S.from?'Start: shells':'Start: sea-crowns',X(5),26,17,S.from?'#b0485f':'#8a5a00','center','800');
      /* Nibs's line */
      if(S.nibs){
        line2(X(0),Y(0),X(10),Y(10),'#e2574c',3,[8,6]);
        if(!S.from){
          dot(X(S.crowns),Y(S.crowns),6,'#e2574c');
          txt('Nibs: '+S.crowns+' shells?',X(S.crowns)+10,Y(S.crowns)-8,17,'#c0392b','left','800');
        }
      }
      /* the Swap Board line */
      line2(X(0),Y(0),X(10),Y(40),'#2f7ec9',4);
      /* the dashed path */
      if(!S.from){
        line2(X(v.c),Y(0),X(v.c),Y(v.s),'#8a5a00',3,[6,5]);
        line2(X(v.c),Y(v.s),X(0),Y(v.s),'#b0485f',3,[6,5]);
      }else{
        line2(X(0),Y(v.s),X(v.c),Y(v.s),'#b0485f',3,[6,5]);
        line2(X(v.c),Y(v.s),X(v.c),Y(0),'#8a5a00',3,[6,5]);
      }
      dot(X(v.c),Y(v.s),7,'#1f5fa3');
      dot(X(v.c),Y(0),5,'#d9a441');
      dot(X(0),Y(v.s),5,'#f2a7b5');
      /* the kiosk panel */
      panel(390,30,125,262,'#fff4d6','#b88a2b');
      txt('Swap kiosk',452,54,17,'#8a5a00','center','800');
      rr2(430,66,44,12,5);ctx.fillStyle='#4a3b1c';ctx.fill();
      if(!S.from){
        txt(S.crowns+unit(String(S.crowns)),452,250,17,'#8a5a00','center','700');
        txt('= '+v.s+' shells',452,274,17,'#b0485f','center','700');
      }else{
        txt(S.shells+' shells',452,226,17,'#b0485f','center','700');
        txt('= '+v.w,452,250,17,'#8a5a00','center','700');
        txt(unit(v.w).slice(1),452,274,17,'#8a5a00','center','700');
      }
      /* tumbling tokens */
      if(S.anim){
        var ns=Math.min(12,Math.round(v.s)),nc=Math.min(10,Math.floor(v.c));
        var p=S.clock;
        for(i=0;i<ns;i++){
          var tt=p-i*0.07;
          if(tt>0&&tt<1.0){
            var yy=36+tt*46;
            dot(442+(i%4)*9,yy,6,'#f2a7b5');
          }
        }
        for(i=0;i<nc;i++){
          var tc=p-1-i*0.07;
          if(tc>0){
            var y2=82+Math.min(1,tc)*(150-(i%5)*12);
            dot(412+(i%5)*20+(Math.floor(i/5))*8,y2,8,'#d9a441');
          }
        }
      }else if(S.done){
        var nn=Math.min(10,Math.floor(v.c));
        for(i=0;i<nn;i++)dot(412+(i%5)*20+(Math.floor(i/5))*8,150-(i%5)*12,8,'#d9a441');
      }
      if(!S.anim&&!S.done)txt('Press Swap!',200,60,22,'#2f7ec9','center','800');
    });
    api.cleanup=function(){S.anim=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='enough')return 'You said yes, with shells to spare. Yes! Follow the line: 3 sea-crowns reach it at 12 shells, so Pip keeps 8.';
      if(E.pred==='exact')return 'You said exactly enough. Close! 3 sea-crowns are 12 shells, not 20. Pip needs only 12 and keeps 8.';
      return 'You said 3 crowns is far more than 20 shells. Interesting! But a sea-crown is worth 4 shells, so 3 sea-crowns are only 12 shells.';
    }},
    {who:'juno',face:'smug',say:'So 12 shells and 3 sea-crowns are worth the same. The shells number is bigger because each shell is worth less.'},
    {who:'dot',face:'happy',say:'The Swap Board is a {{conversion-graph|conversion graph}}. It is a straight line from (0, 0). Go up from the sea-crowns to the line, then across to the shells.'},
    {who:'pip',face:'wow',say:'And backwards works too! Start on the shells line, go across to the line, then down to the sea-crowns. Ten shells meet the line halfway between 2 and 3 sea-crowns: 2 and a half.'},
    {who:'dot',face:'happy',say:'Each sea-crown is worth 4 shells. That is the {{exchange-rate|exchange rate}}. Double the sea-crowns and you double the shells.'},
    {who:'nibs',face:'smug',say:'My red line says 3 shells. It is a very short line. Squawk.'},
    {who:'narrator',scene:'clocktower',say:'On the clock tower balcony, the Tower Telescope waits on its stand, with a slot for brass tokens.'}
  ],
  why:[
    {q:'But WHY does the line start at (0, 0)?',a:'No sea-crowns swap for no shells. Bring nothing, get nothing, so the line begins at the corner.'},
    {q:'But WHY is the line straight?',a:'Every sea-crown is worth the same 4 shells. So each step across adds the same 4 up, and the points make a straight line.'},
    {q:'But WHY are 12 shells not MORE than 3 sea-crowns?',a:'They swap for each other. They are the same worth, counted in different tokens. A shell is a small token and a sea-crown is a big one.'}
  ],
  worked:{intro:'Let us read the Swap Board, one step at a time.',
    q:'How many shells for 4 sea-crowns?',
    steps:['Find 4 on the sea-crowns line (across).','Go straight up to the Swap line.','Go across to the shells line.','It reads 16: 4 sea-crowns = 16 shells.'],
    a:'16 shells'},
  fade:[
    {q:'How many shells for 6 sea-crowns?',
      steps:['Find 6 across.','Up to the line.','Across to the shells line.','24 shells.'],blank:3,
      ask:{type:'num',q:'How many shells?',a:24,unit:'shells',min:0,max:40,step:1,wrong:{'6':'cnv-same','10':'cnv-addfour'},hint:'Each sea-crown is 4 shells.',why:'6 sea-crowns are 6 lots of 4 shells: 24 shells.'}},
    {q:'How many sea-crowns for 32 shells?',
      steps:['Find 32 on the shells line.','Across to the line.','Down to the sea-crowns: 8.'],
      ask:{type:'num',q:'How many sea-crowns?',a:8,unit:'sea-crowns',min:0,max:40,step:1,wrong:{'32':'cnv-same','28':'cnv-addfour'},hint:'Start on the shells line, go across to the line, then down.',why:'32 shells make 8 lots of 4, so 8 sea-crowns.'}}
  ],
  turn:[
    {type:'teach',c:'cnv-line',uses:['exchange-rate'],q:'Nibs says: "3 sea-crowns is 3 shells. Same number, same worth! Squawk." What do you tell him?',
      opts:['Each sea-crown is 4 shells, so 3 is 12',{t:'Yes: same number, so the same worth: 3 crowns, 3 shells',m:'cnv-same'},{t:'Take the 3 and add the 4 shells: 3 + 4 = 7 shells',m:'cnv-addfour'}],a:0,
      hint:'How many shells does ONE sea-crown swap for?',
      why:'Each sea-crown is worth 4 shells. So 3 sea-crowns are 4 + 4 + 4 = 12 shells. The 4 is added for each sea-crown, not once.'},
    {type:'num',c:'cnv-line',q:'The Swap Board’s shells lines go up in 4s. 5 sea-crowns meet the line at the 5th shells line. How many shells?',a:20,unit:'shells',min:0,max:40,step:1,wrong:{'5':'cnv-scale','9':'cnv-addfour'},
      hint:'Count the shells lines in 4s: 4, 8, ...',
      why:'The shells lines go 4, 8, 12, 16, 20. The 5th line is 20 shells.'},
    {c:'cnv-both',q:'Pip has 12 shells. Juno has 3 sea-crowns. Whose tokens are worth more?',
      opts:['Neither: they are worth the same',{t:'Pip: 12 is a bigger number than 3',m:'cnv-bigger'},{t:'Juno: crowns are shiny, so worth more'}],a:0,
      hint:'Turn one into the other with the line: how many shells is 3 sea-crowns?',
      why:'3 sea-crowns are 12 shells, so they are worth the same. The numbers differ because the tokens differ.'},
    {c:'cnv-line',q:'You bring no sea-crowns at all. How many shells does the Swap Board line give?',
      opts:['0 shells',{t:'4 shells: the line starts at 4',m:'cnv-notzero'},{t:'1 shell'}],a:0,
      hint:'Where does the straight line begin?',
      why:'The line starts at (0, 0). No sea-crowns swap for no shells.'},
    {type:'fill',c:'cnv-both',q:'To change sea-crowns into shells, start on the ___ line.',bank:['sea-crowns',{t:'shells',m:'cnv-wrongaxis'},'middle'],a:'sea-crowns',
      hint:'Start on the line of the token you have.',
      why:'You have sea-crowns, so find them on the sea-crowns line. Then go up to the line and across to the shells.'},
    {type:'num',c:'cnv-line',transfer:true,q:'A fair swaps 1 ticket for 5 ride tokens. How many ride tokens for 4 tickets?',a:20,unit:'tokens',min:0,max:30,step:1,wrong:{'4':'cnv-same','9':'cnv-addfour'},
      hint:'5 tokens for each ticket.',
      why:'Each ticket gives 5 tokens. 4 tickets give 5 + 5 + 5 + 5 = 20 tokens, not 4 and not 4 + 5.'},
    {type:'num',c:'cnv-both',hard:true,q:'The Swap Board stops at 10 sea-crowns. How many shells for 15 sea-crowns?',a:60,unit:'shells',min:0,max:80,step:2,
      hint:'10 sea-crowns = 40 shells, and 5 more sea-crowns = 20 shells.',
      why:'40 + 20 = 60 shells, or 15 × 4 = 60. Doubling and adding work because every sea-crown is worth the same.'}
  ],
  more:[
    {type:'num',c:'cnv-line',q:'On a conversion graph, 1 gold coin swaps for 3 silver coins. How many silver coins for 7 gold coins?',a:21,unit:'silver coins',min:0,max:50,step:1,wrong:{'10':'cnv-addfour'},
      why:'Each gold coin gives 3 silver coins. 7 lots of 3 is 21.'},
    {c:'cnv-line',q:'On another swap graph, the tickets lines go up in 5s. A point is on the 3rd tickets line above 0. How many tickets is that?',
      opts:[{t:'3 tickets',m:'cnv-scale'},'15 tickets','20 tickets'],a:1,
      why:'The lines read 5, 10, 15. So the 3rd line is 15 tickets.'},
    {type:'num',c:'cnv-both',q:'6 sea-crowns swap for 24 shells. How many shells do 12 sea-crowns swap for?',a:48,unit:'shells',min:0,max:100,step:2,
      why:'12 is double 6, so the shells double too: 24 + 24 = 48.'},
    {c:'cnv-both',q:'You have 16 shells and want to know how many sea-crowns that is. Where do you start on the graph?',
      opts:[{t:'On the sea-crowns line, at 16',m:'cnv-wrongaxis'},'On the shells line, at 4','On the shells line, at 16'],a:2,
      why:'Start on the line of what you have. You have 16 shells, so find 16 on the shells line.'}
  ],
  recall:[
    {type:'num',c:'hgt-between',q:'A kite was 30 m up at 0 minutes and 50 m up at 10 minutes, rising steadily. About how high at 5 minutes?',a:40,unit:'m',min:0,max:60,step:10,wrong:{'30':'hgt-nearest','50':'hgt-nearest'},
      hint:'Halfway between 30 and 50.',
      why:'5 minutes is halfway between 0 and 10, so the height is halfway between 30 m and 50 m: about 40 m.'},
    {type:'num',c:'tim-durations',q:'A ferry leaves at 10:45 and lands at 11:15. How many minutes?',a:30,unit:'minutes',min:0,max:70,step:5,wrong:{'70':'tim-hundred'},
      hint:'Count on to 11:00, then on.',
      why:'10:45 to 11:00 is 15 minutes, then 11:00 to 11:15 is 15 more. 15 + 15 = 30 minutes.'},
    {c:'unt-convert',q:'How many centimetres in 3 m?',opts:['300',{t:'30',m:'unt-m-cm'},'3000'],a:0,
      hint:'1 m is 100 cm.',
      why:'1 m is 100 cm, so 3 m is 3 × 100 = 300 cm.'}
  ],
  gadget:{id:'converter-card',name:'Converter Card',line:'Up, then across. Four shells for every sea-crown.'},
  next:{beats:[
    {who:'narrator',scene:'clocktower',say:'Clink, clink, clink. Three sea-crowns drop into the Tower Telescope. Pip has 8 shells left.'},
    {who:'juno',face:'wow',say:'There! A white dot, low over the cliff path, drifting away from the hut. Now the gorse hides it.'},
    {who:'gale',radio:true,face:'cheer',say:'The sky-box is sending a new log: how far Nimbus is from my hut, every 10 minutes. Come quickly!'},
    {who:'pip',face:'think',say:'How far, and when. But where is it NOW?'}
  ],teaser:'How far, and when?'}
});
})();
