/* Maths Lab, World 5, chapter 4 (room 5.4): The Balloon's Height (The Case of the Runaway Balloon).
   Toy numbers (scripted): minutes since 13:50 -> metres: 0:20, 10:60, 20:100, 30:120, 40:100, 50:60, 60:40.
   Highest 120 m at 30 minutes; last 40 m at 60 minutes. Read between: 15 -> 80, 45 -> 80, 5 -> 40, 25 -> 110, 35 -> 110, 55 -> 50 (the Read at minute stepper moves in 5s). */
(function(){
PL.word({id:'line-graph',ur:'لائن گراف',w:'line graph',say:'LINE graf',room:'5.4',
  mean:'A picture of numbers that change, made of dots joined by lines. Time goes across and the amount goes up, so you can see it rise, peak and sink.',
  ex:'The line graph of Nimbus went up to a peak at 30 minutes and then sank.',
  root:'Graph comes from a Greek word meaning "to write" or "to draw". A line graph is drawn with a line.',
  formal:'A line graph plots data against time and joins the points in order.'});
PL.word({id:'plot',ur:'گراف پر نقطہ لگانا',w:'plot',say:'PLOT',room:'5.4',
  mean:'To mark a dot on a graph for one row of a table. You go across to the time, then up to the height, and put the dot where they meet.',
  ex:'Pip plotted 60 minutes and 40 m: across to 60, up to 40, and a dot.',
  root:'Plot is an old English word for a small patch of ground. A plot on a graph is a small marked spot.',
  formal:'To plot a point is to mark its position using its coordinates.'});

NEXT.concept({id:'hgt-plot',name:'Plotting a table as a line graph',world:'balloon',room:'5.4',
  sum:'Each row of a table becomes one dot: time across, height up. Join the dots in time order with straight lines, and the shape shows what rose and what sank.',
  dinner:'A plant is measured every week and the heights are written in a list. How could you draw them so you can SEE the growing?',
  home:'Measure the temperature outside at 3 times today. Plot each one as a dot, time across and temperature up, and join them in order.'});
NEXT.concept({id:'hgt-between',name:'Reading between the dots',world:'balloon',room:'5.4',
  sum:'To read between two dots: across to the time, up to the line, then across to the height. The answer is "about", and the same height can come at two times.',
  dinner:'A graph has dots at 10 minutes and 20 minutes. How would you find the height at 15 minutes? Why is it only "about"?',
  home:'Draw a line graph of anything you have measured twice. Pick a time between the two dots and read the height from the line.'});

NEXT.misc({id:'hgt-swap',c:'hgt-plot',
  kid:'Time goes ACROSS and height goes UP. For 40 minutes and 100 m, go across to 40, then up to 100.',
  parent:'Children plot the second number across and the first up, or put the height across, which reverses the graph.',
  talk:'Ask: which way does time go on a graph? Where would 40 minutes and 100 metres go?'});
NEXT.misc({id:'hgt-scale',c:'hgt-plot',
  kid:'Look at the numbers on the side. If the lines go up in 20s, the 4th line is 80, not 4 and not 40.',
  parent:'Children count every line as 1 or 10 instead of reading the scale.',
  talk:'Ask: what do the lines go up in? Count them: 20, 40, 60... What is the 4th line?'});
NEXT.misc({id:'hgt-nearest',c:'hgt-between',
  kid:'Between two dots, the height is between their heights too. Go up to the line and across, instead of copying the nearest dot.',
  parent:'Children read the value of the nearest dot instead of reading from the line between.',
  talk:'Ask: halfway in time between two dots. Is the height at one of the dots, or halfway between them?'});
NEXT.misc({id:'hgt-lastbig',c:'hgt-plot',
  kid:'The highest dot is the one furthest UP. The last dot on the right is just the latest time, and it can be low.',
  parent:'Children think the right-most dot, the latest one, must be the biggest.',
  talk:'Ask: which dot is highest? Is it the last one? What does the last dot tell us?'});
NEXT.misc({id:'hgt-onlyonce',c:'hgt-between',
  kid:'A balloon that goes up and then down passes the same height twice. A height can come at two different times.',
  parent:'Children think each height can happen only once, so they give one time instead of two.',
  talk:'Ask: a ball is thrown up and falls back. Is it at the height of your head only once?'});
NEXT.misc({id:'hgt-joinorder',c:'hgt-plot',
  kid:'Join the dots in order of TIME, left to right. Joining lowest to highest would hide what really happened.',
  parent:'Children sort the points by height before joining them, so the graph no longer shows what happened next.',
  talk:'Ask: what is the line telling us? Why must we join the dots in the order they happened?'});

NEXT.episode({
  id:'gr-height',title:'The Balloon’s Height',world:'balloon',room:'5.4',age:'8+',scene:'cliffpath',guest:'gale',
  concepts:['hgt-plot','hgt-between'],words:['line-graph','plot'],
  hook:[
    {who:'narrator',fx:'wind',say:'At Gale’s weather hut it is ten to three in the afternoon (14:50). The wind tugs at every hat. The logger prints a table of seven numbers.'},
    {who:'gale',face:'think',say:'Log entry: seven heights, one every 10 minutes since Nimbus came free at 13:50. My scarf is pointing at them.'},
    {who:'pip',face:'wow',say:'Twenty... sixty... a hundred... a hundred and twenty... a hundred... sixty... forty. Fourteen clouds. Is that good?'},
    {who:'dot',face:'think',say:'It is a list of numbers, Pip. I cannot tell from the list alone if Nimbus is going up or down.'},
    {who:'gale',face:'worry',say:'Under 50 metres it can snag on roofs and trees. I need to know where Nimbus is going, and quickly.'},
    {who:'nibs',face:'smug',say:'A flying fish that high? I will catch it. Squawk.'},
    {who:'juno',face:'think',say:'Seven numbers, in a list, and a puffin. How can we SEE what Nimbus did?'}
  ],
  predict:{q:'Look at the table. At 60 minutes, is Nimbus higher or lower than at 30 minutes?',c:'hgt-plot',truth:'lower',opts:[
    {k:'lower',label:'Lower',icon:'<svg viewBox="0 0 100 100"><path d="M50 15 L50 78 M30 58 L50 80 L70 58" stroke="#4c86c6" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'},
    {k:'higher',label:'Higher: it is the last number',icon:'<svg viewBox="0 0 100 100"><path d="M50 85 L50 22 M30 42 L50 20 L70 42" stroke="#e2574c" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'hgt-lastbig'},
    {k:'same',label:'The same',icon:ART.prop('weather-balloon')}]},
  toyTip:'Press Plot the next row a few times, then Plot them all. Then join the dots and read between them.',
  toy:function(api){
    var S=api.state;
    var DATA=[[0,20],[10,60],[20,100],[30,120],[40,100],[50,60],[60,40]];
    var ox=232,oy=288,sx=4.5,sy=1.6;
    S.n=0;S.gt=0;S.auto=false;S.at=0;S.join=false;S.between=false;S.read=15;S.t=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function hAt(m){
      var i,a,b;
      if(m<=0)return DATA[0][1];
      for(i=0;i<6;i++){a=DATA[i];b=DATA[i+1];
        if(m<=b[0])return Math.round(a[1]+(b[1]-a[1])*(m-a[0])/(b[0]-a[0]));}
      return DATA[6][1];
    }
    function plotOne(){
      if(S.n>=7)return;
      S.n++;S.gt=0.9;snd('tap');
    }
    function done(){
      S.auto=false;
      snd('ding');
      api.ran({points:7,highest:120,at:30,last:40});
      api.say('Up to 120 m, then down!','juno');
    }
    function reset(){S.n=0;S.gt=0;S.auto=false;S.at=0;}
    api.button('Plot the next row',function(){S.auto=false;plotOne();});
    api.button('Plot them all ▶',function(){
      if(S.n>=7){done();return;}
      S.auto=true;S.at=0;
    },'go big');
    api.toggle('Join the dots',function(on){S.join=on;});
    api.toggle('Read between',function(on){S.between=on;});
    api.stepper('Read at minute',0,12,3,function(v){S.read=v*5;});
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      S.t+=dt;
      if(S.gt>0)S.gt=Math.max(0,S.gt-dt);
      if(S.auto){
        S.at+=dt;
        if(S.at>=0.4){
          S.at=0;
          if(S.n<7)plotOne();
          if(S.n>=7)done();
        }
      }
    });

    api.onDraw(function(){
      var i,x,y,p,q;
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#d9ecf8');g.addColorStop(1,'#f3f7ee');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      /* table */
      panel(8,44,166,244,'rgba(255,253,246,.95)','#b9c9d6');
      txt('Minutes',16,68,17,'#2a4a6a','left','800');
      txt('Metres',100,68,17,'#2a4a6a','left','800');
      for(i=0;i<7;i++){
        y=96+i*27;
        if(i===S.n&&S.n<7){rr2(12,y-19,158,25,6);ctx.fillStyle='rgba(255,226,122,.85)';ctx.fill();}
        txt(String(DATA[i][0]),44,y,17,'#27323f','center','700');
        txt(String(DATA[i][1]),128,y,17,'#27323f','center','700');
        if(i<S.n)dot(158,y-6,5,'#e2574c');
      }
      txt('Nimbus’s height',16,28,18,'#27323f','left','800');
      /* graph */
      panel(ox-40,40,300,296,'rgba(255,255,255,.9)','#b9c9d6');
      for(i=0;i<=6;i++){
        x=ox+i*10*sx;
        line2(x,oy,x,oy-140*sy,i===0?'#27323f':'#d6dde3',i===0?2.5:1);
        txt(String(i*10),x,oy+22,17,'#27323f','center','700');
      }
      for(i=0;i<=7;i++){
        y=oy-i*20*sy;
        line2(ox,y,ox+60*sx,y,i===0?'#27323f':'#d6dde3',i===0?2.5:1);
        if(i%2===0)txt(String(i*20),ox-8,y+6,17,'#27323f','right','700');
      }
      txt('metres up',ox+4,58,17,'#4c86c6','left','800');
      txt('minutes across',ox+135,334,17,'#4c86c6','center','800');
      if(S.n===0)txt('Press Plot the next row!',ox+135,oy-70,20,'#2a4a6a','center','800');
      /* join */
      if(S.join&&S.n>1){
        ctx.strokeStyle='#e2574c';ctx.lineWidth=3;ctx.lineJoin='round';ctx.beginPath();
        for(i=0;i<S.n;i++){
          x=ox+DATA[i][0]*sx;y=oy-DATA[i][1]*sy;
          if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.stroke();
      }
      /* guide for the newest dot */
      if(S.gt>0&&S.n>0){
        p=ox+DATA[S.n-1][0]*sx;q=oy-DATA[S.n-1][1]*sy;
        line2(ox,oy,p,oy,'#2f9e5a',3,[6,5]);
        line2(p,oy,p,q,'#2f9e5a',3,[6,5]);
      }
      /* dots */
      for(i=0;i<S.n;i++)circ(ox+DATA[i][0]*sx,oy-DATA[i][1]*sy,7,'#e2574c','#7a1f18',2);
      /* read between */
      if(S.between){
        var m=S.read,lim=(S.n-1)*10,hh;
        if(S.n<2||m>lim){
          txt('Plot more dots first',ox+4,80,17,'#a8321f','left','800');
        }else{
          hh=hAt(m);
          p=ox+m*sx;q=oy-hh*sy;
          line2(p,oy,p,q,'#7a3fb0',3,[6,5]);
          line2(p,q,ox,q,'#7a3fb0',3,[6,5]);
          circ(p,q,6,'#7a3fb0','#ffffff',2);
          txt(m+' minutes: '+(m%10===0?'':'about ')+hh+' m',ox+4,82,17,'#7a3fb0','left','800');
        }
      }
    });
    api.cleanup=function(){S.auto=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='lower')return 'You said lower. Yes! At 60 minutes Nimbus is at 40 m. At 30 minutes it was at 120 m.';
      if(E.pred==='higher')return 'You said higher, because it is the last number. Let us check. At 60 minutes Nimbus is at 40 m, and at 30 minutes it was at 120 m. Lower!';
      return 'You said the same. Interesting! Let us check. At 60 minutes Nimbus is at 40 m, and at 30 minutes it was at 120 m. Lower!';
    }},
    {who:'juno',face:'think',say:'Look at the shape. Up, a peak, and then down. In the list I could not see that. In the picture it is easy.'},
    {who:'dot',face:'happy',say:'Each row of the table became one dot. To {{plot}} a row, go across to the minutes, then up to the height. Joined in time order, the dots make a {{line-graph}}.'},
    {who:'gale',face:'cheer',say:'Splendid! Remember, the toy joins the dots with straight lines. The real Nimbus wobbled a little in between. So between dots we say "about", not "exactly".'},
    {who:'pip',face:'wow',say:'The balloon went up and up, and now it is sinking. Fifteen clouds, by the way.'}
  ],
  why:[
    {q:'But WHY do we join the dots in time order?',a:'The line shows what happened next, and time only goes one way, from left to right. Joining by height would give a picture of nothing that really happened.'},
    {q:'But WHY not just read the table?',a:'The picture shows the shape at a glance: rising, the top, then sinking. A list of seven numbers hides that, because you have to compare every pair.'},
    {q:'But WHY can the same height come twice?',a:'Nimbus passed 100 m while going up, and passed 100 m again while coming down. The line crosses the same height on both sides of the peak.'}
  ],
  worked:{intro:'Let us read between two dots, one step at a time.',
    q:'About how high was Nimbus at 15 minutes?',
    steps:['Find 15 across: halfway between 10 and 20.','Go straight up to the line.','Go across to the up line: halfway between 60 m and 100 m.','Halfway between 60 and 100 is 80. About 80 m.'],
    a:'About 80 m'},
  fade:[
    {q:'About how high at 5 minutes?',
      steps:['5 is halfway between 0 and 10.','Up to the line.','Across: halfway between 20 m and 60 m.','About 40 m.'],blank:3,
      ask:{type:'num',q:'About how high, in metres?',a:40,unit:'m',min:0,max:80,step:10,wrong:{'20':'hgt-nearest','60':'hgt-nearest'},hint:'Halfway in time means halfway between 20 and 60.',why:'Halfway between 20 m and 60 m is 40 m.'}},
    {q:'Gale’s second balloon was 10 m up at 0 minutes and 50 m up at 10 minutes, rising steadily. About how high at 5 minutes?',
      steps:['5 minutes is halfway between 0 and 10.','Halfway between 10 m and 50 m is 30 m.'],
      ask:{type:'num',q:'About how high, in metres?',a:30,unit:'m',min:0,max:60,step:10,wrong:{'10':'hgt-nearest','50':'hgt-nearest'},hint:'Halfway between 10 and 50.',why:'Halfway between 10 m and 50 m is 30 m.'}}
  ],
  turn:[
    {type:'teach',c:'hgt-plot',uses:['line-graph'],q:'Nibs says: "The last dot is at 60 minutes, so it is the highest! Squawk." What do you tell him?',
      opts:['No: the highest dot is the one furthest UP',{t:'Yes: the last dot is always highest',m:'hgt-lastbig'},{t:'Join them lowest to highest to find out',m:'hgt-joinorder'}],a:0,
      hint:'Height goes UP the page. Which dot is furthest up?',
      why:'The highest dot is the one furthest up, here at 30 minutes. The last dot only tells us the latest time, and Nimbus had sunk by then.'},
    {c:'hgt-plot',q:'On a graph whose up lines go in 20s, a dot sits on the 4th line above 0. How high is it?',
      opts:['80 m: each line is worth 20',{t:'4 m: each line is worth 1',m:'hgt-scale'},{t:'40 m: each line is worth 10',m:'hgt-scale'}],a:0,
      hint:'Count the lines in 20s: 20, 40, ...',
      why:'Read the scale: 20, 40, 60, 80. The 4th line is 80 m. Each line is worth 20, not 1 and not 10.'},
    {c:'hgt-plot',uses:['plot'],q:'A table row says: 40 minutes, 100 m. Where does the dot go?',
      opts:['Go across to 40, then up to 100',{t:'Go across as far as 100, then up to 40',m:'hgt-swap'},{t:'Go up to 40, then stop there',m:'hgt-swap'}],a:0,
      hint:'Time goes across. Height goes up.',
      why:'Time goes across, so go across to 40. Height goes up, so go up to 100. The dot sits where they meet.'},
    {c:'hgt-between',q:'At which times was Nimbus at 100 m?',
      opts:['Twice: at 20 and 40 minutes',{t:'Only once: at 20 minutes',m:'hgt-onlyonce'},{t:'Only once: at 30 minutes'}],a:0,
      hint:'Look for dots at 100 m on both sides of the peak.',
      why:'Nimbus was at 100 m at 20 minutes, going up, and again at 40 minutes, coming down. A height can come at two times.'},
    {type:'fill',c:'hgt-plot',q:'Join the dots in order of ___.',bank:['time',{t:'height',m:'hgt-joinorder'},'colour'],a:'time',
      hint:'The line should show what happened next.',
      why:'Join the dots in time order, from left to right. Then the line tells the story of what happened.'},
    {type:'num',c:'hgt-between',transfer:true,q:'A sunflower was 20 cm tall on day 0 and 60 cm on day 10, growing steadily. About how tall on day 5?',a:40,unit:'cm',min:0,max:80,step:10,wrong:{'20':'hgt-nearest','60':'hgt-nearest'},
      hint:'Halfway in days, halfway in height.',
      why:'Day 5 is halfway between day 0 and day 10. Halfway between 20 cm and 60 cm is 40 cm.'},
    {type:'num',c:'hgt-between',hard:true,q:'From 20 to 30 minutes Nimbus rose from 100 m to 120 m. How many metres did it rise each minute?',a:2,unit:'m',min:0,max:20,step:1,
      hint:'20 m shared between 10 minutes.',
      why:'120 − 100 = 20 m in 10 minutes. 20 ÷ 10 = 2 m each minute.'}
  ],
  more:[
    {type:'num',c:'hgt-plot',q:'A graph’s height lines go up in 50s. A dot sits on the 3rd line above 0. How high is it, in metres?',a:150,unit:'m',min:0,max:400,step:10,
      why:'The lines read 50, 100, 150. The dot is 150 m high.'},
    {c:'hgt-plot',q:'A tank’s water is 80 cm deep at 2 minutes, 30 cm at 5 and 60 cm at 9. Which dots do you join first?',
      opts:[{t:'Minute 5 to minute 9, lowest first',m:'hgt-joinorder'},'Minute 2 to minute 5, in time order',{t:'Minute 2 to minute 9, deepest first',m:'hgt-joinorder'}],a:1,
      why:'Join dots in time order: 2 minutes, then 5, then 9. That shows what really happened.'},
    {type:'num',c:'hgt-between',q:'A lift was 30 m up at 0 seconds and 90 m up at 10 seconds, rising steadily. About how high at 5 seconds, in metres?',a:60,unit:'m',min:0,max:200,step:10,
      why:'5 seconds is halfway in time. Halfway between 30 m and 90 m is 60 m.'},
    {c:'hgt-between',q:'A drone goes up past 40 m to a top, then comes back to the ground. Is it at 40 m a second time?',
      opts:[{t:'No, each height happens only once',m:'hgt-onlyonce'},'Yes, but only at the very top','Yes, it passes it coming down'],a:2,
      why:'To get back to the ground it must pass 40 m again. The same height comes at two times.'}
  ],
  recall:[
    {c:'tim-24',q:'What is 16:20 in 12-hour time?',
      opts:['4:20 pm, taking away 12',{t:'6:20 pm, by taking away 10',m:'tim-take10'},{t:'4:20 am, early in the morning',m:'tim-am'}],a:0,
      hint:'After midday, take away 12 from the hour.',
      why:'16 − 12 = 4, and it is after midday, so 16:20 is 4:20 pm.'},
    {type:'num',c:'tim-durations',q:'A boat trip runs from 15:40 to 16:05. How many minutes?',a:25,unit:'minutes',min:0,max:70,step:5,wrong:{'65':'tim-hundred'},
      hint:'Count on to 16:00, then on.',
      why:'15:40 to 16:00 is 20 minutes, then 5 more to 16:05. 20 + 5 = 25 minutes.'},
    {c:'qud-four',q:'Which quadrant holds (-1, 3)?',
      opts:['Left and up, the top left',{t:'Right and up, the top right',m:'qud-nosign'},{t:'Left and down, the bottom left',m:'qud-whichquarter'}],a:0,
      hint:'Minus across means left. Up 3 has no minus.',
      why:'Across -1 is left of the clock tower. Up 3 is above it. So it is left and up.'}
  ],
  gadget:{id:'plotting-board',name:'Plotting Board',line:'Seven dots, one shape. Up, a peak, then down.'},
  next:{beats:[
    {who:'gale',face:'worry',say:'Down to 40 m and still sinking. A little gas seeps out of Nimbus all the time.'},
    {who:'juno',face:'think',say:'We need eyes up high. The clock tower has a telescope on its balcony.'},
    {who:'dot',face:'think',say:'It only takes sea-crowns, the brass tokens from Gull Island. We have none.'},
    {who:'pip',face:'cheer',holds:{pip:'shell-token'},say:'I have 20 shell tokens from the beach clean-up! The kiosk on the quay swaps them.'}
  ],teaser:'Shells or sea-crowns?'}
});
})();
