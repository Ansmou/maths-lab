/* Maths Lab, World 4 "The Summer Fair", chapter 2: Who Likes What?
   Builds toward C1.2 Venn diagrams (two sets, no notation). Toy: sort (cards into the four places of two hoops). */
(function(){
PL.word({id:'venn-diagram',w:'Venn diagram',say:'VEN DY-uh-gram',room:'4.2',
  mean:'A picture with overlapping hoops inside a box. Each hoop holds one kind of thing, the overlap holds things that are both, and the rest of the box holds things that are neither.',
  ex:'In our Venn diagram, Pip’s card sits in the overlap of the boats hoop and the kites hoop.',
  root:'Named after John Venn, who drew them in 1880.',
  formal:'A Venn diagram uses overlapping closed curves inside a rectangle to show how things sort into groups, including things that belong to both groups or to neither.'});

NEXT.concept({id:'ven-hoops',name:'Two hoops make four places',world:'fair',room:'4.2',
  sum:'Two overlapping hoops make four places: A only, B only, both (the overlap) and neither (outside both hoops, but still inside the box).',
  dinner:'Think of a swimming club and a chess club. Where would someone in both clubs go? Where would someone in neither go?',
  home:'Lay two hoops or loops of string on the floor so they overlap. Sort 10 toys by two things, such as red and round, into the four places.'});
NEXT.concept({id:'ven-count',name:'Counting a whole hoop',world:'fair',room:'4.2',
  sum:'To count everyone in a whole hoop, add its “only” part and the overlap. Each card sits in exactly one place, so nobody is counted twice.',
  dinner:'5 like boats, 6 like kites, but there are only 10 people. How can that be?',
  home:'Sort 10 toys into two overlapping hoops. Count the toys in one whole hoop, then the toys in the other. Add the two counts. Is it 10? Which toys did you count twice, and which did you not count at all?'});

NEXT.misc({id:'ven-bothtwice',c:'ven-count',
  kid:'One person is one card. If you put Pip in both hoops you count Pip twice. The overlap holds the card once, and it is inside both hoops.',
  parent:'Your child puts a “both” person in each hoop, so the same person is counted twice.',
  talk:'Ask: if one child likes cats and dogs, how many children is that? Where does the card go?'});
NEXT.misc({id:'ven-noboth',c:'ven-count',
  kid:'A whole hoop includes its overlap. People who like boats and kites like boats too, so they are inside the boats hoop.',
  parent:'Your child counts a hoop without its overlap part.',
  talk:'Ask: who is inside the boats hoop? Is anybody in the overlap inside it too?'});
NEXT.misc({id:'ven-outside',c:'ven-hoops',
  kid:'Everyone is in the picture. Someone who likes neither goes inside the box but outside both hoops.',
  parent:'Your child leaves out the people who fit neither group.',
  talk:'Ask: how many people were asked? Does the picture show all of them?'});
NEXT.misc({id:'ven-overlapneither',c:'ven-hoops',
  kid:'The overlap is for both. Neither goes outside both hoops, where there is no hoop at all.',
  parent:'Your child puts a “neither” person in the overlap.',
  talk:'Ask: what does the overlap mean? Is a person who likes neither inside any hoop?'});
NEXT.misc({id:'ven-onlymeans',c:'ven-hoops',
  kid:'“Boats only” means boats and nothing else. Someone who likes boats and kites goes in the overlap, not in boats only.',
  parent:'Your child puts a “both” person into one hoop’s “only” part.',
  talk:'Ask: if a card says boats and kites, is it “boats only”? Where do the hoops cross?'});
NEXT.misc({id:'ven-addhoops',c:'ven-count',
  kid:'Adding two whole hoops counts the overlap people twice. Count each place once, or take the overlap away once.',
  parent:'Your child adds the two hoop totals to find how many people there are.',
  talk:'Ask: 5 like boats and 6 like kites. Can there be 11 people if some like both?'});

var FISH='<svg viewBox="0 0 100 100"><ellipse cx="46" cy="50" rx="30" ry="18" fill="#f08a4b"/><path d="M72 50 L94 32 L94 68 Z" fill="#f08a4b"/><circle cx="32" cy="45" r="4" fill="#17395c"/></svg>';
var CROSS='<svg viewBox="0 0 100 100"><circle cx="38" cy="50" r="26" fill="none" stroke="#d64545" stroke-width="7"/><circle cx="62" cy="50" r="26" fill="none" stroke="#3f87c9" stroke-width="7"/><path d="M14 14 L86 86 M86 14 L14 86" stroke="#17395c" stroke-width="6" stroke-linecap="round"/></svg>';

NEXT.episode({
  id:'fair-venn',title:'Who Likes What?',world:'fair',room:'4.2',age:'8+',scene:'fair',sky:'dusk',
  concepts:['ven-hoops','ven-count'],words:['venn-diagram'],

  hook:[
    {who:'narrator',say:'By the Wish Wall, visitors pin cards that say what they like. Dot lays two hula hoops on the grass so that they overlap.'},
    {who:'pip',face:'worry',say:'I have ten cards here. Mine says boats AND kites. I put it in the boats hoop. Then it is not in the kites hoop! Wait, wait, wait!'},
    {who:'dot',face:'think',say:'Interesting! One card, two likes, and the hoops are in the way. Let us look at the others too.'},
    {who:'nibs',face:'smug',say:'My card says fish. There is no fish hoop. I will sit over here and look at a fish. Squawk.'},
    {who:'fortunato',radio:true,face:'smug',say:'I repeat, my dear detectives: boats or kites, EVERY visitor! My prediction is sealed in a gold envelope. Behold the envelope! Well, listen to it.'},
    {who:'juno',face:'think',say:'Riddle me this: ten cards, two hoops, and a card that likes both. Where does each card go?'}
  ],

  predict:{q:'Does every visitor like boats or kites?',c:'ven-hoops',truth:'neither',opts:[
    {k:'yes',label:'Yes, everyone fits in a hoop',icon:ART.prop('venn-hoops')},
    {k:'neither',label:'No, someone likes neither',icon:FISH},
    {k:'both',label:'Some like both, so the hoops break',icon:CROSS}]},

  toyTip:'Tap a card, then tap the place where it belongs. A wrong place sends it back with a hint.',

  toy:{type:'sort',
    prompt:'Which part of the hoops? Tap a card, then a place.',
    bins:[{id:'boats',label:'Boats only'},{id:'kites',label:'Kites only'},{id:'both',label:'Both: the overlap'},{id:'neither',label:'Neither: outside'}],
    items:[
      {t:'Pip: boats AND kites',bin:'both',hint:'Pip likes both, so Pip goes where the hoops cross.',m:'ven-onlymeans'},
      {t:'Hector: boats AND kites',bin:'both',hint:'One card, one place: the overlap holds both likes.',m:'ven-bothtwice'},
      {t:'Juno: kites, not boats',bin:'kites',hint:'Juno likes kites and not boats, so kites only.'},
      {t:'Mr Plum: kites, not boats',bin:'kites',hint:'Mr Plum likes kites and not boats, so kites only.'},
      {t:'Lifeguard: kites, not boats',bin:'kites',hint:'Kites and not boats: this hoop, without the overlap.'},
      {t:'Painter: kites, not boats',bin:'kites',hint:'Kites and not boats: this hoop, without the overlap.'},
      {t:'Dot: boats, not kites',bin:'boats',hint:'Dot likes boats and not kites, so boats only.'},
      {t:'Orla: boats, not kites',bin:'boats',hint:'Boats and not kites: this hoop, without the overlap.'},
      {t:'Fortunato: boats, not kites',bin:'boats',hint:'Boats and not kites: this hoop, without the overlap.'},
      {t:'Nibs: neither, only fish',bin:'neither',hint:'Nibs is in neither hoop. He goes outside both, still in the picture.',m:'ven-overlapneither'}
    ],need:10},

  reveal:[
    {who:'dot',face:'think',say:function(E){
      var w=E.last&&typeof E.last.wrong==='number'?E.last.wrong:null;
      var t=w===null?'':(w===0?' You placed all 10 cards with no bounces.':' You placed all 10 cards with '+w+(w===1?' bounce.':' bounces.'));
      var p=E.pred==='neither'?'You said someone likes neither. Interesting! Let us check.':(E.pred==='yes'?'You said everyone fits in a hoop. Interesting! Let us check.':'You said the hoops break. Interesting! Let us check.');
      return p+t;}},
    {who:'narrator',scene:'prizetent',say:'Dot pins the hoops picture on the prize-tent wall like a poster. Ten cards sit in it. One card sits outside both hoops, inside the box: Nibs.'},
    {who:'juno',face:'smug',say:'Nibs likes neither boats nor kites. So the Great Fortunato was wrong. Not every visitor likes boats or kites.'},
    {who:'dot',face:'happy',say:'The count is 3 for boats only, 4 for kites only, 2 for both and 1 for neither. 3 + 4 + 2 + 1 = 10. Nobody is missing.'},
    {who:'dot',face:'happy',say:'A picture like this, hoops that overlap inside a box, is a {{venn-diagram}}. Two hoops make four places: boats only, kites only, both, and neither.'},
    {who:'pip',face:'wow',say:'So the overlap is where both hoops cross, and neither is the rest of the box. Every card has exactly one place!'},
    {who:'nibs',face:'smug',say:'I am in the picture. Outside the hoops. Fish is a hoop of one. Squawk.'}
  ],

  why:[
    {q:'But WHY not put Pip in both hoops?',a:'Pip is one person. The overlap is the part that is inside both hoops at once, so Pip goes there once. Each card has exactly one place.'},
    {q:'But WHY keep Nibs in the picture if he likes neither?',a:'Nibs was asked too. The box round the hoops holds everyone who was asked, so the neither card sits inside the box and outside both hoops.'},
    {q:'But WHY do 5 boats and 6 kites not make 11 people?',a:'Pip and Hector like both. They are in the boats count and in the kites count, so adding 5 + 6 counts them twice. The cards are 3 + 4 + 2 + 1 = 10.'}
  ],

  turn:[
    {type:'teach',c:'ven-hoops',uses:['venn-diagram'],
      q:'Nibs says: “Pip likes boats and kites, so his one card goes in the overlap. Squawk.” Juno wants two cards. Who is right?',
      opts:['Nibs: one Pip, one card, inside both hoops',{t:'Juno: two cards, one in each hoop',m:'ven-bothtwice'},{t:'Neither: put Pip in boats only',m:'ven-onlymeans'}],a:0,
      why:'Nibs is right. Pip is one person, so there is one card. The overlap is inside both hoops, so one card there shows both likes.'},
    {type:'num',c:'ven-count',q:'Shell hoops: pink only 5, both pink and spotty 2, spotty only 3. How many shells are pink?',a:7,unit:'shells',min:0,max:12,step:1,wrong:{'5':'ven-noboth'},
      hint:'Pink shells are in the pink-only part AND in the overlap.',
      why:'The pink hoop holds its own part and the overlap: 5 + 2 = 7. Counting only the pink-only part gives 5 and leaves out 2 pink shells.'},
    {type:'num',c:'ven-count',q:'Same shells: how many shells are inside the hoops altogether?',a:10,unit:'shells',min:0,max:15,step:1,wrong:{'12':'ven-addhoops','8':'ven-noboth'},
      hint:'Count each part once: 5, 2 and 3.',
      why:'Count each place once: 5 + 2 + 3 = 10. Adding the whole pink hoop (7) and the whole spotty hoop (5) gives 12 and counts the 2 in the overlap twice.'},
    {c:'ven-hoops',q:'A visitor likes neither boats nor kites. Where does the card go?',
      opts:['Outside both of the hoops',{t:'Leave the card out of the picture',m:'ven-outside'},{t:'In the overlap, with the others',m:'ven-overlapneither'}],a:0,
      why:'Everyone who was asked is in the picture, inside the box. Neither means outside both hoops. The overlap is for people who like both.'},
    {c:'ven-hoops',q:'Hector likes boats and kites. Is Hector’s card in “boats only”?',
      opts:['No, it goes in the overlap',{t:'Yes, he likes boats',m:'ven-onlymeans'},{t:'Yes, and kites only too',m:'ven-bothtwice'}],a:0,
      why:'“Boats only” means boats and nothing else. Hector also likes kites, so his one card goes in the overlap.'},
    {c:'ven-hoops',transfer:true,q:'Hoops for a fruit bowl: “red” and “round”. Where does a red apple go?',
      opts:['In the overlap',{t:'In “red” only',m:'ven-onlymeans'},{t:'In both hoops, two apples',m:'ven-bothtwice'}],a:0,
      why:'A red apple is red and round, so it is inside both hoops. One apple means one place: the overlap.'},
    {c:'ven-count',hard:true,q:'Brain-buster: at the fair, 5 like boats and 6 like kites, and 1 likes neither. Why are there 10 visitors, not 12?',
      opts:['Overlap people are counted twice',{t:'Five and six make 11, plus 1 is 12 people',m:'ven-addhoops'},'Two of the visitors went home early'],a:0,
      why:'The 2 in the overlap are in both counts, so 5 + 6 counts them twice. 11 − 2 = 9 people like boats or kites, and 9 + 1 = 10.'}
  ],

  more:[
    {c:'ven-hoops',q:'The hoops are “likes tea” and “likes milk”. A card is in the overlap. What does that person like?',
      opts:['Both tea and milk',{t:'Neither tea nor milk',m:'ven-overlapneither'},'Tea, but not milk'],a:0,
      why:'The overlap is inside both hoops. So that person likes tea and milk.'},
    {c:'ven-hoops',q:'The hoops are “swims” and “rides a bike”. A card is in “swims only”. What do you know about that person?',
      opts:[{t:'Swims, and may ride a bike too',m:'ven-onlymeans'},'Swims, but does not ride a bike','Rides a bike, but does not swim'],a:1,
      why:'“Swims only” means swims and not the other thing. Someone who does both goes in the overlap.'},
    {type:'num',c:'ven-count',q:'Art only has 6 children, both art and music has 3, and music only has 4. How many children like music?',a:7,unit:'children',min:0,max:20,step:1,wrong:{'4':'ven-noboth'},
      why:'The music hoop holds “music only” and the overlap: 4 + 3 = 7.'},
    {type:'num',c:'ven-count',q:'7 children like soup and 5 like rice. 2 of these children like both. How many children are inside the hoops?',a:10,unit:'children',min:0,max:25,step:1,wrong:{'12':'ven-addhoops'},
      why:'7 + 5 = 12 counts the 2 in the overlap twice. Take them away once: 12 − 2 = 10.'}
  ],
  recall:[
    {type:'num',c:'tly-tally',q:'A tally shows 3 gates and 1 stick. How many?',a:16,min:0,max:25,step:1,wrong:{'13':'tly-gate4','19':'tly-gate6'},hint:'Count the gates in fives, then add the stick.',
      why:'Each gate is 5: 5, 10, 15. Then 1 more stick makes 16.'},
    {c:'tly-bars',q:'Lines go up in 2s. A bar stops halfway between 14 and 16. How many?',
      opts:['15',{t:'14',m:'tly-gap'},{t:'7 and a half',m:'tly-scale'}],a:0,
      why:'Halfway between 14 and 16 is 15. The bar is not on the 14 line, and the numbers are the scale, not a count of lines.'},
    {c:'pri-prime',q:'Which of these is prime: 13, 9 or 1?',
      opts:['13, just two factors',{t:'9, because it is odd',m:'pri-oddprime'},{t:'1, because it is small',m:'pri-oneprime'}],a:0,
      why:'13 has exactly two factors, 1 and 13. 9 is 3 × 3, so it has three factors. 1 has only one factor.'}
  ],

  gadget:{id:'venn-hoops',name:'Venn Hoops',line:'Two hoops, four places. Nibs sleeps outside both.'},

  next:{beats:[
    {who:'narrator',say:'Ten cards sit in the hoops picture. One sits outside both hoops: Nibs, who likes only fish.'},
    {who:'nibs',face:'smug',say:'Fish is better than boats AND kites. Squawk.'},
    {who:'juno',face:'smug',say:'So the Great Fortunato was wrong. Not every visitor likes boats or kites.'},
    {who:'dot',face:'think',say:'One right, one wrong. Let us watch his own game. His spinning wheel is starting.'}
  ],teaser:'Fortunato’s spinning wheel'}
});
})();
