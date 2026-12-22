/* Maths Lab, World 5, chapter 3 (room 5.3): The Clock Tower Ferry.
   Toy numbers (scripted): start 13:35 = 1:35 pm. The 13:20 ferry is halfway (15 of 30 minutes) at 13:35 and lands 13:50.
   Next ferry to leave 14:10 = 2:10 pm: wait 25 + 10 = 35 minutes. 14:10 lands 14:40 = 2:40 pm. 16:30 = 4:30 pm. 18:45 = 6:45 pm.
   12:00 midday, 00:00 midnight. 23:55 + 5 minutes = 00:00. */
(function(){
PL.word({id:'twenty-four-hour-clock',ur:'چوبیس گھنٹے والی گھڑی',w:'24-hour clock',say:'twenty-four hour clock',room:'5.3',
  mean:'A way of telling the time that counts all 24 hours of the day without starting again at midday. After 12:00 it goes on: 13:00, 14:00, 15:00, up to 23:59. Then 00:00 starts a new day.',
  ex:'The ferry board says 13:20. Take away 12 and it is 1:20 in the afternoon, or 1:20 pm.',
  root:'Twenty-four is how many hours a day has. Clock comes from an old word for a bell, because the first clocks rang bells.',
  formal:'The 24-hour clock gives each time of day one four-digit time, so "am" and "pm" are not needed.'});
PL.word({id:'timetable',ur:'ٹائم ٹیبل',w:'timetable',say:'TIME-tay-bul',room:'5.3',
  mean:'A table that lists when things happen, such as when each ferry leaves and lands. You find one trip by reading along its row.',
  ex:'On the ferry timetable, the row 14:10 and 14:40 is one trip: it leaves at 14:10 and lands at 14:40.',
  root:'It is a table of times. Table comes from a Latin word for a flat board.',
  formal:'A timetable is a table that shows the times of departures and arrivals.'});

NEXT.concept({id:'tim-24',name:'The 24-hour clock',world:'balloon',room:'5.3',
  sum:'The 24-hour clock keeps counting after midday: 13:00 is 1 pm and 15:00 is 3 pm. Take away 12 to get the afternoon time. 00:00 is midnight and 12:00 is midday.',
  dinner:'What is 17:30 in the 12-hour clock? How did you get it? Which time is midnight and which is midday?',
  home:'Look at a train or bus timetable together. Pick three afternoon times and change them to 12-hour times by taking away 12.'});
NEXT.concept({id:'tim-durations',name:'How long between two times',world:'balloon',room:'5.3',
  sum:'To find how long, count on to the next whole hour, then on to the end time. An hour has 60 minutes, so 13:50 to 14:10 is 20 minutes. A timetable is read along its row.',
  dinner:'How long is it from 14:40 to 15:10? Why does taking 14:40 away from 15:10 like ordinary numbers not work?',
  home:'Pick a TV programme that starts at a time like 17:45 and ends at 18:10. Count on to the hour, then on. How many minutes is it?'});

NEXT.misc({id:'tim-take10',c:'tim-24',
  kid:'To change an afternoon time you take away 12, not 10. 15:00 is 3 pm, not 5 pm. The first 12 hours are the morning, so 13 is one hour after midday.',
  parent:'Children take away 10 because they are used to tens, so 15:00 becomes 5 pm.',
  talk:'Ask: what is 13:00 in the 12-hour clock? If you take away 10 you get 3, but one hour past midday is 1. What should you take away?'});
NEXT.misc({id:'tim-am',c:'tim-24',
  kid:'An afternoon time is not morning. 15:40 is 3:40 in the afternoon, which is 3:40 pm. In the 24-hour clock the numbers 13 to 23 are all afternoon or evening.',
  parent:'Children forget that 24-hour times after 12:00 are pm, or write 3:40 pm as 03:40.',
  talk:'Ask: is 15:40 before or after midday? How do you write twenty to four in the afternoon on the 24-hour clock?'});
NEXT.misc({id:'tim-midnight',c:'tim-24',
  kid:'Midnight is 00:00 and midday is 12:00. After 23:59 a new day starts at 00:00, so there is no 24:00 or 25:30 on the clock.',
  parent:'Children mix up midnight and midday, or carry on counting past 23 instead of starting the new day.',
  talk:'Ask: what time comes just after 23:59? What time is it one hour after 23:30?'});
NEXT.misc({id:'tim-hundred',c:'tim-durations',
  kid:'An hour has 60 minutes, not 100. So 14:10 take away 13:50 is not 60. Count on to 14:00 (10 minutes), then on to 14:10 (10 more): 20 minutes.',
  parent:'Children subtract times like ordinary numbers, as if an hour had 100 minutes, and get answers like 60 or 75.',
  talk:'Ask: how many minutes from 13:50 to 14:00? And then to 14:10? Why does taking the numbers away give a wrong answer?'});
NEXT.misc({id:'tim-missed',c:'tim-durations',
  kid:'You can only catch a ferry that has not left yet. If you reach the quay at 14:25, the 14:10 ferry has already gone. Choose the next time that is later than now.',
  parent:'Children pick the nearest time on the board, even when it has already passed.',
  talk:'Ask: if you arrive at 14:25, can you catch a ferry that left at 14:10? Which one is the first you can catch?'});
NEXT.misc({id:'tim-row',c:'tim-durations',
  kid:'In a timetable row, the first time is when the ferry leaves and the second is when it lands. Read the leaving time if you want to catch it.',
  parent:'Children read an arrival time as a leaving time, or pick the next number in the row.',
  talk:'Ask: in the row 14:10 and 14:40, which time is when you step on the ferry? Which is when you step off?'});

NEXT.episode({
  id:'gr-time',title:'The Clock Tower Ferry',world:'balloon',room:'5.3',age:'10+',scene:'clocktower',
  concepts:['tim-24','tim-durations'],words:['twenty-four-hour-clock','timetable'],
  hook:[
    {who:'narrator',scene:'quay',say:'The berth at the quay is empty. Far out on the sea, the ferry is a small white shape. Above it, Nimbus bobs on its string.'},
    {who:'narrator',scene:'clocktower',say:'Dot leads everyone to the clock tower square. The big tower clock says twenty-five to two in the afternoon. Beside it, a board lists every ferry.'},
    {who:'pip',face:'worry',say:'Look! The ferry board has 13:20, then 13:50, then 14:10. Why do the numbers go up to thirteen and fourteen?'},
    {who:'dot',face:'think',say:'Interesting! The tower clock only has the numbers 1 to 12. The board goes higher. Let us find out why.'},
    {who:'nibs',face:'smug',say:'Thirteen o’clock is a made-up time. Squawk.'},
    {who:'juno',face:'smug',say:'Riddle me this: what has hands but cannot clap? A clock, Nibs. And this clock is telling us something.'},
    {who:'orla',radio:true,face:'happy',say:'Ahoy, Dot! Your balloon is still on my flagpole. I will call you when we... crackle... fizz... gulls...'},
    {who:'dot',face:'worry',holds:{dot:'walkie-talkie'},say:'The walkie-talkie has gone quiet. Log entry, as the Professor would say: one skipper, lost in the fizz.'},
    {who:'pip',face:'think',say:'Is Orla still at sea, and when does she reach Gull Island?'}
  ],
  predict:{q:'The tower clock says twenty-five to two (1:35 pm). Orla left at 13:20, and the crossing takes 30 minutes. Is she there yet?',c:'tim-24',truth:'sea',opts:[
    {k:'sea',label:'Not yet: still at sea',icon:ART.prop('ferry-timetable')},
    {k:'there',label:'Yes, she landed long ago',icon:'<svg viewBox="0 0 100 100"><path d="M20 55 L42 78 L82 26" fill="none" stroke="#3a9a4a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'tim-take10'},
    {k:'cannot',label:'Cannot tell: no clock says 13',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#fff" stroke="#444" stroke-width="5"/><path d="M50 50 L50 22 M50 50 L68 60" stroke="#444" stroke-width="6" stroke-linecap="round"/></svg>',m:'tim-am'}]},
  toyTip:'Press +1 hour and +5 minutes to change the time. Then try Run the clock, and switch on 12-hour time and Count the minutes.',
  toy:function(api){
    var S=api.state;
    var DEP=[[580,610],[660,690],[800,830],[850,880],[990,1020],[1125,1155]];
    S.m=815;S.run=false;S.left=0;S.acc=0;S.from=815;S.h12=false;S.count=false;S.t=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function wrapm(m){return ((m%1440)+1440)%1440;}
    function pad(n){return (n<10?'0':'')+n;}
    function fmt(m){m=wrapm(m);return pad(Math.floor(m/60))+':'+pad(m%60);}
    function f12(m){
      m=wrapm(m);
      if(m===0)return 'midnight';
      if(m===720)return 'midday';
      var h=Math.floor(m/60);
      return ((h%12)||12)+':'+pad(m%60)+(h<12?' am':' pm');
    }
    function nextDep(m){
      var i;
      for(i=0;i<DEP.length;i++)if(DEP[i][0]>m)return {i:i,t:DEP[i][0]};
      return {i:0,t:DEP[0][0]+1440};
    }
    function sailing(m){
      var i;
      for(i=0;i<DEP.length;i++)if(DEP[i][0]<=m&&m<DEP[i][1])return i;
      return -1;
    }
    function add(d){
      if(S.run)return;
      S.m=wrapm(S.m+d);snd('tap');
    }
    api.button('+1 hour',function(){add(60);});
    api.button('+5 minutes',function(){add(5);});
    api.button('−5 minutes',function(){add(-5);});
    api.button('Run the clock ▶',function(){
      if(S.run)return;
      S.run=true;S.left=24;S.acc=0;S.from=S.m;snd('whoosh');
    },'go big');
    api.toggle('Show 12-hour time',function(on){S.h12=on;});
    api.toggle('Count the minutes',function(on){S.count=on;});
    api.button('Start again',function(){S.m=815;S.run=false;S.left=0;S.acc=0;});

    api.onTick(function(dt){
      S.t+=dt;
      if(!S.run)return;
      S.acc+=dt;
      while(S.acc>=0.2&&S.left>0){
        S.acc-=0.2;S.left--;S.m=wrapm(S.m+5);
      }
      if(S.left<=0){
        S.run=false;
        snd('ding');
        api.ran({from:fmt(S.from),to:fmt(S.m)});
        api.say('It is now '+fmt(S.m)+', which is '+f12(S.m)+'.','juno');
      }
    });

    api.onDraw(function(){
      var i,a,x,y,m=S.m,nd=nextDep(m),sl=sailing(m);
      ctx.fillStyle='#e6f3fb';ctx.fillRect(0,0,520,340);
      /* tower clock */
      var cx=98,cy=96,cr=74;
      circ(cx,cy,cr,'#ffffff','#5b4a3a',6);
      for(i=0;i<12;i++){
        a=i*Math.PI/6;
        line2(cx+Math.sin(a)*(cr-6),cy-Math.cos(a)*(cr-6),cx+Math.sin(a)*(cr-15),cy-Math.cos(a)*(cr-15),'#5b4a3a',3);
      }
      txt('12',cx,cy-cr+36,17,'#333','center','800');
      txt('6',cx,cy+cr-22,17,'#333','center','800');
      txt('3',cx+cr-26,cy+6,17,'#333','center','800');
      txt('9',cx-cr+26,cy+6,17,'#333','center','800');
      a=((m/60)%12)/12*2*Math.PI;
      line2(cx,cy,cx+Math.sin(a)*40,cy-Math.cos(a)*40,'#2b2b2b',7);
      a=(m%60)/60*2*Math.PI;
      line2(cx,cy,cx+Math.sin(a)*58,cy-Math.cos(a)*58,'#c0392b',4);
      dot(cx,cy,5,'#2b2b2b');
      txt('Tower clock',cx,cy+cr+26,17,'#33414f','center','800');
      /* digital board */
      panel(195,8,320,52,'#12202e',null);
      txt(fmt(m),208,48,38,'#8ff0a0','left','800');
      if(S.h12)txt(f12(m),506,44,24,'#ffd36b','right','800');
      /* timetable */
      panel(195,66,320,152,'rgba(255,253,246,.96)','#9fb2c2');
      txt('Leaves',208,86,17,'#33414f','left','800');
      txt('Lands',300,86,17,'#33414f','left','800');
      if(S.h12)txt('Leaves, 12-hour',506,86,17,'#33414f','right','800');
      for(i=0;i<DEP.length;i++){
        y=110+i*20;
        if(i===nd.i&&nd.t<1440){
          ctx.globalAlpha=0.55+0.4*Math.sin(S.t*4);
          rr2(200,y-17,310,21,6);ctx.fillStyle='#ffe27a';ctx.fill();ctx.globalAlpha=1;
        }else if(i===sl){
          rr2(200,y-17,310,21,6);ctx.fillStyle='#bfe0ff';ctx.fill();
        }
        txt(fmt(DEP[i][0]),208,y,17,'#233342','left','800');
        txt(fmt(DEP[i][1]),300,y,17,'#233342','left','700');
        if(S.h12)txt(f12(DEP[i][0]),506,y,17,'#233342','right','700');
      }
      /* count panel */
      panel(10,226,505,42,'rgba(255,253,246,.96)','#9fb2c2');
      var tn=nd.t,h1=(Math.floor(m/60)+1)*60;
      if(S.count&&tn-m>=120){
        txt('A long wait: the next ferry leaves at '+fmt(tn)+(tn>=1440?' tomorrow.':'.'),20,252,17,'#233342','left','800');
      }else if(S.count){
        if(tn<=h1){
          txt(fmt(m)+' to '+fmt(tn)+' = '+(tn-m)+' minutes.',20,252,17,'#233342','left','800');
        }else{
          txt(fmt(m)+' to '+fmt(h1)+' = '+(h1-m)+' minutes, '+fmt(h1)+' to '+fmt(tn)+' = '+(tn-h1)+' minutes.',20,245,17,'#233342','left','700');
          txt((tn-m)+' minutes to wait.',20,263,17,'#c0392b','left','800');
        }
      }else{
        txt('Next ferry to leave: '+fmt(tn)+(tn>=1440?' tomorrow.':'.'),20,252,17,'#233342','left','800');
      }
      /* bay strip */
      ctx.fillStyle='#5aa9d6';ctx.fillRect(0,274,520,66);
      ctx.fillStyle='#c9b98a';ctx.fillRect(0,274,36,66);ctx.fillRect(484,274,36,66);
      txt('Pebblewick',4,334,17,'#1d2b38','left','800');
      txt('Gull Island',516,334,17,'#1d2b38','right','800');
      var fx=64;
      if(sl>=0)fx=64+(m-DEP[sl][0])/30*(392-64);
      rr2(fx-20,296,40,12,3);ctx.fillStyle='#ffffff';ctx.fill();
      rr2(fx-8,288,16,9,2);ctx.fillStyle='#e2574c';ctx.fill();
      if(sl===2){
        line2(fx,288,fx,278,'#444',2);
        dot(fx,272,7,'#ffffff');
      }
      if(sl>=0)txt(fmt(DEP[sl][0])+' ferry',Math.min(fx+24,376),310,17,'#ffffff','left','800');
      else txt('ferries wait here',96,310,17,'#ffffff','left','700');
    });
    api.cleanup=function(){S.run=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='sea')return 'You said she is still at sea. Yes! The tower clock says 1:35 in the afternoon. On the 24-hour board that is 13:35, because 13 − 12 = 1.';
      if(E.pred==='there')return 'You said she landed long ago. Not yet! The tower clock says 1:35 in the afternoon. On the 24-hour board that is 13:35, because 13 − 12 = 1.';
      return 'You said no clock says 13. But the board does! The tower clock says 1:35 in the afternoon. On the 24-hour board that is 13:35, because 13 − 12 = 1.';
    }},
    {who:'juno',face:'think',say:'Orla left at 13:20, so 15 minutes ago. The crossing takes 30 minutes, so she lands at 13:50. She is halfway.'},
    {who:'dot',face:'happy',say:'The next ferry leaves at 14:10. From now, count on to 14:00 (25 minutes), then 10 more. That is 35 minutes.'},
    {who:'pip',face:'worry',say:'That is too slow! We cannot wait that long. We must radio Orla.'},
    {who:'dot',face:'happy',say:'This clock keeps counting after midday. It is the {{twenty-four-hour-clock|24-hour clock}}. After 12:00, take away 12 to get the afternoon time. Here, "am" means before midday and "pm" means after.'},
    {who:'dot',face:'happy',say:'00:00 is midnight, when a new day starts. 12:00 is midday. The board of ferry times is a {{timetable}}. Read along a row: it leaves at the left time and lands at the right time.'}
  ],
  why:[
    {q:'But WHY do ferries use a 24-hour clock?',a:'So no time is used twice. 07:00 and 19:00 can never be mixed up, but 7 in the morning and 7 in the evening both say seven. Timetables need to be clear.'},
    {q:'But WHY do we take away 12?',a:'The first 12 hours are the morning. So 13 means one hour after midday, 14 means two hours after, and so on. Taking away 12 gives the afternoon hour.'},
    {q:'But WHY not just take 13:50 away from 14:10?',a:'Minutes go up to 60, not 100. Count on to 14:00, which is 10 minutes, then on to 14:10, which is 10 more. That is 20 minutes, not 60.'}
  ],
  worked:{intro:'Let us find a landing time, one step at a time.',
    q:'The 14:10 ferry takes 30 minutes. When does it land, in 12-hour time?',
    steps:['14:10 + 30 minutes = 14:40.','14 is past 12, so take away 12: 14 − 12 = 2.','14:40 is 2:40 pm.'],
    a:'2:40 pm'},
  fade:[
    {q:'The 16:30 ferry takes 30 minutes. When does it land, in 12-hour time?',
      steps:['16:30 + 30 minutes = 17:00.','17 − 12 = 5.','17:00 is 5 pm.'],blank:1,
      ask:{type:'num',q:'17:00 is how many o’clock in the afternoon?',a:5,min:1,max:12,step:1,wrong:{'7':'tim-take10'},hint:'Take away 12 from the hour.',why:'17 − 12 = 5, so 17:00 is 5 pm.'}},
    {q:'Pip waits from 13:50 to 14:10. How long is that?',
      steps:['13:50 to 14:00 is 10 minutes.','14:00 to 14:10 is 10 more.','10 + 10 = 20 minutes.'],
      ask:{type:'num',q:'How many minutes does Pip wait?',a:20,unit:'minutes',min:0,max:60,step:5,wrong:{'60':'tim-hundred'},hint:'Count on to 14:00, then on to 14:10.',why:'10 minutes to 14:00, then 10 more: 20 minutes.'}}
  ],
  turn:[
    {type:'teach',c:'tim-24',uses:['twenty-four-hour-clock'],q:'Nibs says: "15:00 is 5 o’clock. You just drop the 1! Squawk." What do you tell him?',
      opts:['No: take away 12, so 15:00 is 3 pm',{t:'Yes: drop the 1, so it is 5 pm',m:'tim-take10'},{t:'15:00 is 3 in the morning',m:'tim-am'}],a:0,
      hint:'Take away 12, not 10. Then ask: is it before or after midday?',
      why:'15 − 12 = 3, and 15:00 is after midday, so it is 3 pm. Dropping the 1 takes away 10, which is wrong.'},
    {type:'num',c:'tim-durations',q:'A ferry leaves at 11:40 and lands at 12:15. How many minutes is the crossing?',a:35,unit:'minutes',min:0,max:80,step:5,wrong:{'75':'tim-hundred'},
      hint:'Count on to 12:00, then on to 12:15.',
      why:'11:40 to 12:00 is 20 minutes, then 15 more: 20 + 15 = 35 minutes. An hour is 60 minutes, so 12:15 take away 11:40 as plain numbers does not work.'},
    {c:'tim-durations',uses:['timetable'],q:'Juno reaches the quay at 14:25. Which ferry on the timetable is the next to leave?',
      opts:['16:30',{t:'14:10',m:'tim-missed'},{t:'14:40',m:'tim-row'}],a:0,
      hint:'The ferry must leave AFTER 14:25. The left time in a row is when it leaves.',
      why:'The 14:10 ferry has already left, and 14:40 is when it lands. The next leaving time after 14:25 is 16:30.'},
    {type:'fill',c:'tim-24',q:'Midday on the 24-hour clock is ___.',bank:['12:00',{t:'00:00',m:'tim-midnight'},'06:00'],a:'12:00',
      hint:'Midday is in the middle of the day. 00:00 is the start.',
      why:'12:00 is midday. 00:00 is midnight, the start of a new day.'},
    {c:'tim-24',q:'The tower clock shows twenty past eight in the evening. What is that on the 24-hour clock?',
      opts:['20:20',{t:'08:20',m:'tim-am'},{t:'18:20',m:'tim-take10'}],a:0,
      hint:'Evening is after midday. Add 12 to the hour.',
      why:'8 pm is 8 + 12 = 20, so twenty past eight in the evening is 20:20. 08:20 would be the morning.'},
    {c:'tim-durations',transfer:true,q:'A film starts at 18:45 and lasts 1 hour 30 minutes. When does it end?',
      opts:['20:15',{t:'19:75',m:'tim-hundred'},{t:'8:15 am',m:'tim-am'}],a:0,
      hint:'Add the hour first: 19:45. Then add 30 minutes.',
      why:'18:45 + 1 hour = 19:45. Then 15 minutes more makes 20:00, and 15 more makes 20:15. Minutes stop at 59, so 19:75 cannot be a time.'},
    {c:'tim-24',hard:true,q:'A night train leaves at 22:30 and travels for 3 hours. When does it arrive?',
      opts:['01:30, after passing midnight',{t:'25:30, as the hours count up',m:'tim-midnight'},{t:'19:30, by counting backwards'}],a:0,
      hint:'Add one hour at a time. What comes after 23:30?',
      why:'22:30 + 1 hour = 23:30, + 1 hour = 00:30 (midnight passed, a new day), + 1 hour = 01:30.'}
  ],
  more:[
    {type:'num',c:'tim-24',q:'Supper is at 6 o’clock in the evening. On the 24-hour clock, what number comes before the two dots?',a:18,min:0,max:30,step:1,wrong:{'6':'tim-am','16':'tim-take10'},hint:'After midday, add 12.',
      why:'6 in the evening is 6 hours after midday: 6 + 12 = 18, so supper is at 18:00.'},
    {c:'tim-24',q:'A sign says the lighthouse shop shuts at 17:15. When is that on a 12-hour clock?',
      opts:[{t:'7:15 pm',m:'tim-take10'},{t:'5:15 am',m:'tim-am'},'5:15 pm'],a:2,
      why:'17 − 12 = 5. It is after midday, so the shop shuts at 5:15 pm.'},
    {type:'num',c:'tim-durations',q:'A puppet show starts at 15:35 and ends at 16:20. How many minutes does it last?',a:45,unit:'minutes',min:0,max:120,step:5,wrong:{'85':'tim-hundred'},hint:'Count on to 16:00, then on to 16:20.',
      why:'15:35 to 16:00 is 25 minutes, then 20 more: 45 minutes.'},
    {c:'tim-durations',q:'One row of a ferry timetable reads 09:20 and then 09:55. What do the two times mean?',
      opts:['It leaves at 09:20 and lands at 09:55',{t:'It lands at 09:20 and leaves at 09:55',m:'tim-row'},{t:'Two ferries leave: 09:20 and 09:55',m:'tim-row'}],a:0,
      why:'Read along the row. The ferry leaves at the first time and lands at the second.'}
  ],
  recall:[
    {c:'qud-read',q:'On the town map, which point is left 3 and down 1?',
      opts:['(-3, -1), across first',{t:'(3, -1), with plain 3 across',m:'qud-nosign'},{t:'(-1, -3), with down first',m:'crd-swap'}],a:0,
      hint:'Across first. Minus means left or down.',
      why:'Across first: left 3 is -3. Then down 1 is -1. So the point is (-3, -1).'},
    {c:'qud-four',q:'Which quadrant holds (2, -4)?',
      opts:['Right of the middle, and down',{t:'Right of the middle, and up',m:'qud-nosign'},{t:'Left of the middle, and down',m:'qud-whichquarter'}],a:0,
      hint:'Across 2 has no minus. Up -4 has a minus.',
      why:'Across 2 is to the right. Up -4 is below the middle. So it is right and down.'},
    {c:'crd-lines',q:'Where is (0, 5) on a squared map?',
      opts:['On the side line, 5 up',{t:'On the bottom line, 5 across',m:'crd-zeroline'},{t:'In the middle of a square',m:'crd-squares'}],a:0,
      hint:'Across 0 means do not move across.',
      why:'Across 0 means you stay on the side line. Then you go up 5, so the point is on the side line.'}
  ],
  gadget:{id:'ferry-timetable',name:'Ferry Timetable',line:'Thirteen o’clock is real after all. Nibs still checks.'},
  next:{beats:[
    {who:'orla',radio:true,face:'happy',say:'Ahoy! We reached Gull Island at 13:50, right on time.'},
    {who:'orla',radio:true,face:'worry',say:'But as we tied up, a gust tugged the string off my flagpole. Your balloon is floating back over the bay!'},
    {who:'gale',radio:true,face:'think',say:'Come back to my hut. The sky-box sends its height every 10 minutes. We will see if Nimbus is going up or down.'},
    {who:'nibs',face:'smug',say:'Up. Then down. Then fish. Squawk.'}
  ],teaser:'Up or down?'}
});
})();
