/* Maths Lab, World 6, chapter 2 (room 6.2): Double the Recipe. A ratio compares amounts in parts; to make more, multiply EVERY amount.
   Toy numbers: trays 1..4 -> flour 3, 6, 9, 12; sugar 1, 2, 3, 4; eggs 2, 4, 6, 8; buns 6, 12, 18, 24; flour : sugar is always 3 : 1 (just right).
   Nibs's way (from 1 tray, each extra tray adds 1 scoop and 1 egg): trays 2, 3, 4 -> flour 4, 5, 6; sugar 2, 3, 4; eggs 3, 4, 5; too sweet.
   The toy treats every scoop as the same size, and keeps 6 buns a tray in both ways. */
(function(){
PL.word({id:'ratio',w:'ratio',say:'RAY-shee-oh',room:'6.2',
  mean:'A way to compare amounts in parts. 3 scoops of flour for every 1 scoop of sugar is the ratio 3 : 1, read "3 to 1". The order matters: flour first.',
  ex:'Pip’s dough has 6 scoops of flour and 2 of sugar. That is still the ratio 3 : 1.',
  root:'From a Latin word for "counting up" or "working out".',
  formal:'A ratio compares two or more quantities, written with a colon, like 3 : 1. Equal ratios come from multiplying every part by the same number.'});

NEXT.concept({id:'rat-parts',name:'A ratio compares parts',world:'recipe',room:'6.2',
  sum:'A ratio compares amounts in parts. 3 scoops of flour for every 1 scoop of sugar is written 3 : 1 and read "3 to 1". The order matters: flour first, then sugar.',
  dinner:'Squash is mixed 1 : 4, squash to water. Which one is there more of? What would 4 : 1 taste like?',
  home:'Mix squash and water as 1 : 4 and taste it. Then mix 1 : 2 and talk about which is stronger and why the order matters.'});
NEXT.concept({id:'rat-scale',name:'Make more: multiply every amount',world:'recipe',room:'6.2',
  sum:'To make a bigger batch that tastes the same, multiply EVERY amount by the same number. Two trays means double the flour, the sugar and the eggs. Adding the same to each changes the taste.',
  dinner:'A pancake recipe for 2 people uses 1 egg and 2 cups of milk. How much do you need for 6 people? How did you scale it?',
  home:'Bake a recipe once, then double every amount together. Check that nothing was left out or only partly doubled.'});

NEXT.misc({id:'rat-addsame',c:'rat-scale',
  kid:'Adding one more scoop of each is not the same as making two trays. It changes the ratio: 4 : 2 has only 2 flour for every 1 sugar. To keep the taste, multiply every amount.',
  parent:'Children think "the same change to everything" is fair, so they add instead of multiplying.',
  talk:'Ask: 1 spoon of sugar to 3 of flour. If you add 1 to each, is the sugar still a small part? Try it.'});
NEXT.misc({id:'rat-onlyone',c:'rat-scale',
  kid:'You cannot scale only one ingredient. Doubling the flour and leaving the sugar alone changes the ratio. Every amount gets multiplied by the same number.',
  parent:'Children scale the main ingredient and forget the rest.',
  talk:'Ask: for double pancakes, we double the milk. What about the eggs? What goes wrong if we forget them?'});
NEXT.misc({id:'rat-order',c:'rat-parts',
  kid:'The order matters. Flour to sugar is 3 : 1. Sugar to flour would be 1 : 3, which is a very different mix.',
  parent:'Children treat a ratio as an unordered pair of numbers.',
  talk:'Ask: orange squash to water is 1 : 4. Which is the watery one, 1 : 4 or 4 : 1?'});
NEXT.misc({id:'rat-partwhole',c:'rat-parts',
  kid:'3 : 1 does not say "1 out of 3". It says 1 scoop of sugar for every 3 scoops of flour. Sugar is 1 part and flour is 3 parts, so there are 4 parts in all.',
  parent:'Children read a ratio as a part out of a whole, as with fractions.',
  talk:'Ask: 3 scoops of flour and 1 of sugar. How many scoops are in the bowl altogether?'});
NEXT.misc({id:'rat-taste',c:'rat-scale',
  kid:'A bigger batch with the same ratio tastes the same. 9 : 3 and 6 : 2 both have 3 flour for every 1 sugar, so neither is sweeter.',
  parent:'Children think more of each ingredient, or a bigger batch, changes the taste.',
  talk:'Ask: one cup of squash with 4 cups of water, or two cups of squash with 8 cups of water. Which is stronger?'});
NEXT.misc({id:'rat-sharehalf',c:'rat-parts',
  kid:'A ratio does not share half and half. In 3 : 1 there are 4 parts in all. Share the total by 4, then take 3 parts for flour.',
  parent:'Children split a total equally between the two amounts, ignoring the ratio.',
  talk:'Ask: 20 scoops in the ratio 3 : 1. If it were split half and half, how many would flour get? Is that 3 : 1?'});

NEXT.episode({
  id:'alg-ratio',title:'Double the Recipe',world:'recipe',room:'6.2',age:'8+',scene:'bakery',guest:'crumb',
  concepts:['rat-parts','rat-scale'],words:['ratio'],
  hook:[
    {who:'narrator',say:'At the bakery counter, three bowls wait for line 2. Nibs has already tipped one extra scoop into each: 4 flour, 2 snow sugar and 3 eggs.'},
    {who:'crumb',face:'worry',say:'One tiny test bun, a taste, and oh dear! Too sweet! Far too sweet, my little dumplings!'},
    {who:'pip',face:'worry',say:'But we added the same to everything: one more scoop each. That is fair!'},
    {who:'nibs',face:'smug',say:'One more of each is fair. I would also like one more fish. Squawk.'},
    {who:'narrator',say:'Madame Crumb claps her hands, and flour puffs up like a tiny snowstorm. Dot taps the page: 3 scoops of flour for every 1 of sugar.'},
    {who:'dot',face:'think',say:'Let’s test it. Every scoop here is the same size, so we can count scoops. Flour first, then sugar, then eggs.'},
    {who:'juno',face:'think',say:'Riddle me this. One tray tastes right, so two trays must taste the same. How do we make two trays that taste like one?'}
  ],
  predict:{q:'Two trays: what goes in the bowl?',c:'rat-scale',truth:'double',opts:[
    {k:'double',label:'Double it all: 6 flour, 2 sugar',icon:ART.prop('recipe-scaler')},
    {k:'plus1',label:'One more of each: 4 flour, 2 sugar',icon:ART.prop('bun'),m:'rat-addsame'},
    {k:'flour',label:'Double the flour: 6 flour, 1 sugar',icon:ART.prop('bun'),m:'rat-onlyone'}]},
  toyTip:'Pick 1 to 4 trays, try Nibs’s way, show the parts, then press Bake and taste.',
  toy:function(api){
    var S=api.state;
    S.t=1;S.nibs=false;S.parts=false;S.mix=false;S.mt=0;S.tasted=false;S.nx=260;S.tgt=260;S.time=0;
    var PAL=['#e8963a','#4aa36b','#c85a9b','#4a7fd0'];
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function amounts(){
      var t=S.t;
      if(S.nibs)return {flour:3+(t-1),sugar:1+(t-1),eggs:2+(t-1),buns:6*t};
      return {flour:3*t,sugar:t,eggs:2*t,buns:6*t};
    }
    function tasteOf(a){var r=a.flour/a.sugar;return r<3?'too sweet':(r>3?'not sweet enough':'just right');}
    function reset(){S.mix=false;S.mt=0;S.tasted=false;S.nx=260;S.tgt=260;}
    function finish(){
      var a=amounts(),tk=tasteOf(a),r=a.flour/a.sugar;
      S.mix=false;S.tasted=true;S.tgt=clamp(260+(r-3)*160,40,480);
      if(tk==='just right'){snd('ding');api.say('Just right! '+a.flour+' flour and '+a.sugar+' sugar is still 3 flour for every 1 sugar.','dot');}
      else{snd('boing');api.say('Too sweet! '+a.flour+' flour to '+a.sugar+' sugar is less than 3 flour for every 1 sugar.','dot');}
      api.ran({trays:S.t,flour:a.flour,sugar:a.sugar,eggs:a.eggs,buns:a.buns,nibs:S.nibs,taste:tk});
    }
    api.stepper('Trays',1,4,1,function(v){S.t=v;reset();});
    api.toggle('Nibs’s way: one more of each',function(on){S.nibs=on;reset();});
    api.toggle('Show the parts',function(on){S.parts=on;});
    api.button('Bake and taste ▶',function(){
      if(S.mix){snd('tap');return;}
      S.mix=true;S.mt=0;S.tasted=false;snd('whoosh');
    },'go big');
    api.button('Start again',function(){reset();snd('tap');});

    api.onTick(function(dt){
      S.time+=dt;
      if(S.mix){
        S.mt+=dt;
        S.nx=260+Math.sin(S.mt*14)*70*(1-Math.min(1,S.mt/1.5));
        if(S.mt>=1.5)finish();
      }else if(S.tasted){
        S.nx+=(S.tgt-S.nx)*Math.min(1,dt*6);
      }
    });

    function bowl(cx,name,n,kind){
      var i,col,row,x,y,g;
      ctx.beginPath();ctx.ellipse(cx,120,62,36,0,0,Math.PI);ctx.closePath();
      ctx.fillStyle='#c98a52';ctx.fill();ctx.strokeStyle='#8a5a34';ctx.lineWidth=3;ctx.stroke();
      for(i=0;i<n;i++){
        col=i%4;row=Math.floor(i/4);
        x=cx-27+col*18;y=112-row*18;
        if(kind==='egg'){
          ctx.fillStyle='#f4e3c3';ctx.beginPath();ctx.ellipse(x,y,8,10,0,0,Math.PI*2);ctx.fill();
          ctx.strokeStyle='#a98a5a';ctx.lineWidth=2;ctx.stroke();
        }else{
          g=(kind==='flour')?Math.floor(i/3):i;
          if(S.parts)circ(x,y,8,PAL[g%4],'#3b2a1d',2);
          else if(kind==='flour')circ(x,y,8,'#fdfbf3','#b9a98a',2);
          else circ(x,y,8,'#e8f4ff','#5aa0d8',2);
        }
      }
      txt(name+': '+n,cx,180,17,'#5a3a1e','center','800');
    }
    api.onDraw(function(){
      var a=amounts(),i,x,y,gr;
      gr=ctx.createLinearGradient(0,0,0,340);gr.addColorStop(0,'#fff1dc');gr.addColorStop(1,'#f3d3a4');
      ctx.fillStyle=gr;ctx.fillRect(0,0,520,340);
      txt('Trays: '+S.t+' ('+a.buns+' buns)'+(S.nibs?' · Nibs’s way':''),260,24,17,'#5a3a1e','center','800');
      bowl(90,'Flour',a.flour,'flour');
      bowl(260,'Sugar',a.sugar,'sugar');
      bowl(430,'Eggs',a.eggs,'egg');
      if(S.parts)txt('flour : sugar = '+a.flour+' : '+a.sugar,260,202,17,'#17395c','center','800');
      panel(100,210,320,56,'#e2b377','#8a5a34');
      for(i=0;i<a.buns;i++){
        x=260-7-(Math.min(12,a.buns)-1)*10.35+(i%12)*20.7;y=227+Math.floor(i/12)*22;
        circ(x+7,y,8,'#fffaf0','#c9b28a',2);
      }
      if(S.mix){
        x=260+Math.cos(S.mt*7)*180;y=52+Math.sin(S.mt*14)*4;
        line2(x,y,x+22,y-24,'#a0652c',5);
        circ(x,y,9,'#b9773a','#6b4220',2);
      }
      ctx.fillStyle='#f2a0a0';ctx.fillRect(20,288,160,20);
      ctx.fillStyle='#9ad59a';ctx.fillRect(180,288,160,20);
      ctx.fillStyle='#f2d28a';ctx.fillRect(340,288,160,20);
      ctx.strokeStyle='#5a3a1e';ctx.lineWidth=2;ctx.strokeRect(20,288,480,20);
      ctx.fillStyle=(S.mix||S.tasted)?'#3b2a1d':'#9a9a9a';
      ctx.beginPath();ctx.moveTo(S.nx-9,268);ctx.lineTo(S.nx+9,268);ctx.lineTo(S.nx,288);ctx.closePath();ctx.fill();
      txt('too sweet',100,330,17,'#5a3a1e','center','800');
      txt('just right',260,330,17,'#5a3a1e','center','800');
      txt('not sweet enough',420,330,17,'#5a3a1e','center','800');
    });
    api.cleanup=function(){S.mix=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='double')return 'You said double it all. Yes! Two trays: 6 flour, 2 sugar and 4 eggs. It tastes just right.';
      if(E.pred==='plus1')return 'You said one more of each. Interesting! Two trays that way: 4 flour, 2 sugar and 3 eggs. It tasted too sweet.';
      return 'You said double only the flour. Interesting! The recipe has 3 flour for every 1 sugar, so doubling the flour alone would leave too little sugar. Doubling everything is the way.';
    }},
    {who:'crumb',face:'cheer',say:'Double everything: 6 flour, 2 sugar, 4 eggs! Flour, sugar, eggs, la la la! Three to one, and the buns are done!'},
    {who:'dot',face:'think',say:'Look at 6 : 2. It still has 3 flour for every 1 sugar. But Nibs’s 4 : 2 has only 2 flour for every 1 sugar, so there is too much sugar.'},
    {who:'dot',face:'happy',say:'Comparing amounts in parts is called a {{ratio}}. We write 3 : 1 and read it "3 to 1". Flour comes first, so the order matters.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! Three trays is 9 : 3, and that is still 3 to 1! Just more parts, the same taste!'},
    {who:'nibs',face:'smug',say:'My favourite ratio is 5 fish to 0 chips. Squawk.'}
  ],
  why:[
    {q:'But WHY does adding one more of each go wrong? It is the same for every bowl!',a:'One more sugar doubles the sugar, but one more flour is a small change to 3. So the mix has too much sugar: 4 : 2 is only 2 flour for every 1 sugar.'},
    {q:'But WHY does the order matter? Is 3 : 1 the same as 1 : 3?',a:'No. 3 : 1 is flour first: 3 flour for 1 sugar. 1 : 3 would be 1 flour for 3 sugar. That would make sugar-mountain buns!'},
    {q:'But WHY does a bigger batch not taste sweeter?',a:'9 : 3 has 3 flour for every sugar, just like 3 : 1. It is the same parts, only more of them. It is like the folding trick for {{equivalent-fractions}}: multiply every number by the same amount.'}
  ],
  worked:{q:'Pancakes for 4 people use 2 eggs and 3 cups of milk. How much for 8 people?',
    steps:['8 people is 2 lots of 4 people.','So double every amount.','Eggs: 2 + 2 = 4. Milk: 3 + 3 = 6.'],a:'4 eggs and 6 cups of milk'},
  fade:[
    {q:'Lemonade for 1 jug: 2 lemons and 5 spoons of sugar. How much for 3 jugs?',
      steps:['3 jugs is 3 lots of 1 jug.','Lemons: 2 + 2 + 2 = 6.','Sugar: 5 + 5 + 5 = 15.'],blank:2,
      ask:{type:'num',q:'How many spoons of sugar?',a:15,min:0,max:20,step:1,wrong:{'7':'rat-addsame','5':'rat-onlyone'},hint:'Each jug needs 5 spoons.',why:'3 jugs, 5 spoons each: 5 + 5 + 5 = 15.'}},
    {q:'Fruit salad for 2 bowls: 3 apples and 1 melon. How much for 6 bowls?',
      steps:['6 bowls is 3 lots of 2 bowls.','Apples: 3 + 3 + 3 = 9.'],
      ask:{type:'num',q:'How many apples?',a:9,min:0,max:20,step:1,wrong:{'7':'rat-addsame','3':'rat-onlyone'},hint:'6 bowls is 3 lots of 2 bowls.',why:'3 lots of 3 apples: 3 + 3 + 3 = 9.'}}
  ],
  turn:[
    {type:'teach',c:'rat-scale',q:'Nibs says: "Two trays? One more scoop of everything: 4 flour, 2 sugar! Squawk." What do you tell him?',
      opts:['Double it all: 6 flour, 2 sugar',{t:'Yes: one more of each is fair',m:'rat-addsame'},{t:'Double the sugar only: 3 and 2',m:'rat-onlyone'}],a:0,
      why:'One extra sugar doubles the sugar but only nudges the flour. Doubling everything keeps 3 flour for every 1 sugar: 6 and 2.'},
    {type:'num',c:'rat-scale',q:'Hot chocolate: 1 mug needs 2 spoons of cocoa. How many spoons for 4 mugs?',a:8,unit:'spoons',min:0,max:20,step:1,wrong:{'5':'rat-addsame'},hint:'Each mug needs 2 spoons.',
      why:'4 mugs, 2 spoons each: 2 + 2 + 2 + 2 = 8 spoons.'},
    {c:'rat-parts',uses:['ratio'],q:'Flour to sugar is the ratio 3 : 1. What does the 1 stand for?',
      opts:['1 sugar for every 3 flour',{t:'1 scoop of flour in the bowl',m:'rat-order'},{t:'Sugar is 1 out of 3 scoops',m:'rat-partwhole'}],a:0,
      why:'Flour is first, so the 3 is flour and the 1 is sugar: 1 scoop of sugar for every 3 scoops of flour. There are 4 scoops in all, not 3.'},
    {type:'fill',c:'rat-scale',q:'To make 3 trays, multiply ___ amount by 3.',bank:['every',{t:'the biggest',m:'rat-onlyone'},'no'],a:'every',
      why:'Every amount gets multiplied by 3, the flour, the sugar and the eggs. Then the taste stays the same.'},
    {c:'rat-scale',q:'Juno’s dough: 9 flour, 3 sugar. Pip’s: 6 flour, 2 sugar. Which is sweeter?',
      opts:['Neither: both are 3 : 1',{t:'Juno’s: it has more sugar',m:'rat-taste'},{t:'Pip’s: it is smaller'}],a:0,
      why:'9 : 3 and 6 : 2 both have 3 flour for every 1 sugar. A bigger batch with the same ratio tastes the same.'},
    {c:'rat-scale',transfer:true,q:'Sky-blue paint: 2 pots of blue for every 1 pot of white. A big wall needs 6 pots of blue. How much white?',
      opts:['3 pots of white',{t:'5 pots of white',m:'rat-addsame'},{t:'Just 1 pot of white',m:'rat-onlyone'}],a:0,
      why:'6 blue is 3 lots of 2 blue, so use 3 lots of 1 white: 3 pots.'},
    {type:'num',c:'rat-parts',hard:true,q:'Madame Crumb has 20 scoops to split into flour and sugar in the ratio 3 : 1. How many scoops of flour?',a:15,unit:'scoops',min:0,max:20,step:1,wrong:{'10':'rat-sharehalf'},hint:'3 + 1 = 4 parts.',
      why:'20 ÷ 4 = 5 scoops in each part. Flour is 3 parts: 3 × 5 = 15.'}
  ],
  more:[
    {c:'rat-parts',q:'A necklace has 5 red beads for every 2 blue beads. What is the ratio of red to blue?',
      opts:[{t:'2 : 5',m:'rat-order'},'5 : 2',{t:'5 : 7',m:'rat-partwhole'}],a:1,
      why:'Red is said first, so its number goes first: 5 : 2. The 7 would be all the beads in one group.'},
    {type:'num',c:'rat-parts',q:'A snack mix is nuts to raisins 4 : 1. You make 30 scoops in all. How many scoops are nuts?',a:24,unit:'scoops',min:0,max:50,step:1,wrong:{'15':'rat-sharehalf'},hint:'How many parts are there in all?',
      why:'There are 4 + 1 = 5 parts, so each part is 30 ÷ 5 = 6 scoops. Nuts are 4 parts: 4 × 6 = 24.'},
    {type:'num',c:'rat-scale',q:'A drink uses 3 cups of water for every 1 cup of syrup. How much water goes with 5 cups of syrup, to taste the same?',a:15,unit:'cups',min:0,max:30,step:1,wrong:{'7':'rat-addsame'},hint:'5 lots of each.',
      why:'5 cups of syrup is 5 lots of 1, so use 5 lots of 3 cups of water: 15 cups.'},
    {c:'rat-scale',q:'1 tray needs 4 spoons of oats and 2 spoons of honey. What do 3 trays need?',
      opts:[{t:'6 oats and 4 honey',m:'rat-addsame'},{t:'12 oats and 2 honey',m:'rat-onlyone'},'12 oats and 6 honey'],a:2,
      why:'Multiply every amount by 3: 4 × 3 = 12 and 2 × 3 = 6.'}
  ],
  recall:[
    {type:'num',c:'seq-rule',q:'A pattern goes 8, 13, 18, 23. What comes next?',a:28,min:0,max:40,step:1,wrong:{'24':'seq-counton1'},hint:'Find the jump.',
      why:'Each term is 5 more than the one before. 23 + 5 = 28.'},
    {c:'eqv-double',q:'Which fraction is the same size as 1/3?',
      opts:['2/6: top and bottom both doubled',{t:'2/4: one more on top and bottom',m:'eqv-addsame'},{t:'1/6: only the bottom doubled',m:'eqv-onlyone'}],a:0,
      why:'Doubling the top and the bottom together keeps the size: 1 × 2 = 2 and 3 × 2 = 6, so 1/3 = 2/6.'},
    {c:'shr-equal',q:'A cake is cut into 4 pieces of different sizes. Is each piece a quarter?',
      opts:['No: quarters must be equal parts',{t:'Yes: 4 pieces make quarters',m:'shr-unequal'},{t:'Only the biggest piece is a quarter'}],a:0,
      why:'A quarter is one of 4 EQUAL parts. Pieces of different sizes are not quarters.'}
  ],
  gadget:{id:'recipe-scaler',name:'Recipe Scaler',line:'Twice the trays, twice of everything. Nibs still wants to add one.'},
  next:{beats:[
    {who:'narrator',say:'Two trays of dough sit ready: 6 scoops of flour, 2 of sugar and 4 eggs. Madame Crumb bakes a tiny test bun and tastes it. Just right.'},
    {who:'crumb',face:'worry',say:'But line 3 is only a picture! A cup, a plus sign, 3 dots, an equals sign, and 10 dots. Milk, it says.'},
    {who:'pip',face:'wow',say:'A cup plus 3 makes 10? But a cup is not a number!'},
    {who:'dot',face:'happy',scene:'workshop',say:'Then we borrow some pebbles. Here at the workshop we have plenty.'}
  ],teaser:'What hides under the cup?'}
});
})();
