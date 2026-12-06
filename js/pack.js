/* Story Lab: the SUBJECT PACK (runtime part). Everything subject-dependent that the engine needs lives here.
   The engine files (core, brain, engine, art, sfx, simlib, toykit) must never name a subject, a cast member or a world.
   Full format: references/pack-format.md in the story-lab skill. Subject: Mathematics. */
window.PACK={
  /* ---- identity ---- */
  subject:'Mathematics',                       /* shown on the grown-ups page */
  syllabus:'',                          /* e.g. 'Cambridge IGCSE Chemistry 0620' */
  title:'Maths Lab',                    /* browser tab + og title (index.html <title> must match) */
  sign:['Khala Zara’s','Workshop'],     /* the wooden sign on the home screen: small line, big line */
  keyPrefix:'mathsLab_',               /* NEW per subject, e.g. 'chemLab_'. Never plabNext_, plabV2_, physicsLab_ */
  voiceLang:'en-GB',                    /* device voice for "Say it" (a languages pack may use 'fr-FR' etc.) */
  wordsLabel:'words',                   /* "12 words collected" -> e.g. 'science words', 'history words', 'French words' */
  openWorlds:true,                      /* age feature: every world's first chapter is open from the start */

  /* ---- the cast. One teacher, one asker (asks "but WHY?"), one pupil (is taught in 'teach' questions), one riddler (warm-ups).
     art: a key of ART.cast (built-ins: zara sami noor biscuit gurgle; new casts are drawn in js/art-pack.js with ART.person).
     small:true = an animal/sidekick (drawn small, 100x100 box). voice = [pitch Hz, loudness] of the typewriter blip.
     sfx = a sound played when this member speaks (SFX key). hold = what they hold by default on stage. ---- */
  cast:{
    zara:{name:'Khala Zara',art:'zara',color:'#8fe0d4',voice:[185,.3],hold:'mug'},
    sami:{name:'Sami',art:'sami',color:'#ffb1a8',voice:[400,.45],hold:'rickshaw'},
    noor:{name:'Noor',art:'noor',color:'#ffe27a',voice:[300,.35]},
    biscuit:{name:'Biscuit',art:'biscuit',color:'#ffc78a',voice:[520,.3],small:true,sfx:'meow'},
    gurgle:{name:'Mr Gurgle',art:'gurgle',color:'#c5ced6',voice:[140,.24],small:true,sfx:'coo'},
    narrator:{name:'The story',color:'#e8dcc8',voice:[230,.2]}
  },
  roles:{teacher:'zara',asker:'sami',pupil:'biscuit',riddler:'gurgle'},
  avatars:['sami','noor','biscuit','gurgle'],      /* buddies a child can pick on the "Who is exploring?" screen */
  /* where people stand on the 800x340 stage: [x, scale]; small members get [x, y, scale] */
  stage:{people:{sami:[300,.86],zara:[410,.98],noor:[520,.86]},small:{biscuit:[572,334,.5],gurgle:[236,244,.5]}},
  scene:'rooftop',                      /* a key of ART.scenes (built-in: rooftop; new ones in js/art-pack.js) */

  /* ---- worlds (one crate each on the home bench) and their serial names ---- */
  worlds:[
    {id:'demo',name:'Demo World',prop:'board',serial:'The Case of the Demo'}
  ],

  /* ---- words the engine says (keep them in the cast's voice) ---- */
  text:{
    greets:['Welcome back, {name}! Mind the pigeon.','Ah, a visitor! Pick something from the bench. There is a mystery waiting.','Chai? No? Learning, then. Excellent choice.'],
    soon:['That corner is still being built.','Not ready yet. Biscuit knocked the plans into the water tank.'],
    riddleCrate:'Mr Gurgle’s Riddles',
    riddleIntro:['Mr Gurgle blocks the door with one wing. Riddle first. Story after.','A feather floats down with a note: “RIDDLES. Then you may pass.”'],
    riddleOpen:'Mr Gurgle clears his throat. Riddle time!',
    riddleDone:'Mr Gurgle puffs out his chest. “Hroo!” (He is very pleased with himself.)',
    riddleStep:'Mr Gurgle steps aside with a grumpy “Hroo.” The story can begin!',
    confHint:'Clever people always say.',
    turnIntro:'Your Turn to Play! Choose, then tell me how sure you are.',
    gadgetTitle:'A new gadget for the workshop!',
    gadgetBtn:'Hang it on the wall ➤',
    askWho:'a grown-up'                  /* "Save it for later: ask a grown-up" */
  },

  /* ---- the home-language helper on word cards (null = off) ---- */
  helper:{label:'Urdu',dir:'rtl',note:'Urdu helper words were written by AI and have not been checked by a native speaker.'},

  /* ---- the grown-ups page ---- */
  grownups:{note:'',links:[]},           /* links: [{href:'classic/',text:'the older version'}] */

  /* ---- toy types this subject uses (the checker fails an episode that uses another one) ---- */
  toyTypes:['canvas','sort']
};
