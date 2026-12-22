/* World 1, chapter 2 (room 1.2): The Door That Only Likes Primes. Lock 2 of 6: the tile panel on the lighthouse door.
   Words: factor, prime-number. Concepts: pri-factor, pri-prime. Canvas toy: arrange tiles into rows. */
(function(){
PL.word({id:'factor',ur:'جزو ضربی',w:'factor',say:'FAK-ter',room:'1.2',
  mean:'A factor of a number is a number of rows that lays the tiles in a neat rectangle, with none left over. 3 is a factor of 12, because 3 rows of 4 use all 12 tiles.',
  ex:'Pip laid 12 tiles in 4 rows of 3, so 4 is a factor of 12.',
  root:'From a Latin word that means a maker: factors are the numbers you multiply to make a number.',
  formal:'A factor of a number is a whole number that divides it exactly, with nothing left over.'});
PL.word({id:'prime-number',ur:'مفرد عدد',w:'prime number',say:'PRYME NUM-ber',room:'1.2',
  mean:'A number with exactly two factors, 1 and itself. Its tiles make only one rectangle, a single line. 7 is prime. 12 is not. 1 is not prime, because it has only one factor.',
  ex:'Dot laid out 7 tiles. They only make one line, so 7 is a prime number.',
  root:'From a Latin word, primus, that means first. Every whole number bigger than 1 is a prime or can be made by multiplying primes.',
  formal:'A prime number is a number with exactly two factors, 1 and itself. 1 is not a prime number.'});

NEXT.concept({id:'pri-factor',name:'Factors and neat rectangles',world:'number',room:'1.2',
  sum:'A factor of a number is a number of rows that lays that many tiles in a neat rectangle, with none left over. The factors of 12 are 1, 2, 3, 4, 6 and 12, and a turned rectangle is the same rectangle.',
  dinner:'If you had 12 sweets, which numbers of rows could you use to set them out neatly with none left over?',
  home:'Take 12 buttons or coins. Find every neat rectangle they can make, counting a turned rectangle once. Then try 10, and then 7.'});
NEXT.concept({id:'pri-prime',name:'Prime numbers',world:'number',room:'1.2',
  sum:'A prime number has exactly two factors: 1 and itself. Its tiles make only one rectangle, a single line. 1 is not prime, 2 is prime, and not every odd number is prime.',
  dinner:'Is 15 a prime number? How could you check it with 15 beans on a plate?',
  home:'Use buttons to test every number from 2 to 12. Which numbers can only make one line? Those are the primes.'});

NEXT.misc({id:'pri-oneprime',c:'pri-prime',
  kid:'Lots of people think 1 is prime. But 1 has only one factor, itself, and a prime needs exactly two.',
  parent:'Children often think 1 is a prime number.',
  talk:'Ask: how many factors does 1 have? How many does a prime number need?'});
NEXT.misc({id:'pri-oddprime',c:'pri-prime',
  kid:'Odd numbers can fool you! 9 makes a 3 by 3 square and 15 makes 3 rows of 5, so neither is only a line.',
  parent:'Children often think every odd number is prime (9 and 15 are not).',
  talk:'Ask: can you lay 15 buttons in a neat rectangle that is not a single line?'});
NEXT.misc({id:'pri-twonot',c:'pri-prime',
  kid:'2 really is prime! Two tiles can only make 1 row of 2, so it has exactly two factors. It is the only even prime.',
  parent:'Children often think 2 is not prime because it is even.',
  talk:'Ask: what are all the factors of 2? How many is that?'});
NEXT.misc({id:'pri-factormultiple',c:'pri-factor',
  kid:'Easy to mix up! The factors of 6 are the rows that fit 6 tiles: 1, 2, 3 and 6. Bigger numbers like 12 are in the 6 times table instead.',
  parent:'Children often mix up the factors of a number with the numbers in its times table.',
  talk:'Ask: how many neat rows can 6 buttons make? Could they make 12 rows?'});
NEXT.misc({id:'pri-turned',c:'pri-factor',
  kid:'Turn 2 rows of 6 round and you get 6 rows of 2. It is the same rectangle, so we count it once.',
  parent:'Children often count 2 × 6 and 6 × 2 as two different rectangles.',
  talk:'Ask: if you turn a paper rectangle sideways, is it still the same rectangle?'});
NEXT.misc({id:'pri-forgetone',c:'pri-factor',
  kid:'Do not forget the two end factors: 1 (one long line) and the number itself. They count too.',
  parent:'Children often forget that 1 and the number itself are factors.',
  talk:'Ask: 10 tiles can make 1 row of 10. Is 1 a factor of 10? What about 10?'});

/* small picture helpers for the predict cards */
function sq(x,y,s,c){return '<rect x="'+x+'" y="'+y+'" width="'+s+'" height="'+s+'" rx="3" fill="'+c+'"/>';}
var ICON_MORE='<svg viewBox="0 0 100 100">'+(function(){var h='',i,j;for(j=0;j<3;j++)for(i=0;i<4;i++)h+=sq(14+i*20,24+j*20,18,'#3f87c9');return h;})()+'</svg>';
var ICON_SAME='<svg viewBox="0 0 100 100"><rect x="22" y="34" width="56" height="10" rx="4" fill="#3b2a1d"/><rect x="22" y="56" width="56" height="10" rx="4" fill="#3b2a1d"/></svg>';
var ICON_SEVEN='<svg viewBox="0 0 100 100">'+(function(){var h='',i;for(i=0;i<7;i++)h+=sq(5+i*13,44,11,'#3f87c9');return h;})()+'</svg>';

NEXT.episode({
  id:'num-primes',title:'The Door That Only Likes Primes',world:'number',room:'1.2',age:'8+',
  scene:'quay',sky:'dusk',
  concepts:['pri-factor','pri-prime'],words:['factor','prime-number'],

  hook:[
    {who:'narrator',say:'A last gust tugs at the raincoats. Pip has laid all 12 tiles in one long line on the lock panel of the lighthouse door. The panel does not glow.'},
    {who:'pip',face:'worry',say:'Wait, wait, wait! The note says ONE rectangle, and look, ONE rectangle! Why does it not glow? ...Forty-one seagulls on the harbour wall. Sorry, that was my counting.'},
    {who:'nibs',face:'smug',say:'Odd numbers are special. Nine is odd. Try nine tiles. Squawk.'},
    {who:'narrator',say:'Nibs hops up and shoves nine tiles into a neat 3 by 3 square. The panel stays dark. He sits on the spare tiles anyway, looking proud.'},
    {who:'juno',face:'think',say:'Code name: Operation Lonely Rectangle. Pip’s line is one rectangle, but 12 tiles might lie in other shapes too. Maybe some numbers can only make ONE?'},
    {who:'narrator',say:'Dot pats her pockets for her pencil. It is behind her ear, where it always is. She taps the panel and hums.'},
    {who:'dot',face:'think',say:'Let’s test it. We will lay tiles in neat rows and count the rectangles. But which numbers make only ONE rectangle?'}
  ],

  predict:{q:'Can 12 tiles make more rectangles than 7 tiles?',c:'pri-prime',truth:'more',opts:[
    {k:'more',label:'Yes, 12 makes more',icon:ICON_MORE},
    {k:'same',label:'They make the same number',icon:ICON_SAME,m:'pri-forgetone'},
    {k:'seven',label:'7 makes more, it is odd',icon:ICON_SEVEN,m:'pri-oddprime'}]},

  toyTip:'Choose some tiles and some rows and press Arrange. Then switch on Show all the rectangles to see every one.',

  toy:function(api){
    var S=api.state;
    var TS=20,PITCH=24,AY=44;                     /* tile size, tile spacing, top of the play area */
    var BLUE='#3f87c9',GREEN='#5fbf6a',RED='#e2574c';
    S.n=12;S.rows=1;S.list=false;S.mode='pile';S.t=0;S.clock=0;S.aN=12;S.aR=1;S.res=null;

    function rects(n){var out=[],a;for(a=1;a*a<=n;a++)if(n%a===0)out.push([a,n/a]);return out;}     /* a turned rectangle counts once */
    function factors(n){var out=[],d;for(d=1;d<=n;d++)if(n%d===0)out.push(d);return out;}
    function pileAt(i){var a=i*2.4,r=15*Math.sqrt(i+.6);return {x:260+Math.cos(a)*r*1.15,y:116+Math.sin(a)*r*.8,r:(((i*47)%50)-25)*Math.PI/180};}
    /* where every tile goes for n tiles in R rows: R rows of w, and L left over */
    function plan(n,R){
      var w=R<=n?Math.floor(n/R):0,L=w?n-R*w:n,t=[],i,j;
      if(!w){for(i=0;i<n;i++){var p0=pileAt(i);t.push({x:p0.x,y:p0.y,left:true});}return {w:0,L:n,t:t,bx:0,by:0};}
      var totalW=w*PITCH-4+(L?26+TS:0),bx=(520-totalW)/2,by=AY+(6-R)*PITCH/2;
      for(i=0;i<R*w;i++)t.push({x:bx+(i%w)*PITCH+TS/2,y:by+Math.floor(i/w)*PITCH+TS/2,left:false});
      for(j=0;j<L;j++)t.push({x:bx+w*PITCH-4+26+TS/2,y:by+j*PITCH+TS/2,left:true});
      return {w:w,L:L,t:t,bx:bx,by:by};
    }
    function reset(){S.mode='pile';S.t=0;S.res=null;}
    function moveEnd(){return .05*(S.aN-1)+.7+.15;}
    function finish(){
      var n=S.aN,R=S.aR,p=plan(n,R),neat=(p.L===0),lab,l1,l2,say;
      if(!p.w){lab='Not enough tiles for '+R+' rows';l1='You need at least';l2=R+' tiles for '+R+' rows.';say='You need at least '+R+' tiles to make '+R+' rows. Try fewer rows.';}
      else if(neat){lab=R+(R===1?' row of ':' rows of ')+p.w;l1='A neat rectangle!';l2='Nothing is left over.';say='<b>'+lab+'.</b> A neat rectangle, with no tiles left over.';}
      else{lab=R+' rows of '+p.w+', '+p.L+' left over';l1='Not neat: the red tiles';l2='are left over.';say='<b>'+lab+'.</b> That is not a rectangle: the red tiles do not fit.';}
      S.mode='done';S.res={neat:neat,label:lab,l1:l1,l2:l2};
      api.ran({tiles:n,rows:R,neat:neat,rectangles:rects(n).length});
      api.say(say,'dot');
      if(window.SFX){if(neat)SFX.ding();else SFX.boing();}
    }

    api.stepper('Tiles',2,12,12,function(v){S.n=v;reset();});
    api.stepper('Rows',1,6,1,function(v){S.rows=v;reset();});
    api.button('Arrange ▶',function(){S.aN=S.n;S.aR=S.rows;S.mode='move';S.t=0;S.res=null;},'go big');
    api.toggle('Show all the rectangles',function(on){S.list=on;});
    api.button('Start again',function(){reset();api.say('The tiles tumble back into a heap. Pick a number and try again.','dot');});

    api.onTick(function(dt){
      S.clock+=dt;
      if(S.mode==='move'){S.t+=dt;if(S.t>=moveEnd())finish();}
    });

    function tile(x,y,rot,col){
      ctx.save();ctx.translate(x,y);ctx.rotate(rot);
      rr2(-TS/2,-TS/2+2,TS,TS,5);ctx.fillStyle=shade2(col,-45);ctx.fill();
      rr2(-TS/2,-TS/2,TS,TS,5);ctx.fillStyle=col;ctx.fill();
      rr2(-TS/2+3,-TS/2+3,TS-9,4,2);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fill();
      ctx.restore();
    }
    function ease(p){return p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;}

    function drawList(){
      var n=S.n,rs=rects(n),fs=factors(n),k=rs.length,gap=34,W=0,x,i,a,b,c,r;
      txt(k+(k===1?' rectangle':' rectangles')+' for '+n+' tiles',20,226,20,'#17395c','left','800');
      rs.forEach(function(q){W+=q[1]*12-3;});W+=gap*(k-1);x=(520-W)/2;
      rs.forEach(function(q){
        a=q[0];b=q[1];
        var hot=S.mode==='done'&&S.res&&S.res.neat&&S.aN===n&&Math.min(S.aR,S.aN/S.aR)===a;
        for(c=0;c<b;c++)for(r=0;r<a;r++){rr2(x+c*12,238+r*12,9,9,2);ctx.fillStyle=hot?GREEN:BLUE;ctx.fill();}
        if(hot){rr2(x-5,233,b*12-3+10,a*12-3+10,5);ctx.strokeStyle=GREEN;ctx.lineWidth=3;ctx.stroke();}
        txt(a+' × '+b,x+(b*12-3)/2,294,18,'#17395c','center','800');
        x+=b*12-3+gap;
      });
      txt('Rows that work: '+fs.join(', '),20,322,19,'#17395c','left','800');
    }
    function drawMsg(){
      if(S.mode==='pile'){txt('Choose tiles and rows,',260,260,21,'#46647f','center','800');txt('then press Arrange.',260,290,21,'#46647f','center','800');}
      else if(S.mode==='move'){txt('Sliding the tiles into rows...',260,275,21,'#46647f','center','800');}
      else{var col=S.res.neat?'#2f8f46':'#c0392b';txt(S.res.l1,260,260,21,col,'center','800');txt(S.res.l2,260,290,21,col,'center','800');}
    }

    api.onDraw(function(){
      var i,N,pl,p,e,q,x,y,rot,col;
      ctx.fillStyle='#fff4dc';ctx.fillRect(0,0,520,340);
      panel(8,6,504,188,'#e3c48c','#a9763f');
      N=S.mode==='pile'?S.n:S.aN;
      pl=S.mode==='pile'?null:plan(N,S.aR);
      /* the glow behind a neat rectangle */
      if(S.mode==='done'&&S.res.neat){
        var gw=pl.w*PITCH-4,gh=S.aR*PITCH-4,pulse=.22+.1*Math.sin(S.clock*4);
        rr2(pl.bx-10,pl.by-10,gw+20,gh+20,10);ctx.fillStyle='rgba(95,191,106,'+pulse+')';ctx.fill();
        ctx.strokeStyle=GREEN;ctx.lineWidth=3;ctx.stroke();
      }
      for(i=0;i<N;i++){
        p=pileAt(i);
        if(S.mode==='pile'){
          x=p.x;y=p.y+Math.sin(S.clock*1.8+i*.7)*1.5;rot=p.r+Math.sin(S.clock*1.3+i)*.06;col=BLUE;
        }else{
          q=pl.t[i];
          if(S.mode==='move'){
            e=clamp((S.t-i*.05)/.7,0,1);var k=ease(e);
            x=p.x+(q.x-p.x)*k;y=p.y+(q.y-p.y)*k-Math.sin(Math.PI*e)*16;rot=p.r*(1-k);col=BLUE;
          }else{
            x=q.x;y=q.y;rot=0;col=S.res.neat?GREEN:BLUE;
            if(q.left){col=RED;x+=Math.sin(S.clock*20+i)*1.6;rot=Math.sin(S.clock*16+i)*.2;}
          }
        }
        tile(x,y,rot,col);
      }
      var lab=S.mode==='done'?S.res.label:N+' tiles',lc=S.mode==='done'?(S.res.neat?'#2f8f46':'#c0392b'):'#17395c';
      txt(lab,260,32,24,lc,'center','800');
      panel(8,200,504,134,'rgba(255,253,246,.94)','#e0c9a0');
      if(S.list)drawList();else drawMsg();
    });
  },

  reveal:[
    {who:'narrator',scene:'workshop',say:'Back in the workshop, Dot slides her old tile tray off the bench and tips out a clatter of tiles. She tries 12 first, and then 7.'},
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='more')return 'You said 12 makes more rectangles than 7. Yes! 12 tiles make three: 1 × 12, 2 × 6 and 3 × 4. Seven tiles make only one: 1 × 7.';
      if(E.pred==='same')return 'You said they make the same number. Interesting! Let’s check. 12 tiles make three rectangles: 1 × 12, 2 × 6 and 3 × 4. Seven tiles make only one.';
      return 'You said 7 makes more, because it is odd. Interesting! Let’s check. Seven tiles make only one rectangle, 1 × 7. Twelve tiles make three.';
    }},
    {who:'dot',face:'smug',say:'Each number of rows that makes a neat rectangle, with nothing left over, is a {{factor}}. For 12 tiles the factors are 1, 2, 3, 4, 6 and 12.'},
    {who:'juno',face:'think',say:'Riddle me this. Seven has just two factors, 1 and 7. What do we call a number that has exactly two factors?'},
    {who:'dot',face:'happy',say:'A {{prime-number}}. Its tiles make only one rectangle, a single line. So 7 is prime, and 12 is not.'},
    {who:'pip',face:'cheer',say:'So the lock wants a prime! Seven tiles, then. Seven is my lucky number!'},
    {who:'dot',face:'happy',say:'Any prime would open it. Seven is a fine choice. Back to the door, everyone!'}
  ],

  why:[
    {q:'But WHY is 1 not a prime number? One tile makes just one rectangle too!',
     a:'It does, but a prime needs exactly TWO factors. The number 1 has only one factor: itself. So the primes start at 2.'},
    {q:'But WHY is 2 prime? It is even, and the primes I know are odd!',
     a:'Two tiles can only lie as 1 row of 2, so its factors are 1 and 2: exactly two. Every bigger even number can also make 2 equal rows, so it has more than two factors.'},
    {q:'But WHY is 2 × 6 the same rectangle as 6 × 2? Six rows is not the same as two rows!',
     a:'Turn 2 rows of 6 a quarter turn and you get 6 rows of 2. Same tiles, same rectangle. So we count it once.'}
  ],

  turn:[
    {type:'teach',c:'pri-prime',uses:['prime-number'],
      q:'Nibs says: "9 is odd, so 9 is prime! Squawk." What do you tell him?',
      opts:['9 makes a 3 by 3 square too, so it is not prime',
            {t:'Right, Nibs. Odd numbers are always prime, like 9',m:'pri-oddprime'},
            'No, Nibs. Only numbers that are even are prime'],
      a:0,
      why:'9 tiles make 1 row of 9 and also 3 rows of 3, so 9 has three factors: 1, 3 and 9. A prime has exactly two, so 9 is not prime.'},
    {type:'num',c:'pri-factor',uses:['factor'],
      q:'Think of 10 tiles and every number of rows that makes a neat rectangle. How many factors does 10 have?',
      a:4,unit:'factors',min:0,max:12,step:1,wrong:{'2':'pri-forgetone','3':'pri-forgetone'},
      why:'10 tiles make 1 row of 10 and 2 rows of 5. The rows that work are 1, 2, 5 and 10, so 10 has 4 factors.'},
    {c:'pri-prime',uses:['prime-number'],
      q:'Which of these is a prime number?',
      opts:['11: 11 tiles only make one line',
            {t:'1: one tile makes just one rectangle',m:'pri-oneprime'},
            {t:'15: it is an odd number',m:'pri-oddprime'},
            '12: it is the number on the lock'],
      a:0,
      why:'11 tiles can only lie as 1 row of 11, so its factors are 1 and 11. 1 has only one factor. 15 makes 3 rows of 5, and 12 makes three rectangles.'},
    {type:'teach',c:'pri-factor',uses:['factor'],
      q:'Nibs counts 6, 12, 18, 24 and says: "These are the factors of 6! Squawk." What do you tell him?',
      opts:['Factors are the rows that fit 6 tiles: 1, 2, 3 and 6',
            {t:'He is right: factors are the numbers in the 6 times table',m:'pri-factormultiple'},
            {t:'Only 2 and 3 are factors, because 1 and 6 do not count',m:'pri-forgetone'}],
      a:0,
      why:'6 tiles can make 1 row of 6, 2 rows of 3, 3 rows of 2 and 6 rows of 1. So the factors of 6 are 1, 2, 3 and 6. Nibs counted the 6 times table instead.'},
    {c:'pri-prime',uses:['prime-number'],
      q:'Is 2 a prime number?',
      opts:['Yes. Its only factors are 1 and 2',
            {t:'No. It is even, and primes are odd',m:'pri-twonot'},
            {t:'No. 1 × 2 and 2 × 1 are two rectangles',m:'pri-turned'}],
      a:0,
      why:'2 tiles lie as 1 row of 2, and a turned rectangle counts once. Two factors, 1 and 2, make 2 prime. It is the only even prime.'},
    {c:'pri-prime',hard:true,uses:['prime-number'],
      q:'Break 12 into prime numbers multiplied together. Which one is right?',
      opts:['2 × 2 × 3, all prime',
            {t:'1 × 12, because 1 is prime too',m:'pri-oneprime'},
            '2 × 6, because 12 = 2 × 6'],
      a:0,
      why:'12 = 2 × 6, but 6 is not prime, and 6 = 2 × 3. So 12 = 2 × 2 × 3. All three are prime. We never use 1, because it is not prime.'}
  ],

  more:[
    {type:'num',c:'pri-factor',q:'You have 16 tiles. Count every number of rows that makes a neat rectangle. How many factors does 16 have?',a:5,unit:'factors',min:0,max:12,step:1,
      why:'The factors of 16 are 1, 2, 4, 8 and 16. That is 5 factors.'},
    {c:'pri-factor',q:'Which list shows all the factors of 8?',
      opts:[{t:'2 and 4, no others',m:'pri-forgetone'},'1, 2, 4 and 8',{t:'8, 16 and 24',m:'pri-factormultiple'}],a:1,
      why:'8 tiles make neat rectangles with 1, 2, 4 or 8 rows. The end factors 1 and 8 count too.'},
    {c:'pri-prime',q:'Which pile of tiles can make only one rectangle, a single line?',
      opts:['17 tiles',{t:'21 tiles',m:'pri-oddprime'},{t:'25 tiles',m:'pri-oddprime'}],a:0,
      why:'17 has only two factors, 1 and 17. 21 makes 3 rows of 7, and 25 makes 5 rows of 5.'},
    {type:'num',c:'pri-prime',q:'How many prime numbers are there from 1 to 10?',a:4,unit:'primes',min:0,max:10,step:1,wrong:{'5':'pri-oneprime','3':'pri-twonot'},
      why:'The primes are 2, 3, 5 and 7. That makes 4. The number 1 is not prime.'}
  ],
  recall:[
    {c:'plv-groups',
      q:'Mia packs shells into bags of 10. She has 4 full bags and 6 loose shells. How many shells is that?',
      opts:['46 shells: 40 in bags and 6 loose',
            {t:'64 shells: read the other way round',m:'plv-backwards'},
            {t:'10 shells, because 4 + 6 = 10',m:'plv-facevalue'}],
      a:0,
      why:'4 bags of 10 make 40, and 6 more make 46. Each bag counts as 10, not 1.'},
    {c:'plv-zero',
      q:'A crate holds 100 shells and a bag holds 10. Kofi has 4 crates, 0 bags and 7 loose shells. How many shells?',
      opts:['407 shells',
            {t:'47 shells',m:'plv-dropzero'},
            {t:'4007 shells',m:'plv-chunks'}],
      a:0,
      why:'4 crates make 400, 0 bags make 0, and 7 loose make 7. The 0 holds the empty bags place, so we write 407.'},
    {type:'fill',c:'plv-groups',
      q:'A bag holds 10 shells. A basket holds 10 bags, so a basket holds ___ shells.',
      bank:['100',{t:'20',m:'plv-crate'},'10','1000'],a:'100',
      why:'10 bags with 10 shells in each make 100 shells.'}
  ],

  gadget:{id:'tile-tray',name:'Tile Tray',line:'For testing numbers. Nibs uses it as a bed.'},

  next:{beats:[
    {who:'narrator',say:'The tiles glow green and the door swings open. Inside, a spiral stair winds up and up into the dark.'},
    {who:'nibs',face:'smug',say:'The Keeper of the Locks is a seagull. A seagull with FISH. Squawk.'},
    {who:'pip',face:'cheer',say:'I will count the steps! I always count the steps.'},
    {who:'juno',face:'think',say:'There is a note on step 1: <b>Count me. My number is special TWICE.</b>'}
  ],teaser:'Sixty-four steps and a riddle'}
});
})();
