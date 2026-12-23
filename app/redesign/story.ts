// @ts-nocheck
// Story, real-life goals and decor for Sharma Café. Days 1 to 5 are fully written.
const d = (t, pose) => ({ w: 'daadi', t, pose: pose || 'welcome' });
const k = t => ({ w: 'kabir', t }), z = t => ({ w: 'zoya', t }), m = t => ({ w: 'mohan', t }), y = t => ({ w: 'you', t });

export const LOAN = 75000;

export const CAST = {
  daadi: ['Daadi', '/redesign/daadi_face.jpg'],
  kabir: ['Kabir · your friend', '/redesign/face_kabir.jpg'],
  zoya: ['Zoya · freelance designer', '/redesign/face_zoya.jpg'],
  mohan: ['Mohan bhaiya · barista', '/redesign/face_mohan.jpg'],
  you: ['You', '']
};

// The first time you walk into the café
export const INTRO = [
  y('143 job applications. 2 replies. One of them was an OTP.'),
  d('Beta! You came! Don’t look at the tables. Or the coffee machine. Or the garden.', 'gesture'),
  { ask: 'What do you say?', c: [['Daadi… what happened here?', d('Life, beta. Then the roof. Then life again.', 'knowing')], ['It has… character.', d('It has termites. But thank you.', 'knowing')]] },
  { w: 'daadi', photo: '/redesign/dada.jpg', t: 'That’s your Dada ji and me. He ran this café for 31 years. I’ve run it for two. It was easier when he did the talking.' },
  { note: 'loan' },
  d('I was going to tell you after you’d eaten.', 'knowing'),
  y('₹40,000 in the bank, ₹75,000 to pay. Okay. Show me the books.')
];

// Before each day’s puzzle
export const BEFORE = [
  [d('First, the pantry. It’s empty, and the coffee seller is at the door.', 'gesture'), k('I’m only here for the free coffee. And moral support.'), d('Kabir. You still owe me for four cups.', 'knowing')],
  [z('Daadi, how much do you make on one cappuccino?'), d('₹120!', 'gesture'), z('That’s the price. How much do you make?'), d('…Drink your coffee, Zoya.', 'knowing')],
  [m('Milkman’s outside. Pay today and he’ll knock off ₹500.'), k('Never pay early. I pay my credit card on the last day. Sometimes after it.'), d('And how is that going, beta?', 'knowing')],
  [z('The office next door wants coffee for the whole team. ₹15,000!'), d('₹15,000! I’m ordering new curtains!', 'gesture'), y('Wait. Have they paid?')],
  [m('Rain all day. No customers, and the tarts are going soft.'), d('But I paid ₹6,000 for those!', 'gesture'), k('I can help. I’m very good at eating.')]
];

// Daadi’s reaction to the look you picked, one per option
export const REACT = [
  ['Oak! Dada ji built the first ones himself. He cut his thumb. Twice.', 'Marble! Now nobody is allowed to spill.', 'This is the colour of our first scooter. We fell off it the same day.'],
  ['Red, like my wedding sari. Don’t tell anyone I got emotional.', 'I can see my face in it. I look tired. I also look good.', 'So shiny! Mohan will be polishing it until he retires.'],
  ['Croissants! Dada ji used to call them “bent bread”.', 'It smells like six in the morning, when he used to open up.', 'Samosas and laddoos! Finally, a café that understands me.'],
  ['He planted that creeper the year your father was born.', 'Look at those lights. We used to dance out there. Badly.', 'Umbrellas! It looks like the holiday I never took.'],
  ['Purple velvet! I should start charging for entry.', 'Leather. It smells like Dada ji’s old briefcase.', 'White linen. In a café. With Kabir. You’re very brave.']
];

