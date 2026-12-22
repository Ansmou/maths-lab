/* Maths Lab, World 4, chapter 1 (room 4.1): Tally the Tombola. Tally marks in gates of five, bar charts and pictograms.
   Toy numbers (fixed ticket order, 32 prizes): stickers 12, bubble pots 9, yo-yos 7, teddies 4. Tally of 12 = 2 gates and 2 sticks.
   Bars: scale 0 to 12. Pictogram: 1 star = 2 prizes, so 6, 4 and a half, 3 and a half, 2. */
(function(){
PL.word({id:'tally',ur:'گنتی کے نشان',w:'tally',say:'TAL-ee',room:'4.1',
  mean:'A way to keep count by drawing one stick for each thing. Every fifth stick goes across the four before it, which makes a gate of 5.',
  ex:'Pip drew 2 gates and 2 sticks for the stickers, so the tally shows 12.',
  root:'From the Latin word talea, a stick. People once cut notches in wooden sticks to count.',
  formal:'A tally is a record of counts made with marks, grouped in fives, used to collect data.'});
PL.word({id:'bar-chart',ur:'بار گراف',w:'bar chart',say:'BAR chart',room:'4.1',
  mean:'A picture of counts. Each thing gets a bar, and the height of the bar on the scale up the side tells you how many.',
  ex:'On the prize chart, the sticker bar is the tallest, so stickers were the most common prize.',
  root:'Bar means a long block. Chart comes from a Latin word for a sheet of paper.',
  formal:'A bar chart shows data as bars of equal width whose heights show the frequencies.'});
PL.word({id:'pictogram',ur:'تصویری گراف',w:'pictogram',say:'PIK-toh-gram',room:'4.1',
  mean:'A chart that uses small pictures instead of bars. A key tells you what one picture is worth.',
  ex:'The key says 1 star is 2 prizes, so 3 stars mean 6 prizes.',
  root:'From the Latin word pictus, painted, and the Greek word gramma, something written.',
  formal:'A pictogram uses symbols to represent data, with a key showing the value of each symbol.'});

NEXT.concept({id:'tly-tally',name:'Tally marks in gates of five',world:'fair',room:'4.1',
  sum:'A tally keeps count with sticks. The fifth stick goes across the four before it, so one gate is 5 and you count in fives.',
  dinner:'A tally shows 3 gates and 2 sticks. How many is that, and how did you count it?',
  home:'Tally how many red cars pass the window in ten minutes. Then count the gates in fives.'});
NEXT.concept({id:'tly-bars',name:'Bar charts and pictograms',world:'fair',room:'4.1',
  sum:'On a bar chart, how high the bar goes on the scale tells you how many. On a pictogram, count the pictures and read the key.',
  dinner:'On a chart where the lines go up in 2s, what does a bar halfway between 4 and 6 show?',
  home:'Draw a bar chart of the fruit in the bowl. Then draw it again as a pictogram with 1 picture = 2 fruits.'});

NEXT.misc({id:'tly-gate4',c:'tly-tally',
  kid:'The line across the four sticks is the fifth stick. A gate is 5, not 4. Count 5, 10, then the loose sticks.',
  parent:'Children count the four upright sticks and treat the line across as a decoration.',
  talk:'Ask: why does the fifth stick lie across the other four? Count a gate and a half together.'});
NEXT.misc({id:'tly-gate6',c:'tly-tally',
  kid:'The line across is the fifth stick, not an extra one. Four sticks and the line make 5 in all, not 6.',
  parent:'Children think a gate is 5 upright sticks plus a line across, so they count 6 for a gate.',
  talk:'Ask: how many sticks did you draw to make one gate? Draw it and count them.'});
NEXT.misc({id:'tly-width',c:'tly-bars',
  kid:'A wider bar does not mean more. Only the height on the scale tells you how many.',
  parent:'Children sometimes compare the size or area of a bar, not its height against the scale.',
  talk:'Ask: if one bar is fat and short and another is thin and tall, which one shows more? Why?'});
NEXT.misc({id:'tly-first',c:'tly-bars',
  kid:'The order of the bars does not matter. The first bar is not the biggest just because it comes first. Check its height.',
  parent:'Children assume the first item in a list is the biggest or the winner.',
  talk:'Ask: if we swapped the first and last bars, would the numbers change?'});
NEXT.misc({id:'tly-scale',c:'tly-bars',
  kid:'When the lines go up in 2s, each line is worth 2, not 1. Read the numbers on the side, not the number of lines.',
  parent:'Children count grid lines as 1 each, even when the axis goes up in 2s or 5s.',
  talk:'Ask: what is the number on the line above this one? So how much is each step worth?'});
NEXT.misc({id:'tly-gap',c:'tly-bars',
  kid:'A bar between two lines is between their numbers. Halfway between 10 and 12 is 11, not 10.',
  parent:'Children read a bar that stops between two lines as the lower line.',
  talk:'Ask: if a bar stops halfway between 6 and 8, what number is that?'});
NEXT.misc({id:'tly-picone',c:'tly-bars',
  kid:'Read the key first. If one picture is worth 2, then 5 pictures are 10, not 5.',
  parent:'Children count the pictures and ignore the key.',
  talk:'Ask: what does one picture stand for here? So how many do 4 pictures stand for?'});
NEXT.misc({id:'tly-total',c:'tly-bars',
  kid:'The tallest bar shows the most common thing, not the total. To get the total, add the heights of all the bars.',
  parent:'Children confuse the tallest bar (the most) with the total of all the bars.',
  talk:'Ask: if the bars are 5, 3 and 2, which is the tallest, and what is the total?'});

NEXT.episode({
  id:'fair-tally',title:'Tally the Tombola',world:'fair',room:'4.1',age:'8+',scene:'fair',sky:'dusk',
  serial:'The Case of the Summer Fair',opener:'A magician says he can predict every game. Can he?',
  concepts:['tly-tally','tly-bars'],words:['tally','bar-chart','pictogram'],
  hook:[
    {who:'narrator',scene:'workshop',say:'It is a warm summer evening. Through the workshop window, the pier below is hung with bunting.'},
    {who:'pip',face:'cheer',say:'The Summer Fair on the pier, tonight! Starring THE GREAT FORTUNATO, who can predict EVERY game!'},
    {who:'dot',face:'think',say:'Every game? Interesting. Let us check.'},
    {who:'narrator',scene:'fair',say:'On the pier, the tombola drum turns. A tombola is a drum full of tickets, and each ticket wins a prize. Every visitor gets one free ticket.'},
    {who:'fortunato',radio:true,face:'smug',say:'Prediction number one! Tonight the tombola gives out more STICKERS than any other prize!'},
    {who:'juno',face:'think',say:'This needs a code name. I am thinking. Meanwhile, every prize that comes out of the drum, we write down.'},
    {who:'pip',face:'worry',say:'Easy! I will keep it all in my head. A sticker, a bubble pot, a yo-yo, a sticker... a teddy... a sticker... Wait. Was that the ninth?'},
    {who:'nibs',face:'smug',say:'Nine, ten, fish. Squawk.'},
    {who:'dot',face:'think',say:'How can we keep count of every prize, and see which one wins most?'}
  ],
  predict:{q:'Will Fortunato be right: do stickers win most?',c:'tly-bars',truth:'yes',opts:[
    {k:'yes',label:'Yes, stickers win most',icon:ART.prop('tombola')},
    {k:'teddy',label:'No, teddies win most',icon:'<svg viewBox="0 0 100 100"><circle cx="30" cy="26" r="12" fill="#a8703a"/><circle cx="70" cy="26" r="12" fill="#a8703a"/><circle cx="50" cy="56" r="32" fill="#c08a4e"/><circle cx="40" cy="50" r="4" fill="#3b2a1d"/><circle cx="60" cy="50" r="4" fill="#3b2a1d"/><ellipse cx="50" cy="66" rx="10" ry="7" fill="#e8c9a0"/></svg>'},
    {k:'same',label:'No, every prize comes up the same',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="52" font-weight="700" text-anchor="middle" fill="#17395c">=</text></svg>'}]},
  toyTip:'Press Draw a ticket to pull one ticket. Or press Draw them all to watch all of them. Then switch on Make the bars and Show as pictures.',
  toy:function(api){
    var S=api.state;
    var ORDER='SBYSTSBSYBSSYTBSBYSTBSYBSYSBTSYB',LET='SBYT';
    var NAMES=['Stickers','Bubbles','Yo-yos','Teddies'];
    var COLS=['#f2b134','#5aa9e6','#e2574c','#a8703a'];
    S.n=0;S.cnt=[0,0,0,0];S.last=-1;S.flash=0;S.auto=false;S.acc=0;S.bars=false;S.pics=false;S.t=0;S.done=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function reset(){S.n=0;S.cnt=[0,0,0,0];S.last=-1;S.flash=0;S.auto=false;S.acc=0;S.done=false;}
    function draw1(){
      if(S.n>=32)return false;
      var k=LET.indexOf(ORDER.charAt(S.n));
      S.cnt[k]++;S.n++;S.last=k;S.flash=.5;snd('tap');
      if(S.n===32){
        S.done=true;S.auto=false;snd('ding');
        api.ran({total:32,stickers:S.cnt[0],bubbles:S.cnt[1],yoyos:S.cnt[2],teddies:S.cnt[3]});
        api.say(S.cnt[0]+' stickers: the most!','juno');
      }
      return true;
    }
    api.button('Draw a ticket',function(){S.auto=false;if(!draw1())snd('thud');});
    api.button('Draw them all ▶',function(){
      if(S.n>=32){snd('thud');return;}
      S.auto=true;S.acc=0;snd('whoosh');
    },'go big');
    api.toggle('Make the bars',function(on){S.bars=on;});
    api.toggle('Show as pictures',function(on){S.pics=on;});
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      S.t+=dt;if(S.flash>0)S.flash-=dt;
      if(!S.auto)return;
      S.acc+=dt;
      while(S.acc>=.15&&S.n<32){S.acc-=.15;draw1();}
      if(S.n>=32)S.auto=false;
    });

    function sticks(x,y,c){
      var g=Math.floor(c/5),r=c%5,i,j,xx=x;
      for(i=0;i<g;i++){
        for(j=0;j<4;j++)line2(xx+j*9,y-14,xx+j*9,y+14,'#17395c',3);
        line2(xx-5,y+9,xx+32,y-9,'#c0392b',3);
        xx+=46;
      }
      for(j=0;j<r;j++)line2(xx+j*9,y-14,xx+j*9,y+14,'#17395c',3);
    }
    function star(cx,cy,r,half){
      ctx.save();
      if(half){ctx.beginPath();ctx.rect(cx-r-1,cy-r-1,r+1,2*r+2);ctx.clip();}
      ctx.beginPath();
      for(var i=0;i<10;i++){
        var rad=i%2?r*0.45:r,a=-Math.PI/2+i*Math.PI/5;
        ctx.lineTo(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);
      }
      ctx.closePath();ctx.fillStyle='#f2b134';ctx.fill();ctx.strokeStyle='#c98a22';ctx.lineWidth=2;ctx.stroke();
      ctx.restore();
    }
    function Yb(v){return 300-v*20;}

    api.onDraw(function(){
      var i,v,y;
      ctx.fillStyle='#fff7e6';ctx.fillRect(0,0,520,340);
      txt(S.n+' of 32 drawn',510,26,17,'#17395c','right','800');
      if(S.pics){
        for(i=0;i<4;i++){
          y=62+i*62;
          txt(NAMES[i],12,y+6,17,'#17395c','left','800');
          var c=S.cnt[i],full=Math.floor(c/2),k;
          for(k=0;k<full;k++)star(140+k*34,y,14,false);
          if(c%2)star(140+full*34,y,14,true);
          if(S.done)txt(c%2?(full+'½'):String(full),360,y+8,22,'#17395c','left','800');
        }
        star(30,316,12,false);
        txt('= 2 prizes',54,322,17,'#17395c','left','800');
        txt('half star = 1 prize',250,322,17,'#17395c','left','700');
      }else if(S.bars){
        for(v=0;v<=12;v++){
          line2(60,Yb(v),500,Yb(v),v%2?'#efe6d2':'#d9ccae',v%2?1:2);
          if(v%2===0)txt(String(v),50,Yb(v)+6,17,'#17395c','right','700');
        }
        line2(60,Yb(0),60,Yb(12),'#17395c',3);
        for(i=0;i<4;i++){
          var bx=95+i*105,h=S.cnt[i]*20;
          if(h>0){rr2(bx,Yb(0)-h,56,h,4);ctx.fillStyle=COLS[i];ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();}
          txt(NAMES[i],bx+28,326,17,'#17395c','center','800');
          if(S.done)txt(String(S.cnt[i]),bx+28,Yb(S.cnt[i])-8,22,'#17395c','center','800');
        }
      }else{
        /* the drum */
        var sp=S.flash>0?Math.sin(S.t*30)*3:0;
        circ(55,170+sp,40,'#f2c230','#c98a22',3);
        line2(20,160+sp,90,160+sp,'#e2574c',8);line2(20,182+sp,90,182+sp,'#e2574c',8);
        txt('Tombola',55,238,17,'#17395c','center','800');
        if(S.last>=0)txt(NAMES[S.last],55,264,17,COLS[S.last]==='#f2b134'?'#a06a10':'#17395c','center','800');
        for(i=0;i<4;i++){
          y=62+i*62;
          txt(NAMES[i],104,y+6,17,'#17395c','left','800');
          sticks(190,y,S.cnt[i]);
          if(S.done)txt(String(S.cnt[i]),440,y+8,22,'#17395c','left','800');
        }
      }
    });
    api.cleanup=function(){S.auto=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='yes')return 'You said stickers win most. Let us check the tally, so we know for certain.';
      if(E.pred==='teddy')return 'You said teddies win most. Interesting! Let us check the tally.';
      return 'You said every prize comes up the same. Interesting! Let us check the tally.';
    }},
    {who:'dot',face:'think',say:'A {{tally}} keeps count: one stick for each prize. The fifth stick goes ACROSS the four before it, which makes a gate of 5. So you count in fives.'},
    {who:'juno',face:'smug',say:function(E){
      var L=E.last||{};
      if(L.stickers===12)return 'The stickers came to 12: that is 2 gates and 2 sticks, so 5, 10, 11, 12. Bubble pots 9, yo-yos 7, teddies 4. Pip stopped counting at nine. The tally never forgets.';
      return 'Stickers are 12: 2 gates and 2 sticks, so 5, 10, 11, 12. Bubble pots are 9, yo-yos 7 and teddies 4. Pip stopped counting at nine. The tally never forgets.';
    }},
    {who:'dot',face:'happy',say:'A {{bar-chart}} turns each count into a bar. The numbers up the side are the scale, and the height of a bar says how many. The sticker bar is the tallest. The teddy bar is the shortest.'},
    {who:'pip',face:'wow',say:'The bubbles bar stops halfway between two numbers on the side. That is 9, right between 8 and 10!'},
    {who:'dot',face:'think',say:'A {{pictogram}} uses little pictures. Its key tells you what one picture is worth. Here 1 star is 2 prizes, so half a star is 1 prize.'},
    {who:'juno',face:'think',say:'Stickers are 6 stars. Bubble pots are 4 and a half. Yo-yos are 3 and a half. Teddies are 2.'},
    {who:'nibs',face:'smug',say:'I want a pictogram of fish. Key: 1 fish picture = 2 fish. Then I eat the pictures. Squawk.'}
  ],
  why:[
    {q:'But WHY do we draw the fifth stick across?',a:'So that you can count in fives. Each gate is 5. You count 5, 10, and then the loose sticks, instead of counting every stick one by one.'},
    {q:'But WHY do bars need numbers up the side?',a:'Without numbers you can see which bar is taller, but not how many it shows. The scale turns the height into a real count.'},
    {q:'But WHY can a pictogram show half a star?',a:'One star is 2 prizes, so half a star is 1 prize. That is how a count like 9 or 7 can sit on a chart where each star is 2.'}
  ],
  worked:{intro:'Let us count the tombola’s second hour together.',
    q:'The tombola’s second hour. Stickers: 2 gates and 1 stick. Bubbles: 1 gate and 2 sticks. Yo-yos: 4 sticks. Teddies: 3 sticks. How many prizes in all?',
    steps:['Stickers: 5, 10, then 1 more = 11.','Bubbles: 5, then 2 more = 7.','Yo-yos and teddies have no gates: 4 and 3.','Add them: 11 + 7 + 4 + 3 = 25.'],
    a:'25 prizes'},
  fade:[
    {q:'Hook-a-duck prizes: whistles 2 gates and 3 sticks, balls 1 gate and 1 stick, kazoos 2 sticks. How many prizes?',
      steps:['Whistles: 5, 10, then 3 more = 13.','Balls: 5, then 1 more = 6.','Kazoos: 2.','13 + 6 + 2 = 21.'],blank:0,
      ask:{type:'num',q:'How many whistles?',a:13,min:0,max:20,step:1,wrong:{'11':'tly-gate4','15':'tly-gate6'},hint:'Each gate is 5. Count 5, 10, then the sticks.',why:'Two gates are 10, and 3 more sticks make 13.'}},
    {q:'Coconut shy: hits 3 gates; misses 2 gates and 4 sticks. How many throws in all?',
      steps:['Hits: 5, 10, 15.','Misses: 5, 10, then 4 more = 14.','15 + 14 = 29.'],
      ask:{type:'num',q:'How many throws in all?',a:29,min:0,max:40,step:1,wrong:{'24':'tly-gate4','34':'tly-gate6'},hint:'Count each group in fives, then add hits and misses.',why:'Hits are 15 and misses are 14, so 15 + 14 = 29.'}}
  ],
  turn:[
    {type:'teach',c:'tly-tally',q:'Nibs says: "A gate is 4 sticks and a line for decoration, so a gate is 4! Squawk." What do you tell him?',
      opts:['The line is a stick too, so a gate is 5',{t:'Yes, it is decoration: a gate is 4',m:'tly-gate4'},{t:'5 sticks and a line across: it is 6',m:'tly-gate6'}],a:0,
      why:'A gate is 4 sticks with the fifth stick drawn across them. So one gate is 5.'},
    {type:'num',c:'tly-tally',q:'Yo-yos later: 2 gates and 3 sticks. How many yo-yos?',a:13,min:0,max:20,step:1,wrong:{'11':'tly-gate4','15':'tly-gate6'},hint:'Count the gates in fives, then add the sticks.',
      why:'Two gates are 5 and 5, which is 10. Then 3 more sticks make 13.'},
    {c:'tly-bars',q:'On the prize poster the lines go up in 2s. The hoopla bar stops halfway between 10 and 12. How many?',
      opts:['11, halfway from 10 to 12',{t:'10, the line below it',m:'tly-gap'},{t:'5 and a half, counting lines',m:'tly-scale'}],a:0,
      why:'Halfway between 10 and 12 is 11. Read the numbers on the side, not the lines.'},
    {c:'tly-bars',q:'A pictogram key says one star = 2 prizes. The balloon row has 5 stars. How many balloons?',
      opts:['10 balloons, 2 for each star',{t:'5 balloons, one for each star',m:'tly-picone'},{t:'7 balloons, 2 more than 5'}],a:0,
      why:'Each star is worth 2, so 5 stars are 2 + 2 + 2 + 2 + 2 = 10 balloons.'},
    {type:'fill',c:'tly-bars',q:'To find how many prizes there are in all, you ___ the heights of all the bars.',bank:['add',{t:'pick the tallest of',m:'tly-total'},'subtract'],a:'add',
      why:'The total is all the bars together, so you add their heights. The tallest bar only shows which is most.'},
    {c:'tly-bars',transfer:true,q:'An ice-cream van’s bar chart: the vanilla bar is first and wide. The mint bar is last, thin and taller. Which sold more?',
      opts:['Mint: its bar is the taller one',{t:'Vanilla: its bar is wider',m:'tly-width'},{t:'Vanilla: it comes first',m:'tly-first'}],a:0,
      why:'Only the height on the scale shows how many. The width and the place in the row do not matter.'},
    {type:'num',c:'tly-tally',transfer:true,q:'A bird-watcher’s tally of robins in a park: 2 gates and 1 stick. How many robins?',a:11,min:0,max:20,step:1,wrong:{'9':'tly-gate4','13':'tly-gate6'},hint:'Two gates make 10.',
      why:'Two gates are 10. One more stick makes 11 robins.'}
  ],
  more:[
    {type:'num',c:'tly-tally',q:'Bilal tallies 23 cars. How many full gates does Bilal draw?',a:4,unit:'gates',min:0,max:12,step:1,wrong:{'5':'tly-gate4'},
      why:'Each gate is 5. Four gates make 20, and the other 3 cars are loose sticks.'},
    {c:'tly-tally',q:'A tally has 3 gates and no loose sticks. How many is that?',
      opts:[{t:'12, as each gate is 4',m:'tly-gate4'},'15, as each gate is 5',{t:'18, as each gate is 6',m:'tly-gate6'}],a:1,
      why:'A gate is 4 sticks and 1 across, which is 5. Count 5, 10, 15.'},
    {type:'num',c:'tly-bars',q:'On a pictogram, 1 picture = 2 books. A row shows 6 and a half pictures. How many books?',a:13,unit:'books',min:0,max:30,step:1,wrong:{'6':'tly-picone'},
      why:'6 whole pictures are 12 books. Half a picture is 1 more book: 13.'},
    {c:'tly-bars',q:'A bar chart of pets shows 6 cats, 4 dogs and 2 fish. How many pets in all?',
      opts:[{t:'6, the tallest bar',m:'tly-total'},'3, the number of bars','12, the bars added'],a:2,
      why:'The total is all the bars added together: 6 + 4 + 2 = 12.'}
  ],
  recall:[
    {c:'mul-multiple',q:'Gates make us count in fives. Which list shows multiples of 5, the 5 times table?',
      opts:['5, 10, 15, 20, and so on',{t:'1 and 5, because they divide into 5',m:'mul-factor'},{t:'5, 10, 15, and then they stop',m:'mul-stop'}],a:0,
      why:'Multiples of 5 go on forever: 5, 10, 15, 20 and on. Factors are numbers that divide into 5.'},
    {c:'plv-groups',q:'A box holds 100 beads. You have 1 box, 3 bags of 10 beads and 2 loose beads. How many beads?',
      opts:['132 beads',{t:'100302 beads',m:'plv-chunks'},{t:'231 beads',m:'plv-backwards'}],a:0,
      why:'1 hundred, 3 tens and 2 ones make 100 + 30 + 2 = 132.'},
    {c:'neg-below',q:'The pier thermometer reads -4 °C on one night and -1 °C on another. Which night is colder?',
      opts:['-4 °C, as it is further below zero',{t:'-1 °C, because 1 is smaller than 4',m:'neg-bigger'},{t:'They are the same, both are below zero'}],a:0,
      why:'The further below zero, the colder. -4 is further below zero than -1.'}
  ],
  gadget:{id:'tally-board',name:'Tally Board',line:'Four sticks and a gate. Pip has stopped counting in his head. Mostly.'},
  next:{beats:[
    {who:'narrator',scene:'prizetent',say:'The bar chart goes up on the prize-tent wall. The sticker bar is the tallest, at 12.'},
    {who:'pip',face:'wow',say:'Fortunato was right! He really CAN predict!'},
    {who:'juno',face:'think',say:'Or he looked at the prize table. It was piled with stickers and had only a few teddies. Operation Top Hat begins.'},
    {who:'fortunato',radio:true,face:'smug',say:'Prediction number two, my dear detectives! Every visitor tonight likes boats or kites. EVERY one!'}
  ],teaser:'Boats, kites, both or neither?'}
});
})();
