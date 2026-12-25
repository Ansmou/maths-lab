/* Maths Lab, World 4, chapter 4 (room 4.4): The Duck Pond. Chance of a single event = favourable out of ALL; "not" = the rest.
   Toy numbers: stars hide under ducks in the fixed order 2, 5, 9, 1, 7, 4, 10, 3, 6, 8 (first k of the list).
   k = 3: stars under 2, 5, 9 (duck 4 has none); 3 out of 10 star, 7 out of 10 not. k = 4: 2, 5, 9, 1. */
(function(){
PL.word({id:'outcome',w:'outcome',say:'OWT-kum',room:'4.4',
  mean:'One thing that could happen. Picking a duck has two outcomes: a star, or no star.',
  ex:'The duck I lifted had no star, so "no star" was the outcome.',
  root:'From two old words that mean "come out": what comes out at the end.',
  formal:'An outcome is one possible result of an experiment, such as one throw of a dice.'});

NEXT.concept({id:'prb-outof',name:'Chance as "out of all"',world:'fair',room:'4.4',
  sum:'When every duck has the same chance of being picked, the chance of a star is the star ducks out of ALL the ducks: 3 out of 10, written 3/10.',
  dinner:'A bag has 2 red sweets and 6 green. You pick one without looking. What is the chance of red? (2 out of 8)',
  home:'Hide small stickers under 10 cups, 3 of them with a star. Pick cups without looking and talk about 3 out of 10.'});
NEXT.concept({id:'prb-not',name:'Not means the rest',world:'fair',room:'4.4',
  sum:'"Not a star" is all the rest: 10 − 3 = 7 ducks, so 7 out of 10. Star and not star together make 10 out of 10, which is certain.',
  dinner:'A drawer has 10 socks and 4 are spotty. What is the chance of NOT spotty? How do you find it?',
  home:'Take 10 coins, hide 4 under a cup, and ask how many are not under it. Check that the two groups make all 10.'});

NEXT.misc({id:'prb-count',c:'prb-outof',
  kid:'The chance is not just the number of star ducks. It says how many star ducks there are out of ALL the ducks, so 3 out of 10, not just 3.',
  parent:'Children give the count of favourable outcomes and forget it is compared with the total.',
  talk:'Ask: 3 star ducks in a pond of 10, or in a pond of 100. Is the chance the same?'});
NEXT.misc({id:'prb-flip',c:'prb-outof',
  kid:'The top number counts the star ducks and the bottom number counts all the ducks. Swapping them gives 10 out of 3, which is more than all.',
  parent:'Children write the total first and the favourable count second.',
  talk:'Ask: can you pick 10 star ducks out of 3 ducks? Which number must be the bigger one?'});
NEXT.misc({id:'prb-outofother',c:'prb-outof',
  kid:'You pick from ALL the ducks, not only from the other ones. The bottom number is every duck, star ducks too.',
  parent:'Children compare favourable outcomes with the unfavourable ones (3 out of 7) instead of with everything.',
  talk:'Ask: before you pick, how many ducks are in the pond? That is the bottom number.'});
NEXT.misc({id:'prb-notsame',c:'prb-not',
  kid:'Star and no star do not have the same chance when there are more plain ducks than star ducks. Count the plain ducks out of ALL the ducks: that is the chance of no star.',
  parent:'Children assume that an event and its opposite are equally likely.',
  talk:'Ask: if 9 ducks out of 10 have a star, is "no star" as likely as "star"?'});
NEXT.misc({id:'prb-twochoices',c:'prb-outof',
  kid:'Two outcomes do not always mean half and half. A coin has two outcomes, but a pond with 3 star ducks out of 10 does not.',
  parent:'Children treat any two-outcome situation as even chance.',
  talk:'Ask: a bag has 1 red and 9 blue sweets. Two colours, but is it even chance?'});
NEXT.misc({id:'prb-luckyduck',c:'prb-outof',
  kid:'When the ducks look the same and you pick without looking, no duck is luckier. Each one has the same chance, wherever it floats.',
  parent:'Children think position or colour makes one item more likely.',
  talk:'Ask: if you shut your eyes and pick, does the front duck help you at all?'});
NEXT.misc({id:'prb-notadd',c:'prb-not',
  kid:'To find the rest, take the star ducks away from all the ducks: 10 − 3. Adding gives more ducks than the pond has.',
  parent:'Children add instead of subtracting to find the complement.',
  talk:'Ask: a pond of 10 ducks, 3 with a star. Can there be 13 plain ducks?'});

var STARS=[2,5,9,1,7,4,10,3,6,8];

NEXT.episode({
  id:'fair-prob',title:'The Duck Pond',world:'fair',room:'4.4',age:'8+',scene:'fair',sky:'dusk',guest:'fortunato',
  concepts:['prb-outof','prb-not'],words:['outcome'],
  hook:[
    {who:'narrator',say:'Ten yellow ducks bob round and round a big tub, each with a number on its back, from 1 to 10. Under some of them hides a gold star.'},
    {who:'fortunato',face:'smug',say:'Behold, my duck pond! I seal my prediction in this gold envelope: <b>My duck has a star!</b> And I choose duck number 4.'},
    {who:'nibs',face:'happy',say:'Ducks! Splash time! I am diving in! Squawk.'},
    {who:'dot',face:'think',say:'We lift ducks with the hook, Nibs. Nobody climbs in. The tub is for ducks, and ducks are for lifting.'},
    {who:'pip',face:'worry',say:'Wait, wait, wait! I am counting them. One, two, three... ...fifty-one fairy lights... oh no, I lost the ducks.'},
    {who:'nibs',face:'smug',say:'Star or no star: two choices, so it is half and half! Squawk.'},
    {who:'juno',face:'think',say:'Riddle me this. Operation Top Hat, case four. Each duck is equally easy to pick. So how likely is it that his duck has a star?'}
  ],
  predict:{q:'Is Fortunato’s duck likely to have a star?',c:'prb-outof',truth:'unlikely',opts:[
    {k:'likely',label:'Likely',icon:ART.prop('duck')},
    {k:'unlikely',label:'Unlikely',icon:ART.prop('duck')},
    {k:'even',label:'Even chance: star or no star',icon:ART.prop('duck'),m:'prb-twochoices'}]},
  toyTip:'Hide some stars with the first dial, lift ducks one at a time or all at once, then switch on the counts.',
  toy:function(api){
    var S=api.state;
    var CX=260,CY=178,R=82;
    S.k=3;S.n=0;S.up=[];S.go=false;S.clock=0;S.t=0;S.rot=0;S.done=false;S.counts=false;
    var i;for(i=0;i<10;i++)S.up[i]=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function isStar(d){return STARS.slice(0,S.k).indexOf(d)>=0;}
    function reset(){S.n=0;S.go=false;S.clock=0;S.done=false;for(var j=0;j<10;j++)S.up[j]=0;}
    function stars(){var c=0;for(var d=1;d<=S.n;d++)if(isStar(d))c++;return c;}
    function lift(){
      if(S.n>=10){snd('thud');return;}
      S.n++;
      if(isStar(S.n))snd('ding');else snd('tap');
      if(S.n===10&&!S.done){
        S.done=true;S.go=false;
        api.ran({ducks:10,stars:S.k,not:10-S.k});
        api.say(S.k+' out of 10 ducks have a star. So '+(10-S.k)+' out of 10 do not.','juno');
      }
    }
    api.stepper('Stars hidden',0,10,3,function(v){S.k=v;reset();});
    api.button('Lift next duck',function(){S.go=false;lift();});
    api.button('Lift them all ▶',function(){
      if(S.n>=10){snd('thud');return;}
      S.go=true;S.clock=0;snd('whoosh');
    },'go big');
    api.toggle('Show the counts',function(on){S.counts=on;});
    api.button('Start again',function(){reset();});

    api.onTick(function(dt){
      S.t+=dt;S.rot+=dt*0.3;
      for(var j=0;j<10;j++){var tg=(j<S.n)?1:0;S.up[j]+=(tg-S.up[j])*Math.min(1,dt*9);}
      if(S.go){
        S.clock+=dt;
        if(S.clock>=.35){S.clock-=.35;lift();}
      }
    });

    function duck(x,y,num,up){
      y-=up*12;
      ctx.fillStyle='#f2c230';ctx.beginPath();ctx.ellipse(x,y,20,14,0,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='#c98a22';ctx.lineWidth=2;ctx.stroke();
      circ(x+14,y-12,9,'#f2c230','#c98a22',2);
      ctx.fillStyle='#f29a4a';ctx.beginPath();ctx.moveTo(x+22,y-13);ctx.lineTo(x+31,y-10);ctx.lineTo(x+22,y-7);ctx.closePath();ctx.fill();
      dot(x+16,y-14,2,'#3b2a1d');
      txt(String(num),x-3,y+6,17,'#3b2a1d','center','800');
    }
    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#ffd9a8');g.addColorStop(1,'#f6a98a');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      circ(CX,CY,128,'#8a5a34');
      circ(CX,CY,118,'#3f87c9');
      circ(CX,CY,100,'rgba(255,255,255,.12)');
      var d,a,x,y,bx,by;
      for(d=1;d<=10;d++){
        a=S.rot+(d-1)*Math.PI*2/10;
        x=CX+Math.cos(a)*R;y=CY+Math.sin(a)*R+Math.sin(S.t*2+d)*1.5;
        duck(x,y,d,S.up[d-1]);
        if(S.up[d-1]>.5){
          bx=CX+Math.cos(a)*44;by=CY+Math.sin(a)*44;
          if(isStar(d)){circ(bx,by,13,'#17395c','#ffd36b',2);txt('★',bx,by+7,20,'#ffd36b','center','800');}
          else{circ(bx,by,13,'#6b7686','#d8dde6',2);txt('no',bx,by+6,17,'#ffffff','center','800');}
        }
      }
      if(S.counts){
        var st=stars();
        panel(8,8,150,60,'rgba(8,14,40,.78)',null);
        txt('star: '+st,18,34,17,'#ffd36b','left','800');
        txt('no star: '+(S.n-st),18,58,17,'#d8dde6','left','800');
        if(S.n===10){
          panel(326,8,186,60,'rgba(8,14,40,.78)',null);
          txt(st+' out of 10 = '+st+'/10',334,34,17,'#ffd36b','left','800');
          txt((10-st)+' out of 10 = '+(10-st)+'/10',334,58,17,'#d8dde6','left','800');
        }
      }
      txt('Ducks lifted: '+S.n+' of 10',CX,332,17,'#17395c','center','800');
    });
    api.cleanup=function(){S.go=false;};
  },
  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='unlikely')return 'You said unlikely. Yes! Let us look at the pond: only 3 ducks out of 10 have a star.';
      if(E.pred==='likely')return 'You said likely. Interesting! Let us check the pond: only 3 ducks out of 10 have a star, so a star is not likely.';
      return 'You said even chance, because of two choices. Interesting! Let us check the pond: only 3 ducks out of 10 have a star, so it is not half and half.';
    }},
    {who:'fortunato',face:'wow',say:'Duck number 4... no star! My envelope is wrong! The gold stars hide under ducks 2, 5 and 9, and I picked a plain duck.'},
    {who:'narrator',scene:'prizetent',say:'In the prize tent, Dot chalks two lines on the scoreboard: <b>star 3/10</b> and <b>no star 7/10</b>.'},
    {who:'dot',face:'think',say:'The bottom number counts ALL the ducks: 10. The top number counts the star ducks: 3. Every duck has the same chance of being picked, so the chance of a star is 3 out of 10.'},
    {who:'dot',face:'happy',say:'Each thing that could happen is an {{outcome}}. Picking a duck has two outcomes: a star, or no star. But two outcomes are not half and half here.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! No star is all the ducks left over: 10 − 3 = 7 out of 10. And 3 and 7 make 10 out of 10: that is certain!'},
    {who:'nibs',face:'smug',say:'I knew it. Seven plain ducks and no fish. Squawk.'}
  ],
  why:[
    {q:'But WHY is star-or-not not half and half? There are only two outcomes!',a:'There are two outcomes, but they are not the same size. 7 ducks give "no star" and only 3 give "star". More ducks on one side means a bigger chance.'},
    {q:'But WHY is the bottom number 10 and not 7?',a:'You pick from ALL 10 ducks, the star ducks too. The bottom number counts every duck you could pick. So a star is 3 out of 10, not 3 out of 7.'},
    {q:'But WHY do 3 out of 10 and 7 out of 10 make 10 out of 10?',a:'Every duck either has a star or has none. 3 + 7 = 10, so together they cover all the ducks. Something that always happens is certain.'}
  ],
  worked:{q:'Another pond has 8 ducks. 2 have a star. What is the chance of NO star?',
    steps:['Count all the ducks: 8.','Count the star ducks: 2.','No-star ducks are all the rest: 8 − 2 = 6.','So the chance of no star is 6 out of 8, written 6/8.'],a:'6 out of 8'},
  fade:[
    {q:'A pond has 10 ducks. 6 have a star. What is the chance of NO star?',
      steps:['All the ducks: 10.','Star ducks: 6.','No-star ducks: 10 − 6 = 4.','Chance of no star: 4 out of 10.'],blank:2,
      ask:{type:'num',q:'How many ducks have no star?',a:4,unit:'ducks',min:0,max:20,step:1,wrong:{'6':'prb-notsame','16':'prb-notadd'},hint:'Count the ducks left when the star ducks swim away.',why:'10 − 6 = 4 ducks have no star.'}},
    {q:'A bag holds 5 sweets: 1 lemon and 4 cherry. You pick one without looking. What is the chance of NOT lemon?',
      steps:['All: 5. Lemon: 1. Not lemon: 5 − 1 = 4.','4 out of 5.'],
      ask:{q:'What is the chance of NOT lemon?',opts:['4 out of 5',{t:'1 out of 5 (1/5)',m:'prb-notsame'},{t:'4 out of 1 (4/1)',m:'prb-outofother'}],a:0,why:'All 5 sweets, take away the 1 lemon: 4 are not lemon, so 4 out of 5.',hint:'Not lemon means all the rest. How many are left?'}}
  ],
  turn:[
    {type:'teach',c:'prb-outof',uses:['outcome'],q:'Nibs asks: “3 of the 10 ducks have stars. Star or no star is two choices, so is it half and half? Squawk.” What do you say?',
      opts:['No: 3 out of 10 is not the same as 5 out of 10',{t:'Yes: two choices always means an even chance',m:'prb-twochoices'},{t:'Yes: star and no star have the same chance',m:'prb-notsame'}],a:0,
      why:'3 ducks have stars and 7 do not. Two outcomes are not always half and half. The sizes matter: 3 out of 10 is not 5 out of 10.'},
    {type:'num',c:'prb-not',q:'A pond of 10 ducks has 4 stars. How many ducks have no star?',a:6,unit:'ducks',min:0,max:15,step:1,wrong:{'4':'prb-notsame','14':'prb-notadd'},hint:'Take the star ducks away from all 10.',
      why:'No star means all the rest: 10 − 4 = 6 ducks.'},
    {c:'prb-outof',q:'A small pond has 5 ducks and 2 have a star. What is the chance of a star?',
      opts:['2 out of 5',{t:'5 out of 2 (5/2)',m:'prb-flip'},{t:'2 out of 3 (2/3)',m:'prb-outofother'},{t:'Just 2',m:'prb-count'}],a:0,
      why:'The top number counts the star ducks: 2. The bottom number counts all the ducks: 5. So 2 out of 5.'},
    {type:'fill',c:'prb-outof',q:'3 star ducks out of 10 ducks is written ___.',bank:['3/10',{t:'10/3',m:'prb-flip'},{t:'3/7',m:'prb-outofother'}],a:'3/10',
      why:'The top number counts the star ducks (3) and the bottom number counts all the ducks (10): 3/10.'},
    {c:'prb-outof',q:'All 10 ducks look the same from above. Which duck is most likely to have a star?',
      opts:['All the same chance',{t:'The duck at the front',m:'prb-luckyduck'},{t:'The duck numbered 10'}],a:0,
      why:'You pick without looking, so every duck has the same chance. Position and number do not change it.'},
    {c:'prb-outof',transfer:true,q:'A box of 10 pencils has 1 broken pencil. You pick one without looking. What is the chance it is broken?',
      opts:['1 out of 10',{t:'1 out of 9',m:'prb-outofother'},{t:'10 out of 1 (10/1)',m:'prb-flip'}],a:0,
      why:'1 broken pencil out of all 10 pencils: 1 out of 10.'},
    {c:'prb-not',hard:true,q:'The chance of a star is 3/10. The chance of no star is 1 − 3/10. What is that?',
      opts:['7/10',{t:'3/10',m:'prb-notsame'},{t:'13/10',m:'prb-notadd'}],a:0,
      why:'1 is the same as 10/10. 10/10 − 3/10 = 7/10.'}
  ],
  more:[
    {c:'prb-outof',q:'A bag holds 8 counters. 3 are gold. You take one without looking. What is the chance of gold?',
      opts:[{t:'3 out of 5',m:'prb-outofother'},'3 out of 8',{t:'8 out of 3',m:'prb-flip'}],a:1,
      why:'3 gold counters out of all 8 counters: 3 out of 8.'},
    {type:'num',c:'prb-outof',q:'A box has 4 red pens and 5 blue pens. You pick one without looking. The chance of red is 4 out of what number?',a:9,unit:'pens',min:0,max:20,step:1,wrong:{'5':'prb-outofother'},
      why:'The bottom number counts all the pens: 4 + 5 = 9. So red is 4 out of 9.'},
    {type:'num',c:'prb-not',q:'A wheel has 12 equal parts. 5 are blue. The chance of NOT blue is how many out of 12?',a:7,unit:'parts',min:0,max:20,step:1,wrong:{'17':'prb-notadd'},
      why:'Not blue is all the rest: 12 − 5 = 7 parts, so 7 out of 12.'},
    {c:'prb-not',q:'The chance of picking a red ball is 2 out of 9. What is the chance of NOT red?',
      opts:[{t:'2 out of 9',m:'prb-notsame'},{t:'11 out of 9',m:'prb-notadd'},'7 out of 9'],a:2,
      why:'Not red is all the rest: 9 − 2 = 7, so 7 out of 9.'}
  ],
  recall:[
    {c:'lik-words',q:'A bag has 9 green marbles and 1 yellow. You pick one without looking. Green is...',
      opts:['Likely, not certain',{t:'Certain',m:'lik-likelycertain'},{t:'Even chance: two colours',m:'lik-evenany'}],a:0,
      why:'9 out of 10 marbles are green, so green is likely. The yellow marble is still in the bag, so it is not certain.'},
    {c:'lik-scale',q:'On the chance line, where is certain?',
      opts:['At 1',{t:'At 10',m:'lik-biggerthan1'},{t:'At 0'}],a:0,
      why:'The chance line runs from 0 (impossible) to 1 (certain). Nothing is more certain than 1.'},
    {type:'num',c:'tly-bars',q:'Key: 1 picture = 2 kites. The row has 5 pictures. How many kites?',a:10,unit:'kites',min:0,max:20,step:1,wrong:{'5':'tly-picone'},hint:'Each picture is worth 2.',
      why:'5 pictures, and each is worth 2 kites: 5 × 2 = 10 kites.'}
  ],
  gadget:{id:'duck-counter',name:'Duck Counter',line:'Stars on one side, no stars on the other. All ten ducks counted.'},
  next:{beats:[
    {who:'fortunato',face:'wow',say:'No star! Back in the pond it goes. My next prediction: the next duck has NO star. Seven out of ten. I like those numbers.'},
    {who:'pip',face:'think',say:'He is getting cleverer. Now he picks the likely thing!'},
    {who:'narrator',sky:'night',say:'The sun has set. Fairy lights blink on along the pier, and a crowd gathers at the hoopla stall.'},
    {who:'fortunato',face:'smug',say:'One more before my grand show: the typical hoopla score tonight will be 6. Mark my words!'}
  ],teaser:'Is the typical score 6?'}
});
})();
