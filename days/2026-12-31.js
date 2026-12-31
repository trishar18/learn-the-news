/* Lessons for 31 Dec 2026, from the news of 29 and 30 Dec. One object per story. */
LESSONS.push(
/* Sources: RBI Financial Stability Report, December 2026 (30 Dec) via The Policy Edge and Millennium Post; loan limits, total size and gold price from Discovery Alert citing RBI rules and MCX prices; RBI and lender actions from PTI in Free Press Journal (21 Dec). Lakshmi and her sums are imagined */
{id:"gold-loan-stress-dec-2026",day:"2026-12-31",cat:"economy",title:"The bangles that lost their weight",tag:"Economy · Gold loans · RBI",mins:4,
hook:"The gold did not change. Only its price did.",
teach:"Explain to a friend how a gold loan works, and why a fall in the gold price can hurt someone who did nothing wrong.",
scenes:[
{t:"quote",text:"She counted the bangles twice. All four were still there, on paper.",say:[
["Lakshmi runs a small tiffin shop in Madurai.","soft"],
["Last January, she needed money for a new stove. So she took four gold bangles to a lender.","warm"],
["This month, her phone rang. Your gold is not enough any more, they said. But she had not touched it.","serious"]]},
{t:"flow",n:[["coin","You leave your gold with a lender"],["bank","You get a part of its value as a loan"],["rupee","You pay back, with interest"],["home","Your gold comes home"]],say:[
["How does a gold loan work?","wonder"],
["You leave your gold with a bank, or a loan company.","warm"],
["They give you a part of its value. For small loans, up to *85 rupees* for every 100 rupees of gold.","warm"],
["You pay back, with interest.","warm"],
["And your gold comes home. If you cannot pay, the lender can sell it.","serious"]]},
{t:"bars",b:[["₹1.81 lakh","January peak",100],["₹1.25 lakh","Late December",69]],max:145,note:"Price of 10 grams of gold in India in 2026, rounded.",say:[
["In January, gold was at its highest ever. About 1.81 lakh rupees for 10 grams.","bright"],
["Then it fell, and fell. Now it is about *1.25 lakh*.","serious"],
["That is about 30 percent less, in one year.","serious"]]},
{t:"bars",b:[["1 lakh","Gold then",100],["85,000","Her loan",85],["70,000","Gold now",70]],max:145,note:"In rupees. A made-up example, to show the sums.",say:[
["Now do Lakshmi's sums.","wonder"],
["In January, her bangles were worth 1 lakh.","warm"],
["She got a loan of 85,000.","warm"],
["Today, the same bangles are worth about 70,000. The loan is now *bigger than the gold*.","serious"]]},
{t:"hbars",unit:"%",b:[["Loan companies",7.8],["Private banks",2.7],["Public banks",0.6]],say:[
["Yesterday, the RBI gave its big health report on our money system. It looked closely at gold loans.","warm"],
["At loan companies, almost *8 of every 100 rupees* lent on gold is one to three months late.","serious"],
["At private banks, under 3.","warm"],
["At public banks, less than 1. So the trouble sits mostly in one corner.","bright"]]},
{t:"w5",title:"The system",r:[["What","RBI warns of stress in gold loans"],["Why now","Loans grew 51% in a year, then gold fell"],["How","Gold falls → loan too big → late payments"],["Hit most","Small shops and families with uneven income"],["Why there","They borrowed most when gold was dearest"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? The RBI warns of stress in gold loans.","serious"],
["*Why now*? These loans grew 51 percent in a year. And then gold fell.","warm"],
["*How*? Gold falls. The loan becomes too big for the gold. And payments come late.","serious"],
["*Hit most*? Small shops, and families whose income goes up and down.","serious"],
["*Why there*? Many borrowed when gold was at its dearest.","soft"]]},
{t:"sys",core:"Gold price: down about 30%",r:[["home","Families","Pay or pledge","85% limit"],["bank","Lenders","Late loans","2.1% bad"],["chart","Investors","Shares fell","Muthoot −35%"],["scale","Whole system","Still safe","7.7% of loans"]],say:[
["Now watch it ripple outward.","wonder"],
["*Families* are asked to pay some money back, or leave more gold.","serious"],
["*Lenders* see more bad loans. At loan companies, 2.1 percent. It almost doubled in three months.","serious"],
["*Investors* felt it too. Shares of Muthoot Finance, a big gold lender, fell about 35 percent this year.","warm"],
["But the *whole system* is still safe, the RBI says. Gold loans are under 8 percent of all loans.","bright"]]},
{t:"w5",title:"Who's acting",r:[["RBI","Asks lenders to check each top-up with care"],["Lenders","Calling borrowers before they sell any gold"],["Government","Asked banks to go slow on gold auctions"],["You","Borrow less than the limit. Keep some space"],["Example","Lakshmi pays ₹5,000 early, and keeps talking"]],say:[
["So who is doing what?","warm"],
["The *RBI* wants lenders to be careful with top-ups. A top-up is more money, on the same gold. At loan companies, 9 of 10 top-ups had no new gold behind them.","serious"],
["*Lenders* are calling people first, before they sell any gold.","warm"],
["The *government* has asked banks to go slow on auctions.","warm"],
["And *you*? If you must borrow on gold, take less than the limit. Leave some space, for a bad year.","bright"],
["For example, Lakshmi pays 5,000 rupees early. And she keeps talking to her lender. Silence is what costs the most.","soft"]]},
{t:"quote",text:"The gold did not change. Only its price did.",say:[
["So remember Lakshmi, and her four bangles.","soft"],
["The gold did not change. Only its *price* did.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["In a gold loan, you leave gold with a lender and get a part of its value.","Gold loans in India grew 51.3% in a year, but gold's price fell about 30% from its January peak.","At loan companies, 7.8% of gold loans are one to three months late. At public banks, only 0.6%.","The RBI says it is not a danger to the whole system today, but it is an early warning."],
quiz:[
{q:"What do you leave with the lender in a gold loan?",o:["Your gold","Your house keys","Your salary slip only","Nothing"],a:0,why:"The gold stays with the lender until you pay back the loan."},
{q:"Why did Lakshmi's lender call her?",o:["Her gold is now worth less than her loan","She lost a bangle","She paid too early","Gold became too heavy"],a:0,why:"The price of gold fell about 30%, but her loan stayed almost the same."},
{q:"Where are late gold loans the highest?",o:["Loan companies","Public banks","Private banks","Post offices"],a:0,why:"7.8% at loan companies, against 0.6% at public banks."},
{q:"What is a top-up without new gold?",o:["More loan on the same gold","A free bangle","A lower price","A bank holiday"],a:0,why:"It is risky, because the same gold now has to cover a bigger loan."},
{q:"How did falling gold ripple to investors?",o:["Shares of gold lenders fell","Investors got free gold","Share markets closed","Nothing happened"],a:0,why:"Muthoot Finance shares fell about 35% this year."}
]},

/* Sources: US Fed minutes of 8-9 December meeting (30 Dec) via Quartz, The National and Reuters (WTAQ); projections and inflation from The National; core inflation, growth and neutral rate from Reuters; US 10-year yield from Rio Times (30 Dec); rupee from HDFC Sky (30 Dec). The student is imagined */
{id:"fed-minutes-dec-2026",day:"2026-12-31",cat:"economy",title:"The diary of a very careful room",tag:"World · US Fed · Interest",mins:4,
hook:"A quiet room in Washington can change a fee in Pune.",
teach:"Explain to a friend why America's central bank wants loans to cost more, and how that reaches a family in India.",
scenes:[
{t:"quote",text:"Nineteen people sat around one table. Three weeks later, we read what they said.",say:[
["In Pune, Aditi's brother studies in America. Every six months, her family sends his fee.","soft"],
["Last night, a kind of diary was opened in Washington.","wonder"],
["It has no names. But every family that pays in dollars should know what it said.","serious"]]},
{t:"flow",n:[["fire","Prices rise too fast"],["bank","The central bank makes loans costlier"],["cart","People borrow and spend less"],["snow","Prices cool down"]],say:[
["First, what does this room do?","wonder"],
["When prices rise too fast, it has to act.","serious"],
["The US Fed, America's RBI, makes loans costlier.","warm"],
["So people and companies borrow less, and spend less.","warm"],
["And slowly, prices cool down.","bright"]]},
{t:"hero",ic:"bank",big:"4 to 4.25%",sub:"America's main interest rate, after the rise on 9 December",say:[
["On the 9th of December, the Fed raised its rate, by a quarter of a percent.","warm"],
["It is now *4 to 4.25 percent*. Everyone who had a vote said yes.","serious"],
["Now the notes of that meeting are out. They are called the *minutes*.","warm"]]},
{t:"bars",b:[["3.8%","Prices now",100],["2%","The goal",53]],max:145,note:"How fast US prices rose in November 2026, against the Fed's goal.",say:[
["Why are they worried?","wonder"],
["Prices in America are rising at 3.8 percent. The fastest in almost three years.","serious"],
["Their goal is only *2*. And they have missed it for more than five years.","serious"]]},
{t:"bars",b:[["3.7%","2026",100],["2.4%","2027",65],["2.2%","2028",59]],max:145,note:"The Fed's own guess for price rise, made in December.",say:[
["So what did the diary say?","wonder"],
["*Almost all* of them think the rate must go up more. A couple even liked a bigger jump, of half a percent.","serious"],
["They hope price rise falls to 2.4 percent next year.","warm"],
["And 2.2 the year after. Close to the goal. But not there yet.","soft"]]},
{t:"w5",title:"The system",r:[["What","Almost all Fed officials see more rate rises"],["Why now","US prices up 3.8%, far above the 2% goal"],["How","Rate up → dollar strong → rupee under stress"],["Hit most","Anyone who borrows, or pays in dollars"],["Why there","World trade, oil and fees are paid in dollars"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? Almost all Fed officials see more rate rises coming.","serious"],
["*Why now*? Prices are up 3.8 percent. Building for A I, import taxes and costly energy all push them.","warm"],
["*How*? When America pays more interest, money moves there. The dollar gets strong. The rupee feels stress.","serious"],
["*Hit most*? Anyone who borrows. And anyone who pays in dollars.","serious"],
["*Why there*? Because oil, trade and foreign fees are mostly paid in dollars.","soft"]]},
{t:"sys",core:"US rate: now 4 to 4.25%",r:[["rupee","Rupee","Weaker","93.67 a dollar"],["globe","The Gulf","Copies the Fed","+0.25 to 0.50"],["bank","US loans","Cost more","10-year 5.07%"],["cap","Students","Dearer fees","₹18.7 lakh"]],say:[
["Now watch it ripple outward.","wonder"],
["The *rupee* closed near 93.67 for one dollar yesterday. A little weaker.","serious"],
["The *Gulf* countries copy the Fed, because their money is tied to the dollar. Kuwait went up by half a percent.","warm"],
["*US loans* cost more. Even the government there pays about 5 percent, to borrow for ten years.","serious"],
["And *students*? A fee of 20,000 dollars is now about 18.7 lakh rupees. Each time the dollar goes up by one rupee, that fee grows by 20,000 rupees.","serious"]]},
{t:"w5",title:"Who's acting",r:[["US Fed","Meets next on 26 and 27 January"],["RBI","Its own loan rate is 6%, after a rise this month"],["Markets","Expect one more small US rise in January"],["You","Paying in dollars? Plan with a small cushion"],["Example","Aditi's family saves for ₹95 a dollar"]],say:[
["So who is doing what?","warm"],
["The *Fed* meets next on the 26th and 27th of January.","warm"],
["The *RBI* raised its own rate to 6 percent this month. That also helps the rupee.","warm"],
["*Markets* expect one more small rise in January.","warm"],
["And *you*? If your family pays in dollars, plan with a small cushion.","bright"],
["For example, Aditi's family saves as if a dollar costs 95 rupees. If it costs less, the rest is a happy surprise.","soft"]]},
{t:"quote",text:"A quiet room in Washington can change a fee in Pune.",say:[
["So remember Aditi, doing sums at the kitchen table.","soft"],
["A quiet room in Washington... can change a *fee* in Pune.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["The US Fed raised its rate to 4 to 4.25% on 9 December 2026.","Its meeting notes, called minutes, show almost all officials expect more rate rises.","US prices rose 3.8% in November, while the goal is 2%.","High US rates make the dollar strong, so fees, oil and loans in dollars cost Indians more."],
quiz:[
{q:"What are the Fed's minutes?",o:["Notes of what was said in its meeting","A clock","A list of banks","A new tax"],a:0,why:"They come out three weeks after each meeting, without names."},
{q:"Why does the Fed want loans to cost more?",o:["To cool down rising prices","To help shops sell more","To make oil free","To stop people studying"],a:0,why:"US prices rose 3.8% in November. The goal is 2%."},
{q:"What did almost all officials say?",o:["More rate rises are likely","Rates should be zero","The Fed should close","Prices are too low"],a:0,why:"A couple of them even saw a case for a bigger, half-percent rise."},
{q:"Why did Gulf countries raise rates too?",o:["Their money is tied to the dollar","They like the number four","They had no choice of banks","It was a holiday"],a:0,why:"When a currency is tied to the dollar, its rates usually follow the Fed."},
{q:"How does a strong dollar ripple to an Indian student abroad?",o:["The same fee costs more rupees","The fee disappears","Exams become easier","The rupee becomes the dollar"],a:0,why:"For a $20,000 fee, each extra rupee per dollar adds ₹20,000."}
]},

/* Sources: closing levels, 30 Dec: HDFC Sky and Marketcalls; year review, lows, sector returns: ANI data via NewsOrbiter (31 Dec); buying and selling 1 Jan to 18 Dec (provisional exchange cash-market data), SIP and ownership numbers (AMFI, NSE) from HDFC Sky (24-26 Dec). Depository data for foreign investors gives a different total. Farhan and his sums are imagined */
{id:"market-year-2026",day:"2026-12-31",cat:"investors",title:"The first red year in eleven",tag:"Investors · Share market · 2026",mins:4,
hook:"The market is a road with hills. Do not judge it from one valley.",
teach:"Explain to a friend why the share market fell in 2026, and who kept buying while others sold.",
scenes:[
{t:"quote",text:"He opened the app on the last day of the year. It was red.",say:[
["Farhan got his first job last year, in Lucknow.","soft"],
["Every month, he puts 2,000 rupees in a mutual fund. His friends said, it always goes up.","warm"],
["Today is the last day of 2026. He opens the app. And it is red.","serious"]]},
{t:"bars",b:[["85,221","End of 2025",100],["81,546","30 Dec 2026",96]],max:145,note:"The Sensex, which follows 30 big Indian companies.",say:[
["The Sensex follows 30 of India's biggest companies.","warm"],
["It began the year near 85,200. Yesterday, it closed near 81,500.","serious"],
["That is about *4 percent* down. If today brings no big surprise, it is the first falling year since 2015.","serious"]]},
{t:"line",p:[["January","Nifty is at its top, 26,329"],["March","War in Iran. Down 11.3% in one month"],["8 October","After an RBI rate rise. The low, 22,232"],["November","Foreign money returns. Up 13.4%"],["30 December","Closes at 25,079"]],say:[
["Now ride through the year with me, on the Nifty.","wonder"],
["*January*. The top of the hill.","bright"],
["*March*. War in Iran, and costly oil. The market fell 11 percent in one month.","serious"],
["*October*. The RBI made loans costlier. The market touched its lowest point.","serious"],
["*November*. Oil got cheaper, and foreign money came back. Up 13 percent.","bright"],
["And *yesterday*, it slipped again. A long ride, to end a little below the start.","soft"]]},
{t:"bars",b:[["6.69","Indian funds bought",100],["3.03","Foreign funds sold",45]],max:145,note:"In lakh crore rupees, net, 1 January to 18 December 2026. Early exchange data.",say:[
["So who sold, and who bought?","wonder"],
["Indian funds and insurers bought shares worth *6.7 lakh crore*, more than they sold.","bright"],
["Foreign funds sold 3 lakh crore, more than they bought.","serious"],
["Without Farhan, and crores of people like him, the fall could have been deeper.","warm"]]},
{t:"hbars",unit:"%",b:[["Medicine makers",38.8],["Health care",30.9],["Daily goods",-14],["IT companies",-15.9]],say:[
["And not everything was red.","wonder"],
["*Medicine makers* went up almost 39 percent.","bright"],
["*Health care* companies, 31.","bright"],
["*Daily goods*, like soap and biscuits, fell 14.","serious"],
["And *I T companies* fell 16. People feared that A I would take their work.","serious"]]},
{t:"w5",title:"The system",r:[["What","Sensex down about 4%, first fall since 2015"],["Why now","War, costly oil and higher interest rates"],["How","Oil up → prices up → rates up → shares down"],["Hit most","IT, daily goods, and people who sold in fear"],["Why there","Slow growth and fear of AI hit their profits"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? The Sensex is down about 4 percent. The first fall since 2015.","serious"],
["*Why now*? War, costly oil, and higher interest rates.","warm"],
["*How*? Oil goes up. Then prices, and then rates. And shares come down.","serious"],
["*Hit most*? I T and daily goods. And people who sold in fear, in October.","serious"],
["*Why there*? Costs were high, and A I made buyers nervous about I T.","soft"]]},
{t:"sys",core:"Sensex 2026: about −4%",r:[["person","Savers","Keep going","₹31,965 crore"],["globe","Foreigners","Own less","14.7% share"],["chart","Indian funds","Own more","19.6% share"],["rocket","New IPOs","Harder to sell","22 startups"]],say:[
["Now watch it ripple outward.","wonder"],
["*Savers* did not run. In November alone, monthly plans brought in almost 32,000 crore.","bright"],
["*Foreign funds* now own 14.7 percent of our market. The lowest in 21 years.","serious"],
["*Indian funds and insurers* own 19.6 percent. We hold more of our own companies.","bright"],
["And *new companies* found it harder to sell shares at high prices. Remember our story of 22 startups, more weddings, but smaller feasts?","warm"]]},
{t:"w5",title:"Who's acting",r:[["RBI","Loan rate at 6%, to calm prices"],["Foreign funds","Came back in Nov with a record buy"],["Families","Hold about 10 crore monthly plans"],["You","Never invest money you need within 5 years"],["Example","Farhan's ₹2,000 buys more when prices fall"]],say:[
["So who is doing what?","warm"],
["The *RBI* has its rate at 6 percent, to calm prices. Shares feel that weight.","warm"],
["*Foreign funds* came back in November, with a record month.","bright"],
["*Families* hold almost 10 crore monthly plans.","warm"],
["And *you*? A simple rule many people use. Do not put money in shares if you need it within five years.","serious"],
["For example, at 100 rupees a piece, Farhan's 2,000 buys 20 pieces. At 80 rupees, it buys 25. A fall is sad for old money. But new money buys more.","soft"]]},
{t:"quote",text:"The market is a road with hills. Do not judge it from one valley.",say:[
["So remember Farhan, looking at a red screen on the last day of the year.","soft"],
["The market is a road with hills. Do not judge it... from one *valley*.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["The Sensex is down about 4% in 2026, heading for its first yearly fall since 2015.","War, costly oil and higher interest rates pushed shares down.","Foreign funds sold, but Indian funds bought ₹6.69 lakh crore, helped by monthly saving plans.","Medicine makers rose almost 39%, while IT companies fell about 16%."],
quiz:[
{q:"How did the Sensex do in 2026, up to 30 December?",o:["Down about 4%","Up 40%","Down 50%","No change at all"],a:0,why:"It went from about 85,221 to 81,546."},
{q:"Who bought while foreign funds sold?",o:["Indian funds and insurers","Nobody","Only the RBI","School students"],a:0,why:"They bought ₹6.69 lakh crore more than they sold, up to 18 December."},
{q:"Which group of companies did best?",o:["Medicine makers","IT companies","Soap and biscuit makers","All the same"],a:0,why:"The pharma index rose 38.8% in the year."},
{q:"Farhan puts ₹2,000 every month. When prices fall, he gets...",o:["More pieces for the same money","Fewer pieces","No pieces","A refund"],a:0,why:"At ₹100 he gets 20 pieces. At ₹80 he gets 25."},
{q:"How did the year ripple into who owns our companies?",o:["Indian funds own more, foreigners less","Foreigners own everything","Nobody owns them now","Only founders can own shares"],a:0,why:"Foreign funds hold 14.7%, a 21-year low. Indian funds and insurers hold 19.6%."}
]},

/* Sources: IRDAI decision of 29 Dec via Business Standard; FY26 premiums by type from CareEdge Ratings; November 2026 premiums from General Insurance Council data via Lapaas Voice (10 Dec); share of GDP from PIB (Swiss Re figures, FY2024-25). Shares of premium are worked out from the CareEdge table. The people are imagined */
{id:"jio-allianz-insurance-dec-2026",day:"2026-12-31",cat:"industry",title:"The thirtieth umbrella",tag:"Industry · Insurance · India",mins:4,
hook:"An umbrella is bought on a sunny day.",
teach:"Explain to a friend how insurance shares one person's bad day among many people, and why big companies want to sell it in India.",
scenes:[
{t:"quote",text:"The scooter was under the tree. Then the tree was on the scooter.",say:[
["One windy night in Nashik, a tree fell on Ganesh's scooter.","soft"],
["His neighbour's scooter broke too. But the neighbour slept well.","wonder"],
["Same tree. Same night. The only difference was one small piece of paper.","serious"]]},
{t:"flow",n:[["person","100 people each pay a little"],["bank","It goes into one big pot"],["bolt","One person has a bad day"],["home","The pot pays for them"]],say:[
["What is that paper? It is *insurance*.","wonder"],
["A hundred people each pay a little.","warm"],
["The money goes into one big pot.","warm"],
["Then one person has a bad day. A crash, a fire, a hospital bill.","serious"],
["And the pot pays. Everyone hopes they never need it.","soft"]]},
{t:"hero",ic:"doc",big:"30",sub:"general insurance companies in India, after Jio Allianz got its licence on 29 December",say:[
["This week, a new seller got permission. *Jio Allianz*.","bright"],
["Half is owned by Jio Financial, from the Ambani family's group. Half by Allianz, from Germany.","warm"],
["It is now the *30th* company in India allowed to sell general insurance. That means motor, health, fire, crops... but not life.","warm"]]},
{t:"hbars",unit:"%",b:[["Health",40.8],["Cars, bikes",32.2],["Fire",8.2],["Crops",5.7],["Others",13.1]],say:[
["Why do they want to come? Look at the pot. Last year, Indians paid *3.36 lakh crore* into it.","wonder"],
["About 41 of every 100 rupees is for *health*.","warm"],
["32 is for *cars and bikes*.","warm"],
["8 for *fire*.","warm"],
["6 for *crops*.","warm"],
["And 13 for everything else.","warm"]]},
{t:"bars",b:[["₹26,899 cr","Nov 2025",88],["₹30,736 cr","Nov 2026",100]],max:145,note:"What people and companies paid for general insurance in one month.",say:[
["And the pot is growing.","bright"],
["Last November, people paid about 26,900 crore.","warm"],
["This November, *30,700 crore*. About 14 percent more.","bright"],
["But it is still small. All this insurance is worth only about 1 percent of what India makes in a year.","serious"]]},
{t:"w5",title:"The system",r:[["What","Jio Allianz can now sell general insurance"],["Why now","The market is growing, and still small"],["How","New seller → more choice → keener prices"],["Hit most","Older companies, and first-time buyers"],["Why there","They fight for the same car and health plans"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? Jio Allianz can now sell general insurance.","bright"],
["*Why now*? The market is growing, and still small. There is space.","warm"],
["*How*? A new seller means more choice. And maybe keener prices.","warm"],
["*Hit most*? Older companies. And people buying for the first time.","warm"],
["*Why there*? Because they all want the same car and health plans.","soft"]]},
{t:"sys",core:"General insurers: now 30",r:[["person","Buyers","More choice","30 sellers"],["factory","Old firms","Must fight","₹3.36 lakh cr"],["globe","Foreign money","Comes in","50:50 owners"],["phone","Jobs, apps","New work","5 new in 2026"]],say:[
["Now watch it ripple outward.","wonder"],
["*Buyers* get more choice. 30 sellers, in one market.","bright"],
["*Old companies* must fight harder for a pot of 3.36 lakh crore.","serious"],
["*Foreign money* comes in. Allianz owns half of the new company.","warm"],
["And *new work* begins. The regulator has allowed five new companies this year. They need people who sell, check, and answer claims.","bright"]]},
{t:"w5",title:"Who's acting",r:[["IRDAI","The insurance watchdog. Gave 5 licences in 2026"],["Jio, Allianz","Also run a company that insures insurers"],["Older firms","Growing in health, up 27% for health-only firms"],["You","Compare how claims are paid, not only the price"],["Example","Ganesh buys cover for wind and falling trees"]],say:[
["So who is doing what?","warm"],
["*I R D A I* is the insurance watchdog. It gave five licences this year.","warm"],
["*Jio and Allianz* also run a second company. It insures the insurers.","wonder"],
["*Older firms* are growing too. Health-only companies grew about 27 percent, from April to November.","bright"],
["And *you*? Do not only ask, how cheap is it? Ask, how many claims does this company really pay?","serious"],
["For example, Ganesh repaired his scooter with his own savings. Then he bought cover that includes storms. One lesson, one time.","soft"]]},
{t:"quote",text:"An umbrella is bought on a sunny day.",say:[
["So remember Ganesh, under that tree.","soft"],
["An umbrella is bought... on a *sunny* day.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["Insurance is one big pot: many people pay a little, and it helps the few who have a bad day.","Jio Allianz got its licence on 29 December 2026. India now has 30 general insurers.","Indians paid ₹3.36 lakh crore for general insurance last year. Health is the biggest part, about 41%.","It is still only about 1% of GDP, so companies see space to grow."],
quiz:[
{q:"What is the idea behind insurance?",o:["Many pay a little to help the few who lose a lot","One person pays for all","The government pays everything","Nobody ever pays"],a:0,why:"It is one big pot, shared by many people."},
{q:"Who owns Jio Allianz General Insurance?",o:["Jio Financial and Allianz, half each","Only the RBI","Only a German bank","Ganesh"],a:0,why:"It is a 50:50 company between the two."},
{q:"Which part of general insurance is the biggest?",o:["Health","Crops","Fire","Toys"],a:0,why:"Health is about 41% of what people paid in 2025-26."},
{q:"Why do new companies want to enter India?",o:["The market is growing and still small","Nobody needs insurance","It never rains here","All sellers have left"],a:0,why:"Payments grew 14% in November, but general insurance is only about 1% of GDP."},
{q:"How could a 30th seller ripple to buyers?",o:["More choice, and maybe better prices","Insurance becomes illegal","Trees stop falling","Only one plan is left"],a:0,why:"When more sellers fight for you, they must offer something better."}
]},

/* Sources: Ministry of Consumer Affairs / BIS announcement of IS 20328:2026 (30 Dec) via IANS and Bankersadda; milk output from BAHS 2026 (Department of Animal Husbandry and Dairying) via Rural Voice; test results from FSSAI data in a Lok Sabha reply via Rural Voice. Failing a standard can mean low fat or added water, not always danger; figures are provisional. Kamla and Nikhil are imagined */
{id:"milk-traceability-dec-2026",day:"2026-12-31",cat:"policy",title:"The milk that remembers where it came from",tag:"Policy · Food · Dairy",mins:4,
hook:"Trust is good. Trust you can check is better.",
teach:"Explain to a friend what traceability means, and why a QR code on a milk packet could matter to a farmer and to a mother.",
scenes:[
{t:"quote",text:"Before the sun, a bucket. After the sun, a packet. In between, a mystery.",say:[
["At five in the morning, in a village near Jaipur, Kamla milks her buffalo.","soft"],
["Two days later, in Delhi, Nikhil pours milk for his little girl.","warm"],
["He looks at the packet. Where did you come from? The packet does not answer.","wonder"]]},
{t:"bars",b:[["254","India",100],["102","United States",40],["67","Pakistan",26]],max:145,note:"Million tonnes of milk a year. India is for 2025-26, the others for 2024.",say:[
["India makes more milk than any country in the world. *254 million tonnes* a year.","bright"],
["America is second, with about 102.","warm"],
["Pakistan is third, with about 67.","warm"],
["For each Indian, that is almost half a kilo of milk, every day.","wonder"]]},
{t:"meter",label:"Milk and dairy samples that failed a food standard, 2025-26",val:37,max:100,lim:100,limLabel:"all",say:[
["But there is a worry.","serious"],
["Last year, officers tested about 39,000 samples of milk and milk foods. About *37 of every 100* did not meet the standard.","serious"],
["Careful. That does not mean all of it was poison. Often it means too little fat, or added water. Still... it is too many.","warm"]]},
{t:"flow",n:[["person","Kamla's milk is collected"],["factory","The plant gives the batch a number"],["doc","Tests and dates are saved with it"],["phone","You scan a code and see its story"]],say:[
["Yesterday, India announced a new standard for this. The idea is called *traceability*.","bright"],
["Kamla's milk is collected.","warm"],
["The milk plant gives each batch a number.","warm"],
["Its tests and dates are saved with that number.","warm"],
["Then you scan a code on the packet. And the milk tells you its story.","wonder"]]},
{t:"bars",b:[["32%","Organised dairies",47],["68%","Small, loose sellers",100]],max:145,note:"How the milk that is sold in India reaches people.",say:[
["But here is the hard part.","serious"],
["Of the milk that is sold, only 32 percent goes through *organised dairies*. They can print codes.","warm"],
["The other *68 percent* goes through small sellers, a can on a cycle, a shop with a tub. No packet. No code.","serious"]]},
{t:"w5",title:"The system",r:[["What","A new standard to trace milk back to the farm"],["Why now","37% of tested samples failed last year"],["How","Batch number → saved tests → code on packet"],["Hit most","Milk plants first, then farmers and buyers"],["Why there","The plant is where many farms' milk is mixed"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? A new standard, to trace milk back to the farm.","bright"],
["*Why now*? 37 percent of tested samples failed last year.","serious"],
["*How*? A batch number, saved tests, and a code on the packet.","warm"],
["*Hit most*? Milk plants first. Then farmers, and buyers.","warm"],
["*Why there*? Because the plant is where milk from many farms gets mixed.","soft"]]},
{t:"sys",core:"Milk: from farm to QR code",r:[["home","Families","Can check","492 g a day"],["person","Farmers","Proof of good","₹12.96 lakh cr"],["cart","Exports","Easier trust","₹3,592 crore"],["food","Recalls","Pull one batch","not all milk"]],say:[
["Now watch it ripple outward.","wonder"],
["*Families* can check what they drink.","bright"],
["*Farmers* like Kamla get proof that their milk is good. All of India's milk is worth almost 13 lakh crore a year.","bright"],
["*Exports* can grow, because foreign buyers ask for such records. Dairy exports fell 14 percent last year, to about 3,600 crore.","serious"],
["And *recalls* get smaller. If one batch is bad, you pull back that batch. Not every packet in the city.","warm"]]},
{t:"w5",title:"Who's acting",r:[["BIS","Wrote the standard. It is a choice, not a law"],["FSSAI","Food safety rules still apply to everyone"],["Courts, officers","About 11,800 cases last year over bad samples"],["You","Look for the FSSAI number. Boil loose milk"],["Example","Nikhil scans, and reads: tested on Tuesday"]],say:[
["So who is doing what?","warm"],
["*B I S*, the standards office, wrote it. But it is a choice, not a law. Dairies may say yes, or no.","serious"],
["*F S S A I*, the food safety office, keeps its rules. Those are for everyone.","warm"],
["*Officers and courts* took up about 11,800 cases last year.","serious"],
["And *you*? Look for the F S S A I number on the packet. And boil loose milk.","bright"],
["For example, one day Nikhil scans a packet. Tested on Tuesday, it says. He smiles, and pours.","soft"]]},
{t:"quote",text:"Trust is good. Trust you can check is better.",say:[
["So remember Kamla's bucket, and Nikhil's glass.","soft"],
["Trust is good. Trust you can *check*... is better.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["Traceability means you can follow a food back to where it came from.","India's new milk standard, IS 20328:2026, lets dairies link each batch to its tests, even with a QR code.","About 37% of milk and dairy samples failed a food standard in 2025-26.","The standard is voluntary, and 68% of milk sold goes through small sellers, so change will be slow."],
quiz:[
{q:"What does traceability mean?",o:["Following a food back to where it came from","Drawing on paper","Making milk sweeter","Selling milk abroad"],a:0,why:"A batch number links the packet to its farm area, tests and dates."},
{q:"Who makes the most milk in the world?",o:["India","The United States","Pakistan","Brazil"],a:0,why:"India makes about 254 million tonnes a year."},
{q:"If a sample fails, is it always poison?",o:["No, it may have low fat or added water","Yes, always","Only on Sundays","Samples never fail"],a:0,why:"Failing a standard can mean poor quality. It is not always dangerous."},
{q:"Must every dairy follow the new standard?",o:["No, it is a choice","Yes, from today","Only in Delhi","Only for buffalo milk"],a:0,why:"It is voluntary. But FSSAI food safety rules still apply to everyone."},
{q:"How does a batch number help when something goes wrong?",o:["Only the bad batch is pulled back","All milk is thrown away","The farm is closed forever","Nothing can be done"],a:0,why:"You know exactly which packets to stop, so less good milk is wasted."}
]},

/* Sources: Ministry of Education, Department of School Education and Literacy, Year-End Review 2026 (30 Dec) via India Education Diary; state list, learners and literacy rate from The Indian Express via SuperKalam and Vajiram & Ravi (Nov 2026). Shanti is imagined */
{id:"ullas-literacy-dec-2026",day:"2026-12-31",cat:"education",title:"The grandmother who signed her name",tag:"Education · Literacy · India",mins:4,
hook:"It is never too late to read your own name.",
teach:"Explain to a friend what a fully literate state means, and why it does not mean every single person can read.",
scenes:[
{t:"quote",text:"For sixty years, she gave her thumb. This time, she asked for the pen.",say:[
["Shanti is 63. She lives in a hill village in Uttarakhand.","soft"],
["All her life, on every form, she pressed her thumb in blue ink.","warm"],
["This year, at the bank, she said... wait. Give me the pen.","wonder"]]},
{t:"bars",b:[["74%","2011",91],["81.1%","Now",100]],max:145,note:"People in India aged 7 and above who can read and write. 2011 is from the census; the new figure is from a government survey.",say:[
["In 2011, about 74 of every 100 Indians could read and write.","warm"],
["Today, about *81*.","bright"],
["That is good. But turn it around. Almost *one in five* still cannot.","serious"]]},
{t:"flow",n:[["person","A volunteer teaches 5 to 8 adults"],["phone","Lessons come by phone or in person"],["doc","They take a small test"],["cap","They get a certificate"]],say:[
["So there is a programme called *ULLAS*. The word means joy.","bright"],
["A young volunteer, often a student teacher, helps five to eight adults.","warm"],
["The lessons are on a phone, or face to face.","warm"],
["Then there is a small test. Reading, writing, and numbers.","warm"],
["And at the end, a certificate. For some, the first one in their life.","soft"]]},
{t:"hero",ic:"cap",big:"4.15 crore",sub:"adults have taken the reading and numbers test so far. More than 90% passed",say:[
["Yesterday, the education ministry told us how far it has come.","warm"],
["*4.15 crore* adults have taken this test. That is about as many people as live in all of Canada.","wonder"],
["And more than 90 of every 100 passed.","bright"]]},
{t:"hbars",unit:" L",b:[["Madhya Pradesh",20.4],["Rajasthan",18.2],["Odisha",12],["Telangana",7.5],["Maharashtra",6.5]],say:[
["Where are the learners this year?","wonder"],
["*Madhya Pradesh* leads, with more than 20 lakh.","bright"],
["*Rajasthan* has 18 lakh.","bright"],
["*Odisha*, 12.","warm"],
["*Telangana*, seven and a half.","warm"],
["And *Maharashtra*, six and a half.","warm"]]},
{t:"w5",title:"The system",r:[["What","5 more states and UTs are now fully literate"],["Why now","The year-end count came out on 30 December"],["How","Volunteer → lessons → test → certificate"],["Hit most","Older people who missed school, many women"],["Why there","As children, they stayed home to work"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? Five more places are now called fully literate. Uttarakhand, Sikkim, Jammu and Kashmir, Lakshadweep, and Andaman and Nicobar.","bright"],
["*Why now*? The ministry's year-end count came out yesterday.","warm"],
["*How*? A volunteer, some lessons, a test, a certificate.","warm"],
["*Hit most*? Older people who missed school. Many of them are women.","serious"],
["*Why there*? As children, they were kept at home, to work.","soft"]]},
{t:"sys",core:"Literate places: 6 → 11",r:[["bank","Money","Fewer tricks","1 in 5 can't"],["cap","Children","Get help","53 lakh tutors"],["person","Health","Right dose","ages 15+"],["phone","Rights","Fills own form","10-24 January"]],say:[
["Now watch it ripple outward.","wonder"],
["*Money* gets safer. When you can read a bank message, it is harder to trick you.","serious"],
["*Children* get help at home. A grandmother who reads... asks to see the notebook.","warm"],
["*Health* gets better. You can read the medicine box, and take the right dose.","warm"],
["And *rights* come closer. Next month, the census form opens online. She can read the questions herself.","bright"]]},
{t:"w5",title:"Who's acting",r:[["Centre","Runs ULLAS since 2022, for ages 15 and above"],["States","Can say fully literate when they cross 95%"],["Volunteers","About 53 lakh people signed up to teach"],["You","Teach one person. Start with their name"],["Example","Shanti's granddaughter gave her 20 minutes a day"]],say:[
["So who is doing what?","warm"],
["The *centre* has run ULLAS since 2022, for people of 15 and above.","warm"],
["*States* can say, fully literate, when they cross 95 percent. So even there, up to 5 in 100 may still need help.","serious"],
["*Volunteers*. About 53 lakh people have signed up to teach.","bright"],
["And *you*? Teach one person. Start with their own name.","bright"],
["For example, Shanti's teacher was her granddaughter. Twenty minutes a day, after dinner.","soft"]]},
{t:"quote",text:"It is never too late to read your own name.",say:[
["So remember Shanti, with a pen in her hand. The letters were a little shaky. But they were hers.","soft"],
["It is never too late... to read your own *name*.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["About 81% of Indians can now read and write, up from 74% in 2011.","ULLAS teaches people aged 15 and above, with the help of volunteers.","4.15 crore adults have taken its test, and more than 90% passed.","11 states and UTs are called fully literate. That means 95% or more, not every person."],
quiz:[
{q:"Who is the ULLAS programme for?",o:["People aged 15 and above who missed learning to read","Only babies","Only engineers","Only people in cities"],a:0,why:"It gives a second chance to teenagers and adults."},
{q:"What does fully literate mean for a state?",o:["95% or more can read and write","Every single person can","Half the people can","It has many libraries"],a:0,why:"So up to 5 in every 100 may still need help."},
{q:"How many adults have taken the ULLAS test?",o:["4.15 crore","4,150","40 crore","Nobody yet"],a:0,why:"More than 90% of them passed."},
{q:"How many Indians still cannot read and write?",o:["Almost one in five","Almost none","Half","Nine in ten"],a:0,why:"The literacy rate is about 81%, so about 19 in 100 cannot."},
{q:"How does reading ripple to a person's money?",o:["It is harder to cheat them","Their bank closes","Money gets heavier","It makes no difference"],a:0,why:"They can read a bank message or a form before they say yes."}
]}
);
