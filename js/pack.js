/* Story Lab: the SUBJECT PACK (runtime part). Everything subject-dependent that the engine needs lives here.
   The engine files (core, brain, engine, art, sfx, simlib, toykit) must never name a subject, a cast member or a world.
   Full format: references/pack-format.md in the story-lab skill. Subject: Mathematics (Cambridge IGCSE 0580, Core, from the basics).
   Planning notes (outside git): maths-lab-notes/PACK.md and PLAN.md. */
window.PACK={
  /* ---- identity ---- */
  subject:'Mathematics',
  syllabus:'Cambridge IGCSE Mathematics 0580 (Core), built up from the basics',
  title:'Maths Lab',                    /* browser tab + og title (index.html <title> must match) */
  sign:['Pebblewick','Maths Lab'],      /* the wooden sign on the home screen: small line, big line */
  keyPrefix:'mathsLab_',                /* NEVER change after publishing */
  voiceLang:'en-GB',
  wordsLabel:'maths words',
  openWorlds:true,                      /* every world's first chapter is open from the start */

  /* ---- the cast (Pebblewick Harbour). orla is a GUEST: not on PACK.stage, she joins chapters via episode.guest / beat who. ---- */
  cast:{
    dot:{name:'Keeper Dot',art:'dot',color:'#a9d4ee',voice:[185,.3],hold:'compass'},
    pip:{name:'Pip',art:'pip',color:'#ffb59e',voice:[410,.45],hold:'bucket'},
    juno:{name:'Juno',art:'juno',color:'#d9c2f5',voice:[310,.35],hold:'notebook'},
    nibs:{name:'Nibs',art:'nibs',color:'#ffd8a0',voice:[560,.3],small:true,sfx:'pop'},
    orla:{name:'Skipper Orla',art:'orla',color:'#bfe9c8',voice:[240,.4]},
    plum:{name:'Mr Plum',art:'plum',color:'#d4f0c0',voice:[150,.35],hold:'plum'},
    hector:{name:'Judge Hector',art:'hector',color:'#ffe0a3',voice:[200,.4]},
    fortunato:{name:'The Great Fortunato',art:'fortunato',color:'#f4c2d7',voice:[160,.4],hold:'golddice'},
    gale:{name:'Professor Gale',art:'gale',color:'#cfe8f7',voice:[250,.4],hold:'anemometer'},
    crumb:{name:'Madame Crumb',art:'crumb',color:'#fde2c8',voice:[260,.35],hold:'rolling-pin'},
    ottoline:{name:'Ottoline',art:'ottoline',color:'#c8d0f4',voice:[280,.3],hold:'string-reel'},
    narrator:{name:'The story',color:'#e8dcc8',voice:[230,.2]}
  },
  roles:{teacher:'dot',asker:'pip',pupil:'nibs',riddler:'juno'},
  avatars:['pip','juno','nibs'],        /* buddies on the "Who is exploring?" screen */
  stage:{people:{pip:[290,.86],dot:[395,.98],juno:[500,.86]},small:{nibs:[558,332,.45]}},   /* all inside x 226..574: that is all a tall phone shows */
  scene:'workshop',                     /* the home scene; chapters and beats move elsewhere with scene:'quay' etc. */

  /* ---- worlds: one crate each on the bench (unbuilt worlds show as "still nailed shut") ---- */
  worlds:[
    {id:'number',name:'The Lighthouse Locks',prop:'lighthouse',serial:'The Case of the Dark Lighthouse'},
    {id:'market',name:'Market Day',prop:'basket',serial:'The Case of the Wobbly Scales'},
    {id:'measure',name:'The Sandcastle Contest',prop:'sandcastle',serial:'The Case of the Sandcastle Contest'},
    {id:'fair',name:'The Summer Fair',prop:'spinner',serial:'The Case of the Summer Fair'},
    {id:'balloon',name:'The Runaway Balloon',prop:'balloon',serial:'The Case of the Runaway Balloon'},
    {id:'recipe',name:'The Secret Recipe',prop:'bun',serial:'The Case of the Secret Recipe'},
    {id:'kites',name:'The Kite Festival',prop:'kite',serial:'The Case of the Kite Festival'}
  ],

  /* ---- words the engine says (in the cast's voice) ---- */
  text:{
    greets:['Welcome back, {name}! Mind the puffin.','Ah, {name}! The kettle is on and there is a mystery on the bench.','Pip has counted the seagulls already. Thirty-seven. Pick a crate!'],
    soon:['That crate is still nailed shut.','Not ready yet. Nibs is sitting on the plans.'],
    riddleCrate:'Juno’s Riddles',
    riddleIntro:['Juno blocks the door with her notebook. Riddle first. Story after.','Juno taps her pencil on the door. “Riddle me this, and then you may pass.”'],
    riddleOpen:'Juno flips her notebook open. Riddle me this!',
    riddleDone:'Juno bows. “Elementary.”',
    riddleStep:'Juno steps aside. The story can begin!',
    confHint:'Good mathematicians always say how sure they are.',
    turnIntro:'Your Turn to Play! Choose, then tell me how sure you are.',
    gadgetTitle:'A new gadget for the gadget wall!',
    gadgetBtn:'Hang it on the wall ➤',
    askWho:'a grown-up'
  },

  /* ---- no home-language helper in this app ---- */
  helper:null,

  /* ---- the grown-ups page ---- */
  grownups:{note:'Maths Lab builds the ideas behind Cambridge IGCSE Mathematics (0580, Core) from the very beginning, in short story cases with toys to play with. It aims at understanding, not drill: there are no timers and no speed scores. The early worlds use only the arithmetic and shapes the children already know; letters (algebra) arrive late, after patterns and mystery-number puzzles.',links:[{href:'/learnwithfamza/maths/',text:'Topic pages with practice and exam help: Learn with Famza'}]},

  /* a button on the home bench that leaves the lab for the family's learning site (optional; leave it out for none) */
  homeLink:{text:'🦉 Learn with Famza',href:'/learnwithfamza/maths/'},

  /* ---- the ready check before a 12+ chapter (optional; a chapter can set its own `ready`, or ready:false). Never saved ---- */
  ready:{skill:'times tables and sharing',qs:[
    {type:'num',q:'What is 7 × 8?',a:56,min:0,max:100,step:1,hint:'Start from 7 × 10 = 70, then take away two 7s.',why:'7 × 8 = 56. (7 × 10 = 70, and 70 − 14 = 56.)'},
    {type:'num',q:'Share 45 shells equally into 5 buckets. How many in each bucket? (That is 45 ÷ 5.)',a:9,unit:'shells',min:0,max:20,step:1,hint:'How many 5s make 45? Count up in 5s.',why:'5 × 9 = 45, so 45 ÷ 5 = 9.'}]},

  /* ---- toy types this subject uses (the checker fails an episode that uses another one) ---- */
  toyTypes:['canvas','sort']
};