// The pull into the next day
export const HOOK = [
  [z('Nice tables! Shame about the coffee machine. It just hissed at me.')],
  [m('Daadi, the milkman is here with his bill. And he brought his brother.')],
  [z('The office next door just called. They want to order. A lot.')],
  [m('Enjoy the garden quickly. I can see clouds.')],
  [y('Daadi, there was a page stuck under this cushion.'), { note: 'ledger' }, d('…Where did you find that?', 'gesture'),
    { ask: 'What do you ask her?', c: [['Who is V. Malhotra?', d('Nobody. Give it to me, beta.', 'knowing')], ['What must you not know?', d('Something he should have told me himself.', 'knowing')]] },
    d('Drink your chai. We still have a café to save.', 'knowing')]
];

export const GOAL_ASK = { ask: 'The café is my problem. What’s yours, beta? What do you want to sort out first?', goal: true, c: [
  ['Earn my own money', d('Then watch Zoya. She charges for everything except advice.', 'knowing'), 'earn'],
  ['Stop running out by the 20th', d('Same, beta. Two years now. We’ll find the leak together.', 'knowing'), 'last'],
  ['Understand salaries', d('Kabir says he understands his. We shall see.', 'knowing'), 'salary'],
  ['Invest without getting scammed', d('Good. First rule: anyone who says “guaranteed” gets no chai.', 'knowing'), 'invest']
] };

// “In your life” advice, matched to the goal the player picked. Days 2 to 5.
export const LIFE = {
  earn: [null, 'Before you name a price, list what the work costs you: travel, data, software and hours.', 'Offer clients a small discount for paying today. Getting paid sooner is worth something.', 'Put a due date and your UPI ID on every invoice.', 'If a project keeps eating your time, judge it by what’s left to gain, not what you already put in.'],
  last: [null, 'Your margin is income minus the bills you can’t skip. Work it out on the 1st, not the 25th.', 'Pay card bills in full and on time. Interest is the quietest leak.', 'Don’t plan this month’s spending around money someone still owes you.', 'Cancel the subscription you don’t use, even if you only just paid for it.'],
  salary: [null, 'CTC is the price on the board. In-hand is what you keep. Ask HR for the in-hand figure.', 'Set your card to auto-pay the full bill right after salary day.', 'A yearly bonus isn’t monthly money. Budget only with what reaches your bank.', 'Two years in a job you dislike isn’t a reason to stay a third. Look at what comes next.'],
  invest: [null, 'When you study a company, check its margin. Big sales with a thin margin can still mean tiny profit.', 'Clear a card that charges 3.5% a month before you think about investing.', 'Paper gains are like unpaid bills: nice to see, but not cash until you sell.', 'Before you buy anything, decide what would make you sell. Hope isn’t a plan.']
};

