/* World 1 "The Lighthouse Locks", chapter 3 (room 1.3): Sixty-Four Steps. Lock three: the lamp-room hatch.
   Square numbers, square roots and cube numbers, built from tiles and blocks. 64 = 8 x 8 = 4 x 4 x 4. */
(function(){
PL.word({id:'square-number',ur:'مربع عدد',w:'square number',say:'SKWAIR NUM-ber',room:'1.3',
  mean:'A number of tiles that can be laid out as a perfect square, with the same number of rows as tiles in each row. 9 tiles make a 3 by 3 square.',
  ex:'Pip lined up 16 tiles into 4 rows of 4, so 16 is a square number.',
  root:'It is called square because the tiles make a square shape.',
  formal:'A square number is a whole number multiplied by itself, for example 3 × 3 = 9. The first few are 1, 4, 9, 16, 25.'});
PL.word({id:'square-root',ur:'جذر المربع',w:'square root',say:'SKWAIR ROOT',room:'1.3',
  mean:'The length of one side of the square. A square of 9 tiles has sides of 3 tiles, so the square root of 9 is 3.',
  ex:'The square root of 64 is 8, because a square of 64 tiles has sides of 8.',
  root:'A root is what a plant grows from. A square grows from its side, so the side is its root.',
  formal:'The square root of a number is the positive number that gives that number when multiplied by itself. For example, the square root of 49 is 7 (√49 = 7).'});
PL.word({id:'cube-number',ur:'مکعب عدد',w:'cube number',say:'KYOOB NUM-ber',room:'1.3',
  mean:'A number of blocks that can be stacked into a perfect cube, with the same length, width and height. 8 blocks make a cube 2 blocks long.',
  ex:'A cube with 4 blocks along each edge uses 64 blocks, so 64 is a cube number.',
  root:'A cube is a solid shape with six equal square faces, like a game die.',
  formal:'A cube number is a whole number multiplied by itself and then by itself again, for example 2 × 2 × 2 = 8. The first few are 1, 8, 27, 64, 125.'});

NEXT.concept({id:'sqc-square',name:'Square numbers and square roots',world:'number',room:'1.3',
  sum:'A square number is the number of tiles in a square: side × side, like 3 × 3 = 9. The square root is the side of that square.',
  dinner:'If you made a square from 36 tiles, how long would each side be, and how do you know?',
  home:'Use coins or buttons to build squares with sides of 1, 2, 3, 4 and 5. Write down how many each square needs.'});
NEXT.concept({id:'sqc-cube',name:'Cube numbers',world:'number',room:'1.3',
  sum:'A cube number is the number of blocks in a cube: side × side × side, like 2 × 2 × 2 = 8. 64 is both a square number (8 × 8) and a cube number (4 × 4 × 4).',
  dinner:'Why is 2 cubed equal to 8 and not 6? Can you picture the blocks?',
  home:'Stack building blocks into a cube that is 2 blocks long on every edge, then 3. Count the blocks layer by layer.'});

NEXT.misc({id:'sqc-double',c:'sqc-square',
  kid:'Lots of people think 3 squared means 3 × 2. It means 3 × 3: three rows of 3 tiles, which makes 9.',
  parent:'Your child may read "squared" as "doubled", so 3 squared becomes 6.',
  talk:'Ask: if you build a square with sides of 3 tiles, how many rows is that, and how many tiles are in each row?'});
NEXT.misc({id:'sqc-triple',c:'sqc-cube',
  kid:'Lots of people think 2 cubed means 2 × 3. It means 2 × 2 × 2: two layers of 4 blocks, which makes 8.',
  parent:'Your child may read "cubed" as "times three" instead of multiplying three 2s together.',
  talk:'Ask: how many blocks are in the bottom layer of a cube that is 2 blocks long on every edge? How many layers are there?'});
NEXT.misc({id:'sqc-roothalf',c:'sqc-square',
  kid:'The square root is not half. It is the side of the square. The square root of 36 is 6, because 6 × 6 = 36.',
  parent:'Your child may halve the number instead of finding the number that multiplies by itself to make it.',
  talk:'Ask: what number times itself makes 36? Is that half of 36?'});
NEXT.misc({id:'sqc-evensquare',c:'sqc-square',
  kid:'Not every even number is a square number. 10 tiles cannot make a square. A square needs the same number of rows as tiles in each row.',
  parent:'Your child may think that every even number is a square number.',
  talk:'Ask: can you make a perfect square from 10 tiles? What about 12 tiles? Which numbers can you do?'});
NEXT.misc({id:'sqc-edge',c:'sqc-square',
  kid:'That counts only the tiles round the edge. A square has tiles in the middle too. A 3 by 3 square has 8 round the edge and 1 in the middle: 9 in all.',
  parent:'Your child may count only the tiles on the outside of a square and forget the middle.',
  talk:'Ask: if a square has 4 rows of 4 tiles, how many tiles are in the middle that you did not count?'});
NEXT.misc({id:'sqc-rootdivide',c:'sqc-cube',
  kid:'Dividing 27 by 3 gives 9, but a cube that is 9 blocks long would be huge. Look for the number that makes 27 when you use it three times: 3 × 3 × 3 = 27. That is 3.',
  parent:'Your child may divide by 3 to undo "cubed", as if cubing meant times 3.',
  talk:'Ask: what is 3 × 3 × 3? How could you check whether a cube with edges of 9 could use only 27 blocks?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f0c779" stroke="#8a5a2a" stroke-width="4"/><text x="50" y="64" font-size="30" font-weight="800" text-anchor="middle" fill="#5b3a17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'num-squares',title:'Sixty-Four Steps',world:'number',room:'1.3',age:'8+',scene:'lamproom',sky:'dusk',
  concepts:['sqc-square','sqc-cube'],words:['square-number','square-root','cube-number'],

  hook:[
    {who:'narrator',say:'At the top of the winding stair, everyone stops to catch their breath. A small round door into the lamp room, called a hatch, is locked tight.'},
    {who:'pip',face:'cheer',say:'Sixty... FOUR! I counted every step, and I did not lose count once. Not even at forty-one!'},
    {who:'juno',face:'think',say:'Riddle me this. The note on step 1 said 64 is special TWICE. How can one number be special twice?'},
    {who:'nibs',face:'smug',say:'Easy. 64 is even, so it is special. Twice, because it is VERY even. Squawk.'},
    {who:'dot',face:'think',say:'Interesting! Let us check that. First, what does the hatch say?'},
    {who:'narrator',say:'Dot pats her pockets for her pencil. It is behind her ear, as always. Beside the hatch sits a crate of wooden blocks, with a note on top.'},
    {who:'juno',face:'wow',say:'It says: <b>Show me why 64 is special twice.</b> Code name: Operation Twice.'},
    {who:'nibs',face:'happy',say:'A crate! Is it full of chips? Squawk.'},
    {who:'dot',face:'happy',say:'Fish later, Nibs. Blocks first. How many blocks does a flat square need? Let us build some and see.'}
  ],

  predict:{q:'How many blocks make a flat square with sides of 4?',c:'sqc-square',truth:'sixteen',opts:[
    {k:'sixteen',label:'16 blocks',icon:icon('16')},
    {k:'eight',label:'8 blocks',icon:icon('8'),m:'sqc-double'},
    {k:'twelve',label:'12 blocks',icon:icon('12'),m:'sqc-edge'}]},

  toyTip:'Pick a side and press Build. Then try Make it a cube, and last of all, Our 64 steps.',

  toy:function(api){
    var S=api.state;
    var DEF=3,DUR=2;                         /* the first side shown, and the seconds one build takes */
    var SQ64=8,CU64=4,N64=SQ64*SQ64;         /* 64 = 8 x 8 and 64 = 4 x 4 x 4 (checked on the screen below) */
    var PAL=['#f4c97b','#f0a46c','#e98f94','#c7a0e6','#8fc2ee'];
    var INK='#5b3a17',INK2='#7a4b17';
    S.side=DEF;S.cube=false;S.steps=false;S.p=0;S.run=false;S.done=false;S.clock=0;S.snd=0;S.seen={};
    var stepEl,cubeEl,stepsEl;

    function wipe(){S.p=0;S.run=false;S.done=false;S.snd=0;}
    function total(){return S.steps?N64:(S.cube?S.side*S.side*S.side:S.side*S.side);}
    function placed(){return S.done?total():Math.floor(S.p*total()+1e-6);}
    function pl(n,one,many){return n+' '+(n===1?one:many);}
    function click(el){if(el&&typeof el.onclick==='function')el.onclick();}

    stepEl=api.stepper('Side',1,5,DEF,function(v){S.side=v;wipe();});
    api.button('Build ▶',function(){wipe();S.run=true;},'go big');
    cubeEl=api.toggle('Make it a cube',function(on){S.cube=on;wipe();});
    stepsEl=api.toggle('Our 64 steps',function(on){S.steps=on;wipe();});
    api.button('↺ Start again',function(){
      if(S.cube)click(cubeEl);
      if(S.steps)click(stepsEl);
      var bs=(stepEl&&stepEl.querySelectorAll)?stepEl.querySelectorAll('.step'):[];
      for(var i=0;i<6&&S.side!==DEF;i++){var b=S.side>DEF?bs[0]:bs[1];if(!b||typeof b.onclick!=='function')break;b.onclick();}
      S.cube=false;S.steps=false;S.side=DEF;S.seen={};wipe();
    });

    function nudge(){
      if(!S.seen.cube)return ' Next, try Make it a cube.';
      if(!S.seen.steps)return ' Now try Our 64 steps.';
      return '';
    }
    function finish(){
      var s=S.side,n,info,msg,who='dot';
      if(S.steps){
        S.seen.steps=1;
        info={side:SQ64,cube:false,n:N64,also:CU64+' cubed'};
        msg=SQ64+' × '+SQ64+' = '+N64+' and '+CU64+' × '+CU64+' × '+CU64+' = '+N64+'. Both make '+N64+'!';who='juno';
      }else if(S.cube){
        S.seen.cube=1;n=s*s*s;info={side:s,cube:true,n:n};
        msg=s+' × '+s+' × '+s+' = '+pl(n,'block','blocks')+'. '+pl(s,'layer','layers')+' of '+pl(s*s,'block','blocks')+'.'+nudge();
      }else{
        S.seen.square=1;n=s*s;info={side:s,cube:false,n:n};
        msg=s+' × '+s+' = '+pl(n,'tile','tiles')+'. '+pl(s,'row','rows')+' of '+pl(s,'tile','tiles')+'.'+nudge();
      }
      if(window.SFX&&SFX.ding)SFX.ding();
      api.ran(info);api.say(msg,who);
    }

    api.onTick(function(dt){
      S.clock+=dt;
      if(!S.run)return;
      S.p=Math.min(1,S.p+dt/DUR);
      var n=total(),sh=Math.floor(S.p*n+1e-6);
      var chunk=S.steps?SQ64:(S.cube?S.side*S.side:S.side);
      var k=Math.floor(sh/chunk);
      if(k>S.snd&&S.p<1){S.snd=k;if(window.SFX&&SFX.pop)SFX.pop();}
      if(S.p>=1){S.p=1;S.run=false;S.done=true;finish();}
    });

    /* ---------- drawing ---------- */
    function bg(){
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#fdf3da');g.addColorStop(1,'#f6e2b4');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#e3be84';ctx.fillRect(0,296,520,44);
      ctx.fillStyle='#cfa467';ctx.fillRect(0,296,520,4);
      for(var k=1;k<4;k++)line2(k*130,300,k*130,340,'rgba(120,80,30,.22)',2);
    }
    function tileBox(x,y,t,col){
      rr2(x+1.5,y+1.5,t-3,t-3,Math.min(6,t/4));ctx.fillStyle=col;ctx.fill();
      ctx.strokeStyle=shade2(col,-70);ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.38)';rr2(x+4,y+4,t-8,Math.max(3,(t-8)/3),3);ctx.fill();
    }
    function block(x,y,u,dx,dy,col){            /* x,y = front bottom left corner of one unit block */
      ctx.fillStyle=col;ctx.fillRect(x,y-u,u,u);
      ctx.fillStyle=shade2(col,30);ctx.beginPath();ctx.moveTo(x,y-u);ctx.lineTo(x+u,y-u);ctx.lineTo(x+u+dx,y-u-dy);ctx.lineTo(x+dx,y-u-dy);ctx.closePath();ctx.fill();
      ctx.fillStyle=shade2(col,-40);ctx.beginPath();ctx.moveTo(x+u,y);ctx.lineTo(x+u+dx,y-dy);ctx.lineTo(x+u+dx,y-u-dy);ctx.lineTo(x+u,y-u);ctx.closePath();ctx.fill();
      ctx.strokeStyle='rgba(91,58,23,.6)';ctx.lineWidth=1.5;
      ctx.strokeRect(x,y-u,u,u);
      ctx.beginPath();ctx.moveTo(x,y-u);ctx.lineTo(x+dx,y-u-dy);ctx.lineTo(x+u+dx,y-u-dy);ctx.lineTo(x+u,y-u);ctx.moveTo(x+u,y);ctx.lineTo(x+u+dx,y-dy);ctx.lineTo(x+u+dx,y-u-dy);ctx.stroke();
    }
    function cubeGeom(side,u){var dx=Math.round(u*.42),dy=Math.round(u*.3);return {u:u,dx:dx,dy:dy,w:side*(u+dx),h:side*(u+dy)};}
    function glowBox(cx,cy,w,h){
      ctx.save();ctx.globalAlpha=.22+.14*(.5+.5*Math.sin(S.clock*4));ctx.fillStyle='#ffd23f';rr2(cx-w/2-14,cy-h/2-14,w+28,h+28,18);ctx.fill();ctx.restore();
    }
    function dashed(){ctx.setLineDash([9,7]);ctx.lineDashOffset=-S.clock*14;ctx.strokeStyle='#a9803f';ctx.lineWidth=3;}
    function drawSquare(cx,cy,s,t,sh){
      var x0=cx-s*t/2,y0=cy-s*t/2;
      if(sh<s*s){ctx.save();dashed();ctx.strokeRect(x0,y0,s*t,s*t);ctx.restore();}
      for(var i=0;i<sh&&i<s*s;i++){var r=Math.floor(i/s),c=i%s;tileBox(x0+c*t,y0+r*t,t,PAL[r%5]);}
      return {x0:x0,y0:y0};
    }
    function drawCube(cx,cy,side,sh,u){
      var g=cubeGeom(side,u),x0=cx-g.w/2,base=cy+g.h/2;
      if(sh<side*side*side){
        ctx.save();dashed();ctx.beginPath();ctx.moveTo(x0,base);ctx.lineTo(x0+side*u,base);ctx.lineTo(x0+side*u+side*g.dx,base-side*g.dy);ctx.lineTo(x0+side*g.dx,base-side*g.dy);ctx.closePath();ctx.stroke();ctx.restore();
      }
      for(var h=0;h<side;h++)for(var d=side-1;d>=0;d--)for(var c=0;c<side;c++){
        if(h*side*side+d*side+c>=sh)continue;
        block(x0+c*u+d*g.dx,base-h*u-d*g.dy,u,g.dx,g.dy,PAL[h%5]);
      }
      return {x0:x0,base:base,g:g};
    }
    function bracket(x,y0,y1,label){
      line2(x,y0,x,y1,INK2,3);line2(x,y0,x+7,y0,INK2,3);line2(x,y1,x+7,y1,INK2,3);
      txt(label,x-17,(y0+y1)/2+8,22,INK2,'center','800');
    }
    function pile(x,y,asCube){
      for(var i=0;i<3;i++){
        ctx.save();ctx.translate(x+i*5,y-i*9);ctx.rotate((i-1)*.16);
        if(asCube)block(-14,14,28,10,8,PAL[i]);else tileBox(-20,-20,40,PAL[i]);
        ctx.restore();
      }
    }

    api.onDraw(function(){
      bg();
      var sh=placed(),s=S.side,running=S.run,n=total();
      if(S.steps){
        var t=19,u=26,cxL=118,cxR=390,cy=176;
        var gR=cubeGeom(CU64,u);
        if(S.done){glowBox(cxL,cy,SQ64*t,SQ64*t);glowBox(cxR,cy,gR.w,gR.h);}
        drawSquare(cxL,cy,SQ64,t,sh);
        drawCube(cxR,cy,CU64,sh,u);
        var tl,tr;
        if(S.done){tl=SQ64+' × '+SQ64+' = '+N64;tr=CU64+' × '+CU64+' × '+CU64+' = '+N64;}
        else if(running||sh>0){tl=sh+(sh===1?' tile':' tiles');tr=sh+(sh===1?' block':' blocks');}
        else{tl='a square';tr='a cube';}
        txt(tl,cxL,40,24,INK,'center','800');txt(tr,cxR,40,24,INK,'center','800');
        txt(SQ64+' rows of '+SQ64,cxL,284,19,INK2,'center','800');
        txt(CU64+' layers of '+(CU64*CU64),cxR,284,19,INK2,'center','800');
        var bt;
        if(S.done)bt=SQ64+' × '+SQ64+' and '+CU64+' × '+CU64+' × '+CU64+' both make '+N64+'!';
        else if(running||sh>0)bt='Row '+Math.max(1,Math.ceil(sh/SQ64))+' of '+SQ64+', layer '+Math.max(1,Math.ceil(sh/(CU64*CU64)))+' of '+CU64;
        else bt='Press Build to see '+N64+' two ways.';
        txt(bt,260,324,19,INK,'center','800');
      }else if(S.cube){
        var uu=Math.min(44,Math.floor(190/(s*1.42)));
        var G=drawCube(260,172,s,sh,uu);
        bracket(G.x0-14,G.base-s*uu,G.base,String(s));
        if(!S.done)pile(452,262,true);
        if(S.done)glowBox(260,172,G.g.w,G.g.h);
        var top;
        if(S.done)top=s+' × '+s+' × '+s+' = '+pl(n,'block','blocks');
        else if(running||sh>0)top=pl(sh,'block','blocks');
        else top='How many blocks?';
        txt(top,260,40,24,INK,'center','800');
        var b2;
        if(S.done)b2=pl(s,'layer','layers')+' of '+s*s+'. '+s+' cubed is '+n+'.';
        else if(running||sh>0)b2='Layer '+Math.max(1,Math.ceil(sh/(s*s)))+' of '+s;
        else b2='Blocks stack in layers. Press Build.';
        txt(b2,260,324,19,INK,'center','800');
      }else{
        var tt=s<=3?56:(s===4?50:44);
        if(S.done)glowBox(260,170,s*tt,s*tt);
        var Q=drawSquare(260,170,s,tt,sh);
        bracket(Q.x0-14,Q.y0,Q.y0+s*tt,String(s));
        if(!S.done)pile(452,262,false);
        var top2;
        if(S.done)top2=s+' × '+s+' = '+pl(n,'tile','tiles');
        else if(running||sh>0)top2=pl(sh,'tile','tiles');
        else top2='How many tiles?';
        txt(top2,260,40,24,INK,'center','800');
        var b3;
        if(S.done)b3=pl(s,'row','rows')+' of '+s+'. '+s+' squared is '+n+'.';
        else if(running||sh>0)b3='Row '+Math.max(1,Math.ceil(sh/s))+' of '+s;
        else b3='Pick a side, then press Build.';
        txt(b3,260,324,19,INK,'center','800');
      }
    });
    api.cleanup=function(){};
  },

  reveal:[
    {who:'dot',face:'happy',say:function(E){
      if(E.pred==='sixteen')return 'You said 16 blocks. The toy agrees: 4 rows of 4 blocks make 4 × 4 = 16. Well guessed!';
      if(E.pred==='eight')return 'You said 8 blocks. That is 4 + 4, only two rows. A square with sides of 4 has 4 rows of 4, and 4 × 4 = 16.';
      return 'You said 12 blocks. That counts only the blocks round the edge. A square has blocks in the middle too: 4 rows of 4 make 16.';
    }},
    {who:'dot',face:'think',say:'Every square works the same way: side × side. 1, 4, 9 and 16 all work. When blocks can make a square, the number of blocks is a {{square-number}}.'},
    {who:'juno',face:'smug',say:'And the side of the square? That is its {{square-root}}. A square of 9 tiles has sides of 3, so the square root of 9 is 3.'},
    {who:'dot',face:'happy',say:'Now stack the layers. A cube with sides of 3 has 3 layers of 3 × 3 blocks. That is 3 × 3 × 3 blocks. A number of blocks that makes a cube is a {{cube-number}}.'},
    {who:'pip',face:'wow',say:'So is 64 a square? Is it a cube? Please say it is both!'},
    {who:'dot',face:'happy',say:'In the toy, Our 64 steps shows it. 8 rows of 8 make a flat square: 8 × 8 = 64. 4 layers of 4 × 4 make a cube: 4 × 4 × 4 = 64.'},
    {who:'juno',face:'wow',say:'A square number AND a cube number! That is special twice. And the square root of 64 is 8, the side of the flat square.'},
    {who:'nibs',face:'smug',say:'So I was right. 64 is even, so it is special. Squawk.'},
    {who:'dot',face:'happy',say:'Being even is not the reason, Nibs. Blocks that make a square, and blocks that make a cube, are the reason.'},
    {who:'pip',face:'cheer',say:'Hatch, listen! 64 is a square number AND a cube number. Special twice! Please open up!'}
  ],

  why:[
    {q:'But WHY is 3 squared not 6?',a:'Squared means a number times itself: 3 × 3. Three rows of 3 tiles make 9. The 6 is only 3 + 3, which is just two rows.'},
    {q:'But WHY is it called a square?',a:'Because the tiles make the shape of a square. There are as many rows as there are tiles in each row.'},
    {q:'But WHY is the side called a root?',a:'A root is what a plant grows from. A square grows from its side, so the side is the square root.'},
    {q:'But WHY is 4 cubed not 12?',a:'4 cubed means 4 × 4 × 4. A layer is 4 × 4 = 16 blocks, and the cube is 4 layers high. The 12 would be only 4 × 3.'}
  ],

  turn:[
    {type:'teach',c:'sqc-square',q:'Nibs says: "7 squared is 14. Seven times two! Squawk." What should you tell him?',
      opts:['Squared means 7 × 7, so it is 49',{t:'Yes, squared means double, so 7 × 2 = 14',m:'sqc-double'},{t:'Only the tiles on the edge count, so 24',m:'sqc-edge'}],a:0,
      why:'Squared means a number times itself, so 7 squared is 7 × 7 = 49. Seven rows of 7 tiles make a square. 7 × 2 is only two rows.'},
    {type:'num',c:'sqc-square',q:'Pip builds a square with 5 tiles along each side. How many tiles does he use?',a:25,unit:'tiles',min:0,max:30,step:1,
      wrong:{'10':'sqc-double','16':'sqc-edge'},
      why:'5 rows of 5 tiles: 5 × 5 = 25. The 10 is only 5 + 5. The 16 counts just the tiles round the edge and leaves the middle empty.'},
    {c:'sqc-square',q:'A floor is a square made of 36 tiles. What is the square root of 36, the length of one side?',
      opts:['6',{t:'18',m:'sqc-roothalf'},'9'],a:0,uses:['square-root'],
      why:'The side is the number that multiplies by itself to make 36. 6 × 6 = 36, so the square root is 6. Half of 36 is 18, but 18 × 18 is far too big.'},
    {c:'sqc-square',q:'Is 10 a square number?',
      opts:['No, 10 blocks make no square',{t:'Yes, 10 is even, just like 64 is',m:'sqc-evensquare'},{t:'Yes, a square with side 5 has 10 tiles',m:'sqc-double'}],a:0,uses:['square-number'],
      why:'A square needs as many rows as tiles in each row. 10 tiles cannot do that: 2 rows of 5 is a rectangle. Being even does not matter.'},
    {type:'fill',c:'sqc-cube',q:'A cube has 2 blocks along every edge. It holds ___ blocks in all.',bank:['8',{t:'6',m:'sqc-triple'},'4'],a:'8',
      why:'2 × 2 × 2 = 8. That is 2 layers of 4 blocks. The 6 comes from 2 × 3, and the 4 is only one layer.'},
    {hard:true,c:'sqc-cube',q:'27 is a cube number. Pip builds a cube from 27 blocks. How many blocks long is one edge?',
      opts:['3',{t:'9',m:'sqc-rootdivide'},'13'],a:0,uses:['cube-number'],
      why:'Try 3 along each edge: 3 × 3 × 3 = 27, so it fits. Dividing 27 by 3 gives 9, but a cube with edges of 9 would need far more than 27 blocks.'}
  ],

  more:[
    {type:'num',c:'sqc-square',q:'100 tiles make a square. How many tiles long is each side?',a:10,unit:'tiles',min:0,max:60,step:1,wrong:{'50':'sqc-roothalf'},
      why:'10 × 10 = 100, so each side is 10 tiles. The square root of 100 is 10.'},
    {c:'sqc-square',q:'Which of these numbers is a square number?',
      opts:[{t:'14, because it is even',m:'sqc-evensquare'},{t:'12, as 6 doubled is 12',m:'sqc-double'},'25, as 5 rows of 5'],a:2,
      why:'25 tiles make a square with 5 rows of 5. Neither 14 nor 12 tiles can make a square.'},
    {type:'num',c:'sqc-cube',q:'Juno builds a cube with 5 blocks along every edge. How many blocks does Juno use?',a:125,unit:'blocks',min:0,max:500,step:1,wrong:{'15':'sqc-triple'},
      why:'One layer is 5 × 5 = 25 blocks. There are 5 layers, so 25 × 5 = 125.'},
    {c:'sqc-cube',q:'Which of these means 10 cubed?',
      opts:[{t:'10 × 3, three lots of 10',m:'sqc-triple'},{t:'10 × 10, as in a square'},'10 × 10 × 10, three 10s'],a:2,
      why:'Cubed means side × side × side. So 10 cubed is 10 × 10 × 10.'}
  ],
  recall:[
    {type:'fill',c:'plv-groups',q:'A baker packs 10 buns in a bag and 10 bags in a box. One box holds ___ buns.',bank:['100',{t:'20',m:'plv-crate'},'10','1000'],a:'100',
      why:'10 bags of 10 buns make 10 × 10 = 100 buns. A box of 10 bags does not hold 20.'},
    {c:'plv-zero',q:'Mo has 4 purses of 100 coins, no purses of 10 coins, and 7 loose coins. How many coins is that?',
      opts:['407 coins',{t:'47 coins',m:'plv-dropzero'},{t:'4007 coins',m:'plv-chunks'}],a:0,
      why:'4 hundreds, 0 tens and 7 ones make 407. The 0 holds the empty tens place. Without it, 47 would be a different number.'},
    {c:'pri-prime',q:'Which of these numbers is prime?',
      opts:['5',{t:'15',m:'pri-oddprime'},{t:'1',m:'pri-oneprime'}],a:0,
      why:'5 has exactly two factors, 1 and 5. 15 also divides by 3. The number 1 has only one factor.'},
    {c:'pri-factor',q:'A factor of 12 divides 12 exactly, with nothing left over. Which of these is a factor of 12?',
      opts:['4',{t:'24',m:'pri-factormultiple'},'5'],a:0,
      why:'12 ÷ 4 = 3 with nothing left over, so 4 is a factor. 24 is bigger than 12, so 24 cannot go into 12. And 12 ÷ 5 leaves 2.'}
  ],

  gadget:{id:'square-cube-blocks',name:'Square-and-Cube Blocks',line:'Flat for squares, stacked for cubes. Do not let Nibs sit on the cube.'},

  next:{beats:[
    {who:'narrator',say:'The hatch creaks open. The lamp room is dark, but two small lamps on a brass panel begin to blink.'},
    {who:'juno',face:'think',say:'One blinks fast, one blinks slow. And look, out on the bay: another light, blinking too.'},
    {who:'dot',face:'wow',say:'That is Orla’s ferry beacon. She is waiting safely in the next bay until our lamp shines.'}
  ],teaser:'Two lamps that never agree'}
});
})();
