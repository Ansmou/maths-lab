/* Maths Lab, World 2 "Market Day", chapter 2: Same Size, Different Names.
   Covers C1.4.2: equivalent fractions and the simplest form. Toy: a paper strip you can fold and unfold. */
(function(){
PL.word({id:'equivalent-fractions',w:'equivalent fractions',say:'ih-KWIV-uh-lent FRAK-shunz',room:'2.2',
  mean:'Fractions with different numbers that name exactly the same amount.',
  ex:'1/2, 2/4 and 4/8 are equivalent fractions: they are the same amount of paper.',
  root:'Equi- means equal, and valent comes from a word for worth. Equivalent means equal in worth.',
  formal:'Equivalent fractions have the same value. Multiplying or dividing the numerator and the denominator by the same number gives an equivalent fraction.'});
PL.word({id:'simplest-form',w:'simplest form',say:'SIM-plest form',room:'2.2',
  mean:'The same fraction written with the smallest whole numbers you can use. Eighths and quarters get there by unfolding as far as they will go.',
  ex:'4/8 unfolds to 2/4 and then to 1/2. So 1/2 is the simplest form of 4/8.',
  root:'Simplest means the easiest, with the least fuss. Form means the way something is written.',
  formal:'A fraction is in its simplest form when the numerator and the denominator have no common factor except 1.'});

NEXT.concept({id:'eqv-same',name:'Different names, same amount',world:'market',room:'2.2',
  sum:'Equivalent fractions name the same amount. 1/2 = 2/4 = 4/8: the shaded paper stays the same size, only the number of parts changes.',
  dinner:'Is 2/4 of a pizza the same as half a pizza? How could you show it with a knife?',
  home:'Fold a paper strip in half, open it and colour one half. Now fold it in half twice, open it and count the shaded parts. Then do it again with three folds.'});
NEXT.concept({id:'eqv-double',name:'Folding doubles top and bottom',world:'market',room:'2.2',
  sum:'Folding cuts every part in two, so the top and the bottom both double: 1/2 becomes 2/4, then 4/8. Unfolding eighths or quarters as far as they go gives the simplest form.',
  dinner:'What is 3/4 as eighths? Why does the 3 change when the paper does not?',
  home:'Fold a strip into 4 parts, open it and shade 3. Fold it up again, then fold once more. Open it and count the shaded parts: that is 3/4 written as eighths.'});

NEXT.misc({id:'eqv-bignumbers',c:'eqv-same',
  kid:'Bigger numbers do not mean more paper. 4/8 has bigger numbers than 1/2, but the shaded part is exactly the same size.',
  parent:'Your child thinks a fraction with bigger numbers is a bigger amount.',
  talk:'Ask: fold a half-shaded strip twice. Did the shaded paper get bigger, or did the pieces get smaller?'});
NEXT.misc({id:'eqv-fewer',c:'eqv-same',
  kid:'Two small pieces can make exactly one half. 2 quarters together are the same size as 1 half.',
  parent:'Your child thinks two little pieces must be less than one big piece.',
  talk:'Ask: lay two quarters of a paper on top of one half. Do they cover the same space?'});
NEXT.misc({id:'eqv-addsame',c:'eqv-double',
  kid:'Adding the same number to the top and bottom changes the amount: 1/2 is not 2/3. Folding doubles both numbers instead.',
  parent:'Your child adds the same number to the top and the bottom to make an equivalent fraction.',
  talk:'Ask: fold a strip with 1 of 2 parts shaded. What happens to the number of parts, and to the shaded parts?'});
NEXT.misc({id:'eqv-onlyone',c:'eqv-double',
  kid:'If only the bottom changes, the shaded part changes too. Folding cuts the shaded parts as well, so the top doubles with the bottom.',
  parent:'Your child changes only the top or only the bottom number of a fraction (1/4 to 1/8).',
  talk:'Ask: if a strip has 8 parts after folding, how many of them are shaded if 1 part of 4 was shaded before?'});
NEXT.misc({id:'eqv-toobig',c:'eqv-same',
  kid:'The top can be bigger than the bottom. 5/4 means 5 quarters, which is more than one whole.',
  parent:'Your child believes the top of a fraction can never be bigger than the bottom.',
  talk:'Ask: if a tart is cut in 4 quarters and you have 5 quarters, how much tart is that?'});
NEXT.misc({id:'eqv-mixedwrong',c:'eqv-same',
  kid:'5/4 is not 5 and 1/4. 4 quarters make 1 whole, and 1 quarter is left over: 1 and 1/4.',
  parent:'Your child reads 5/4 as five wholes and a quarter instead of one whole and a quarter.',
  talk:'Ask: how many quarters make one whole tart? What is left when you have 5 quarters?'});

NEXT.episode({
  id:'mkt-equivalent',title:'Same Size, Different Names',world:'market',room:'2.2',age:'8+',scene:'market',
  concepts:['eqv-same','eqv-double'],words:['equivalent-fractions','simplest-form'],

  hook:[
    {who:'pip',face:'think',say:'Look! Two melon quarters next to one half melon. The two bits look smaller, and Mr Sprat paid for a half!'},
    {who:'nibs',face:'smug',say:'Two bits is more bits. More is more! Squawk.'},
    {who:'juno',face:'think',say:'Or less, because the bits are little? Mr Plum has gone to his van for more melons, so we must work this out ourselves.'},
    {who:'dot',face:'happy',say:'Interesting! Lay them side by side. Two quarters are 2/4, two out of four equal parts. A half is 1/2, one out of two equal parts.'},
    {who:'pip',face:'worry',say:'The numbers are different. 2 and 4 against 1 and 2. Did Mr Sprat get cheated?'},
    {who:'juno',face:'smug',say:'We need something we can fold, not a melon that Nibs can eat. Is 2/4 the same as 1/2, or not?'}
  ],

  predict:{q:'Mr Sprat got 2/4 of a melon, not 1/2. Did he get less?',c:'eqv-same',truth:'same',opts:[
    {k:'same',label:'The same amount',icon:'<svg viewBox="0 0 100 100"><rect x="10" y="25" width="80" height="20" fill="#f2b134" stroke="#7a5a12" stroke-width="3"/><rect x="10" y="55" width="80" height="20" fill="#fff6dc" stroke="#7a5a12" stroke-width="3"/><rect x="10" y="55" width="40" height="20" fill="#f2b134" stroke="#7a5a12" stroke-width="3"/><path d="M30 55 V75 M70 55 V75" stroke="#7a5a12" stroke-width="3"/></svg>'},
    {k:'less',label:'Less: two little bits',m:'eqv-fewer',icon:'<svg viewBox="0 0 100 100"><circle cx="30" cy="50" r="14" fill="#f2b134" stroke="#7a5a12" stroke-width="3"/><circle cx="70" cy="50" r="14" fill="#f2b134" stroke="#7a5a12" stroke-width="3"/></svg>'},
    {k:'more',label:'More: bigger numbers',m:'eqv-bignumbers',icon:'<svg viewBox="0 0 100 100"><text x="50" y="62" font-size="40" font-weight="800" text-anchor="middle" fill="#3f87c9">2/4</text></svg>'}]},

  toyTip:'Press Fold to cut every part in two. Then try Unfold, change Shade, and tap Fraction wall.',

  toy:function(api){
    var S=api.state;
    S.parts=2;S.shaded=1;S.anim=null;S.half=false;S.wall=false;S.msg='';
    var X0=30,W=460;
    function fr(){return S.shaded+'/'+S.parts;}
    function done(){api.ran({parts:S.parts,shaded:S.shaded});}
    function wallOff(){if(S.wall&&wallBtn&&wallBtn.onclick)wallBtn.onclick();S.wall=false;}
    function fold(){
      if(S.anim)return;wallOff();
      if(S.parts>=8){S.msg='Too small to fold again!';api.say('The strip has 8 parts. It is <b>too small to fold again</b>!','dot');done();return;}
      S.msg='';S.anim={t:0};
      if(window.SFX&&SFX.swish)SFX.swish();
    }
    function unfold(){
      if(S.anim)return;wallOff();
      if(S.shaded%2===1){S.msg=fr()+' cannot unfold any further: that is as simple as it gets';api.say('<b>'+fr()+'</b> cannot unfold any further. That is as simple as it gets!','juno');done();return;}
      if(S.parts<=2){S.msg='A strip needs at least 2 parts';done();return;}
      S.parts=S.parts/2;S.shaded=S.shaded/2;S.msg='';setStep(S.shaded);
      if(window.SFX&&SFX.pop)SFX.pop();
      api.say('Unfolded: <b>'+fr()+'</b>. The shaded paper is the same size.','dot');
      done();
    }
    api.button('Fold ▶',fold,'go big');
    api.button('Unfold',unfold);
    S.sv=1;
    var stp=api.stepper('Shade',1,8,1,function(v){
      S.sv=v;if(S.sync||S.anim)return;wallOff();
      S.shaded=Math.min(v,S.parts);S.msg='';setStep(S.shaded);done();
    });
    /* keep the stepper's dots equal to the shaded parts after a fold, an unfold or a clamp */
    function setStep(t){if(!stp||!stp.querySelectorAll)return;var b=stp.querySelectorAll('.step'),g=0;if(b.length<2)return;
      S.sync=true;while(S.sv<t&&g++<20)b[1].onclick();while(S.sv>t&&g++<40)b[0].onclick();S.sync=false;}
    api.toggle('Show the half line',function(on){S.half=on;});
    var wallBtn=api.toggle('Fraction wall',function(on){S.wall=on;});
    api.button('Start again',function(){S.parts=2;S.shaded=1;S.anim=null;S.msg='';setStep(1);});

    api.onTick(function(dt){
      if(!S.anim)return;
      S.anim.t+=dt;
      if(S.anim.t>=1){
        S.anim=null;S.parts*=2;S.shaded*=2;setStep(S.shaded);
        if(window.SFX&&SFX.ding)SFX.ding();
        api.say('Folded: <b>'+fr()+'</b>. Every part was cut in two, the shaded ones too.','dot');
        done();
      }
    });

    function strip(x,y,w,h,parts,shadedN,anim){
      ctx.fillStyle='#fffdf3';ctx.fillRect(x,y,w,h);
      if(shadedN>0){ctx.fillStyle='#f2b134';ctx.fillRect(x,y,w*shadedN/parts,h);}
      var n=anim?parts*2:parts,i;
      for(i=1;i<n;i++){
        var old=!anim||i%2===0;
        ctx.globalAlpha=old?1:Math.min(1,anim.t);
        line2(x+w*i/n,y,x+w*i/n,y+h,'#7a5a12',old?3:2);
      }
      ctx.globalAlpha=1;
      ctx.strokeStyle='#7a5a12';ctx.lineWidth=3;ctx.strokeRect(x,y,w,h);
    }
    function wall(){
      var rows=[[1,0,'1'],[2,1,'1/2'],[4,2,'2/4'],[8,4,'4/8']],x=84,w=424,i;
      for(i=0;i<4;i++){
        var y=14+i*60;
        txt(rows[i][2],38,y+34,22,'#17395c','center','800');
        strip(x,y,w,46,rows[i][0],rows[i][1],null);
      }
      if(S.half)line2(x+w/2,8,x+w/2,254,'#e2574c',3);
      txt('Same paper shaded: 1/2 = 2/4 = 4/8',260,296,22,'#17395c','center','800');
      txt('Tap Fraction wall again to go back',260,324,17,'#46647f','center','700');
    }
    api.onDraw(function(){
      ctx.fillStyle='#f3e6c8';ctx.fillRect(0,0,520,340);
      if(S.wall){wall();return;}
      txt('1 whole strip',260,18,17,'#46647f','center','700');
      strip(X0,26,W,30,1,0,null);
      strip(X0,98,W,70,S.parts,S.shaded,S.anim);
      if(S.half){
        ctx.setLineDash([8,5]);line2(X0+W/2,70,X0+W/2,180,'#e2574c',3);ctx.setLineDash([]);
        txt('half way',X0+W/2,200,17,'#e2574c','center','800');
      }
      txt(fr(),260,252,40,'#17395c','center','800');
      txt('shaded parts / all parts',260,278,17,'#46647f','center','700');
      var m=S.anim?'Folding...':S.msg;
      if(m){
        var k=m.indexOf(': ');
        if(k>0){txt(m.slice(0,k+1),260,305,18,'#b8801c','center','800');txt(m.slice(k+2),260,328,18,'#b8801c','center','800');}
        else txt(m,260,312,19,'#b8801c','center','800');
      }
    });
  },

  reveal:[
    {who:'dot',face:'think',say:function(E){return E.pred==='same'?'You said the same amount. Let us see why that is true.':E.pred==='less'?'You said less, because there are two little bits. Let us check with paper.':'You said more, because of the bigger numbers. Let us check with paper.';}},
    {who:'juno',face:'smug',say:'Look at the strip. Fold it once: the parts double, and the shaded parts double too. But the shaded paper does not change at all.'},
    {who:'dot',face:'happy',say:'1/2 = 2/4 = 4/8. They are {{equivalent-fractions}}: different names for exactly the same amount. Bigger numbers, smaller pieces, same paper.'},
    {who:'juno',face:'think',say:function(E){var L=E.last||{};return L.parts?'Your last strip said '+L.shaded+'/'+L.parts+'. Fold it or unfold it: the shaded paper always stays the same size.':'Fold the strip and watch: the shaded paper always stays the same size.';}},
    {who:'narrator',scene:'cafe',say:'At the café, Dot folds a paper napkin the same way: once, twice. The shaded half never gets bigger or smaller, it just gets cut into more pieces.'},
    {who:'dot',face:'happy',say:'Unfolding goes the other way. Unfold eighths as far as they will go and you find the {{simplest-form}}. 4/8 unfolds to 2/4, then to 1/2, and then it stops.'},
    {who:'pip',face:'cheer',say:'So Mr Sprat got exactly half a melon, just in two pieces! Nobody cheated.'}
  ],

  why:[
    {q:'But WHY do both numbers change when I fold?',a:'Each fold cuts every part in two. The shaded parts get cut too, so the top doubles. The parts get cut, so the bottom doubles.'},
    {q:'But WHY is 2/4 not more than 1/2, when its numbers are bigger?',a:'The numbers count pieces, and the pieces are smaller. Twice as many pieces, each half the size: the same paper.'},
    {q:'But WHY does 3/4 refuse to unfold?',a:'Unfolding pairs the parts up. 4 parts make 2 pairs, but 3 shaded parts cannot be paired up exactly. No other number bigger than 1 goes into both 3 and 4, so 3/4 is already as simple as it gets.'}
  ],

  worked:{intro:'Watch me fold a strip. Then you help me with one. Then you fold one on your own!',
    q:'Make 1/2 into eighths.',
    steps:['Fold once: 2 parts become 4. The 1 shaded part becomes 2: 2/4.','Fold again: 4 parts become 8. The 2 shaded parts become 4: 4/8.','The shaded paper never changed, so 1/2 = 2/4 = 4/8.'],
    a:'1/2 = 4/8: the top and bottom both doubled twice.'},
  fade:[
    {q:'Make 1/4 into eighths.',
      steps:['1/4: 1 of 4 parts shaded.','Fold once: 4 parts become 8; 1 shaded part becomes 2.','So 1/4 = 2/8.'],blank:2,
      ask:{type:'fill',c:'eqv-double',q:'1/4 = ___/8',bank:['2',{t:'1',m:'eqv-onlyone'},'4'],a:'2',
        hint:'Folding doubles the shaded parts too.',why:'One fold turns 4 parts into 8, and the 1 shaded part into 2. So 1/4 = 2/8.'}},
    {q:'3/4 = how many eighths?',
      steps:['Fold once: 3 shaded parts become 6, 4 parts become 8.','3/4 = 6/8.'],
      ask:{type:'num',c:'eqv-double',q:'3/4 = how many eighths?',a:6,min:0,max:8,step:1,wrong:{'3':'eqv-onlyone','7':'eqv-addsame'},
        hint:'One fold turns quarters into eighths. What happens to the 3 shaded parts?',why:'One fold doubles both: 3 shaded parts become 6, 4 parts become 8. So 3/4 = 6/8.'}}
  ],

  turn:[
    {type:'teach',c:'eqv-same',uses:['equivalent-fractions'],
      q:'Nibs says: “4/8 has bigger numbers, so it is more than 1/2. Squawk.” What do we tell him?',
      opts:['The same paper is shaded: 4/8 = 1/2',{t:'He is right: bigger numbers, more melon',m:'eqv-bignumbers'},{t:'4/8 is less: the pieces are tiny',m:'eqv-fewer'}],a:0,
      why:'4/8 is 1/2 folded twice. There are more pieces, but each is smaller, so the shaded paper is the same size.'},
    {c:'eqv-double',q:'Which fraction is equivalent to 1/2?',
      opts:['4/8: the top and bottom are both × 4',{t:'2/3: add 1 to the top and bottom',m:'eqv-addsame'},{t:'1/4: only the bottom changes',m:'eqv-onlyone'}],a:0,
      why:'Folding twice makes 1/2 into 2/4 and then 4/8. Adding 1 to the top and bottom gives 2/3, which is a different amount.'},
    {type:'num',c:'eqv-double',q:'Juno has 6/8 of a strip shaded. She unfolds once. How many quarters are shaded?',a:3,min:0,max:8,step:1,wrong:{'6':'eqv-onlyone'},
      hint:'Unfolding halves the parts AND the shaded parts.',
      why:'Unfolding once turns 8 parts into 4, and 6 shaded parts into 3. So 6/8 = 3/4.'},
    {type:'fill',c:'eqv-double',uses:['simplest-form'],q:'4/8 unfolded as far as it goes is 1/2. 1/2 is its ___.',
      bank:['simplest form','denominator','numerator'],a:'simplest form',
      why:'1/2 uses the smallest whole numbers you can have, so it is the simplest form of 4/8.'},
    {c:'eqv-same',hard:true,q:'Brain-buster: you have 5 quarter-slices of tart. How much tart is that?',
      opts:['1 tart and 1/4',{t:'5 tarts and 1/4',m:'eqv-mixedwrong'},{t:'Impossible: the top is too big',m:'eqv-toobig'}],a:0,
      why:'4 quarters make 1 whole tart, and 1 quarter is left over. We can write 5/4 or 1 and 1/4.'},
    {type:'num',c:'eqv-same',transfer:true,q:'A recipe needs 1/2 cup of milk. Your measuring cup only has quarter marks. How many quarter cups?',a:2,unit:'quarter cups',min:0,max:8,step:1,wrong:{'1':'eqv-onlyone'},
      hint:'How many quarters fit in one half?',
      why:'1/2 = 2/4, so you pour milk up to the second quarter mark: 2 quarter cups.'}
  ],

  more:[
    {c:'eqv-same',q:'Aisha eats 3/6 of a bar. Bilal eats 1/2 of a bar the same size. Who eats more?',
      opts:['They both eat the same amount',{t:'Aisha, as 3 and 6 are bigger',m:'eqv-bignumbers'},{t:'Bilal, as 3/6 is in small bits',m:'eqv-fewer'}],a:0,
      why:'3 of 6 equal pieces is half the bar. 3/6 and 1/2 are the same amount.'},
    {type:'num',c:'eqv-same',q:'A cake is cut into 12 equal slices. How many slices are the same amount as 1/2 of the cake?',a:6,unit:'slices',min:0,max:20,step:1,
      why:'Half of 12 slices is 6 slices, so 6/12 is the same amount as 1/2.'},
    {type:'num',c:'eqv-double',q:'5/6 of a strip is shaded. Every part is cut in two. How many twelfths are shaded now?',a:10,unit:'twelfths',min:0,max:24,step:1,wrong:{'5':'eqv-onlyone'},
      why:'Every shaded part is cut too, so 5 becomes 10 and 6 becomes 12: 5/6 = 10/12.'},
    {c:'eqv-double',q:'3/5 of a strip is shaded. Every part is cut in two. What fraction is shaded now?',
      opts:[{t:'3/10, as only the bottom changes',m:'eqv-onlyone'},'6/10, as both numbers double',{t:'4/6, as both numbers go up by 1',m:'eqv-addsame'}],a:1,
      why:'Cutting doubles the shaded parts and all the parts: 3/5 = 6/10.'}
  ],

  recall:[
    {c:'shr-more',q:'Which is the bigger share of a loaf: 1/3 or 1/6?',
      opts:['1/3, as it has fewer shares',{t:'1/6, because 6 is bigger',m:'shr-bigger'},'They are the same'],a:0,
      why:'Cut a loaf in 3 and each piece is bigger than if you cut it in 6. More shares means smaller shares.'},
    {c:'shr-equal',q:'A bar of chocolate has 6 equal squares and 1 is eaten. What fraction was eaten?',
      opts:['1/6: 1 of 6 squares',{t:'1/5: 1 eaten, 5 left',m:'shr-outof'},{t:'5/6: the squares left',m:'shr-shadedleft'}],a:0,
      why:'The bottom number says how many equal parts in all: 6. The top says how many were eaten: 1. So 1/6.'},
    {c:'mul-common',q:'Two bells ring together at the start. Then one rings every 3 minutes, the other every 4 minutes. When do they next ring together?',
      opts:['After 12 minutes',{t:'After 7 minutes, 3 + 4',m:'mul-add'},{t:'After 3 minutes',m:'mul-smaller'}],a:0,
      why:'One bell rings at 3, 6, 9, 12. The other rings at 4, 8, 12. The first shared time is 12.'}
  ],

  gadget:{id:'folding-strips',name:'Folding Strips',line:'Fold once, fold twice: same paper, new names. Pip folded his into a hat.'},

  next:{beats:[
    {who:'narrator',say:'Juno puts a big tick next to complaint two. Mr Sprat got exactly half a melon, just in two pieces.'},
    {who:'pip',face:'cheer',say:'Two down, two to go! What is complaint three?'},
    {who:'juno',face:'think',say:'It says: <b>The plums are labelled £1.5. That is one pound and five pence, but I had to pay £1.50! Mrs Whelk.</b>'}
  ],teaser:'Is £1.5 the same as £1.05?'}
});
})();