// Steps 2 and 3 of each day: the same idea in the player’s own life, then a twist
export const MORE = [
  [
    { hook: 'Kabir just got a job. He takes home ₹25,000 and spends ₹18,000 a month.', chips: [['Takes home', '₹25,000'], ['Spends', '₹18,000'], ['Wants', '3 months safe']], q: 'How big should his safety fund be?', kind: 'pick', tiles: [['₹75,000', '3 months of pay', false, 'That’s 3 months of pay. The fund only has to cover what he spends.'], ['₹18,000', '1 month of spending', false, 'That’s one month. Losing a job can take longer than that to fix.'], ['₹54,000', '3 months of spending', true]], win: '₹18,000 × 3 = ₹54,000. Count what you spend, not what you earn.' },
    { hook: 'He has ₹20,000. Rent is due Friday, and there’s a headphone sale tonight!', chips: [['Bank', '₹20,000'], ['Rent, Friday', '₹10,000'], ['Headphones', '₹12,000']], q: 'What happens if he buys them?', kind: 'pick', tiles: [['₹8,000 left', 'he keeps a small cushion', false, '₹8,000 is left tonight. But look at Friday, beta.'], ['₹2,000 short', 'he can’t pay the rent', true], ['₹10,000 left', 'just enough for rent', false, 'Take away the headphones first: ₹20,000 − ₹12,000.']], win: '₹8,000 left, ₹10,000 due. Money in the bank can already belong to a bill.' }
  ],
  [
    { hook: 'Same coffee, three prices. Each cup still costs us ₹30.', chips: [['₹60', '100 cups a day'], ['₹120', '60 cups a day'], ['₹200', '20 cups a day']], q: 'Which price earns the most in a day?', kind: 'pick', tiles: [['₹60', 'the busiest day', false, '₹30 × 100 = ₹3,000. The queue is long, but the profit isn’t.'], ['₹120', 'the middle price', true], ['₹200', 'the most per cup', false, '₹170 × 20 = ₹3,400. A big margin, but too few customers.']], win: '₹90 × 60 = ₹5,400. The busiest price and the highest price both lose.' },
    { hook: 'Zoya charged ₹8,000 for a logo. Fonts cost ₹2,000 and it took 20 hours.', chips: [['Paid', '₹8,000'], ['Fonts', '₹2,000'], ['Time', '20 hours']], q: 'What did she earn per hour?', kind: 'pick', tiles: [['₹400', 'an hour', false, 'That’s ₹8,000 ÷ 20. You forgot the fonts. So did she, the first time.'], ['₹100', 'an hour', false, 'Too low. Take ₹2,000 off ₹8,000, then divide by the hours.'], ['₹300', 'an hour', true]], win: '(₹8,000 − ₹2,000) ÷ 20 = ₹300. Your time is a cost too.' }
  ],
  [
    { hook: 'Kabir’s card bill is ₹20,000. He paid only the ₹1,000 minimum.', chips: [['Left to pay', '₹19,000'], ['Interest', '3.5% a month']], q: 'About how much interest is added in one month?', kind: 'pick', tiles: [['₹35', 'hardly anything', false, 'That’s 3.5% of only ₹1,000. He still owes ₹19,000.'], ['₹665', 'every month', true], ['₹0', 'he paid the minimum', false, 'The minimum only avoids the late fee. Interest still runs on the rest.']], win: '3.5% of ₹19,000 is ₹665, for one month. And next month there’s more.' },
    { hook: 'He has ₹45,000 in savings, earning 3% a year. The card still says ₹20,000.', chips: [['Savings earn', '3% a year'], ['Card charges', '3.5% a month']], q: 'What’s his best move?', kind: 'pick', tiles: [['Keep saving', 'pay the card slowly', false, 'He earns 3% in a year and loses 3.5% every month. The card wins that race.'], ['New card', 'to pay the old one', false, 'Now he has two cards and the same problem.'], ['Clear the card', 'keep ₹25,000 safe', true]], win: 'Clear the expensive debt, and keep a cushion. He sleeps better already.' }
  ],
  [
    { hook: 'Zoya finished a ₹10,000 job. The client says “next month, pakka”.', chips: [['Bank', '₹4,000'], ['Client owes', '₹10,000'], ['Rent, Friday', '₹9,000']], q: 'How much can she count on by Friday?', kind: 'pick', tiles: [['₹4,000', 'only what’s in the bank', true], ['₹14,000', 'bank + client', false, 'The landlord won’t accept “pakka”. Only the bank counts on Friday.'], ['₹10,000', 'the work is done', false, 'The work is done. The payment isn’t.']], win: '₹4,000, so she’s ₹5,000 short. You can earn well and still be stuck.' },
    { hook: 'A new client messages Zoya: ₹12,000, starting tomorrow.', chips: [['Job', '₹12,000'], ['Last time', 'paid late']], q: 'What should she say before starting?', kind: 'pick', tiles: [['“Pay whenever”', 'keep them happy', false, 'Kind. But “whenever” isn’t a date, and rent has one.'], ['“Half upfront”', '₹6,000 now, rest on delivery', true], ['“Tag me”', 'exposure is fine', false, 'A tag won’t pay Zoya’s rent on Friday, beta.']], win: 'Half now, half on delivery. Good clients won’t mind, and you’ll spot the others.' }
  ],
  [
    { hook: 'You paid ₹2,000 for an online course. It’s bad. Part two costs ₹3,000.', chips: [['Already spent', '₹2,000'], ['Part two', '₹3,000']], q: 'Do you buy part two?', kind: 'pick', tiles: [['Yes', 'or the ₹2,000 is wasted', false, 'The ₹2,000 is gone either way. Would you pay ₹3,000 for it today?'], ['No', 'the ₹2,000 is already gone', true]], win: 'Money you can’t get back shouldn’t choose for you. That’s a sunk cost.' },
    { hook: 'Kabir bought a share at ₹100. Now it’s ₹50. He says, “It only fell 50%.”', chips: [['Bought at', '₹100'], ['Now', '₹50']], q: 'How much must it rise to reach ₹100 again?', kind: 'pick', tiles: [['50%', 'the same as it fell', false, '50% of ₹50 is only ₹25. That takes him to ₹75.'], ['25%', 'half of the fall', false, 'That takes ₹50 to ₹62.50. Still a long way to go.'], ['100%', 'it has to double', true]], win: 'It has to double. Big losses are much harder to undo than they look.' }
  ]
];

