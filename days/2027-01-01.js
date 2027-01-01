/* Lessons for 1 Jan 2027, from the news of 30 and 31 Dec 2026. One object per story. */
LESSONS.push(
/* Sources: Controller General of Accounts data for April to November 2026 (31 Dec) via Business Standard (two reports) and Free Press Journal; comment by ICRA's chief economist in Business Standard. Shares of each 100 rupees are our own sums. Rekha and her notebook are imagined */
{id:"fiscal-deficit-nov-2026",day:"2027-01-01",cat:"economy",title:"The notebook that did not balance",tag:"Economy · Government money · India",mins:4,
hook:"Borrowing is not the problem. What you build with it is the question.",
teach:"Explain to a friend what a fiscal deficit is, and how you would judge if the borrowing is good or bad.",
scenes:[
{t:"quote",text:"On the last night of the year, she opened the notebook.",say:[
["In Nagpur, Rekha keeps a small notebook. Money in. Money out.","soft"],
["Last night, the last night of 2026, she added it all up. A little more had gone out than come in.","warm"],
["On the same day, India opened its own notebook. And it said the same thing.","wonder"]]},
{t:"bars",b:[["21.34","Money in",67],["32.05","Money out",100],["10.71","The gap",33]],max:145,note:"The central government's money from April to November 2026, in lakh crore rupees.",say:[
["From April to November, the government received about 21 lakh crore rupees.","warm"],
["It spent about 32.","serious"],
["The gap is *10.71 lakh crore*. This gap has a name. The *fiscal deficit*. It is filled mostly by borrowing.","serious"]]},
{t:"meter",label:"How much of this year's planned gap is already used, after 8 of 12 months",val:63.2,max:100,lim:67,limLabel:"on pace",say:[
["Is that a lot?","wonder"],
["The government planned a gap of about 17 lakh crore, for the full year.","warm"],
["After eight months, it has used *63 percent* of it. Last year, at this time, it was 62. So it is close to plan. But with little room to spare.","bright"]]},
{t:"hbars",unit:"%",b:[["Spending to build",15],["All taxes",9],["Income tax",5],["Petrol, diesel tax",-21]],say:[
["Now look at what is changing, compared with last year.","wonder"],
["Money for *building things*, like roads and railways, is up almost 15 percent.","bright"],
["All taxes together grew about 9.","warm"],
["Income tax grew only 5.","serious"],
["And excise, the tax inside petrol and diesel, *fell 21 percent*. In March, the government cut it by 10 rupees a litre, to protect you from costly oil.","serious"]]},
{t:"flow",n:[["rupee","100 rupees are spent"],["doc","67 come from taxes and other income"],["bank","33 come from the gap"],["scale","26 go out again, only for interest"]],say:[
["Let's make it small. Think of every 100 rupees the government spends.","wonder"],
["100 rupees go out.","warm"],
["About 67 come from taxes, and other income.","warm"],
["About 33 come from the gap. Mostly borrowed.","serious"],
["And out of that 100, about *26 rupees* go only to pay interest, on old loans.","serious"]]},
{t:"w5",title:"The system",r:[["What","The gap is ₹10.71 lakh crore in 8 months"],["Why now","Fuel tax was cut; building spend went up"],["How","Less tax → bigger gap → more borrowing"],["Hit most","The next budget, and everyone who borrows"],["Why there","All borrowers share the same pool of savings"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? A gap of 10.71 lakh crore, in eight months.","serious"],
["*Why now*? The tax on fuel was cut. And spending on building went up.","warm"],
["*How*? Less tax makes a bigger gap. A bigger gap means more borrowing.","serious"],
["*Hit most*? The next budget. And everyone else who wants a loan.","serious"],
["*Why there*? Because all of them borrow from the same pool. The savings of the country.","soft"]]},
{t:"sys",core:"Gap: ₹10.71 lakh crore",r:[["factory","Builders","More work","₹7.54 lakh cr"],["bank","Old loans","Eat money","₹8.37 lakh cr"],["fire","Drivers","Pay less tax","−₹10 a litre"],["chart","New loans","Can cost more","RBI rate 6%"]],say:[
["Now watch it ripple outward.","wonder"],
["*Builders* get more work. 7.54 lakh crore went into roads, railways and more.","bright"],
["*Old loans* eat money. Interest took 8.37 lakh crore. That is more than all the building.","serious"],
["*Drivers* pay 10 rupees less tax, on each litre of fuel.","warm"],
["And *new loans* can cost more, when the government borrows a lot. The RBI rate is already 6 percent.","serious"]]},
{t:"w5",title:"Who's acting",r:[["Government","Wants the gap at 4.3% of GDP this year"],["Tax office","Needs to collect faster from now to March"],["Asset sales","Selling IDBI Bank could bring extra money"],["You","On Budget day, look for one number: the gap"],["Example","Rekha borrows for a machine, not a party"]],say:[
["So who is doing what?","warm"],
["The *government* wants to keep the gap at 4.3 percent of GDP. GDP is everything the country makes in a year.","warm"],
["The *tax office* must collect faster, until March. One well known economist, at the firm ICRA, expects income tax and fuel tax to miss their targets.","serious"],
["*Selling things* can help too. The sale of IDBI Bank could bring extra money, if it is finished in time.","warm"],
["And *you*? On Budget day, look for one number. The gap.","bright"],
["For example, Rekha once borrowed for a sewing machine. It paid her back. She never borrows for a party.","soft"]]},
{t:"quote",text:"Borrowing is not the problem. What you build with it is the question.",say:[
["So remember Rekha, and her small notebook.","soft"],
["Borrowing is not the problem. What you *build* with it... is the question.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["A fiscal deficit is the gap when a government spends more than it earns.","From April to November 2026, India's gap was ₹10.71 lakh crore, 63.2% of the full-year plan.","Spending on building rose almost 15%, while fuel tax fell 21% after a cut of ₹10 a litre.","About ₹26 of every ₹100 the government spends goes to interest on old loans."],
quiz:[
{q:"What is a fiscal deficit?",o:["The government spends more than it earns","A tax on shops","A type of bank","The price of petrol"],a:0,why:"Money out was 32.05 lakh crore, and money in was 21.34. The gap is the deficit."},
{q:"How much of the year's planned gap was used in eight months?",o:["About 63%","About 10%","All of it","None"],a:0,why:"It was 63.2%, almost the same as 62.3% last year."},
{q:"Why did the tax from petrol and diesel fall?",o:["The government cut it by ₹10 a litre","People stopped driving","Petrol became free","The pumps closed"],a:0,why:"The cut in March protected people from costly oil, but the government earned less."},
{q:"Which borrowing is usually healthier?",o:["To build something that earns later","To pay for a party","To pay old interest","To hide the gap"],a:0,why:"A road or a machine can help you earn more for many years."},
{q:"How can a big gap ripple to a family that wants a home loan?",o:["Loans can cost more","Homes become free","Banks give gifts","Nothing ever changes"],a:0,why:"The government and families borrow from the same pool of savings."}
]},

/* Sources: Ministry of Steel year-end review via ANI in The Tribune (31 Dec); Ministry of Steel / Joint Plant Committee monthly data, April-November 2026 (provisional) via Shanghai Metals Market; China's share (April-August) and no-new-curbs report from Reuters via Business Standard (Oct 2026); duty schedule from Business Standard. The cost for a house is our own sum for 4 tonnes of bars. Imran is imagined */
{id:"steel-imports-dec-2026",day:"2027-01-01",cat:"industry",title:"The builder, the bars, and the foreign ship",tag:"Industry · Steel · India",mins:4,
hook:"A country that builds fast must ask: who makes my steel?",
teach:"Explain to a friend why India, a giant steel maker, is buying more steel from other countries.",
scenes:[
{t:"quote",text:"He measures the house in bricks. But he worries in steel.",say:[
["Imran builds small houses in Kanpur. This winter, he has three to finish.","soft"],
["Every morning he calls the same shop. What is the price of steel bars today?","warm"],
["And every month, the answer hurts a little more.","serious"]]},
{t:"bars",b:[["₹52,800","Nov 2025",80],["₹66,020","Nov 2026",100]],max:145,note:"Price of one tonne of steel building bars (TMT). The 2025 price is worked out from the 25.1% rise.",say:[
["A year ago, one tonne of steel bars cost about 52,800 rupees.","warm"],
["This November, it was about *66,000*. That is 25 percent more.","serious"],
["For a small house with 4 tonnes of bars, that is about 53,000 rupees extra.","serious"]]},
{t:"bars",b:[["4.23","Apr-Nov 2025",75],["5.64","Apr-Nov 2026",100]],max:145,note:"Finished steel that India bought from other countries, in million tonnes.",say:[
["When steel at home is dear, buyers look across the sea.","wonder"],
["Last year, in these eight months, India bought 4.23 million tonnes from abroad.","warm"],
["This year, *5.64 million*. Up 33 percent.","serious"]]},
{t:"bars",b:[["109.4","India made",96],["113.4","India used",100]],max:145,note:"Finished steel, April to November 2026, in million tonnes.",say:[
["But is India a small steel maker? Not at all. It is the second biggest in the world.","bright"],
["In eight months, it made 109 million tonnes.","warm"],
["But it used *113*. Roads, metro lines, cars, homes. India is hungrier than its own furnaces.","wonder"]]},
{t:"meter",label:"Coking coal, the special coal for steel, that India buys from abroad",val:92,max:100,lim:100,limLabel:"all",say:[
["There is one more secret, inside the furnace.","wonder"],
["Most big steel plants need a special coal. India has very little of the good kind.","warm"],
["So about *92 percent* of it comes by ship. Mostly from Australia, America and Russia.","serious"]]},
{t:"w5",title:"The system",r:[["What","Steel bought from abroad is up 33%"],["Why now","Demand is up 7.6%, and home prices are high"],["How","High price at home → cheaper ships → imports"],["Hit most","Home builders, and steel mills' profits"],["Why there","One pays more, the other faces new rivals"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? Steel bought from abroad is up 33 percent.","serious"],
["*Why now*? India is using 7.6 percent more steel. And prices at home are high.","warm"],
["*How*? When the price at home is high, a cheaper ship from abroad looks good. So imports rise.","warm"],
["*Hit most*? People who build. And the profits of steel mills.","serious"],
["*Why there*? One pays more for each bar. The other meets new rivals in its own market.","soft"]]},
{t:"sys",core:"Steel from abroad: +33%",r:[["home","Home builders","Pay more","+25% bars"],["factory","Steel mills","New rivals","32% China"],["dollar","Dollars","More go out","net 1.36 mn t"],["person","Jobs","New plants","20,591 jobs"]],say:[
["Now watch it ripple outward.","wonder"],
["*Home builders* pay about 25 percent more for bars.","serious"],
["*Steel mills* meet new rivals. In the first five months, about 32 percent of this foreign steel came from China.","warm"],
["More *dollars* go out. India now buys 1.36 million tonnes more than it sells. A year ago, the two were almost equal.","serious"],
["And *jobs*? A government plan for special steel has made about 20,600 jobs so far.","bright"]]},
{t:"w5",title:"Who's acting",r:[["Government","An extra duty of 11.5% on some flat steel"],["Steel plan","₹34,117 crore invested in special steel"],["Steel mills","Asked for a duty of more than 20%"],["You","Building a home? Fix the steel price early"],["Example","Imran books bars for all three houses at once"]],say:[
["So who is doing what?","warm"],
["The *government* charges an extra duty of 11.5 percent, on some flat steel from abroad.","warm"],
["Its *steel plan* rewards companies that make special steel here. They have invested 34,000 crore.","bright"],
["*Mills* asked for a much higher duty. But in October, a government source said no new curbs were planned. Steel prices are already high.","serious"],
["And *you*? If you are building a home, ask for the steel price early. And get it in writing.","bright"],
["For example, Imran books bars for all three houses at once. Now he sleeps a little better.","soft"]]},
{t:"quote",text:"A country that builds fast must ask: who makes my steel?",say:[
["So remember Imran, and his morning phone call.","soft"],
["A country that builds fast must ask... who makes my *steel*?","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["India bought 5.64 million tonnes of finished steel from abroad in April to November 2026, 33.3% more than a year ago.","India made 109.4 million tonnes but used 113.4 million.","Steel bars cost 25% more than a year ago, which hurts home builders.","About 92% of the special coal for steel comes from other countries."],
quiz:[
{q:"How much did India's steel imports rise?",o:["33%","3%","They fell","100%"],a:0,why:"From 4.23 to 5.64 million tonnes, in April to November."},
{q:"Why does India buy steel, if it is a giant maker?",o:["It uses even more than it makes","It has no furnaces","Steel is free abroad","It sells all its steel"],a:0,why:"It made 109.4 million tonnes, but used 113.4."},
{q:"What does India mostly import to make steel?",o:["Coking coal","Water","Sand","Rice"],a:0,why:"About 92% of this special coal comes by ship."},
{q:"Why not simply put a very high duty on foreign steel?",o:["Steel at home could get even costlier","Ships would sink","Nobody uses steel","It is against nature"],a:0,why:"A duty helps the mills, but people who build homes may pay more."},
{q:"How does costly steel ripple to a small family?",o:["Their new house costs more","Their phone stops","Their school closes","Nothing happens"],a:0,why:"With 4 tonnes of bars, a small house costs about ₹53,000 more than last year."}
]},

/* Sources: Yes Bank board decision of 30 Dec: The Pioneer, The Indian Wire and Business Today (31 Dec; includes Nomura and Equirus notes); 2020 rescue from Fiscal Zenith and Yale Journal of Financial Crises. The plan still needs approval by shareholders and regulators. Not investment advice. Mrs Dsouza is imagined */
{id:"yes-bank-smbc-dec-2026",day:"2027-01-01",cat:"investors",title:"The bank that once locked its doors",tag:"Investors · Banks · India and Japan",mins:4,
hook:"Trust leaves a bank in one night. It comes back in years.",
teach:"Explain to a friend why a Japanese bank wants most of Yes Bank, and what must happen before it can.",
scenes:[
{t:"quote",text:"March 2020. She stood in a long line, for her own money.",say:[
["Mrs Dsouza lives in Mumbai. In March 2020, she stood in a line outside Yes Bank.","soft"],
["The bank was in deep trouble. For some days, each person could take out only 50,000 rupees.","serious"],
["It was her own money. She never forgot that line.","soft"]]},
{t:"line",p:[["5 Mar 2020","RBI steps in. Cash limit: ₹50,000"],["18 Mar 2020","SBI and other banks help. The limit ends"],["2025","Japan's SMBC buys 24.9%"],["30 Dec 2026","SMBC asks for about 62%"]],say:[
["The RBI stepped in, and put a limit on cash.","serious"],
["Less than two weeks later, the limit was gone. SBI and seven other banks had put in money, to save it.","bright"],
["Last year, a big bank from Japan, called S M B C, bought almost a quarter.","warm"],
["And this Wednesday, it said... we want *most of it*.","wonder"]]},
{t:"bars",b:[["24.9%","Now",40],["62%","The plan",100]],max:145,note:"SMBC's share of Yes Bank, if the plan is approved.",say:[
["What is the plan?","wonder"],
["Today, S M B C owns about 25 of every 100 shares.","warm"],
["It wants about *62*. More than half. Then it can choose most of the bank's board.","serious"]]},
{t:"flow",n:[["coin","New money: up to ₹53,180 crore"],["bank","SMBC's 4 India branches join Yes Bank"],["doc","Small owners may sell at ₹22.10 a share"],["rocket","A bigger bank, 5th among private banks"]],say:[
["It happens in three steps, together.","warm"],
["First, *new money*. Up to 53,000 crore rupees, straight into the bank.","bright"],
["Second, S M B C's own four branches in India join Yes Bank.","warm"],
["Third, an *open offer*. Small owners may sell their shares, at 22 rupees and 10 paise. They don't have to.","warm"],
["If all goes well, it becomes India's fifth biggest private bank.","bright"]]},
{t:"bars",b:[["₹53,268 cr","Today",44],["₹1.2 lakh cr","After, at most",100]],max:145,note:"Yes Bank's own money, called net worth. It is the cushion that protects people's savings when loans go bad.",say:[
["Why does new money matter so much?","wonder"],
["A bank's own money is its cushion. If some loans go bad, the cushion takes the hit. Not your savings. Today it is about 53,000 crore.","warm"],
["After the deal, it could be *1.2 lakh crore*. More than double. In 2020, the cushion was too thin.","bright"]]},
{t:"w5",title:"The system",r:[["What","SMBC of Japan wants about 62% of Yes Bank"],["Why now","India is growing; the bank is healthy again"],["How","New money → thicker cushion → more loans"],["Hit most","Yes Bank's owners, staff and customers"],["Why there","New owners choose the bosses and the plan"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? A bank from Japan wants about 62 percent of Yes Bank.","warm"],
["*Why now*? India is growing. And the bank is healthy again.","bright"],
["*How*? New money makes a thicker cushion. And a thicker cushion allows more loans.","warm"],
["*Hit most*? The bank's owners, its staff, and its customers.","serious"],
["*Why there*? Because a new owner chooses the bosses, and the plan.","soft"]]},
{t:"sys",core:"Yes Bank: 25% → 62% SMBC",r:[["home","Borrowers","More loans","₹3.43 lakh cr"],["rupee","Rupee","Dollars come in","$7.5 billion"],["chart","Shareholders","May sell, or stay","₹22.10 each"],["bank","Other banks","Tougher rival","No. 5 by size"]],say:[
["Now watch it ripple outward.","wonder"],
["*Borrowers* may get more loans. Together, the two have lent 3.43 lakh crore already.","bright"],
["The *rupee* gets help, when foreign money comes in. The whole deal is worth up to 7.5 billion dollars. But part of that is paid in shares, not cash.","warm"],
["*Shareholders* may sell at 22 rupees 10 paise. Or stay.","warm"],
["And *other banks* get a tougher rival.","serious"]]},
{t:"w5",title:"Who's acting",r:[["Owners","Shareholders vote on 23 January"],["RBI, government","Must say yes. So must SEBI and Japan"],["The law","All foreign owners together: 74% at most"],["You","A new owner does not lock your savings"],["Example","Mrs Dsouza waits for the bank's own letter"]],say:[
["So who is doing what?","warm"],
["*Shareholders* vote on the 23rd of January.","warm"],
["The *RBI*, the government, the market regulator, and Japan must also say yes. So it is a plan. Not done yet.","serious"],
["The *law* has a limit. All foreign owners together can hold 74 percent, at most. And S M B C's voting power stops at 26.","warm"],
["And *you*? If you bank there, your account goes on as before. Be careful of calls, asking you to update your details.","bright"],
["For example, Mrs Dsouza trusts only the bank's own letter, and her own branch.","soft"]]},
{t:"quote",text:"Trust leaves a bank in one night. It comes back in years.",say:[
["So remember Mrs Dsouza, and that long line.","soft"],
["Trust leaves a bank in one *night*. It comes back... in years.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["Japan's SMBC plans to raise its share of Yes Bank from 24.9% to about 62%.","The plan is worth up to ₹69,928 crore, with up to ₹53,180 crore as new money for the bank.","A bank's own money is a cushion that protects people's savings when loans go bad.","It is not final. Shareholders vote on 23 January, and the RBI and others must agree."],
quiz:[
{q:"What happened at Yes Bank in March 2020?",o:["People could take out only ₹50,000 for some days","It gave free gold","It moved to Japan","It opened 100 branches"],a:0,why:"The RBI put a limit while SBI and other banks came to save it."},
{q:"How much of Yes Bank does SMBC want?",o:["About 62%","About 5%","All of it","About 25%, and no more"],a:0,why:"It has 24.9% today, and wants a clear majority."},
{q:"Why does a bank need its own money?",o:["It is a cushion if loans go bad","To paint the branch","To pay for parties","It does not need any"],a:0,why:"The cushion takes the loss first, so people's savings stay safe."},
{q:"Is the deal finished?",o:["No, votes and approvals are still needed","Yes, since 2020","Yes, yesterday","No, it was cancelled"],a:0,why:"Shareholders vote on 23 January. Then the RBI and others decide."},
{q:"How can this deal ripple to the rupee?",o:["Foreign money coming in supports it","The rupee becomes the yen","It has no link to money","Coins get heavier"],a:0,why:"To invest here, foreign money is changed into rupees. That adds demand for the rupee."}
]},

/* Sources: Finance Ministry notification of 31 Dec 2026 via Business Today and NationPress; small-savings details from Simple Tax India; bank FD rates (highest for select periods) from Upstox, Dec 2026. Pension and price sums are our own. Mr Iyer is imagined */
{id:"small-savings-jan-2027",day:"2027-01-01",cat:"policy",title:"The post office that did not change its mind",tag:"Policy · Savings · India",mins:4,
hook:"Look at what your money earns. Then look at what prices do.",
teach:"Explain to a friend why a savings rate of 7.1% can still feel small when prices rise by 6%.",
scenes:[
{t:"quote",text:"Every three months, he walks to the post office and looks at one board.",say:[
["Mr Iyer is 67. He was a school clerk in Coimbatore.","soft"],
["He put 10 lakh rupees, most of his savings, in a government plan for senior citizens.","warm"],
["Yesterday, the new rates came out. He put on his glasses. And nothing had changed.","wonder"]]},
{t:"hbars",unit:"%",b:[["Senior citizens",8.2],["Girl child plan",8.2],["5-year deposit",7.5],["PPF",7.1],["Savings account",4]],say:[
["These are the government's *small savings* plans. Here is what they pay, from today to the end of March.","warm"],
["The plan for senior citizens pays 8.2 percent a year.","bright"],
["Sukanya, for a girl child, also 8.2.","bright"],
["A five year post office deposit, 7.5.","warm"],
["The Public Provident Fund, or P P F, 7.1.","warm"],
["And a simple post office savings account, 4.","soft"]]},
{t:"hero",ic:"doc",big:"12 in a row",sub:"quarters without any change. The last change was announced in December 2023",say:[
["Every three months, the Finance Ministry looks at these rates.","warm"],
["And for *12 times in a row*, it has said... leave them as they are.","wonder"],
["Three full years. But the world around them did not stand still.","serious"]]},
{t:"bars",b:[["5.25%","Until October",88],["5.5%","October",92],["6%","December",100]],max:145,note:"The RBI's main rate, in 2026. It is what banks pay to borrow from the RBI.",say:[
["In the same months, the RBI moved.","wonder"],
["In October, it raised its own rate, for the first time in almost four years.","warm"],
["In December, it raised it again. Now it is *6 percent*. So loans get costlier. And bank deposits may slowly pay more.","serious"]]},
{t:"bars",b:[["8.2%","His plan pays",100],["6.17%","Prices rise",75],["2%","What is left",25]],max:145,note:"Yearly interest, against how fast shop prices rose in November 2026. Before any tax.",say:[
["Now the most important sum.","wonder"],
["Mr Iyer earns 8.2 percent. About 20,500 rupees, every three months.","bright"],
["But prices in the shops are rising at 6.17 percent.","serious"],
["So his money really grows by only about *2 percent*. In P P F, less than 1.","serious"]]},
{t:"w5",title:"The system",r:[["What","Small savings rates stay the same till March"],["Why now","The government reviews them every 3 months"],["How","Same interest + higher prices → less left over"],["Hit most","Retired people who live on interest"],["Why there","Their income is fixed, but shop prices are not"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? Small savings rates stay the same, till March.","warm"],
["*Why now*? The government looks at them every three months.","warm"],
["*How*? The same interest, with higher prices, leaves less in the hand.","serious"],
["*Hit most*? Retired people, who live on interest.","serious"],
["*Why there*? Their income is fixed. The price of milk and medicine is not.","soft"]]},
{t:"sys",core:"Small savings: no change",r:[["home","Retired people","Same income","₹20,500 a qtr"],["bank","Banks","Must compete","SBI up to 6.4%"],["doc","Government","Costs stay same","up to 8.2%"],["cart","Shopping","Costs more","+6.17%"]],say:[
["Now watch it ripple outward.","wonder"],
["*Retired people* get the same income. On 10 lakh, about 20,500 rupees a quarter.","warm"],
["*Banks* must compete. S B I's normal deposits pay up to 6.4 percent. The post office pays more.","warm"],
["The *government* borrows this money from savers. If it raised the rate, its own interest bill would grow. Remember the gap in today's first story.","serious"],
["And *shopping* costs about 6 percent more than last year.","serious"]]},
{t:"w5",title:"Who's acting",r:[["Finance Ministry","Looks at the rates again at the end of March"],["RBI","Raised its rate twice, to cool prices"],["Banks","Some may now raise deposit rates"],["You","Compare: interest, minus price rise"],["Example","Mr Iyer locked 8.2% for five full years"]],say:[
["So who is doing what?","warm"],
["The *Finance Ministry* will look again, at the end of March.","warm"],
["The *RBI* has raised its rate twice, to cool prices. Its goal is 4 percent.","warm"],
["*Banks* may now raise what they pay. But they don't have to.","warm"],
["And *you*? Do one small sum. Interest, minus the rise in prices. That is your real gain.","bright"],
["For example, Mr Iyer's 8.2 percent is locked for five years. Even if new rates fall, his will not.","soft"]]},
{t:"quote",text:"Look at what your money earns. Then look at what prices do.",say:[
["So remember Mr Iyer, and the board at the post office.","soft"],
["Look at what your money *earns*. Then look at what prices do.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["The government kept small savings rates the same for January to March 2027.","PPF pays 7.1%. The senior citizen plan and Sukanya for girls pay 8.2%.","These rates have not changed for 12 quarters, while the RBI raised its own rate to 6%.","Your real gain is the interest minus the rise in prices, which was 6.17% in November."],
quiz:[
{q:"What did the government do with small savings rates?",o:["Kept them the same","Doubled them","Stopped all plans","Cut them to zero"],a:0,why:"The same rates will run from January to March 2027."},
{q:"Which plan pays 8.2%?",o:["The senior citizen plan","The post office savings account","PPF","One-year deposit"],a:0,why:"The senior citizen plan and Sukanya both pay 8.2%."},
{q:"You earn 7.1% and prices rise by 6.17%. What is your real gain?",o:["Less than 1%","About 13%","7.1%","Nothing can be known"],a:0,why:"7.1 minus 6.17 is a little less than 1."},
{q:"Who feels a fixed rate the most when prices rise?",o:["Retired people who live on interest","People who own no clock","Steel mills","Tourists"],a:0,why:"Their income stays the same while milk and medicine cost more."},
{q:"Why might a higher rate ripple back to the government?",o:["It would pay more interest to savers","It would lose all its offices","Prices would stop","Banks would close"],a:0,why:"The government borrows this money, so a higher rate makes its own bill bigger."}
]},

/* Sources: White House proclamation of 30 Dec via S&P Global factbox, Al Jazeera (1 Jan), Euronews on Yahoo Finance (31 Dec); Indian prices and shares from Gujarat Samachar (31 Dec, during the day); India's copper use (April-June 2026) and import bill from The Core citing CareEdge and BigMint (Oct 2026). Chile's share differs by source (46 to 54%). Wire cost is our own sum. Salim is imagined */
{id:"us-copper-tariff-jan-2027",day:"2027-01-01",cat:"policy",title:"The red metal and the locked gate",tag:"World · Copper · United States and India",mins:4,
hook:"A gate closes in one country. A price moves in every country.",
teach:"Explain to a friend how an American tax on copper can change the price of a wire in India.",
scenes:[
{t:"quote",text:"He pulled the wire through the wall. It looked like a thread of sunset.",say:[
["Salim is an electrician in Ahmedabad. He loves the colour of new copper.","soft"],
["Yesterday he went to buy wire. Wait, said the shopkeeper. The price is moving.","warm"],
["What happened? Somebody signed a paper, on the other side of the world.","wonder"]]},
{t:"flow",n:[["bolt","Power in your wall runs in copper"],["server","AI data centres need a lot of it"],["cart","So do electric cars and motors"],["globe","So every country wants copper"]],say:[
["Why does copper matter?","wonder"],
["The electricity in your wall runs through it.","warm"],
["The giant computer halls of A I need a lot of it.","warm"],
["So do electric cars, fans and motors.","warm"],
["So every country wants the same red metal.","serious"]]},
{t:"bars",b:[["0%","Till yesterday",3],["15%","From today",50],["30%","January 2028",100]],max:145,note:"The new US tax on refined copper that comes from other countries.",say:[
["Refined copper used to enter America without this extra tax.","warm"],
["From *today*, it pays 15 percent.","serious"],
["And a year from now, 30. America says it depends too much on others. So it wants to make more copper at home.","serious"]]},
{t:"meter",label:"How much of its refined copper the US needs from other countries",val:57,max:100,lim:50,limLabel:"half",say:[
["How much does it depend on others?","wonder"],
["For about *57 percent* of its refined copper. The biggest seller is Chile.","serious"],
["America has only two big working copper smelters, for copper from mines. Both are more than 100 years old. A new one takes years to build.","warm"]]},
{t:"hbars",unit:"%",b:[["New York",18],["London",10],["India",6]],say:[
["So what did prices do yesterday?","wonder"],
["In New York, copper jumped as much as 18 percent. Later, it came down a little.","serious"],
["In London, up to about 10.","warm"],
["And in India, about 6. To around *1,219 rupees a kilo*.","serious"]]},
{t:"w5",title:"The system",r:[["What","A new US tax of 15% on refined copper"],["Why now","The US wants to make more copper at home"],["How","Tax → buyers rush and store → less for others"],["Hit most","Wire, cable, homes, cars and data centres"],["Why there","They cannot easily use another metal"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? A new American tax of 15 percent, on refined copper.","serious"],
["*Why now*? America wants to make more copper at home.","warm"],
["*How*? Buyers rush to bring copper in, and store it, before the tax grows. So less is left for everyone else.","serious"],
["*Hit most*? Makers of wire, homes, cars and data centres.","serious"],
["*Why there*? Because they cannot easily use another metal.","soft"]]},
{t:"sys",core:"US copper tax: 0% → 15%",r:[["bolt","Wire buyers","Pay more","+₹69 a kilo"],["chart","Copper shares","Jumped","about +10%"],["dollar","India's bill","Grows","₹1.3 lakh cr"],["home","US homes","Cost more","42% of copper"]],say:[
["Now watch it ripple outward.","wonder"],
["*Wire buyers* may pay more. Copper went up by 69 rupees a kilo, in one day.","serious"],
["*Copper shares* jumped. Hindustan Copper, and the cable maker Polycab, were up about 10 percent during the day.","bright"],
["*India's bill* grows. Last year, India spent more than 1.3 lakh crore on copper from abroad.","serious"],
["And *American homes* cost more. Buildings use 42 percent of the copper there.","warm"]]},
{t:"w5",title:"Who's acting",r:[["United States","Wants new smelters. Scrap and ore stay free"],["Chile, others","May ask for a lower rate in trade deals"],["India","About 40% of its copper comes from scrap"],["You","Old wire has value. Sell it, don't bin it"],["Example","2 kg of copper wire: about ₹140 more"]],say:[
["So who is doing what?","warm"],
["*America* wants new smelters at home. Copper ore and scrap do not pay this tax.","warm"],
["*Chile* and others may ask for a lower rate, through trade deals.","warm"],
["*India* makes about half the refined copper it needs. And scrap gives another 40 percent.","bright"],
["And *you*? Old wires and motors have value. Sell them for recycling. Don't throw them away.","bright"],
["For example, a job with 2 kilos of copper now costs Salim about 140 rupees more. If the price stays up, so will his bill.","soft"]]},
{t:"quote",text:"A gate closes in one country. A price moves in every country.",say:[
["So remember Salim, and his thread of sunset.","soft"],
["A *gate* closes in one country. A price moves... in every country.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["From 1 January 2027, the US charges a 15% tax on refined copper from abroad. It becomes 30% in January 2028.","The US depends on other countries for about 57% of its refined copper.","Copper prices jumped up to 18% in New York and about 6% in India in one day.","India gets about 40% of its copper from scrap, so recycling old wire really helps."],
quiz:[
{q:"What started on 1 January 2027?",o:["A 15% US tax on refined copper","A ban on electricity","Free copper for all","A new Indian coin"],a:0,why:"It will rise to 30% in January 2028."},
{q:"Why does the US want this tax?",o:["To make more copper at home","To stop using wires","To help Chile sell more","To cool the weather"],a:0,why:"It depends on other countries for about 57% of its refined copper."},
{q:"Why did prices rise in India too?",o:["Copper has one world market","India signed the paper","India stopped using copper","Salim bought it all"],a:0,why:"When America rushes to buy and store, less is left for everyone else."},
{q:"What helps India depend less on imports?",o:["Recycling old copper","Throwing wires away","Closing factories","Using more paper"],a:0,why:"Scrap already gives about 40% of the copper India needs."},
{q:"How does this tax ripple to an Indian family building a home?",o:["Wiring can cost more","Their roof gets lighter","Their rent becomes zero","No link at all"],a:0,why:"Copper rose about ₹69 a kilo in one day, and every wall has wires in it."}
]},

/* Sources: Delhi University one-year PG bulletin 2027-28 (29-30 Dec) via Careers360, The Pioneer and Collegedunia; applications and seats for 2026-27 from Careers360 (Aug 2026); places filled from Elets digitalLEARNING (Oct 2026); High Court order of 20 Nov from DU Beat. Exam date not announced yet. Anaya is imagined */
{id:"du-one-year-masters-dec-2026",day:"2027-01-01",cat:"education",title:"Two students, one chair",tag:"Education · Colleges · Delhi",mins:4,
hook:"A new road is a promise. Seats are how you keep it.",
teach:"Explain to a friend what a one-year master's degree is, who can take it, and why there was a fight over seats.",
scenes:[
{t:"quote",text:"They told her: stay one more year, and save one later.",say:[
["Anaya studies history at Delhi University. She is in her fourth year.","soft"],
["Her friends left after three years. She stayed. Because there was a promise.","warm"],
["Study four years now. And your master's degree will take only one. This week, the rules for that one year came out.","wonder"]]},
{t:"flow",n:[["cap","Old road: 3 years + 2 years"],["cap","New road: 4 years + 1 year"],["doc","Both end with a master's degree"],["rocket","Or try for a PhD after year four"]],say:[
["There are now two roads.","wonder"],
["The old road. Three years of college, then two years for a master's.","warm"],
["The new road. Four years of college, then *one* year.","bright"],
["Both take five years. And both end with a master's degree.","warm"],
["But with four years, and high marks, you can also try for a P H D directly.","bright"]]},
{t:"bars",b:[["12,111","Students applied",100],["5,857","Seats offered",48]],max:145,note:"One-year master's at Delhi University in 2026-27, its first year.",say:[
["Last year was the first time. And the promise met a hard number.","serious"],
["More than 12,000 students applied.","warm"],
["There were only *5,857 seats*. And about half of those were for distance learning, not the classroom.","serious"]]},
{t:"line",p:[["July 2026","Rules give some degrees a first chance"],["Later","Thousands are left without a seat"],["20 Nov","Court says: seats are for DU and UGC to decide"],["30 Dec","New rules: one entrance test for all"]],say:[
["In July, the rules gave some kinds of degrees a first chance.","warm"],
["Thousands of students were left without a seat. Some went to court.","serious"],
["In November, the Delhi High Court said, we cannot add seats. The university, and the regulator, must decide.","serious"],
["Now, for 2027, the rule is simpler. *One entrance test*. Your score decides.","bright"]]},
{t:"bars",b:[["526 → 459","English",70],["540 → 470","History",71],["768 → 658","Politics",100]],max:145,note:"Seats in Delhi University's older two-year master's degrees, 2026-27 to 2027-28. Bar height shows the new number.",say:[
["And the old two-year road is getting narrower. In English, from 526 seats to 459.","serious"],
["In history, from 540 to 470.","serious"],
["In political science, from 768 to 658.","warm"]]},
{t:"w5",title:"The system",r:[["What","DU's one-year master's now uses one test"],["Why now","The first year had 2 students for each seat"],["How","More 4-year students → same rooms → a queue"],["Hit most","Students who stayed for the fourth year"],["Why there","They gave a year, and trusted the new road"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? Delhi University's one-year master's will now use one test.","warm"],
["*Why now*? In the first year, there were two students for each seat.","serious"],
["*How*? More students finish four years. But rooms and teachers are almost the same. So a queue forms.","serious"],
["*Hit most*? Students who stayed for the fourth year.","serious"],
["*Why there*? They gave one more year, because they trusted the new road.","soft"]]},
{t:"sys",core:"2 students for every seat",r:[["cap","Students","Study for a test","12,111 wanted"],["person","Teachers","More classes","46 courses"],["home","Families","Pay for a year","₹1,000 a form"],["globe","Other colleges","Few seats","JNU has 71"]],say:[
["Now watch it ripple outward.","wonder"],
["*Students* now have one more test to study for.","warm"],
["*Teachers* get more classes. There were 46 such courses last year.","warm"],
["*Families* pay for one more year of city rent. And 1,000 rupees for each course they apply to. Less for some groups.","serious"],
["And *other colleges* in Delhi have very few seats. J N U had only 71 of this kind.","serious"]]},
{t:"w5",title:"Who's acting",r:[["Delhi University","Test for all. Date not announced yet"],["UGC","Court asked it to check seats elsewhere"],["Rule to know","4-year DU degree, and 55% marks"],["You","Before year four, ask: how many seats?"],["Example","Anaya prepares for two exams, not one"]],say:[
["So who is doing what?","warm"],
["*Delhi University* will hold one test for all. The date is not out yet.","warm"],
["The court asked the *U G C*, the college regulator, to check for seats in other places too.","warm"],
["One *rule to know*. You need a four-year degree from Delhi University itself. And at least 55 percent. For some groups, 50.","serious"],
["And *you*? Before you choose a fourth year, ask one question. How many seats come after it?","bright"],
["For example, Anaya prepares for two exams. This one, and the national test for the two-year road. She likes to keep one more door open.","soft"]]},
{t:"quote",text:"A new road is a promise. Seats are how you keep it.",say:[
["So remember Anaya, and that one chair.","soft"],
["A new road is a *promise*. Seats... are how you keep it.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["After a four-year college degree, a master's can take one year, not two.","In its first year at Delhi University, 12,111 students applied for 5,857 seats.","For 2027-28, one entrance test will decide who gets a one-year seat.","You need a four-year degree from Delhi University and at least 55% marks, or 50% for some groups."],
quiz:[
{q:"Who can do a one-year master's at Delhi University?",o:["Students with its four-year degree","Anyone after Class 10","Only teachers","Students with a three-year degree"],a:0,why:"The extra fourth year of college replaces one year of the master's."},
{q:"What was the problem in the first year?",o:["Two students for every seat","No student applied","The books were lost","It was too easy"],a:0,why:"12,111 students applied for 5,857 seats."},
{q:"How will students be chosen for 2027-28?",o:["By one entrance test","By height","By a lucky draw","By who comes first"],a:0,why:"Only the score in the university's test will decide."},
{q:"What did the Delhi High Court say in November?",o:["Seats are for the university and regulator to decide","Add 4,000 seats today","Close the course","Cancel all degrees"],a:0,why:"The court did not add seats. It asked the UGC to look at the students' case."},
{q:"How do too few seats ripple to families?",o:["They may pay for one more year of waiting","Their rent falls","They get free books","Nothing changes"],a:0,why:"A student without a seat may lose a year, and city rent does not stop."}
]},

/* Added later the same day: Trishar asked for an AI and tech sector. Sources: Challenger, Gray & Christmas job cuts report, November 2026 (announced cuts and the reasons companies give); California SB 951 and SB 947 from law firm Paul Hastings and Gizmodo; OECD survey via Peoplos; India: Labour Ministry reply in the Rajya Sabha via ANI/Public TV (25 Dec), IT Ministry reply in the Lok Sabha on 30 Dec and NITI Aayog roadmap via MakerStations; Nasscom estimates for FY26. Priya and Maria are imagined */
{id:"ai-layoff-law-jan-2027",day:"2027-01-01",cat:"tech",title:"The goodbye letter that must say why",tag:"AI · Jobs · United States and India",mins:4,
hook:"You cannot fix what you do not count.",
teach:"Explain to a friend what California's new AI rule asks companies to do, and why counting matters even if it saves no job.",
scenes:[
{t:"quote",text:"The letter said: we are sorry. It did not say why.",say:[
["Maria answered phone calls for a company in California. One day, a letter came. We are sorry, it said.","soft"],
["She asked, was it the business? Or was it the machine? Nobody would tell her.","serious"],
["From today, for many companies there, the letter must say.","wonder"]]},
{t:"flow",n:[["person","A big company plans to let many people go"],["chip","Was AI a big reason?"],["doc","Then the notice must say so"],["scale","The state counts, every three months"]],say:[
["Here is the new rule in California.","warm"],
["It is for companies with 75 workers or more, when they let many people go at once.","warm"],
["They must ask, was AI a *big reason*?","wonder"],
["If yes, the notice must say so. How many people, which jobs, and what kind of AI.","serious"],
["Then the state adds it all up, and tells everyone. Every three months.","bright"]]},
{t:"bars",b:[["54,694","Jan-Nov 2025",38],["1,42,393","Jan-Nov 2026",100]],max:145,note:"Job cuts in the US where the company itself named AI as a reason. Counted by the firm Challenger, Gray & Christmas.",say:[
["Why now? Look at America.","wonder"],
["Last year, in eleven months, companies blamed AI for about 55,000 job cuts.","warm"],
["This year, about *1 lakh 42 thousand*. More than double.","serious"]]},
{t:"meter",label:"US job cuts in 2026 where AI was named as a reason",val:21,max:100,lim:100,limLabel:"all",say:[
["But let's be fair.","warm"],
["That is about 21 of every 100 job cuts. So *most* cuts had other reasons.","warm"],
["And some companies may blame AI, because it sounds modern. In a survey of 14 countries, only about 1 in 100 employers using AI said it played a major part in cutting staff.","serious"]]},
{t:"bars",b:[["58.15","March 2025",97],["59.5","March 2026",100]],max:145,note:"People working in India's tech industry, in lakh. Estimates by Nasscom, the industry's own group.",say:[
["Now come home, to India.","warm"],
["Our tech industry had about 58 lakh people.","warm"],
["A year later, about 59 and a half lakh. It is *still adding* people. But slowly.","bright"]]},
{t:"w5",title:"The system",r:[["What","Big AI layoffs must be named in California"],["Why now","Cuts blamed on AI more than doubled in 2026"],["How","AI does a task → fewer hired → a job changes"],["Hit most","Beginners: first-level support and testing"],["Why there","Their tasks repeat, so a machine learns fast"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? In California, a big layoff caused by AI must now be named.","serious"],
["*Why now*? Job cuts blamed on AI more than doubled in 2026.","serious"],
["*How*? First AI does one task. Then fewer new people are hired. Then the whole job changes.","warm"],
["*Hit most*? Beginners. First level customer support, and junior software testing.","serious"],
["*Why there*? Because their tasks repeat. And a machine learns repeating things fast.","soft"]]},
{t:"sys",core:"AI-blamed cuts: 55k → 142k",r:[["person","Beginners","Fewer first jobs","28% in Nov"],["cap","Colleges","Must teach AI","13 lakh done"],["globe","India's IT","Jobs will shift","15-20 lakh"],["rocket","New work","Also grows","up to 40 lakh"]],say:[
["Now watch it ripple outward.","wonder"],
["*Beginners* may find fewer first jobs. In November, AI was named in 28 percent of all American job cuts.","serious"],
["*Colleges* must teach new skills. In India's government course programme, 13 lakh people have already finished one.","bright"],
["*India's tech industry* could lose 15 to 20 lakh jobs by 2031. That is a warning, not a certainty.","serious"],
["But *new work* also grows. The same government reply says up to 40 lakh new roles could be created.","bright"]]},
{t:"w5",title:"Who's acting",r:[["California","From July, only AI cannot fire you"],["India","Says it keeps no data on AI job losses"],["FutureSkills","34 lakh people signed up to learn"],["You","List your tasks. Learn AI for one of them"],["Example","Priya lets AI sort calls, and solves the hard ones"]],say:[
["So who is doing what?","warm"],
["*California* has one more rule, from July. A company cannot fire someone only because a machine said so. A human must check.","bright"],
["*India's* labour ministry said last week, it keeps no data on jobs lost to AI.","serious"],
["India's *FutureSkills* programme teaches new skills. 34 lakh people have signed up.","warm"],
["And *you*? Write down your daily tasks. Pick one, and learn to do it with AI.","bright"],
["For example, Priya works at a help desk in Pune. AI sorts the easy calls. She solves the hard ones, where people need a human voice.","soft"]]},
{t:"quote",text:"You cannot fix what you do not count.",say:[
["So remember Maria, and her letter.","soft"],
["You cannot fix... what you do not *count*.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["From 1 January 2027, companies in California with 75 or more workers must say if AI was a big reason for a mass layoff.","In the US, job cuts blamed on AI rose from 54,694 to 1,42,393 in the first eleven months of 2026.","That is about 21% of job cuts, so most cuts still had other reasons.","India's tech industry is still adding people, but beginners' jobs are changing the fastest."],
quiz:[
{q:"What must companies in California now do?",o:["Say if AI was a big reason for a mass layoff","Stop using AI","Hire only robots","Pay double to everyone"],a:0,why:"The notice must tell how many people, which jobs, and what kind of AI."},
{q:"What share of US job cuts in 2026 were blamed on AI?",o:["About 21%","About 90%","All of them","None"],a:0,why:"It is rising fast, but most cuts still had other reasons."},
{q:"Which jobs does AI change first?",o:["Jobs with repeating tasks","Jobs on the moon","Every job on the same day","Only the boss's job"],a:0,why:"First-level support and junior testing repeat the same steps often."},
{q:"Is India's tech industry still adding people?",o:["Yes, but slowly","No, it has closed","It doubled in a year","Nobody works in it"],a:0,why:"It grew from about 58.15 lakh to 59.5 lakh people in a year."},
{q:"How can AI ripple to a college student?",o:["Fewer easy first jobs, so new skills matter more","Exams will vanish","Colleges will close tomorrow","It changes nothing"],a:0,why:"Companies give the simple tasks to AI, and look for people who can do more."}
]}
);
