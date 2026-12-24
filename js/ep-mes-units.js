/* Maths Lab, World 3 "The Sandcastle Contest", chapter 1 (room 3.1): How Long Is a Spade?
   Covers C5.1: sensible metric units and converting between them. Toy: sort eight things into mm, cm, m or km.
   Numbers: rule card 12 m, 50 cm, 10 cm; tower 40 cm tall (under 50); 10 mm = 1 cm, 100 cm = 1 m, 1000 m = 1 km, 1000 g = 1 kg, 1000 ml = 1 l. */
(function(){
PL.word({id:'measure-unit',w:'unit',say:'YOU-nit',room:'3.1',
  mean:'An agreed size to measure with, like a centimetre or a kilogram. It is the word that comes after the number.',
  ex:'In 50 cm, the cm is the unit and 50 is how many of them.',
  root:'From the Latin word unus, which means one. A unit is the one size that everybody counts in.',
  formal:'A unit is a fixed, agreed quantity used to measure something, such as a metre for length.'});
PL.word({id:'capacity',w:'capacity',say:'kuh-PASS-ih-tee',room:'3.1',
  mean:'How much a container can hold, like a jug or a bucket. We measure it in millilitres (ml) and litres (l).',
  ex:'The bucket has a capacity of 10 litres, so it holds 10 litres of water.',
  root:'From the Latin word capere, which means to hold or to take.',
  formal:'Capacity is the amount of liquid a container can hold, measured in millilitres and litres.'});

NEXT.concept({id:'unt-choose',name:'Choosing a sensible unit',world:'measure',room:'3.1',
  sum:'Pick the unit that fits the size: mm for tiny things, cm for hand-sized things, m for people and boats, km for long journeys. Use g and kg for mass, and ml and l for capacity.',
  dinner:'Which unit would you use for the length of a pencil, a classroom, and a trip to the next city? Why?',
  home:'Find five things at home. Guess which unit fits each one, then measure two of them with a ruler or tape measure.'});
NEXT.concept({id:'unt-convert',name:'Changing between units',world:'measure',room:'3.1',
  sum:'10 mm make 1 cm, 100 cm make 1 m, 1000 m make 1 km, 1000 g make 1 kg and 1000 ml make 1 l. To change a big unit to a small one, count how many small ones fit in each big one.',
  dinner:'How many centimetres are in 3 metres? How did you work it out?',
  home:'Use a tape measure with centimetres. Measure the height of a door, then say how many metres and centimetres that is.'});

NEXT.misc({id:'unt-bigunit',c:'unt-choose',
  kid:'A spade that is 50 m long would be as long as a street. Pick a unit that fits: a spade is shorter than you are, so centimetres work best.',
  parent:'Your child picks a unit far too big for the thing, like metres or kilometres for a small object.',
  talk:'Ask: would a spade be 50 cm or 50 m long? Hold your hands apart to show how long that is.'});
NEXT.misc({id:'unt-smallunit',c:'unt-choose',
  kid:'A boat that is 6 mm long would fit on a grain of rice. Millimetres are for tiny things. Big things need bigger units.',
  parent:'Your child picks a unit far too small, like millimetres for a boat or a walk.',
  talk:'Ask: how tall is a door in metres? How many millimetres would that be? Does it sound sensible?'});
NEXT.misc({id:'unt-m-cm',c:'unt-convert',
  kid:'A metre is not 10 cm. There are 100 centimetres in one metre. Look at a tape measure: it goes up to 100 before it reaches 1 m.',
  parent:'Your child thinks 1 m is 10 cm, mixing up the tens of millimetres and cm with the hundreds of cm and m.',
  talk:'Ask: how many cm on a metre stick? Count the tens together: 10, 20, 30 and on to 100.'});
NEXT.misc({id:'unt-cm-mm',c:'unt-convert',
  kid:'A centimetre is 10 millimetres, not 100. Look at a ruler: each cm has 10 tiny spaces inside it.',
  parent:'Your child thinks 1 cm is 100 mm, swapping the two conversion sizes around.',
  talk:'Ask: on a ruler, how many small spaces are between 0 and 1? Count the spaces together, not the marks.'});
NEXT.misc({id:'unt-km-m',c:'unt-convert',
  kid:'A kilometre is 1000 metres, not 100. The word kilo means a thousand, just like in kilogram.',
  parent:'Your child writes 1 km as 100 m, using the 100 from centimetres and metres.',
  talk:'Ask: how many metres in a kilometre? How do you know from the word kilogram?'});
NEXT.misc({id:'unt-whatmeasure',c:'unt-choose',
  kid:'Different units measure different things. Metres measure length, kilograms measure mass, and litres measure how much a container holds.',
  parent:'Your child mixes up kinds of units, such as using a length unit for water or a mass unit for a jug.',
  talk:'Ask: which unit tells how much juice is in a jug? Which tells how heavy a bag of rice is?'});
NEXT.misc({id:'unt-bodyunit',c:'unt-choose',
  kid:'Hands and feet are fun, but they are different sizes for different people, so the answers do not match. Agreed units give the same answer for everyone.',
  parent:'Your child thinks hand-spans or feet are just as good as centimetres, forgetting that people have different sizes.',
  talk:'Ask: measure the table in hand-spans, then ask someone else to do it. Do you get the same number?'});
NEXT.misc({id:'unt-bignumber',c:'unt-convert',
  kid:'The number is not the only thing that matters: the unit counts too. 40 cm is less than 1 m, because 1 m is 100 cm.',
  parent:'Your child says 40 cm is longer than 1 m because 40 is a bigger number than 1.',
  talk:'Ask: which is longer, 40 cm or 1 m? Put 1 m of string next to a 40 cm ruler to see.'});

NEXT.episode({
  id:'mes-units',title:'How Long Is a Spade?',world:'measure',room:'3.1',age:'8+',scene:'sandbeach',guest:'hector',
  serial:'The Case of the Sandcastle Contest',
  opener:'A sandcastle contest, a fussy judge, and a castle that looks far too big.',
  concepts:['unt-choose','unt-convert'],words:['measure-unit','capacity'],

  hook:[
    {who:'narrator',scene:'workshop',say:'Saturday morning, and already hot. By the workshop door sit buckets, spades and sun cream. The poster on the wall says: Pebblewick Sandcastle Contest, today, noon. Judge: Hector Pail.'},
    {who:'hector',scene:'sandbeach',face:'worry',say:'Pheep! I am Judge Hector Pail. A wave splashed my rule card and washed the units off! It says: 12 ___ of rope, 50 ___ tall, 10 ___ along each edge.'},
    {who:'hector',face:'smug',say:'Worse, someone whispered that the tall tower used more sand than allowed. Look how tall it is! Pheep!'},
    {who:'nibs',face:'smug',say:'I measured the tower with my feet. It is 13 Nibs-feet tall! Squawk.'},
    {who:'hector',face:'think',say:'With my hand it is 2 hand-spans. Pheep! Pheep! Go away, seagull, that whistle is not for you.'},
    {who:'pip',face:'worry',say:'Wait, wait, wait! Thirteen or two? ...thirty-eight buckets, thirty-nine, forty-one buckets. I lost count!'},
    {who:'dot',face:'think',say:'A hand-span is how wide your hand stretches. Nibs has a puffin foot. Different hands and feet give different numbers.'},
    {who:'juno',face:'think',say:'Riddle me this. Which units did the card say?'}
  ],

  predict:{q:'Rule 1 says: 12 ___ of rope round each castle. Which unit fits?',c:'unt-choose',truth:'m',opts:[
    {k:'m',label:'Metres (m)',icon:'<svg viewBox="0 0 100 100"><rect x="10" y="40" width="80" height="20" rx="3" fill="#f2c230" stroke="#6b4426" stroke-width="3"/><path d="M22 40 V52 M34 40 V48 M46 40 V52 M58 40 V48 M70 40 V52 M82 40 V48" stroke="#6b4426" stroke-width="3"/></svg>'},
    {k:'km',label:'Kilometres (km)',icon:'<svg viewBox="0 0 100 100"><path d="M10 80 Q50 20 90 80" fill="none" stroke="#8a7a5a" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="38" r="6" fill="#4caf50"/></svg>',m:'unt-bigunit'},
    {k:'mm',label:'Millimetres (mm)',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="6" fill="#d9c08a" stroke="#6b4426" stroke-width="3"/></svg>',m:'unt-smallunit'}]},

  toyTip:'Tap a thing, then tap the unit box it belongs in. A wrong box bounces back with a hint. Sort all eight to finish.',

  toy:{type:'sort',prompt:'Which unit would you measure it in?',
    bins:[{id:'mm',label:'millimetres (mm)'},{id:'cm',label:'centimetres (cm)'},{id:'m',label:'metres (m)'},{id:'km',label:'kilometres (km)'}],
    items:[
      {t:'Width of a grain of sand',bin:'mm',hint:'Tinier than a fingernail is thick.',m:'unt-bigunit'},
      {t:'Thickness of a shell',bin:'mm',hint:'It is very, very thin.',m:'unt-bigunit'},
      {t:'Length of a spade',bin:'cm',hint:'Longer than your hand, shorter than you.',m:'unt-bigunit'},
      {t:'Height of a bucket',bin:'cm',hint:'About as tall as your forearm.',m:'unt-smallunit'},
      {t:'Length of a rowing boat',bin:'m',hint:'Several children could lie along it.',m:'unt-smallunit'},
      {t:'Height of the lighthouse',bin:'m',hint:'Taller than many houses, but you can see it all.',m:'unt-smallunit'},
      {t:'Walk to the next town',bin:'km',hint:'It takes about an hour on foot.',m:'unt-smallunit'},
      {t:'Ferry trip across the bay',bin:'km',hint:'A long way over the water.',m:'unt-smallunit'}
    ]},

  reveal:[
    {who:'dot',face:'think',holds:{dot:'tape-measure'},say:function(E){return E.pred==='m'?'You said metres for the rope. Let us check with my Tape Measure!':E.pred==='km'?'You said kilometres for the rope. That would be a very long rope! Let us check with my Tape Measure.':'You said millimetres for the rope. That would be a very short rope! Let us check with my Tape Measure.';}},
    {who:'juno',face:'smug',say:function(E){var L=E.last||{};return (L.wrong>0)?'You sorted all eight, and the toy bounced '+L.wrong+' back first. That is how we learn the sizes. Everything has a unit that fits.':'You sorted all eight with no bounces. Sharp! Everything has a unit that fits.';}},
    {who:'dot',face:'happy',say:'Hands and feet change from person to person, so people agreed on {{measure-unit|units}}: the same size for everyone. On the tape, 10 tiny mm marks make 1 cm, and 100 cm make 1 m.'},
    {who:'hector',face:'happy',say:'Then my card reads: 12 m of rope, 50 cm tall, 10 cm along each edge. The tower is 40 cm tall, so it is under 50 cm. Pheep!'},
    {who:'dot',face:'think',say:'Heavy things use grams (g) and kilograms (kg): 1000 g make 1 kg. For the {{capacity}} of a jug or bucket, how much it holds, we use millilitres (ml) and litres (l): 1000 ml make 1 l.'},
    {who:'nibs',face:'wow',say:'So my wonky castle is 13 Nibs-feet and, er, some centimetres. Squawk.'}
  ],

  why:[
    {q:'But WHY not use hand-spans? They are always with you!',a:'Hector’s hand and Nibs’s foot are different sizes, so they give different numbers. A centimetre is the same everywhere, so everyone gets the same answer.'},
    {q:'But WHY are there 100 cm in a metre?',a:'The names tell you. “Centi” comes from the Latin word for a hundred, so 100 centimetres make a metre. “Kilo” comes from the Greek word for a thousand, and “milli” from the Latin word for a thousand.'},
    {q:'But WHY is 40 cm shorter than 1 m? 40 is a bigger number than 1!',a:'The unit counts as well as the number. 1 m is 100 cm, and 40 cm is less than 100 cm. Always check the unit before you compare.'}
  ],

  worked:{intro:'Watch me change metres into centimetres. Then you help with one. Then you do one on your own!',
    q:'The fence pegs are 2 m apart. How many centimetres is that?',
    steps:['1 m is 100 cm.','2 m is 2 lots of 100 cm.','100 + 100 = 200 cm.'],
    a:'2 m is 200 cm. Each metre is 100 cm, and there are 2 metres.'},
  fade:[
    {q:'The rope between two pegs is 3 m. How many centimetres?',
      steps:['1 m is 100 cm.','3 m is 3 lots of 100 cm.','100 + 100 + 100 = 300 cm.'],blank:2,
      ask:{type:'num',c:'unt-convert',q:'3 m in cm?',a:300,unit:'cm',min:0,max:400,step:10,wrong:{'30':'unt-m-cm'},
        hint:'Each metre is 100 cm. Add three hundreds.',why:'3 lots of 100 cm: 100 + 100 + 100 = 300 cm. Counting 10 cm for each metre would give 30, which is too small.'}},
    {q:'A plank is 1 m and 30 cm long. How many cm in all?',
      steps:['Change the 1 m to 100 cm.','Add the 30 cm.','100 + 30 = 130 cm.'],
      ask:{type:'num',c:'unt-convert',q:'1 m and 30 cm: how many cm in all?',a:130,unit:'cm',min:0,max:200,step:10,
        hint:'Change the 1 m to 100 cm first, then add 30.',why:'1 m is 100 cm. Then 100 + 30 = 130 cm.'}}
  ],

  turn:[
    {type:'teach',c:'unt-convert',uses:['measure-unit'],
      q:'Nibs read on a crate: “1 metre is 10 cm.” Squawk! Is the crate right?',
      opts:['No, it takes 100 cm to make 1 m',{t:'Yes, there are 10 cm in 1 m',m:'unt-m-cm'},{t:'Skip cm: hand-spans are better',m:'unt-bodyunit'}],a:0,
      why:'There are 100 cm in 1 m. The 10 belongs to millimetres: there are 10 mm in 1 cm. And hand-spans change from person to person, but a centimetre stays the same.'},
    {type:'num',c:'unt-convert',q:'How many mm in 3 cm?',a:30,unit:'mm',min:0,max:300,step:10,wrong:{'300':'unt-cm-mm'},
      hint:'Count the tiny spaces: 10 in every centimetre.',
      why:'Each cm has 10 mm, so 3 cm is 3 × 10 = 30 mm. Not 300: that would be 100 mm in each cm.'},
    {c:'unt-choose',q:'A spade is about 50 ___ long.',
      opts:['cm (centimetres)',{t:'m (metres)',m:'unt-bigunit'},{t:'mm (millimetres)',m:'unt-smallunit'}],a:0,
      why:'50 cm is about half a metre, a good size for a spade. 50 m would be as long as a street, and 50 mm is only about as long as your thumb.'},
    {c:'unt-convert',q:'Which is longer: 40 cm or 1 m?',
      opts:['1 m, as it is 100 cm',{t:'40 cm, because 40 is more than 1',m:'unt-bignumber'},'They are the same length'],a:0,
      why:'1 m is 100 cm, and 100 is more than 40. The unit matters as well as the number.'},
    {type:'fill',c:'unt-convert',q:'1 km = ___ m',bank:['1000',{t:'100',m:'unt-km-m'},'10000'],a:'1000',
      why:'Kilo means a thousand, so 1 km is 1000 m.'},
    {type:'num',c:'unt-convert',hard:true,q:'Brain-buster: the beach path is 2 km long. How many metres is that?',a:2000,unit:'m',min:0,max:3000,step:100,wrong:{'200':'unt-km-m'},
      hint:'One km is 1000 m.',
      why:'1 km is 1000 m, so 2 km is 1000 + 1000 = 2000 m.'},
    {c:'unt-choose',transfer:true,q:'In a kitchen, which unit tells how much a jug of water holds?',
      opts:['litres, for how much fits in',{t:'metres, like a length',m:'unt-whatmeasure'},{t:'kilometres, for far things',m:'unt-whatmeasure'}],a:0,
      why:'How much a jug holds is its capacity, and we measure capacity in millilitres and litres. Metres and kilometres measure length.'}
  ],

  more:[
    {c:'unt-choose',q:'Which unit fits best for a long car journey between two towns?',
      opts:['Kilometres (km)',{t:'Centimetres (cm)',m:'unt-smallunit'},{t:'Millimetres (mm)',m:'unt-smallunit'}],a:0,
      why:'Long journeys are measured in kilometres. Centimetres and millimetres are for small things.'},
    {c:'unt-choose',q:'Pip wants to know how heavy a sack of sand is. Which unit should Pip use?',
      opts:[{t:'Metres (m)',m:'unt-whatmeasure'},{t:'Millilitres (ml)',m:'unt-whatmeasure'},'Kilograms (kg)'],a:2,
      why:'How heavy something is, its mass, is measured in grams and kilograms.'},
    {type:'num',c:'unt-convert',q:'A big water can holds 3 litres. How many millilitres is that?',a:3000,unit:'ml',min:0,max:10000,step:100,
      why:'1 litre is 1000 ml, so 3 litres is 1000 + 1000 + 1000 = 3000 ml.'},
    {c:'unt-convert',q:'Which is longer: a shell that is 8 cm, or a stick that is 75 mm?',
      opts:[{t:'The stick: 75 is more than 8',m:'unt-bignumber'},'The shell: 8 cm is 80 mm','They are the same length'],a:1,
      why:'Each cm is 10 mm, so 8 cm is 80 mm. 80 mm is longer than 75 mm.'}
  ],

  recall:[
    {c:'plv-zero',q:'A shop has 4 boxes of 100 stickers, no packs of 10, and 7 single stickers. How many stickers?',
      opts:['407',{t:'47',m:'plv-dropzero'},{t:'4007',m:'plv-chunks'}],a:0,
      why:'4 hundreds, 0 tens and 7 ones make 407. The 0 holds the empty tens place.'},
    {type:'num',c:'sqc-square',q:'A square patio has 6 tiles along each side. How many tiles cover it?',a:36,unit:'tiles',min:0,max:40,step:1,wrong:{'12':'sqc-double','20':'sqc-edge'},
      why:'6 rows of 6 tiles: 6 × 6 = 36. Doubling 6 gives 12, and counting only the edge gives 20.'},
    {c:'neg-below',q:'Which is colder, -4 °C or -1 °C?',
      opts:['-4 °C, further below 0',{t:'-1 °C, since 1 is less than 4',m:'neg-bigger'},'They are the same'],a:0,
      why:'-4 is further below zero than -1, so it is colder.'},
    {type:'num',c:'ops-order',q:'Work out 3 + 4 × 2.',a:11,min:0,max:20,step:1,wrong:{'14':'ops-ltr'},
      why:'× goes first: 4 × 2 = 8. Then 3 + 8 = 11.'}
  ],

  gadget:{id:'tape-measure',name:'Tape Measure',line:'Millimetres, centimetres and metres on one long tape. Nibs measured his hat: 6 cm.'},

  next:{beats:[
    {who:'hector',face:'smug',say:'Pheep! Rule 1: every castle sits inside a fence made from exactly 12 m of rope. Teams, fence your plots!'},
    {who:'narrator',say:'Team Starfish pegs out a neat square fence. Team Limpet pegs out a long, thin one beside the dunes.'},
    {who:'pip',face:'think',say:'Wait, wait, wait! The shapes are so different. Did they really both use 12 m of rope?'}
  ],teaser:'Two fences, one rope'}
});
})();
