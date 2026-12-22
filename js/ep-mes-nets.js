/* Maths Lab, World 3 "The Sandcastle Contest", chapter 6 (room 3.6): Fold the Box. Nets, faces, edges, vertices.
   Toy numbers: nets 1 and 2 fold into a cube (6 faces, 12 edges, 8 vertices); 3 (six in a row) and 4 (two rows of three) do not close;
   5 is the mould, an open box with 5 faces; 6 folds into a cuboid (6, 12, 8). */
(function(){
PL.word({id:'net',ur:'ٹھوس شکل کا کھلا خاکہ',w:'net',say:'NET',room:'3.6',
  mean:'A flat pattern of shapes that folds up into a solid. A cube net is 6 squares joined in the right way.',
  ex:'The cross of 6 squares is a net of a cube.',
  root:'This is a different net from a fishing net. It is a net in the sense of a flat pattern, a web of joined shapes.',
  formal:'A net is a two-dimensional pattern that can be folded to make a three-dimensional solid.'});
PL.word({id:'face',ur:'ٹھوس شکل کی سطح',w:'face',say:'FAYSS',room:'3.6',
  mean:'One flat side of a solid. A cube has 6 faces, and each one is a square.',
  ex:'The top of the box is one face, and the bottom is another.',
  root:'A face is the front of something, like the face you see on a clock.',
  formal:'A face is a flat surface of a solid shape.'});
PL.word({id:'vertex',ur:'راس',w:'vertex',say:'VER-tex',room:'3.6',
  mean:'A corner of a solid, where edges meet. Two or more of them are called vertices (VER-tuh-seez).',
  ex:'A cube has 8 vertices, one at each corner.',
  root:'From a Latin word for a turning point or the top of something.',
  formal:'A vertex is a point where two or more edges of a solid meet. The plural is vertices.'});
PL.word({id:'cuboid',ur:'مکعب نما',w:'cuboid',say:'KYOO-boyd',room:'3.6',
  mean:'A box shape with 6 rectangle faces, like a brick or a cereal box. A cube is a cuboid whose faces are all squares.',
  ex:'Two cubes glued side by side make a cuboid.',
  root:'It means cube-like: it looks like a cube, but it can be longer in one direction.',
  formal:'A cuboid is a solid with 6 rectangular faces, 12 edges and 8 vertices.'});

NEXT.concept({id:'net-fold',name:'Nets fold into solids',world:'measure',room:'3.6',
  sum:'A net is a flat pattern that folds into a solid. Not every 6 squares fold into a cube: a cross works, but six in a row does not.',
  dinner:'Which would fold into a cube: a cross of 6 squares or 6 squares in a row? How could you check?',
  home:'Cut out a cross of 6 squares from paper and fold it into a cube. Then try six in a row and see why it fails.'});
NEXT.concept({id:'net-count',name:'Faces, edges and vertices',world:'measure',room:'3.6',
  sum:'A cube and a cuboid each have 6 faces (flat sides), 12 edges (where faces meet) and 8 vertices (corners).',
  dinner:'How many faces, edges and vertices does a cereal box have? How did you count without losing track?',
  home:'Find a box at home. Put a sticker on every corner, then count the corners, the edges and the flat sides.'});

NEXT.misc({id:'net-anysix',c:'net-fold',
  kid:'Not every 6 squares fold into a cube. Six in a row roll round and land on each other, and the ends stay open.',
  parent:'Your child believes that any arrangement of six squares will fold into a cube.',
  talk:'Ask: if you roll six squares in a row round and round, where does the fifth one land?'});
NEXT.misc({id:'net-countvisible',c:'net-count',
  kid:'A cube has faces you cannot see. Three show from the front, but three more hide at the back, the side and the bottom.',
  parent:'Your child counts only the faces visible from one view and misses the hidden ones.',
  talk:'Ask: hold a box and turn it round. Which faces were hiding before you turned it?'});
NEXT.misc({id:'net-lid',c:'net-count',
  kid:'The top is a face too. Every flat side counts as a face, even the lid and the bottom.',
  parent:'Your child forgets one hidden face, often the top or bottom, so a cube comes out with 5.',
  talk:'Ask: if you wrapped a box as a present, how many pieces of paper could touch it?'});
NEXT.misc({id:'net-edgesbase',c:'net-count',
  kid:'The edges round the top and bottom are only 8. The 4 upright edges join the top to the bottom, so a cube has 12.',
  parent:'Your child counts only the edges round the top and the bottom and forgets the upright ones.',
  talk:'Ask: count the top edges, then the bottom edges, then the ones that go up. What do they make?'});
NEXT.misc({id:'net-cuboidmore',c:'net-count',
  kid:'A longer box is the same kind of solid. Stretch a cube and it still has 6 faces, 12 edges and 8 vertices.',
  parent:'Your child thinks a bigger or longer solid has more faces.',
  talk:'Ask: if you squash a cereal box flatter, do you get more sides, or the same number?'});
NEXT.misc({id:'net-mixnames',c:'net-count',
  kid:'Faces are flat sides, edges are where two faces meet, and vertices are corners. They are three different counts.',
  parent:'Your child mixes up the words face, edge and vertex and counts the wrong thing.',
  talk:'Ask: point to a face, then an edge, then a vertex on a book. Which one is a corner?'});

NEXT.episode({
  id:'mes-nets',title:'Fold the Box',world:'measure',room:'3.6',age:'10+',scene:'boatyard',
  concepts:['net-fold','net-count'],words:['net','face','vertex','cuboid'],

  hook:[
    {who:'narrator',say:'In the boatyard, Dot rolls the red mould across a sheet of card. Each time it tips onto a new side, she draws round that side with her pencil.'},
    {who:'dot',face:'think',say:'Five outlines in a plus shape. I will cut out the card myself. The scissors stay with me, and the tools stay on the wall.'},
    {who:'hector',face:'worry',say:'Draw round each face twice, please. Just to be fair. Pheep! Rules are rules.'},
    {who:'pip',face:'wow',say:'Wait, wait, wait! The box turned into flat squares! A box is just squares wearing a box!'},
    {who:'nibs',face:'smug',say:'Six squares in a row will fold into a box! Squawk.'},
    {who:'juno',face:'think',say:'Riddle me this: will any six squares fold into a cube, or only some of them?'}
  ],

  predict:{q:'Will six squares in one row fold into a closed cube?',c:'net-fold',truth:'no',opts:[
    {k:'no',label:'No, it will not close',icon:'<svg viewBox="0 0 100 100"><g fill="#f2b134" stroke="#17395c" stroke-width="3"><rect x="4" y="40" width="15" height="15"/><rect x="19" y="40" width="15" height="15"/><rect x="34" y="40" width="15" height="15"/><rect x="49" y="40" width="15" height="15"/><rect x="64" y="40" width="15" height="15"/><rect x="79" y="40" width="15" height="15"/></g></svg>'},
    {k:'yes',label:'Yes, any six squares will',icon:'<svg viewBox="0 0 100 100"><g stroke="#17395c" stroke-width="3" stroke-linejoin="round"><path d="M22 38 L52 24 L82 38 L52 52 Z" fill="#ffd98a"/><path d="M22 38 L52 52 L52 84 L22 70 Z" fill="#f2b134"/><path d="M82 38 L52 52 L52 84 L82 70 Z" fill="#e08a1e"/></g></svg>',m:'net-anysix'},
    {k:'fast',label:'Only if you fold it fast',icon:'<svg viewBox="0 0 100 100"><path d="M12 50 H70 M52 30 L76 50 L52 70" fill="none" stroke="#3f87c9" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>'}]},

  toyTip:'Pick a net with the stepper, press Fold to watch it close, then try the counting switch on a folded box.',

  toy:function(api){
    var S=api.state;
    S.net=1;S.p=0;S.fold=false;S.done=false;S.count=false;S.ct=0;S.t=0;
    var PAL=['#f2b134','#4aa3d8','#e2574c','#6cc070','#b07be0','#ff9f7a'];
    var NETS=[
      {u:44,name:'A cross of 6 squares',cells:[[0,1,1,1],[1,1,1,1],[2,1,1,1],[3,1,1,1],[1,0,1,1],[1,2,1,1]],
        r:{works:true,solid:'cube',faces:6,edges:12,vertices:8,msg:'It closes into a cube!'}},
      {u:44,name:'A row of 4, one up, one down',cells:[[0,1,1,1],[1,1,1,1],[2,1,1,1],[3,1,1,1],[0,0,1,1],[3,2,1,1]],
        r:{works:true,solid:'cube',faces:6,edges:12,vertices:8,msg:'It closes into a cube!'}},
      {u:42,name:'Six squares in a row',cells:[[0,0,1,1],[1,0,1,1],[2,0,1,1],[3,0,1,1],[4,0,1,1],[5,0,1,1]],
        r:{works:false,solid:'none',faces:null,edges:null,vertices:null,msg:'Squares overlap and a gap is left'}},
      {u:44,name:'Two rows of three squares',cells:[[0,0,1,1],[1,0,1,1],[2,0,1,1],[0,1,1,1],[1,1,1,1],[2,1,1,1]],
        r:{works:false,solid:'none',faces:null,edges:null,vertices:null,msg:'Squares overlap and a gap is left'}},
      {u:44,name:'The mould: a plus of 5 squares',cells:[[1,0,1,1],[0,1,1,1],[1,1,1,1],[2,1,1,1],[1,2,1,1]],
        r:{works:false,solid:'open box',faces:5,edges:null,vertices:null,msg:'An open box, no lid: 5 faces'}},
      {u:44,name:'A cuboid net',cells:[[0,1,1,2],[1,1,1,2],[2,1,1,2],[3,1,1,2],[1,0,1,1],[1,3,1,1]],
        r:{works:true,solid:'cuboid',faces:6,edges:12,vertices:8,msg:'It folds into a cuboid!'}}
    ];
    function N(){return NETS[S.net-1];}
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function reset(){S.p=0;S.fold=false;S.done=false;S.ct=0;}

    api.stepper('Net',1,6,1,function(v){S.net=v;reset();snd('tap');});
    api.button('Fold ▶',function(){S.p=0;S.fold=true;S.done=false;S.ct=0;snd('whoosh');},'go big');
    api.button('Unfold',function(){reset();snd('tap');});
    api.toggle('Count faces, edges, vertices',function(on){S.count=on;S.ct=0;if(on)snd('pop');});
    api.button('Start again',function(){S.net=1;reset();});

    api.onTick(function(dt){
      S.t+=dt;
      if(S.done&&S.count)S.ct+=dt;
      if(!S.fold)return;
      S.p+=dt/2;
      if(S.p>=1){
        S.p=1;S.fold=false;S.done=true;S.ct=0;
        var n=N(),r=n.r;
        snd(r.works||r.solid==='open box'?'ding':'boing');
        api.ran({net:S.net,works:r.works,solid:r.solid,faces:r.faces,edges:r.edges,vertices:r.vertices});
        if(r.solid==='cube')api.say('Folded! A closed <b>cube</b>. Try the counting switch.','dot');
        else if(r.solid==='cuboid')api.say('Folded! A closed <b>cuboid</b>: a stretched cube.','dot');
        else if(r.solid==='open box')api.say('The mould: 5 squares make an open box with no lid.','dot');
        else api.say('It does not close. Some squares land on each other.','juno');
      }
    });

    function pts(ox,oy,w,h,dx,dy){
      var F=[[ox,oy],[ox+w,oy],[ox+w,oy+h],[ox,oy+h]],B=[];
      for(var i=0;i<4;i++)B.push([F[i][0]+dx,F[i][1]+dy]);
      return {F:F,B:B};
    }
    function poly(a,fill,stroke,lw,dash){
      ctx.beginPath();ctx.moveTo(a[0][0],a[0][1]);
      for(var i=1;i<a.length;i++)ctx.lineTo(a[i][0],a[i][1]);
      ctx.closePath();
      if(fill){ctx.fillStyle=fill;ctx.fill();}
      ctx.setLineDash(dash||[]);ctx.strokeStyle=stroke;ctx.lineWidth=lw||2;ctx.stroke();ctx.setLineDash([]);
    }
    function solid(kind,cx,cy,alpha){
      var w,h,d,ox,oy,P,showE=S.done&&S.count&&S.ct>1.0&&kind!=='open box',showV=S.done&&S.count&&S.ct>1.8&&kind!=='open box',i;
      if(kind==='cube'||kind==='open box'){w=70;h=70;d=70;}else{w=124;h=62;d=62;}
      var dx=d*.6,dy=-d*.45;
      ox=cx-(w+dx)/2;oy=cy-(h+dy)/2+0;
      P=pts(ox,oy,w,h,dx,dy);
      ctx.globalAlpha=alpha;
      var stE=showE?'#e2574c':'#17395c',lwE=showE?4:2;
      if(kind==='open box'){
        poly([P.B[0],P.B[1],P.B[2],P.B[3]],'#eadbb0','#17395c',2);
        poly([P.F[0],P.F[3],P.B[3],P.B[0]],'#d9c28a','#17395c',2);
        poly([P.F[0],P.F[1],P.F[2],P.F[3]],PAL[1],'#17395c',2);
        poly([P.F[1],P.B[1],P.B[2],P.F[2]],PAL[2],'#17395c',2);
        poly([P.F[0],P.F[1],P.B[1],P.B[0]],null,'#8a7a5a',2,[6,5]);
        txt('no lid',cx,P.B[0][1]-8,17,'#8a7a5a','center','800');
      }else{
        poly([P.F[0],P.F[1],P.B[1],P.B[0]],PAL[0],stE,lwE);
        poly([P.F[0],P.F[1],P.F[2],P.F[3]],PAL[1],stE,lwE);
        poly([P.F[1],P.B[1],P.B[2],P.F[2]],PAL[2],stE,lwE);
        ctx.setLineDash([5,4]);
        line2(P.F[3][0],P.F[3][1],P.B[3][0],P.B[3][1],stE,2,[5,4]);
        line2(P.B[3][0],P.B[3][1],P.B[2][0],P.B[2][1],stE,2,[5,4]);
        line2(P.B[3][0],P.B[3][1],P.B[0][0],P.B[0][1],stE,2,[5,4]);
        ctx.setLineDash([]);
        if(showV){
          for(i=0;i<4;i++){circ(P.F[i][0],P.F[i][1],6,'#17395c','#fff',2);circ(P.B[i][0],P.B[i][1],6,'#17395c','#fff',2);}
        }
      }
      ctx.globalAlpha=1;
    }
    function overlap(cx,cy,alpha){
      ctx.globalAlpha=alpha;
      var k;
      for(k=0;k<3;k++){
        rr2(cx-55+k*26,cy-45+k*20,56,56,6);ctx.fillStyle='rgba('+(k===1?'226,87,76':'242,177,52')+',.65)';ctx.fill();
        ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
      }
      ctx.setLineDash([5,4]);rr2(cx+40,cy+22,50,40,6);ctx.strokeStyle='#e2574c';ctx.lineWidth=3;ctx.stroke();ctx.setLineDash([]);
      txt('gap',cx+65,cy+48,17,'#e2574c','center','800');
      ctx.globalAlpha=1;
    }

    api.onDraw(function(){
      var n=N(),u=n.u,i,minx=99,miny=99,maxx=0,maxy=0,c;
      ctx.fillStyle='#e8d8b0';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#d6c08c';ctx.fillRect(0,250,520,90);
      panel(6,6,300,246,'#fff8e6','#c9a96a');
      panel(312,6,202,246,'#f4efe0','#c9a96a');
      for(i=0;i<n.cells.length;i++){
        c=n.cells[i];
        if(c[0]<minx)minx=c[0];if(c[1]<miny)miny=c[1];
        if(c[0]+c[2]>maxx)maxx=c[0]+c[2];if(c[1]+c[3]>maxy)maxy=c[1]+c[3];
      }
      var x0=156-(maxx-minx)*u/2,y0=129-(maxy-miny)*u/2,wob=1-.3*Math.sin(Math.min(1,S.p)*Math.PI);
      if(!S.fold&&!S.done)wob=1;
      for(i=0;i<n.cells.length;i++){
        c=n.cells[i];
        var px=x0+(c[0]-minx)*u,py=y0+(c[1]-miny)*u,pw=c[2]*u,ph=c[3]*u;
        var mx=px+pw/2,my=py+ph/2;
        rr2(mx-pw/2*wob,my-ph/2*wob,pw*wob,ph*wob,4);
        ctx.fillStyle=PAL[i%6];ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2.5;ctx.stroke();
      }
      txt(n.name,156,236,17,'#17395c','center','800');
      var r=n.r;
      if(S.p>0){
        if(r.solid==='none')overlap(412,120,Math.min(1,S.p));
        else solid(r.solid,412,128,Math.min(1,S.p));
      }else{
        txt('Fold it to see',412,118,19,'#8a7a5a','center','700');
        txt('the solid',412,142,19,'#8a7a5a','center','700');
      }
      panel(6,258,508,76,'#fffdf3','#e0cfa0');
      var l1,l2='';
      if(S.fold){l1='Folding...';}
      else if(S.done){
        l1=r.msg;
        if(S.count&&r.faces){
          var parts=[];
          if(S.ct>.3)parts.push('Faces: '+r.faces);
          if(S.ct>1.0&&r.edges)parts.push('Edges: '+r.edges);
          if(S.ct>1.8&&r.vertices)parts.push('Vertices: '+r.vertices);
          l2=parts.join('   ');
          if(!l2)l2='Counting...';
        }else if(S.count)l2='Nothing closed up to count.';
        else l2='Tap the counting switch.';
      }else{l1='Net '+S.net+' of 6';l2='Press Fold to see what it makes.';}
      txt(l1,260,292,24,'#17395c','center','800');
      if(l2)txt(l2,260,321,19,'#46647f','center','700');
    });
    api.cleanup=function(){S.fold=false;};
  },

  reveal:[
    {who:'dot',face:'think',say:function(E){
      if(E.pred==='no')return 'You said six in a row will not close. Yes! Roll six squares round, and the fifth lands on the first. Both ends stay open.';
      if(E.pred==='yes')return 'You said any six squares will fold. Interesting! Try six in a row on the toy. The fifth square lands on the first, and both ends stay open.';
      return 'You said it depends on folding fast. Interesting! Speed does not matter. It is the pattern that decides, and six in a row never closes.';}},
    {who:'juno',face:'smug',say:function(E){var L=E.last||{};
      if(L.net===1||L.net===2)return 'Your last fold, net '+L.net+', closed into a cube. The squares are joined so that none lands on another.';
      if(L.net===3||L.net===4)return 'Your last fold, net '+L.net+', did not close. Some squares landed on each other and left a gap.';
      if(L.net===5)return 'Your last fold, net 5, is the mould: an open box with no lid.';
      if(L.net===6)return 'Your last fold, net 6, made a cuboid out of four long rectangles and two squares.';
      return 'The cross of 6 squares folds into a cube. Six in a row does not. The pattern is what matters.';}},
    {who:'dot',face:'happy',say:'A flat pattern that folds up into a solid is called a {{net}}. This is not a fishing net. It is a flat web of joined shapes.'},
    {who:'dot',face:'think',say:'Each flat side of a solid is a {{face}}. A line where two faces meet is an edge. A corner is a {{vertex}}, and more than one are called vertices.'},
    {who:'dot',face:'happy',say:'A cube has 6 faces, 12 edges and 8 vertices. A {{cuboid}} is a box with rectangle faces, like a brick. It has the same counts. It is just a stretched cube.'},
    {who:'nibs',face:'wow',say:'My hat is a net! I folded the card round my head. It has no lid either. Squawk.'},
    {who:'dot',face:'smug',say:'Now the real job. I lay the Tape Measure along each square of the red mould’s net. Then I roll the blue mould across a second card and draw round it too.'},
    {who:'narrator',say:'Two flat patterns lie side by side on the bench, one drawn from the red mould and one from the blue. Dot measures every square.'}
  ],

  why:[
    {q:'But WHY does six squares in a row not close?',a:'Roll the row round like a wheel. The fifth square lands on top of the first, and the sixth lands on the second. Both ends stay open, and a gap is left.'},
    {q:'But WHY does a cuboid have the same counts as a cube?',a:'A cuboid is a stretched cube. The faces are longer, but there are still 6 of them. The edges and corners are in the same places, so 12 edges and 8 vertices.'},
    {q:'But WHY is the corner called a vertex?',a:'It comes from a Latin word for a turning point or the top of something. A corner is where the edges turn and meet.'},
    {q:'But WHY does the mould have only 5 faces?',a:'It is an open box with no lid, so the top face is missing. A cube has 6 faces, and taking the lid away leaves 5.'}
  ],

  worked:{intro:'Watch me count edges without losing count. Then you help with one. Then you do one on your own!',
    q:'Count the edges of a cube without losing count.',
    steps:['4 edges round the top face.','4 edges round the bottom face.','4 upright edges join them.','4 + 4 + 4 = 12 edges.'],
    a:'Counting in three groups keeps the count safe: 4 + 4 + 4 = 12 edges.'},
  fade:[
    {q:'Count the edges of a tent-shaped box (a triangular prism).',
      steps:['3 edges round the front triangle.','3 edges round the back triangle.','3 long edges join them.','3 + 3 + 3 = 9 edges.'],blank:3,
      ask:{type:'num',c:'net-count',q:'Finish the last step: how many edges does the tent-shaped box have?',a:9,min:0,max:15,step:1,wrong:{'6':'net-edgesbase'},
        hint:'Do not forget the 3 long edges.',why:'3 + 3 + 3 = 9 edges. The 6 edges round the front and back are not all of them: the 3 long edges join them.'}},
    {q:'Count the edges of a cuboid box.',
      ask:{type:'num',c:'net-count',q:'How many edges does a cuboid box have?',a:12,min:0,max:20,step:1,
        hint:'Top, bottom, then the upright edges.',why:'4 round the top, 4 round the bottom, 4 upright: 4 + 4 + 4 = 12 edges.'}}
  ],

  turn:[
    {type:'teach',c:'net-count',uses:['face'],
      q:'Nibs says: “I can see 3 faces on the cube, plus the bottom. A cube has 4 faces! Squawk.” What do we tell him?',
      opts:['6: the back and one more side are hiding out of view',{t:'He is right: 3 you see, plus the bottom makes 4',m:'net-countvisible'},{t:'5: the top is a lid, not a face, so it is not counted',m:'net-lid'}],a:0,
      why:'A cube has 6 faces: top, bottom, front, back, left and right. You can see 3 at a time. Add the bottom and there are still 2 more hiding: the back and one side.'},
    {type:'num',c:'net-count',q:'Two cubes are glued face to face into one longer box. How many faces does the new box have?',a:6,unit:'faces',min:0,max:15,step:1,wrong:{'12':'net-cuboidmore'},
      hint:'Count the flat sides of the new shape: top, bottom, front, back and two ends.',
      why:'The new box is a cuboid. The 4 long sides each become one longer rectangle, and there are 2 ends. That is 6 faces, the same as a cube.'},
    {c:'net-fold',uses:['net'],q:'Which flat shape folds into a closed cube?',
      opts:['Six squares joined in a cross shape',{t:'Six squares joined in one row',m:'net-anysix'},{t:'Six squares in two rows of three',m:'net-anysix'}],a:0,
      why:'A cross folds up with no square landing on another. Six in a row roll round and overlap. Two rows of three leave a gap.'},
    {type:'order',c:'net-count',q:'Put the counts for a cube in order, fewest first.',items:['faces: 6','vertices: 8','edges: 12'],
      why:'A cube has 6 faces, 8 vertices and 12 edges. Faces are flat sides, vertices are corners and edges are where faces meet.'},
    {type:'fill',c:'net-fold',uses:['net'],q:'A flat pattern that folds into a solid is a ___.',bank:['net','face','vertex'],a:'net',
      why:'A flat pattern that folds into a solid is a net. A face is one flat side, and a vertex is a corner.'},
    {type:'num',c:'net-count',hard:true,q:'Brain-buster: a square-based pyramid has a square base and 4 triangle sides meeting at a point. How many edges does it have?',a:8,unit:'edges',min:0,max:15,step:1,wrong:{'4':'net-edgesbase','5':'net-mixnames'},
      hint:'4 round the square base, then count the ones up to the top.',
      why:'4 edges round the base, and 4 more climb up to the top point: 4 + 4 = 8. The 5 is its faces or its vertices, not its edges.'},
    {type:'num',c:'net-count',transfer:true,q:'A model tent uses straws for edges and clay balls for corners. The tent is a triangular prism: a triangle at the front, a triangle at the back and 3 rectangles. How many clay balls?',a:6,unit:'balls',min:0,max:15,step:1,wrong:{'9':'net-mixnames'},
      hint:'Corners only: 3 at the front, 3 at the back.',
      why:'Corners are vertices: 3 at the front and 3 at the back make 6 clay balls. The 9 is the number of straws, the edges.'}
  ],

  more:[
    {type:'num',c:'net-fold',q:'Aisha wants a net that folds into a cube-shaped box with no lid. How many squares does her net need?',a:5,unit:'squares',min:0,max:15,step:1,
      why:'A closed cube needs 6 squares. With no lid, one face is left out, so the net has 5.'},
    {c:'net-fold',q:'Four squares in a row fold round into a tube that is open at both ends. Where should 2 more squares join to make a cube?',
      opts:['One on each open end of the tube',{t:'Both in line, to make a row of six',m:'net-anysix'},'Both on the same open end'],a:0,
      why:'Each open end needs one face to close it. Six squares in one row would overlap and leave the ends open.'},
    {type:'num',c:'net-count',q:'Bilal builds 2 separate cube frames, using one straw for each edge. How many straws does he need?',a:24,unit:'straws',min:0,max:60,step:1,wrong:{'16':'net-edgesbase'},
      why:'One cube has 12 edges: 4 on top, 4 on the bottom and 4 upright. Two cubes need 12 + 12 = 24.'},
    {c:'net-count',q:'A shoebox is a long cuboid. A dice is a small cube. How do their numbers of corners compare?',
      opts:[{t:'The shoebox has more, as it is longer',m:'net-cuboidmore'},'They match: each one has 8 corners',{t:'The shoebox has only 6, as it is long',m:'net-mixnames'}],a:1,
      why:'A cuboid is a stretched cube. Stretching it adds no corners, so both have 8.'}
  ],

  recall:[
    {c:'sym-line',q:'How many lines of symmetry does the capital letter H have?',
      opts:['2: up-down and across',{t:'4: it also folds corner to corner',m:'sym-diagonal'},'1: just the up-down fold'],a:0,
      why:'Fold H down the middle and across the middle: both halves match. The corner folds do not match, so H has 2 lines.'},
    {c:'sym-turn',q:'A rectangle spins one full turn. How many times does it look the same?',
      opts:['Two times: at the half turn and full turn',{t:'Zero times, only a circle matches',m:'sym-orderzero'},'Four times, once for each corner'],a:0,
      why:'A rectangle looks the same at the half turn and again at the full turn. That is 2 times. It always matches at the end, so never zero.'},
    {c:'ang-types',q:'Railway lines never meet and stay the same distance apart. They are...',
      opts:['parallel',{t:'perpendicular',m:'ang-parperp'},'acute'],a:0,
      why:'Lines that stay the same distance apart and never meet are parallel. Perpendicular lines meet at a square corner.'}
  ],

  gadget:{id:'folding-card',name:'Folding Card',line:'Six squares that fold into a cube. Nibs keeps folding it into a hat.'},

  next:{beats:[
    {who:'hector',face:'wow',say:'Both moulds unfold into 5 squares, each 10 cm by 10 cm. The same size! So every block is the same.'},
    {who:'hector',face:'smug',say:'Then the tower MUST have more blocks. It is 4 blocks tall, and the fort is only 2!'},
    {who:'juno',face:'think',say:'Twice as tall... but the fort is twice as long. Hmm.'},
    {who:'dot',face:'happy',say:'Rule 4 says 36 blocks at most. The only fair way is to count every block. I have a crate of wooden cubes.'}
  ],teaser:'How much sand is in a castle?'}
});
})();
