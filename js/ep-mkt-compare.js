/* Maths Lab, World 2 "Market Day", chapter 4: Nibs and the Bigger Half.
   Covers C1.5 (order quantities, the signs < and >). Toy: a sort board (less than, exactly, more than a half). */
(function(){
PL.word({id:'greater-than',ur:'سے بڑا',w:'greater than',say:'GRAY-ter than',room:'2.4',
  mean:'Bigger than. The sign > means "greater than": its open side faces the bigger number.',
  ex:'504 g > 500 g, so 504 g is greater than 500 g.',
  root:'"Great" is an old word for "big", so "greater" means "bigger". The sign > is a mouth that opens towards the bigger number.',
  formal:'7 > 3 means 7 is greater than 3. The wide, open end of the sign faces the larger quantity.'});
PL.word({id:'less-than',ur:'سے چھوٹا',w:'less than',say:'LESS than',room:'2.4',
  mean:'Smaller than. The sign < means "less than": its open side faces the bigger number.',
  ex:'496 g < 500 g, so 496 g is less than 500 g.',
  root:'"Less" means "not as much". In 496 g < 500 g, the mouth opens towards the 500 g, the bigger one.',
  formal:'3 < 7 means 3 is less than 7. The wide, open end of the sign faces the larger quantity.'});

NEXT.concept({id:'cmp-half',name:'Comparing with one half',world:'market',room:'2.4',
  sum:'One half is a handy ruler. A fraction is more than a half if its top is more than half its bottom. For decimals, 0.5 = 0.50 = 1/2, so compare hundredths.',
  dinner:'Is 3/8 more or less than a half? How can you tell without cutting anything?',
  home:'Cut out 8 paper squares. Which is more than half: 3 squares or 5 squares? Then do the same with 0.45 and 0.5 as pennies out of £1.'});
NEXT.concept({id:'cmp-signs',name:'The signs < and >',world:'market',room:'2.4',
  sum:'The signs < and > have an open side, and the open side faces the bigger number. 496 < 500 < 504.',
  dinner:'Which way does the sign open in 3 < 7? Why?',
  home:'Write two numbers on paper. Draw the sign between them so its mouth is open towards the bigger one.'});

NEXT.misc({id:'cmp-longer',c:'cmp-half',
  kid:'A longer decimal is not a bigger one! 0.45 is 45 hundredths and 0.5 is 50 hundredths, so 0.5 is bigger.',
  parent:'Your child thinks a decimal with more digits is bigger (0.45 > 0.5).',
  talk:'Ask: is 45p more than 50p? Then write 0.5 as 0.50 and compare.'});
NEXT.misc({id:'cmp-shorter',c:'cmp-half',
  kid:'A shorter decimal is not always bigger! 0.3 is 30 hundredths and 0.45 is 45 hundredths, so 0.45 is bigger.',
  parent:'Your child thinks the decimal with fewer digits is bigger (0.3 > 0.45).',
  talk:'Ask: is 30p or 45p more? Write both with two decimal places.'});
NEXT.misc({id:'cmp-bigbottom',c:'cmp-half',
  kid:'A big bottom number does not make a big fraction. Eighths are small pieces. For 3/8, half of 8 is 4, and 3 is less than 4.',
  parent:'Your child thinks a fraction with a big bottom number is big (3/8 > 1/2).',
  talk:'Ask: would you rather have 1/2 or 1/8 of a pizza? Why?'});
NEXT.misc({id:'cmp-topsame',c:'cmp-half',
  kid:'The same top number does not mean the same size. 3/8 and 3/4 both have 3, but eighths are smaller pieces than quarters.',
  parent:'Your child thinks fractions with the same top number are equal (3/8 = 3/4).',
  talk:'Ask: is 3 slices of a pizza cut in 8 the same as 3 slices of a pizza cut in 4?'});
NEXT.misc({id:'cmp-signflip',c:'cmp-signs',
  kid:'The open side of < and > faces the BIGGER number, like a mouth that wants more. In 5 > 2, the mouth opens towards 5.',
  parent:'Your child reads the signs < and > the wrong way round.',
  talk:'Ask: draw a mouth that wants the bigger pile of cherries. Which way does it open?'});
NEXT.misc({id:'cmp-fivehalf',c:'cmp-half',
  kid:'0.05 is not a half! It is 5 hundredths, like 5p. A half is 0.5, which is 50 hundredths.',
  parent:'Your child thinks 0.05 is one half, because it has a 5 in it.',
  talk:'Ask: is 5p a half of £1? How much is half of £1?'});

NEXT.episode({
  id:'mkt-compare',title:'Nibs and the Bigger Half',world:'market',room:'2.4',age:'10+',scene:'cafe',
  concepts:['cmp-half','cmp-signs'],words:['greater-than','less-than'],

  hook:[
    {who:'juno',face:'think',say:'Here is the second note, from Mr Tern: <b>Mine said 500 g too. My kitchen weighing scales say 504 g. Lucky me!</b>'},
    {who:'nibs',face:'smug',say:'504 has a 4. 496 has a 9. 9 wins! Squawk.'},
    {who:'juno',face:'smug',say:'Nibs, you compared the wrong digits. Look at the hundreds first: 496 has 4 hundreds, 504 has 5. Operation Cherry is on.'},
    {who:'pip',face:'cheer',say:'Cards! I made ten cards: one, two, three... ten! Fractions and decimals, all on the café table. Which ones are more than a half?'},
    {who:'nibs',face:'happy',say:'The ones with the biggest numbers. And the longest ones. Squawk.'},
    {who:'dot',face:'think',say:'Interesting. One half is a handy ruler for this. But how do we use it without cutting a thing?'},
    {who:'pip',face:'worry',say:'How can you tell if a card is less than a half or more, without cutting anything?'}
  ],

  predict:{q:'Is 3/8 of a pie more or less than a half?',c:'cmp-half',truth:'less',opts:[
    {k:'less',label:'Less than half',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#fff3d6" stroke="#8a5a2a" stroke-width="5"/><path d="M50 50 L50 12 A38 38 0 0 1 77 77 Z" fill="#f2c14e"/></svg>'},
    {k:'more',label:'More: 8 is big',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#f2c14e" stroke="#8a5a2a" stroke-width="5"/><text x="50" y="62" font-size="36" text-anchor="middle" fill="#3b2a1d" font-family="sans-serif" font-weight="800">8</text></svg>',m:'cmp-bigbottom'},
    {k:'exact',label:'Exactly half',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#fff3d6" stroke="#8a5a2a" stroke-width="5"/><path d="M50 12 A38 38 0 0 1 50 88 Z" fill="#f2c14e"/></svg>'}]},

  toyTip:'Tap a card, then tap the box it belongs in: less than a half, exactly a half, or more.',

  toy:{type:'sort',prompt:'Is it less than a half, exactly a half, or more?',
    bins:[{id:'less',label:'Less than a half'},{id:'half',label:'Exactly a half'},{id:'more',label:'More than a half'}],
    items:[
      {t:'3/8 of a pie',bin:'less',hint:'Half of 8 is 4. 3 is less than 4.',m:'cmp-bigbottom'},
      {t:'5/8 of a pie',bin:'more',hint:'Half of 8 is 4. 5 is more than 4.'},
      {t:'2/4 of a melon',bin:'half',hint:'Fold 1/2 once and you get 2/4.'},
      {t:'0.5 kg of plums',bin:'half',hint:'5 tenths is 50 hundredths, like 50p of £1.'},
      {t:'0.45 kg of nuts',bin:'less',hint:'45 hundredths is less than 50 hundredths.',m:'cmp-longer'},
      {t:'0.05 kg of tea',bin:'less',hint:'5 hundredths is only 5p out of a pound.',m:'cmp-fivehalf'},
      {t:'0.7 litre of juice',bin:'more',hint:'7 tenths is more than 5 tenths.'},
      {t:'4/8 of the cherries',bin:'half',hint:'Half of 8 is 4, so 4/8 is exactly a half.'},
      {t:'3/4 of a tart',bin:'more',hint:'Half of 4 is 2. 3 is more than 2.',m:'cmp-topsame'},
      {t:'1/3 of a loaf',bin:'less',hint:'Cut in 3, one piece is smaller than a half.'}
    ]},

  reveal:[
    {who:'dot',face:'think',say:function(E){return E.pred==='less'?'You guessed 3/8 is less than a half. Spot on! Eighths are small pieces.':E.pred==='more'?'You guessed 3/8 is more than a half. Fair guess: 8 looks big. But look at the pieces, not the 8.':'You guessed 3/8 is exactly a half. Close! But a half of 8 pieces is 4 pieces, not 3.';}},
    {who:'juno',face:'smug',say:'The trick: half of the bottom number is 4. The top is 3, and 3 is less than 4. So 3/8 is less than a half. And 5/8 is more, because 5 is more than 4.'},
    {who:'dot',face:'happy',say:'Decimals work the same way. 0.5 = 0.50 = 1/2. So 0.45 is 45 hundredths, and that is less than 50. A longer decimal is not a bigger one.'},
    {who:'dot',face:'happy',say:'We write it with signs. {{less-than}} is <, and {{greater-than}} is >. The open side always faces the bigger number, like a mouth that wants more cherries.'},
    {who:'juno',face:'think',say:function(E){var L=E.last||{};return (L.tries?'You made '+L.tries+' tries on the board. ':'')+'Now back to the stall with our two notes. Watch the Half-Way Board.';}},
    {who:'narrator',scene:'market',fx:'tada',say:'At the stall, Juno pins the two notes on the Half-Way Board. Ms Kipper: 496 g &lt; 500 g, a little less than half a kilogram. Mr Tern: 504 g &gt; 500 g, a little more.'},
    {who:'juno',face:'wow',say:'Look! One bag is a little light and one is a little heavy. Both showed 500 g on Mr Plum’s weighing scales. That is a clue: some bags light, some heavy.'}
  ],

  why:[
    {q:'But WHY is 3/8 less than 3/4 when both have a 3?',a:'The 3 counts pieces, but the pieces are different sizes. Eighths are smaller than quarters, so 3 eighths are less than 3 quarters.'},
    {q:'But WHY is 0.45 less than 0.5 when it is longer?',a:'0.5 is 50 hundredths and 0.45 is 45 hundredths. 45 is less than 50. Length does not matter, only the amount.'},
    {q:'But WHY do we need the signs < and >?',a:'They say which number is bigger without a long sentence. To remember them: the open side faces the bigger number, like a mouth wanting more cherries.'}
  ],

  worked:{intro:'Watch me compare with a half. Then you help with one. Then you do one on your own!',
    q:'Is 3/8 more or less than 1/2?',
    steps:['Half of 8 parts is 4 parts, so 1/2 = 4/8.','3/8 has 3 parts. 3 is less than 4.','So 3/8 < 1/2.'],
    a:'3/8 is less than a half.'},
  fade:[
    {q:'Is 5/8 more or less than 1/2?',
      steps:['Half of 8 parts is 4 parts.','5/8 has 5 parts. 5 is more than 4.','So 5/8 > 1/2.'],blank:1,
      ask:{type:'mc',c:'cmp-half',q:'Is 5/8 more or less than a half?',
        opts:['More: 5 parts beat 4',{t:'Less: 8 is a big number',m:'cmp-bigbottom'},'Exactly a half'],a:0,
        hint:'What is half of 8?',why:'Half of 8 is 4, and 5 parts is more than 4 parts. So 5/8 > 1/2.'}},
    {q:'Which is bigger: 0.45 kg or 0.5 kg?',
      steps:['0.5 = 0.50: 50 hundredths.','45 hundredths < 50 hundredths.','So 0.45 < 0.5.'],
      ask:{type:'mc',c:'cmp-half',q:'Which is bigger: 0.45 kg or 0.5 kg?',
        opts:['0.5 kg: that is 0.50 kg',{t:'0.45 kg: more digits',m:'cmp-longer'},'They are equal'],a:0,
        hint:'Write 0.5 as 0.50, like 50p.',why:'0.5 = 0.50, which is 50 hundredths. 45 hundredths is less.'}}
  ],

  turn:[
    {type:'teach',c:'cmp-half',
      q:'Nibs says: “3/8 is more than a half: 8 is a big number! Squawk.” What do we teach him?',
      opts:['No: half of 8 is 4, and 3 is less than 4',{t:'He is right: a big bottom, a big fraction',m:'cmp-bigbottom'},{t:'No, 3/8 is just the same as 3/4',m:'cmp-topsame'}],a:0,
      why:'Half of 8 is 4. The top is 3, and 3 is less than 4, so 3/8 is less than a half. A big bottom number means small pieces.'},
    {c:'cmp-half',q:'Which one is exactly a half?',
      opts:['0.5, it is 5 tenths',{t:'0.05, it has a 5',m:'cmp-fivehalf'},'0.25, a quarter'],a:0,
      why:'0.5 is 5 tenths, the same as 50 hundredths, which is a half. 0.05 is only 5 hundredths.'},
    {type:'order',c:'cmp-signs',q:'Put these in order, smallest first.',items:['0.3','0.45','0.5','0.7'],
      why:'As hundredths: 30, 45, 50, 70. So 0.3 < 0.45 < 0.5 < 0.7.'},
    {c:'cmp-half',q:'Which is bigger: 0.6 or 0.55?',
      opts:['0.6: it is 60 hundredths',{t:'0.55: it has more digits',m:'cmp-longer'},'They are the same'],a:0,
      why:'0.6 is 60 hundredths and 0.55 is 55 hundredths. 60 is more than 55.'},
    {type:'fill',c:'cmp-signs',uses:['greater-than'],q:'5/8 ___ 1/2. Which sign goes in the gap?',
      bank:['>',{t:'<',m:'cmp-signflip'},'='],a:'>',
      why:'5/8 is more than a half (5 is more than 4), so 5/8 is greater than 1/2. The open side of > faces the bigger number, 5/8.'},
    {type:'order',c:'cmp-half',hard:true,q:'Brain-buster: put these in order, smallest first.',items:['0.3','1/2','0.7','3/4'],
      why:'1/2 = 0.5, and 3/4 = 0.75. So 0.3 < 0.5 < 0.7 < 0.75, which is 0.3, 1/2, 0.7, 3/4.'},
    {c:'cmp-half',transfer:true,q:'Bottle A holds 0.3 litre. Bottle B holds 0.45 litre. Which holds more?',
      opts:['Bottle B: 45 hundredths is more than 30',{t:'Bottle A: 0.3 is shorter, so bigger',m:'cmp-shorter'},'They hold the same'],a:0,
      hint:'Write 0.3 as 0.30, like 30p, and compare with 45p.',
      why:'0.3 = 0.30, which is 30 hundredths. 0.45 is 45 hundredths. 45 is more, so Bottle B holds more.'}
  ],

  more:[
    {type:'num',c:'cmp-half',q:'A tray bake is cut into 14 equal pieces. What is the smallest number of pieces that is more than a half?',a:8,unit:'pieces',min:0,max:20,step:1,
      why:'Half of 14 is 7. To be more than a half you need more than 7, so the smallest number is 8.'},
    {c:'cmp-half',q:'Which of these fractions is more than a half?',
      opts:[{t:'9/20, as 20 is a big number',m:'cmp-bigbottom'},'7/12, as half of 12 is 6','5/10, as half of 10 is 5'],a:1,
      why:'Half of 12 is 6, and 7 is more than 6. Half of 20 is 10, so 9/20 is less than a half. 5/10 is exactly a half.'},
    {c:'cmp-signs',q:'Which of these is written correctly?',
      opts:[{t:'305 > 350',m:'cmp-signflip'},{t:'350 < 305',m:'cmp-signflip'},'305 < 350'],a:2,
      why:'350 is the bigger number, so the open side of the sign must face 350.'},
    {type:'fill',c:'cmp-signs',q:'793 ___ 739. Which sign goes in the gap?',
      bank:['>',{t:'<',m:'cmp-signflip'},'='],a:'>',
      why:'793 is bigger than 739, and the open side of > faces the bigger number.'}
  ],

  recall:[
    {c:'dec-hundredths',q:'A pencil costs 7p. How do you write that in pounds?',
      opts:['£0.07, 7 hundredths',{t:'£0.7, no zero needed',m:'dec-zeroplace'},{t:'£7, the same digit',m:'dec-nopoint'}],a:0,
      why:'7p is 7 hundredths of a pound: no tenths, so a 0 holds the tenths place. That makes £0.07.'},
    {type:'num',c:'eqv-double',q:'1/4 of a paper strip is shaded. Fold it once. How many eighths are shaded now?',a:2,min:0,max:8,step:1,wrong:{'1':'eqv-onlyone'},
      hint:'Fold quarters once. Both numbers double.',
      why:'Folding once doubles the parts and the shaded parts: 1/4 = 2/8.'},
    {c:'shr-equal',q:'Can one half of an apple be bigger than the other half?',
      opts:['No, they must be equal',{t:'Yes, one is the bigger half',m:'shr-halfbig'},'Only if it is a big apple'],a:0,
      why:'Halves are two EQUAL parts. If one is bigger, they are not halves.'}
  ],

  gadget:{id:'half-way-board',name:'Half-Way Board',line:'A board with a line down the middle: less on the left, more on the right.'},

  next:{beats:[
    {who:'narrator',say:'One bag a little under half a kilogram, one bag a little over. Two bags are not enough to know the truth.'},
    {who:'dot',face:'think',say:'Then we test lots of bags. The café has careful kitchen scales that show every single gram.'},
    {who:'pip',face:'cheer',say:'I will weigh them ALL! How many bags are there?'},
    {who:'juno',face:'smug',say:'Mr Plum says 100 bags, all marked 500 g. Elementary: we need a good way to say “out of 100”.'}
  ],teaser:'One hundred bags of cherries'}
});
})();
