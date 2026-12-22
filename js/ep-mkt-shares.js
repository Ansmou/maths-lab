/* Maths Lab, World 2 "Market Day", chapter 1: Fair Shares of Fish Pie.
   Covers fractions as equal parts (builds toward C1.4.1). Toy: the Pie Cutter (a round fish pie cut into equal shares). */
(function(){
function pieSvg(n){
  var s='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#e8c07a" stroke="#a96a2a" stroke-width="5"/>';
  for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n;
    s+='<line x1="50" y1="50" x2="'+(50+40*Math.cos(a)).toFixed(1)+'" y2="'+(50+40*Math.sin(a)).toFixed(1)+'" stroke="#a96a2a" stroke-width="4"/>';}
  return s+'</svg>';
}

PL.word({id:'fraction',ur:'کسر',w:'fraction',say:'FRAK-shun',room:'2.1',
  mean:'A number that names some equal parts of one whole. 3/4 means 3 of the 4 equal parts the whole was cut into.',
  ex:'If a pie is cut into 4 equal slices and you eat 1, you ate the fraction 1/4.',
  root:'It comes from an old word for “broken”: a fraction is a piece broken off a whole.',
  formal:'A fraction is written as one whole number over another, such as 3/4. It describes part of a whole or part of a set.'});
PL.word({id:'denominator',ur:'مخرج',w:'denominator',say:'dee-NOM-in-ay-ter',room:'2.1',
  mean:'The bottom number of a fraction. It says how many equal parts the whole is cut into.',
  ex:'In 3/8, the denominator is 8: the pie was cut into 8 equal parts.',
  root:'It comes from a word meaning “to name”: the bottom number names the kind of part, like quarters or eighths.',
  formal:'The denominator is the number below the line in a fraction. It shows into how many equal parts the whole is divided.'});
PL.word({id:'numerator',ur:'شمار کنندہ',w:'numerator',say:'NEW-mer-ay-ter',room:'2.1',
  mean:'The top number of a fraction. It says how many of the equal parts we take.',
  ex:'In 3/8, the numerator is 3: we take 3 of the 8 parts.',
  root:'It comes from a word meaning “to count”: the top number counts the parts we have.',
  formal:'The numerator is the number above the line in a fraction. It shows how many of the equal parts are taken.'});

NEXT.concept({id:'shr-equal',name:'Fair shares are equal parts',world:'market',room:'2.1',
  sum:'A fair share is one of several EQUAL parts. A fraction names equal parts: the bottom says how many parts the whole is cut into, the top says how many we take.',
  dinner:'If a pizza is cut into 4 pieces of different sizes, are they quarters? Why not?',
  home:'Cut a piece of toast into 4 pieces, once equal and once wobbly. Which set gives four quarters? Then find 1/4 of 12 raisins.'});
NEXT.concept({id:'shr-more',name:'More shares, smaller shares',world:'market',room:'2.1',
  sum:'Cut the same whole into more equal shares and each share gets smaller. A half is bigger than a quarter, and a quarter is bigger than an eighth.',
  dinner:'Would you rather have 1/2 of a cake or 1/8 of the same cake? Why?',
  home:'Fold a paper circle into halves, then quarters, then eighths. Line up one piece of each and see which is biggest.'});

NEXT.misc({id:'shr-unequal',c:'shr-equal',
  kid:'Four pieces is not enough. To be quarters, the 4 pieces must all be the same size.',
  parent:'Your child thinks any 4 pieces are quarters, even when the pieces are different sizes.',
  talk:'Cut a sandwich into 4 uneven pieces. Ask: are these quarters? Could you swap one for another and still be fair?'});
NEXT.misc({id:'shr-bigger',c:'shr-more',
  kid:'The bottom number says how many pieces. More pieces from the same pie means each piece is smaller, so 1/8 is smaller than 1/4.',
  parent:'Your child thinks 1/8 is bigger than 1/4 because 8 is a bigger number than 4.',
  talk:'Ask: would you rather share a cake with 2 people or with 8? Who gets the bigger slice?'});
NEXT.misc({id:'shr-topbottom',c:'shr-equal',
  kid:'The bottom number (denominator) says how many equal parts there are. The top number (numerator) says how many we take.',
  parent:'Your child mixes up the top and bottom of a fraction, such as writing 3 of 4 as 4/3 or calling 4 the numerator.',
  talk:'Ask: in 3/4, which number tells you how many parts the pie was cut into? Which tells you how many you ate?'});
NEXT.misc({id:'shr-shadedleft',c:'shr-equal',
  kid:'The top number counts the parts we are talking about. If 3 of 8 pieces were eaten, the eaten part is 3/8. The 5 left over is 5/8.',
  parent:'Your child names the part that was left over instead of the part that was asked about (3 eaten of 8 becomes 5/8).',
  talk:'Ask: a pizza has 8 slices and you eat 3. What fraction did you eat? What fraction is left?'});
NEXT.misc({id:'shr-outof',c:'shr-equal',
  kid:'The bottom number is ALL the equal parts in the whole, not just the parts left. 3 eaten and 5 left is 3/8, because the whole is 8 parts.',
  parent:'Your child writes one part over the other part (3 eaten, 5 left becomes 3/5) instead of over the whole.',
  talk:'Ask: how many pieces were there at the start? That is the bottom number.'});
NEXT.misc({id:'shr-halfbig',c:'shr-equal',
  kid:'Both halves of something are the same size. If one is bigger, they are not halves.',
  parent:'Your child believes there can be a bigger half and a smaller half.',
  talk:'Ask: if you cut an apple in half, can one half be bigger? What would we call the pieces then?'});
NEXT.misc({id:'shr-unit',c:'shr-equal',
  kid:'1/4 of 12 is 3, but 3/4 means THREE of those shares: 3 + 3 + 3 = 9.',
  parent:'Your child finds one share (1/4 of 12 is 3) and stops, instead of taking the number of shares the top number asks for.',
  talk:'Ask: what is 1/4 of 12? And what is 3/4 of 12? Why is the second one bigger?'});

NEXT.episode({
  id:'mkt-shares',title:'Fair Shares of Fish Pie',world:'market',room:'2.1',age:'8+',
  serial:'The Case of the Wobbly Scales',
  opener:'Market day! Customers say they got less than they paid for. Is someone cheating?',
  scene:'cafe',guest:'plum',
  concepts:['shr-equal','shr-more'],words:['fraction','numerator','denominator'],

  hook:[
    {who:'narrator',say:'Saturday morning at the harbour café, with sunshine and bunting. Everyone fell asleep last night before the pie (64 steps twice is tiring!), so it is fish pie for breakfast.'},
    {who:'pip',face:'cheer',say:'I cut it for 4 people with one wobbly knife. Ta-da!'},
    {who:'nibs',face:'smug',say:'I got the biggest piece. A quarter for me! Squawk.'},
    {who:'juno',face:'think',say:'Four pieces. Are they four quarters?'},
    {who:'dot',face:'think',say:'Interesting. Four pieces, four hungry friends, and three of them already arguing.'},
    {who:'plum',face:'worry',say:'Oh dear, oh dear! This is my complaints book, where customers write what went wrong. Complaint one: Mrs Limpet says her quarter of my plum tart was tiny!'},
    {who:'plum',face:'worry',say:'Is someone cheating? Is it ME? And 8 customers want tart later. Should I cut it for 4 or for 8? Have a plum.'},
    {who:'juno',face:'smug',say:'Operation Tart! But first: how do we cut so every share is fair?'}
  ],

  predict:{q:'Cut the pie for 4 people, or for 8. Which gives the bigger slice?',c:'shr-more',truth:'quarter',opts:[
    {k:'quarter',label:'Cut for 4',icon:pieSvg(4)},
    {k:'eighth',label:'Cut for 8: 8 is more',icon:pieSvg(8),m:'shr-bigger'},
    {k:'same',label:'They are the same size',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#e8c07a" stroke="#a96a2a" stroke-width="5"/></svg>'}]},

  toyTip:'Pick the number of shares, press Cut, then tap slices to serve them. Try Pip’s wobbly cut and Line up the slices too.',

  toy:function(api){
    var S=api.state;
    S.n=4;S.cut=false;S.run=false;S.done=false;S.t=0;S.srv=[];S.wob=false;S.line=false;
    var NAMES=['','whole','half','third','quarter','fifth','sixth','seventh','eighth'];
    var PLURAL=['','whole','halves','thirds','quarters','fifths','sixths','sevenths','eighths'];
    var CX=140,CY=124,R=104,TAU=Math.PI*2;
    var WOB=[144,108,72,36];
    function reset(){S.cut=false;S.run=false;S.done=false;S.t=0;S.srv=[];}
    function served(){var c=0;S.srv.forEach(function(v){if(v)c++;});return c;}
    function report(){api.ran({shares:S.n,name:PLURAL[S.n],served:served()});}
    function wobOff(){if(S.wob&&wobBtn&&wobBtn.onclick)wobBtn.onclick();S.wob=false;}
    S.sv=4;
    var stp=api.stepper('Shares',1,8,4,function(v){S.sv=v;if(S.sync)return;S.n=v;reset();wobOff();});
    function setStep(t){if(!stp||!stp.querySelectorAll)return;var b=stp.querySelectorAll('.step'),g=0;if(b.length<2)return;
      S.sync=true;while(S.sv<t&&g++<20)b[1].onclick();while(S.sv>t&&g++<40)b[0].onclick();S.sync=false;}
    api.button('Cut ▶',function(){
      wobOff();S.cut=true;S.run=true;S.done=false;S.t=0;S.srv=[];
      if(window.SFX&&SFX.swish)SFX.swish();
    },'go big');
    var wobBtn=api.toggle('Pip’s wobbly cut',function(on){
      S.wob=on;
      if(on)api.say('Pip’s wobbly cut: 4 pieces, but <b>NOT quarters</b>. The pieces are not equal.','juno');
    });
    var lineBtn=api.toggle('Line up the slices',function(on){
      S.line=on;
      if(on)api.say('One slice of a half, a quarter and an eighth of the same pie. More shares, smaller slices!','dot');
    });
    api.button('Start again',function(){S.n=4;reset();wobOff();setStep(4);if(S.line&&lineBtn&&lineBtn.onclick)lineBtn.onclick();});

    api.onTick(function(dt){
      if(!S.run)return;
      var b=S.t;S.t+=dt;
      if(window.SFX&&SFX.tap){
        var k0=Math.floor(b/1.5*S.n),k1=Math.floor(Math.min(S.t,1.5)/1.5*S.n);
        if(k1>k0&&S.n>1)SFX.tap();
      }
      if(S.t>=1.5){
        S.run=false;S.done=true;
        S.srv=[];for(var i=0;i<S.n;i++)S.srv.push(false);
        if(window.SFX&&SFX.ding)SFX.ding();
        report();
        if(S.n===1)api.say('No cuts at all: <b>1 whole</b> pie. Try more shares!','dot');
        else api.say('Cut into <b>'+S.n+' equal shares</b>: each share is <b>1/'+S.n+'</b>, one '+NAMES[S.n]+'. Tap a slice to serve it.','dot');
      }
    });

    api.onPointer({down:function(x,y){
      if(!S.done||S.wob)return;
      var dx=x-CX,dy=y-CY;
      if(dx*dx+dy*dy>R*R)return;
      var a=Math.atan2(dy,dx)+Math.PI/2;
      if(a<0)a+=TAU;
      var i=Math.min(S.n-1,Math.floor(a/(TAU/S.n)));
      S.srv[i]=!S.srv[i];
      if(window.SFX&&SFX.pop)SFX.pop();
      report();
      var c=served();
      if(c>0)api.say('<b>'+c+' of '+S.n+'</b> equal parts served: <b>'+c+'/'+S.n+'</b>.','dot');
    }});

    function wedge(a0,a1,fill,r){
      ctx.beginPath();ctx.moveTo(CX,CY);ctx.arc(CX,CY,r||R,a0,a1);ctx.closePath();
      ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle='#a96a2a';ctx.lineWidth=3;ctx.stroke();
    }
    function fishBits(a,r){
      var x=CX+r*Math.cos(a),y=CY+r*Math.sin(a);
      ctx.fillStyle='#c98a45';ctx.beginPath();ctx.ellipse(x,y,7,4,a,0,7);ctx.fill();
    }
    function drawPie(){
      var i,a0,a1;
      if(S.wob){
        var a=-Math.PI/2;
        WOB.forEach(function(d,j){
          a1=a+d*Math.PI/180;wedge(a,a1,['#e8c07a','#f0cf8e','#e0b46a','#ecc783'][j]);a=a1;
        });
        return;
      }
      if(!S.cut){
        circ(CX,CY,R,'#e8c07a','#a96a2a',3);
        circ(CX,CY,R*.78,'#efc983');
        fishBits(-1.1,50);fishBits(.6,60);fishBits(2.3,45);fishBits(3.6,62);
        return;
      }
      circ(CX,CY,R,'#e8c07a','#a96a2a',3);
      var vis=S.done?S.n:Math.floor(Math.min(S.t,1.5)/1.5*S.n+.999);
      if(S.n>1){
        for(i=0;i<S.n;i++){
          a0=-Math.PI/2+i*TAU/S.n;a1=-Math.PI/2+(i+1)*TAU/S.n;
          if(S.done&&S.srv[i])wedge(a0,a1,'#f4a259');
          else if(S.done)wedge(a0,a1,i%2?'#efc983':'#e8c07a');
        }
        for(i=0;i<vis&&i<S.n;i++){
          a0=-Math.PI/2+i*TAU/S.n;
          line2(CX,CY,CX+R*Math.cos(a0),CY+R*Math.sin(a0),'#7a4a1c',4);
        }
        if(!S.done)circ(CX,CY,R,'rgba(0,0,0,0)','#a96a2a',3);
      }else if(S.done&&S.srv[0])circ(CX,CY,R,'#f4a259','#a96a2a',3);
      if(S.done&&S.n>1){
        for(i=0;i<S.n;i++){
          var m=-Math.PI/2+(i+.5)*TAU/S.n,rr=S.n<=2?R*.5:R*.66;
          txt('1/'+S.n,CX+rr*Math.cos(m),CY+rr*Math.sin(m)+6,18,'#4a2a0c','center','800');
        }
      }else if(S.done)txt('1 whole',CX,CY+6,22,'#4a2a0c','center','800');
    }
    function info(){
      panel(262,10,250,222,'#fffdf3','#e0cfa0');
      var c=served();
      if(S.wob){
        txt('4 pieces,',387,70,26,'#b23a2a','center','800');
        txt('but NOT quarters',387,104,24,'#b23a2a','center','800');
        txt('The pieces are',387,152,20,'#46647f','center','700');
        txt('not equal.',387,178,20,'#46647f','center','700');
      }else if(S.run){
        txt('Cutting...',387,120,26,'#17395c','center','800');
      }else if(!S.done){
        txt('Pick the shares,',387,90,22,'#17395c','center','800');
        txt('then press Cut.',387,120,22,'#17395c','center','800');
        txt('Shares: '+S.n,387,170,20,'#46647f','center','700');
      }else if(S.n===1){
        txt('1 whole pie',387,100,26,'#17395c','center','800');
        txt('No cuts at all.',387,140,20,'#46647f','center','700');
      }else{
        txt(S.n+' equal shares',387,50,24,'#17395c','center','800');
        txt('each is 1/'+S.n,387,86,24,'#17395c','center','800');
        txt('one '+NAMES[S.n],387,114,20,'#46647f','center','700');
        if(c>0){
          txt(c+' of '+S.n+' equal parts:',387,160,20,'#17395c','center','800');
          txt(c+'/'+S.n,387,200,34,'#b8801c','center','800');
        }else txt('Tap a slice to serve it',387,170,19,'#46647f','center','700');
      }
    }
    function lineup(){
      panel(6,236,508,100,'#fffdf3','#e0cfa0');
      [[2,90,'1/2'],[4,235,'1/4'],[8,340,'1/8']].forEach(function(s){
        var h=Math.PI/s[0],ax=s[1],ay=314,r=64;
        ctx.beginPath();ctx.moveTo(ax,ay);ctx.arc(ax,ay,r,-Math.PI/2-h,-Math.PI/2+h);ctx.closePath();
        ctx.fillStyle='#f4a259';ctx.fill();ctx.strokeStyle='#a96a2a';ctx.lineWidth=3;ctx.stroke();
        txt(s[2],ax,334,18,'#17395c','center','800');
      });
      txt('Biggest',453,282,20,'#46647f','center','800');
      txt('to smallest',453,308,20,'#46647f','center','800');
    }

    api.onDraw(function(){
      ctx.fillStyle='#f3e6c8';ctx.fillRect(0,0,520,340);
      drawPie();info();
      if(S.line)lineup();
    });
  },

  reveal:[
    {who:'dot',face:'think',say:function(E){
      return E.pred==='quarter'?'You said cut for 4. Interesting! Look at the pie: the same pie cut for 8 gives slices only half as big.'
        :E.pred==='eighth'?'You said cut for 8 gives the bigger slice. Interesting! Look at the pie again: 8 equal slices are each only half the size of slices cut for 4.'
        :'You said they are the same size. Interesting! Look at the pie again: slices cut for 8 are only half the size of slices cut for 4.';}},
    {who:'juno',face:'smug',say:'So more shares from the same pie means smaller shares. A half is bigger than a quarter, and a quarter is bigger than an eighth.'},
    {who:'juno',face:'think',say:function(E){var L=E.last||{};
      return L.shares&&L.shares>1?'On your last cut you made '+L.shares+' equal shares. Every slice was the same size, and that is what makes it fair.':'And look at Pip’s wobbly cut: four pieces, but not four equal pieces. Fair needs EQUAL.';}},
    {who:'narrator',scene:'market',say:'Back at the stall, Mr Plum looks at what is left of his plum tart. He cut it in a hurry: 4 pieces, but not 4 equal pieces. Mrs Limpet’s “quarter” was the smallest piece.'},
    {who:'plum',face:'happy',say:'A careless cut, not a cheat! Next time I cut every share equal, even in a hurry.'},
    {who:'dot',face:'happy',say:'Exactly. A {{fraction}} names equal parts of one whole. 1/4 means one part of a whole cut into 4 equal parts.'},
    {who:'dot',face:'happy',say:'The bottom number is the {{denominator}}. It says how many equal parts the whole is cut into.'},
    {who:'dot',face:'happy',say:'The top number is the {{numerator}}. It says how many of those parts we take. In 3/4, we take 3 of the 4 equal parts.'}
  ],

  why:[
    {q:'But WHY is 1/8 smaller when 8 is a bigger number?',a:'Because 8 is how many pieces the pie is cut into. The more pieces you cut, the smaller each piece is. Cut for 8 people and everyone gets a smaller slice.'},
    {q:'But WHY can one half not be bigger than the other half?',a:'Halves are equal. If one part is bigger, they are not halves, just two pieces.'},
    {q:'But WHY must all the parts be equal?',a:'If they are not equal, the pieces are not quarters. Someone gets the tiny piece and says “less than I paid for”. Equal parts are fair.'}
  ],

  worked:{intro:'Watch me find a fraction of an amount. Then you help me with one. Then you do one on your own!',
    q:'Mr Plum has 12 plums. What is 1/4 of 12?',
    steps:['1/4 means 1 of 4 equal shares.','Share 12 plums into 4 equal piles: 3 in each pile.','So 1/4 of 12 is 3.'],
    a:'1/4 of 12 = 3.'},
  fade:[
    {q:'What is 1/2 of 10 strawberries?',
      steps:['1/2 means 1 of 2 equal shares.','Share 10 into 2 equal piles: 5 in each.','So 1/2 of 10 is 5.'],blank:1,
      ask:{type:'num',c:'shr-equal',q:'Finish the middle step: how many strawberries are in one pile?',a:5,min:0,max:12,step:1,
        hint:'Share the 10 into 2 equal piles. How many in one pile?',why:'10 shared into 2 equal piles is 5 in each. So 1/2 of 10 is 5.'}},
    {q:'What is 1/8 of 16 cherries?',
      steps:['16 into 8 equal piles: 2 in each.','1/8 of 16 = 2.'],
      ask:{type:'num',c:'shr-equal',q:'What is 1/8 of 16 cherries?',a:2,min:0,max:16,step:1,
        hint:'Share 16 into 8 equal piles.',why:'16 into 8 equal piles is 2 in each. So 1/8 of 16 is 2.'}}
  ],

  turn:[
    {type:'teach',c:'shr-equal',uses:['fraction'],
      q:'Nibs says: “I cut the pie into 4 pieces, so mine is a quarter. Even the big one! Squawk.” What do we teach him?',
      opts:['Quarters must be 4 parts that are all EQUAL',{t:'He is right: any 4 pieces are quarters',m:'shr-unequal'},'No: the big one is a half, not a quarter'],a:0,
      why:'A quarter is one of 4 EQUAL parts. If the pieces are different sizes, none of them is a quarter.'},
    {c:'shr-more',q:'Which slice of the same pie is bigger: 1/4 or 1/8?',
      opts:['1/4: fewer slices, so bigger ones',{t:'1/8, because 8 is bigger',m:'shr-bigger'},'They are the same size'],a:0,
      why:'Cutting a pie for 8 makes smaller slices than cutting it for 4. So a quarter is bigger than an eighth.'},
    {c:'shr-equal',q:'Pip wants “the bigger half” of a pie. What do we tell him?',
      opts:['Halves are equal: no bigger half',{t:'The bigger half, if you cut it well',m:'shr-halfbig'},{t:'Any 2 pieces are halves, even a tiny one',m:'shr-unequal'}],a:0,
      why:'Both halves of a whole are the same size. If one piece is bigger, the pieces are not halves.'},
    {type:'num',c:'shr-equal',q:'A tray bake is cut into 8 equal pieces. Pip eats 3. How many eighths are left?',a:5,unit:'eighths',min:0,max:8,step:1,wrong:{'3':'shr-shadedleft'},
      hint:'8 pieces at the start. Take away the 3 Pip ate.',
      why:'8 − 3 = 5, so 5 eighths are left. The 3 is the part Pip ate, not the part that is left.'},
    {type:'fill',c:'shr-equal',uses:['denominator'],q:'In 3/4, the bottom number 4 is the ___: it says how many equal parts.',
      bank:['denominator',{t:'numerator',m:'shr-topbottom'},'fraction'],a:'denominator',
      why:'The bottom number is the denominator: how many equal parts the whole is cut into. The top number, the numerator, says how many we take.'},
    {type:'num',c:'shr-equal',hard:true,q:'Brain-buster: what is 3/4 of 12 plums?',a:9,unit:'plums',min:0,max:12,step:1,wrong:{'3':'shr-unit'},
      hint:'Find 1/4 of 12 first. Then take 3 of those shares.',
      why:'1/4 of 12 is 3. Three shares: 3 + 3 + 3 = 9.'},
    /* transfer: the same idea in a new, everyday place ("New situation!") */
    {c:'shr-equal',transfer:true,q:'A pizza is cut into 8 equal slices. You eat 3. What fraction did you eat?',
      opts:['3/8, 3 of the 8 slices',{t:'3/5, 3 eaten and 5 left',m:'shr-outof'},{t:'5/8, the part I did not eat',m:'shr-shadedleft'}],a:0,
      why:'The pizza is 8 equal slices, so the bottom number is 8. You ate 3 of them, so the top number is 3: 3/8.'}
  ],

  more:[
    {type:'num',c:'shr-equal',q:'What is 2/5 of 20 cherries?',a:8,unit:'cherries',min:0,max:20,step:1,wrong:{'4':'shr-unit'},
      why:'1/5 of 20 is 4, because 20 makes 5 equal piles of 4. Two piles are 4 + 4 = 8.'},
    {c:'shr-equal',q:'A ribbon is cut into 6 equal pieces. Juno takes 5 of them. What fraction of the ribbon does Juno have?',
      opts:[{t:'5/1: Juno has 5 and 1 is left',m:'shr-outof'},'5/6: Juno has 5 of the 6 parts',{t:'1/6: the piece left on the table',m:'shr-shadedleft'}],a:1,
      why:'The ribbon has 6 equal parts, so the bottom number is 6. Juno has 5 of them: 5/6.'},
    {c:'shr-more',q:'The same cake can be cut into 3, 6 or 10 equal pieces. Which way gives the biggest piece?',
      opts:['Cutting into 3: the fewest pieces',{t:'Cutting into 10: the biggest number',m:'shr-bigger'},{t:'All the same: it is the same cake'}],a:0,
      why:'The fewer equal pieces you cut, the bigger each one is. So 1/3 is bigger than 1/6 or 1/10.'},
    {type:'num',c:'shr-more',q:'24 plums are shared equally. How many more plums does each person get with 3 people than with 6 people?',a:4,unit:'plums',min:0,max:24,step:1,
      why:'With 3 people each gets 8 plums. With 6 people each gets 4. 8 − 4 = 4 more.'}
  ],
  recall:[
    {c:'plv-zero',q:'A crate holds 10 cups and a cup holds 10 shells. Pip has 3 crates, 0 cups and 4 loose shells. How many shells is that?',
      opts:['304, with zero for no tens',{t:'34, the zero is not needed',m:'plv-dropzero'},{t:'3004, written as I hear it',m:'plv-chunks'}],a:0,
      why:'3 crates are 300 shells, 0 cups are 0, and 4 loose shells are 4. The zero holds the empty tens place: 304.'},
    {c:'pri-factor',q:'Which of these is a factor of 12? (A factor is a number that makes neat equal rows.)',
      opts:['4, as 3 rows of 4 make 12',{t:'24, it is in the 12 times table',m:'pri-factormultiple'},'5, it is smaller than 12'],a:0,
      why:'12 makes 3 neat rows of 4, so 4 is a factor. 24 is a multiple of 12, not a factor, and 12 cannot make equal rows of 5.'},
    {type:'num',c:'ops-order',q:'Work out 3 + 2 × 5.',a:13,min:0,max:30,step:1,wrong:{'25':'ops-ltr'},
      hint:'Which job ranks higher, + or ×?',
      why:'× goes first: 2 × 5 = 10. Then 3 + 10 = 13. Going left to right would give 25.'}
  ],

  gadget:{id:'pie-cutter',name:'Pie Cutter',line:'Cuts any pie into equal parts. Nibs checks every slice, by eating it.'},

  next:{beats:[
    {who:'plum',face:'happy',say:'Complaint one, solved: I cut my tart in a hurry, but I never cheated. Thank you! Oh dear, but there are three more.'},
    {who:'narrator',scene:'market',say:'Back at the stall, Mr Plum opens his book. Complaint two says: <b>I asked for half a melon and got two little bits. Less than I paid for! Mr Sprat.</b>'},
    {who:'juno',face:'think',say:'Two quarters instead of one half. Is that less? Code name: Operation Melon.'}
  ],teaser:'Two quarters or one half?'}
});
})();
