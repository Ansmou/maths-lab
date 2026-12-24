/* World 2 "Market Day", chapter 3 (room 2.3): Pennies and Points. Covers C1.4 decimals (tenths, hundredths) and money.
   Toy: a coin tray laid out on a place-value board. Numbers the story quotes (all produced by the toy):
   £1.25 -> 1, 2, 5 = 125p; £1.5 -> 1, 5, 0 = 150p (£1.50); £1.05 -> 1, 0, 5 = 105p; £0.07 -> 0, 0, 7 = 7p.
   £1 = 10 x 10p = 100 x 1p. 150p - 105p = 45p. */
(function(){

PL.word({id:'decimal',w:'decimal',say:'DESS-im-ul',room:'2.3',
  mean:'A number with a point in it, like £1.25. The point splits whole things (before the point) from parts of one (after the point).',
  ex:'In the decimal 1.25, the 1 is one whole pound, and the 25 is part of a pound.',
  root:'From the Latin word for ten. Each place after the point is ten times smaller than the one before.',
  formal:'A decimal is a number written with a decimal point. The digits after the point are tenths, hundredths, and so on.'});
PL.word({id:'tenth',w:'tenth',say:'TENTH',room:'2.3',
  mean:'One part when a whole is cut into 10 equal parts. A 10p coin is one tenth of a pound.',
  ex:'10p is one tenth of £1, and we write it £0.10 or 1/10 of a pound.',
  root:'Ten plus th, the same way fifth comes from five. A tenth is a share when the whole is split ten ways.',
  formal:'A tenth is 1/10 of a whole. It is the first place after the decimal point: 0.1.'});
PL.word({id:'hundredth',w:'hundredth',say:'HUN-dredth',room:'2.3',
  mean:'One part when a whole is cut into 100 equal parts. A penny is one hundredth of a pound.',
  ex:'1p is one hundredth of £1, and we write it £0.01 or 1/100 of a pound.',
  root:'Hundred plus th. A hundredth is much smaller than a tenth, because the whole is cut into 100 parts, not 10.',
  formal:'A hundredth is 1/100 of a whole. It is the second place after the decimal point: 0.01.'});

NEXT.concept({id:'dec-tenths',name:'The first place after the point counts tenths',world:'market',room:'2.3',
  sum:'The point sits between whole pounds and parts of a pound. The first place after it counts tenths: in £1.50 the 5 is five 10p coins, so £1.5 is the same as £1.50, not £1.05.',
  dinner:'In £3.40, what does the 4 stand for? How many 10p coins is that?',
  home:'Lay out a pound in 10p coins, then count 3 of them. Say it as £0.30, and write it with the point.'});
NEXT.concept({id:'dec-hundredths',name:'The second place counts hundredths',world:'market',room:'2.3',
  sum:'The second place after the point counts hundredths, which are pennies. £1.05 is 1 pound, no tens of pence, and 5 pennies: 105p. The 0 holds the empty tenths place.',
  dinner:'Why do we need the 0 in £1.05? What would the price be without it?',
  home:'Pick 3 prices from a shop leaflet, such as £2.40 and £0.07. Say each one in pence and in pounds.'});

NEXT.misc({id:'dec-pennyplace',c:'dec-tenths',
  kid:'Easy to do! The first digit after the point is in the tenths place, so it counts 10p coins, not pennies. £1.5 is £1 and five 10p coins: £1.50.',
  parent:'Your child reads the first digit after the point as pennies, so £1.5 becomes £1.05.',
  talk:'Ask: how many 10p coins make 50p? So what is £1.5 in pounds and pence?'});
NEXT.misc({id:'dec-zeroplace',c:'dec-hundredths',
  kid:'A zero holds an empty place, and it must stay in the right spot. 7p is £0.07, with no tenths. £1.08 is 108p, not 180p.',
  parent:'Your child drops a zero or moves it (7p becomes £0.7, or £1.08 becomes 180p).',
  talk:'Ask: how many 10p coins are in £1.08? So where does the 0 go?'});
NEXT.misc({id:'dec-tenp1p',c:'dec-tenths',
  kid:'Mixed up! A 10p coin is a tenth of a pound, because ten of them make £1. A penny is a hundredth, because 100 make £1.',
  parent:'Your child says a penny is a tenth of a pound, and a 10p coin a hundredth.',
  talk:'Ask: how many 10p coins make a pound? How many pennies?'});
NEXT.misc({id:'dec-hundredbig',c:'dec-hundredths',
  kid:'A hundredth is smaller than a tenth. The pound is cut into 100 pieces, not 10, so each piece is tinier.',
  parent:'Your child thinks a hundredth is bigger than a tenth because 100 is more than 10.',
  talk:'Ask: would you rather have a tenth of a pound or a hundredth? How much is each?'});
NEXT.misc({id:'dec-nopoint',c:'dec-tenths',
  kid:'The point matters a lot! £1.25 is one pound and some pennies. Without the point, 125 would mean 125 pounds.',
  parent:'Your child ignores the decimal point (125p becomes £125, or £1.5 becomes £15).',
  talk:'Ask: is 125p about a pound or about a hundred pounds? Where does the point go?'});
NEXT.misc({id:'dec-tencoins',c:'dec-tenths',
  kid:'Careful! 20 coins of 10p make 200p. That is £2.00, not £0.20. Ten of the 10p coins already make a whole pound.',
  parent:'Your child thinks ten tenths make 0.10 instead of 1 whole.',
  talk:'Ask: how many 10p coins make £1? So how many pounds is 20 of them?'});

NEXT.episode({
  id:'mkt-decimals',title:'Pennies and Points',world:'market',room:'2.3',age:'8+',scene:'market',guest:'plum',
  concepts:['dec-tenths','dec-hundredths'],words:['decimal','tenth','hundredth'],

  hook:[
    {who:'plum',face:'worry',say:'Oh dear. I would never take an extra penny! The plums on my stall are labelled £1.5 a bag. Have a plum, have two.'},
    {who:'nibs',face:'smug',say:'£1.5 is one pound and five pence. Five is five. Squawk.'},
    {who:'juno',face:'think',say:'If the label means one pound and five pence, that is £1.05. Mrs Whelk paid £1.50. Then she paid 45p too much... or did she? Code name: Operation Penny.'},
    {who:'pip',face:'worry',say:'One little 5 and one little point. How can they cause so much trouble?'},
    {who:'dot',face:'think',say:'The point splits whole pounds from parts of a pound. Where the 5 stands decides what it is worth. Mr Plum, may we borrow your coins?'},
    {who:'plum',face:'happy',say:'Of course! Pound coins, ten-pence coins and pennies. Whatever clears my name.'},
    {who:'juno',face:'think',say:'What does the 5 in £1.5 mean?'}
  ],

  predict:{q:'The label says £1.5. Is that one pound and five pence?',c:'dec-tenths',truth:'no',opts:[
    {k:'no',label:'No, it is £1.50',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#f2c230" stroke="#c98a22" stroke-width="5"/><text x="50" y="62" font-size="32" font-weight="800" text-anchor="middle" fill="#8a5a1a">£1</text></svg>'},
    {k:'yes',label:'Yes, £1.05',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="22" fill="#c9762a" stroke="#8a4a1a" stroke-width="5"/></svg>',m:'dec-pennyplace'},
    {k:'fifteen',label:'It means £15',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="30" width="72" height="40" rx="6" fill="#7dc67a" stroke="#3f8a4a" stroke-width="5"/><circle cx="50" cy="50" r="10" fill="#e8f5d8"/></svg>',m:'dec-nopoint'}]},

  toyTip:'Pick a price, then press Lay out the coins. Tap Split a pound to see what a tenth and a hundredth look like.',

  toy:function(api){
    var S=api.state;
    var PR=[
      {lab:'£1.25',p:1,t:2,c:5},
      {lab:'£1.5',p:1,t:5,c:0},
      {lab:'£1.05',p:1,t:0,c:5},
      {lab:'£0.07',p:0,t:0,c:7}
    ];
    S.pi=0;S.t=0;S.run=false;S.has=false;S.split=false;
    var pb=[];
    function money(pence){return '£'+(pence/100).toFixed(2);}
    function pence(m){return m.p*100+m.t*10+m.c;}
    function mark(){pb.forEach(function(b,i){if(b&&b.style)b.style.background=(i===S.pi)?'#ffe9a8':'';});}
    function coins(m){
      var L=[],i;
      for(i=0;i<m.p;i++)L.push({col:0,k:i});
      for(i=0;i<m.t;i++)L.push({col:1,k:i});
      for(i=0;i<m.c;i++)L.push({col:2,k:i});
      return L;
    }
    function splitOff(){if(S.split&&splitBtn&&splitBtn.onclick)splitBtn.onclick();S.split=false;}
    function pick(i){splitOff();S.pi=i;S.run=false;S.has=false;S.t=0;mark();api.say('Price chosen: <b>'+PR[i].lab+'</b>. Now press <b>Lay out the coins</b>.','dot');}
    PR.forEach(function(m,i){pb[i]=api.button(m.lab,function(){pick(i);});});
    api.button('Lay out the coins ▶',function(){splitOff();S.run=true;S.has=false;S.t=0;if(window.SFX&&SFX.whoosh)SFX.whoosh();},'go big');
    var splitBtn=api.toggle('Split a pound',function(on){
      S.split=on;
      if(on)api.say('One £1 coin is the same as 10 ten-pence coins, or 100 pennies. Each row of 10 pennies is one 10p coin.','dot');
    });
    api.button('Start again',function(){S.pi=0;S.run=false;S.has=false;S.t=0;mark();});
    mark();

    api.onTick(function(dt){
      if(!S.run)return;
      var m=PR[S.pi],n=coins(m).length,end=n*.25+.7,b=S.t;
      S.t+=dt;
      if(window.SFX&&SFX.tap){
        for(var i=0;i<n;i++){var at=i*.25+.3;if(b<at&&S.t>=at)SFX.tap();}
      }
      if(S.t>=end){
        S.run=false;S.has=true;
        api.ran({price:m.lab,pounds:m.p,tens:m.t,pennies:m.c,pence:pence(m)});
        if(window.SFX&&SFX.ding)SFX.ding();
        api.say('<b>'+m.lab+'</b>: '+m.p+' pound'+(m.p===1?'':'s')+', '+m.t+' ten-pence coin'+(m.t===1?'':'s')+', '+m.c+' penn'+(m.c===1?'y':'ies')+'. That is <b>'+pence(m)+'p</b>.','dot');
      }
    });

    var CX=[90,275,440],PX=[15,200,365];
    function coinDraw(col,x,y){
      if(col===0){circ(x,y,20,'#f2c230','#c98a22',3);txt('£1',x,y+6,17,'#8a5a1a','center','800');}
      else if(col===1)circ(x,y,14,'#d5dbe1','#8a96a0',3);
      else circ(x,y,11,'#c9762a','#8a4a1a',3);
    }
    function board(){
      var m=PR[S.pi],list=coins(m),t=S.run?S.t:(S.has?99:-1),i;
      txt(m.lab,260,46,40,'#17395c','center','800');
      var heads=[['£1','pounds'],['10p','tenths'],['1p','hundredths']];
      for(i=0;i<3;i++){
        panel(PX[i],68,150,176,'#fffdf3','#e0cfa0');
        txt(heads[i][0],CX[i],96,24,'#17395c','center','800');
        txt(heads[i][1],CX[i],118,17,'#46647f','center','700');
      }
      txt('.',182,235,40,'#17395c','center','800');
      var cnt=[0,0,0];
      list.forEach(function(c,j){
        var at=j*.25+.3,k=cnt[c.col]++;
        if(t<at)return;
        var row=c.col===0?0:Math.floor(k/4),colx=c.col===0?0:(k%4)*32-48;
        var ty=c.col===0?170:158+row*32,f=Math.min(1,(t-at)/.3),y=ty-(1-f)*(1-f)*90;
        coinDraw(c.col,CX[c.col]+colx,y);
      });
      var done=S.has;
      for(i=0;i<3;i++){
        var d=[m.p,m.t,m.c][i];
        txt(done?String(d):'?',CX[i],285,34,done?'#17395c':'#b9b2a0','center','800');
      }
      if(done){
        txt(m.lab+(m.lab==='£1.5'?' = £1.50':'')+' = '+pence(m)+'p',260,326,24,'#17395c','center','800');
      }else if(S.run){
        txt('Laying out the coins...',260,326,20,'#46647f','center','700');
      }else{
        txt('Press Lay out the coins',260,326,20,'#46647f','center','700');
      }
    }
    function splitPic(){
      txt('One pound, split',260,34,26,'#17395c','center','800');
      var r,c;
      for(r=0;r<10;r++)for(c=0;c<10;c++){
        var col=r===0?(c===0?'#e2574c':'#3f87c9'):(r%2?'#9fc6ec':'#cfe2f5');
        ctx.fillStyle=col;ctx.fillRect(20+c*18,50+r*18,16,16);
      }
      txt('£1 = 10 × 10p = 100 × 1p',360,92,19,'#17395c','center','800');
      txt('A row of 10 squares = one 10p coin',360,128,17,'#3f87c9','center','800');
      txt('10p = £0.10 = 1/10 of £1',360,176,19,'#17395c','center','800');
      txt('1p = £0.01 = 1/100 of £1',360,212,19,'#e2574c','center','800');
      txt('The red square is one penny',360,248,17,'#e2574c','center','700');
      txt('10p is a tenth. 1p is a hundredth.',260,300,20,'#46647f','center','800');
    }
    api.onDraw(function(){
      ctx.fillStyle='#f3e6c8';ctx.fillRect(0,0,520,340);
      if(S.split)splitPic();else board();
    });
  },

  reveal:[
    {who:'dot',face:'think',say:function(E){return E.pred==='no'?'You said it is £1.50. Interesting! Look at the coin tray and check.':E.pred==='yes'?'You said £1.05. Interesting! Look at the coin tray and check.':'You said £15. Interesting! Look at the coin tray and check.';}},
    {who:'dot',face:'happy',say:'£1.5 has one pound coin. After the point, the first place holds 5. That place counts ten-pence coins, so the 5 means five 10p coins, not five pennies.'},
    {who:'juno',face:'smug',say:'Five 10p coins are 50p. So £1.5 is £1.50, which is 150p, not 105p. Mrs Whelk paid 150p for a bag marked £1.5. The label and the price match.'},
    {who:'dot',face:'happy',say:'A pound split into ten equal coins gives ten tenths. Each 10p coin is one {{tenth}} of a pound, written £0.10. Split a 10p coin into ten pennies, and each penny is one {{hundredth}}, £0.01.'},
    {who:'dot',face:'happy',say:'A {{decimal}} like £1.25 uses a point to split whole pounds from parts of a pound. It means 1 pound, 2 tenths (20p) and 5 hundredths (5p).'},
    {who:'juno',face:'think',say:function(E){var L=E.last;
      if(!L||!L.price)return 'The 0 in £1.05 matters too. It holds the empty tenths place, so the 5 stays in the pennies place.';
      return 'On your last price, '+L.price+', the toy found '+L.pounds+' pound'+(L.pounds===1?'':'s')+', '+L.tens+' ten-pence coin'+(L.tens===1?'':'s')+' and '+L.pennies+' penn'+(L.pennies===1?'y':'ies')+': '+L.pence+'p. A 0 holds an empty place, just like the 0 in 1206.';}},
    {who:'plum',face:'happy',say:'So my label was honest, and so was my till! Nobody lost 45p.'}
  ],

  why:[
    {q:'But WHY do shops write £1.50 and not £1.5?',a:'Both mean 1 pound and 5 ten-pence coins. But for money we always write two places after the point. The 0 says: no pennies. Then nobody mixes it up with £1.05.'},
    {q:'But WHY does £1.05 need its 0?',a:'The 0 holds the empty tenths place, like the 0 in 1206. Without it, the 5 slides into the tenths place and it reads £1.5.'},
    {q:'But WHY is a hundredth smaller than a tenth?',a:'A pound cut into 100 pieces has much tinier pieces than a pound cut into 10. More pieces, smaller pieces, just like fractions.'}
  ],

  worked:{intro:'Watch me turn coins into pence. Then you help me with one. Then you do one on your own!',
    q:'What coins make £1.25?',
    steps:['Before the point: 1 pound coin.','First place after the point: 2 ten-pence coins (2 tenths).','Second place: 5 pennies (5 hundredths).','100p + 20p + 5p = 125p.'],
    a:'£1.25 = 125p.'},
  fade:[
    {q:'How many pence is £2.40?',
      steps:['2 pound coins: 200p.','4 ten-pence coins: 40p.','0 pennies: the 0 holds the place.','200p + 40p = 240p.'],blank:3,
      ask:{type:'num',c:'dec-tenths',q:'Finish the last step: how many pence is £2.40?',a:240,unit:'p',min:0,max:600,step:1,wrong:{'204':'dec-pennyplace'},
        hint:'The 4 is in the tenths place: it counts ten-pence coins.',why:'200p + 40p = 240p. Reading the 4 as pennies would give 204p.'}},
    {q:'Write 307p in pounds.',
      steps:['307p is 3 pounds (300p) and 7 pennies.','There are no 10p coins, so the tenths place holds a 0.','So 307p = £3.07.'],
      ask:{type:'mc',c:'dec-hundredths',q:'Write 307p in pounds.',opts:['£3.07, with 0 tenths',{t:'£3.7, the 0 is not needed',m:'dec-zeroplace'},{t:'£307, the same digits',m:'dec-nopoint'}],a:0,
        hint:'307p is 3 pounds and 7 pennies, with no ten-pences.',why:'3 pounds, no tenths, 7 hundredths: £3.07. The 0 holds the empty tenths place.'}}
  ],

  turn:[
    {type:'teach',c:'dec-tenths',uses:['decimal'],
      q:'Nibs heard at a stall: “£1.5 is one pound and five pence.” Squawk! Is that right?',
      opts:['No: the 5 is 5 tenths, so it is £1.50',{t:'Yes: it is £1 and five single pennies',m:'dec-pennyplace'},{t:'No: it is £15, as 1 and 5 make 15',m:'dec-nopoint'}],a:0,
      why:'The first place after the point counts tenths, which are 10p coins. Five 10p coins make 50p, so £1.5 is £1.50.'},
    {type:'num',c:'dec-hundredths',q:'How many pence is £1.08?',a:108,unit:'p',min:100,max:200,step:1,wrong:{'180':'dec-zeroplace'},
      hint:'1 pound, 0 ten-pences, 8 pennies.',
      why:'1 pound is 100p, there are no 10p coins, and 8 pennies add 8p: 108p. Moving the 0 would give 180p.'},
    {c:'dec-tenths',q:'Mr Plum stacks 20 ten-pence coins. How much is that in pounds?',
      opts:['£2.00: ten coins are £1',{t:'£0.20: only 20 pence',m:'dec-tencoins'},{t:'£20: the number of coins',m:'dec-nopoint'}],a:0,
      why:'Ten 10p coins make £1, so 20 of them make £2. That is £2.00.'},
    {type:'fill',c:'dec-tenths',uses:['tenth'],q:'A 10p coin is one ___ of a pound.',bank:['tenth',{t:'hundredth',m:'dec-tenp1p'},'half'],a:'tenth',
      why:'Ten 10p coins make a pound, so one coin is a tenth. A penny is a hundredth.'},
    {c:'dec-hundredths',uses:['hundredth'],q:'Which is worth more: a tenth of £1 or a hundredth of £1?',
      opts:['A tenth: it is 10p, not 1p',{t:'A hundredth: 100 is more',m:'dec-hundredbig'},'They are worth the same'],a:0,
      why:'A tenth of £1 is 10p. A hundredth is 1p. Cutting into 100 pieces makes smaller pieces.'},
    {type:'num',c:'dec-hundredths',hard:true,q:'Brain-buster: you pay £2 for plums costing £1.25. How much change, in pence?',a:75,unit:'p',min:0,max:100,step:5,
      hint:'Count up from £1.25: 5p to £1.30, then 70p to £2.',
      why:'From £1.25, 5p makes £1.30, and 70p more makes £2.00. 5 + 70 = 75p.'},
    /* transfer: the same idea in a new, everyday place ("New situation!") */
    {c:'dec-hundredths',transfer:true,q:'A bus ticket costs £1.05. Which coins pay it exactly?',
      opts:['A £1 coin and a 5p coin',{t:'A £1 coin and five 10p coins',m:'dec-zeroplace'},'Two 10p and a 5p coin'],a:0,
      why:'£1.05 is 1 pound, no tenths and 5 hundredths: a £1 coin and a 5p coin. Five 10p coins would make £1.50.'}
  ],

  more:[
    {type:'num',c:'dec-tenths',q:'A kite is priced at £1.7. How many pence is that?',a:170,unit:'p',min:0,max:500,step:1,wrong:{'107':'dec-pennyplace'},
      why:'The 7 is in the tenths place, so it means seven 10p coins: 100p + 70p = 170p.'},
    {c:'dec-tenths',q:'A label says £2.3. Which coins make that price?',
      opts:[{t:'Two £1 coins and three 1p coins',m:'dec-pennyplace'},'Two £1 coins and three 10p coins',{t:'Twenty-three £1 coins',m:'dec-nopoint'}],a:1,
      why:'The first place after the point counts tenths, so the 3 means three 10p coins.'},
    {type:'num',c:'dec-hundredths',q:'Pip has two £1 coins and six 1p coins. How many pence is that altogether?',a:206,unit:'p',min:0,max:500,step:1,wrong:{'260':'dec-zeroplace'},
      why:'Two pounds are 200p and six pennies are 6p. That makes 206p, or £2.06.'},
    {c:'dec-hundredths',q:'Which one shows 2 pounds and 9 pennies?',
      opts:[{t:'£2.9',m:'dec-zeroplace'},{t:'£2.90',m:'dec-zeroplace'},'£2.09'],a:2,
      why:'Pennies go in the hundredths place. The 0 holds the empty tenths place: £2.09.'}
  ],

  recall:[
    {c:'eqv-same',q:'Is 2/4 of a cake the same as 1/2 of the cake?',
      opts:['Yes, both are the same amount',{t:'No: 2 pieces are less than 1',m:'eqv-fewer'},{t:'No: 2/4 is more, as 4 is bigger',m:'eqv-bignumbers'}],a:0,
      why:'2 quarters are the same amount of cake as 1 half. Folding makes more, smaller pieces.'},
    {c:'shr-more',q:'Which is the biggest share of a pizza: 1/2, 1/4 or 1/8?',
      opts:['1/2: the fewest shares',{t:'1/8, because 8 is bigger',m:'shr-bigger'},'1/4, as 4 is in the middle'],a:0,
      why:'Fewer equal shares mean bigger shares. A pizza cut into 2 has the biggest slices.'},
    {c:'plv-zero',q:'A cup holds 10 shells and a crate holds 10 cups. A shelf has 4 crates, 0 cups and 7 loose shells. How many shells?',
      opts:['407, 0 for no cups',{t:'47, the 0 is not needed',m:'plv-dropzero'},{t:'4007, said in chunks',m:'plv-chunks'}],a:0,
      why:'The 0 holds the empty cups place, so the 4 stays in the hundreds place: 407.'}
  ],

  gadget:{id:'coin-splitter',name:'Coin Splitter',line:'One pound in, ten 10p coins out. Nibs keeps asking for a chip coin.'},

  next:{beats:[
    {who:'plum',face:'happy',say:'Three complaints, three ticks! My till is honest. But the last complaint is the worst one. Oh dear.'},
    {who:'narrator',scene:'cafe',say:'They carry the complaints book to the café. Two notes are pinned to the last page.'},
    {who:'juno',face:'think',say:'Ms Kipper writes: <b>Mr Plum’s weighing scales said 500 g of cherries. My kitchen scales say 496 g!</b>'},
    {who:'dot',face:'think',say:'500 g is half a kilogram. So did she get more than a half, or less? Let us find out.'}
  ],teaser:'More or less than a half?'}
});
})();