// Real decor: each option changes the café artwork itself
const pos = {"tables1": [6.831, 43.359, 24.346, 47.396], "tables2": [6.831, 43.359, 24.346, 47.396], "machine0": [28.634, 38.802, 11.991, 15.885], "machine1": [28.634, 38.802, 11.991, 15.885], "machine2": [28.634, 38.802, 11.991, 15.885], "case1": [47.82, 44.271, 23.692, 33.464], "case2": [47.82, 44.271, 23.692, 33.464], "patio1": [72.238, 10.286, 27.326, 65.234], "patio2": [75.073, 12.109, 20.567, 61.458], "chairs0": [1.744, 58.464, 44.622, 41.536], "chairs1": [1.744, 58.464, 44.622, 41.536], "chairs2": [1.744, 58.464, 44.622, 41.536]};
const V = (area, thumb, files) => [area, files.map((f, i) => ({ thumb: '/redesign/decor/thumb_' + thumb + i + '.jpg', src: f && '/redesign/decor/' + f + '.webp', at: f && pos[f] }))];
export const LOOKS = Object.fromEntries([
  V('Repair tables', 't', ['', 'tables1', 'tables2']),
  V('Repair espresso machine', 'm', ['machine0', 'machine1', 'machine2']),
  V('Restock counter', 'c', ['', 'case1', 'case2']),
  V('Open patio', 'p', ['', 'patio1', 'patio2']),
  V('Upgrade seating', 's', ['chairs0', 'chairs1', 'chairs2'])
]);

// Each repaired area, cut out with soft edges so nobody is sliced in half
export const AREAS = {"Repair tables": ["/redesign/decor/area0.webp", 0.0, 28.646, 40.77, 71.354], "Repair espresso machine": ["/redesign/decor/area1.webp", 22.166, 28.646, 32.631, 55.99], "Restock counter": ["/redesign/decor/area2.webp", 46.294, 34.505, 26.817, 56.12], "Open patio": ["/redesign/decor/area3.webp", 59.666, 0.0, 40.334, 100.0], "Upgrade seating": ["/redesign/decor/area4.webp", 0.0, 57.943, 64.39, 42.057], "Paint the storefront": ["/redesign/decor/area5.webp", 0.0, 0.0, 70.203, 45.052], "Install new machine": ["/redesign/decor/area6.webp", 40.77, 10.417, 27.98, 31.38], "Unlock second location": ["/redesign/decor/area7.webp", 25.654, 13.021, 18.823, 31.901], "Add delivery counter": ["/redesign/decor/area8.webp", 28.997, 47.656, 47.529, 50.781], "Save the business": ["/redesign/decor/area9.webp", 0.0, 0.0, 100.0, 100.0]};
