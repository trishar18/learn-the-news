/* Lessons for 27 Dec 2026, from the news of 26 Dec and the days just before. One object per story. */
LESSONS.push(
/* Sources: RBI (Digital Payments - Customer Protection) Directions, 24 Dec 2026, via Elets BFSI Network and Free Press Journal; UPI data from NPCI via Inc42 (1 Dec); RBI December Bulletin complaints study via Business Today (24 Dec); NPCI August decline rate via The Week (24 Dec). The estimate of stuck payments a day is our own rough sum */
{id:"rbi-failed-payments-dec-2026",day:"2026-12-27",cat:"economy",title:"The hundred rupees for every late day",tag:"Economy · Digital payments · India",mins:4,
hook:"When your money is late, the bank should pay. Not wait for you to beg.",
teach:"Explain to a friend what should happen when a UPI payment fails but the money leaves your account.",
scenes:[
{t:"quote",text:"Money gone. Payment failed. And a queue behind her.",say:[
["Farida is buying medicine in Lucknow. She scans the code. The phone thinks... and thinks.","soft"],
["*Payment failed*. But her bank says the money has gone.","serious"],
["The shopkeeper is waiting. So is the queue. Whose problem is this now?","wonder"]]},
{t:"hero",ic:"phone",big:"82 crore a day",sub:"Average UPI payments every day in November 2026. Worth over ₹1 lakh crore a day",say:[
["First, see how big this system is.","wonder"],
["In November, India made about *82 crore* UPI payments every single day.","bright"],
["Almost all of them simply work. But at this size, even a tiny slip is a crowd.","warm"],
["In August, about 2 in every 1,000 failed for technical reasons. At that rate, some 17 lakh payments could stumble in one day.","serious"]]},
{t:"hbars",unit:"%",b:[["Shop refunds",40.5],["Failed payments",22.9],["ATM cash",16],["Wrong person",11]],say:[
["And what do people complain about? The RBI studied it this month.","wonder"],
["Among digital payment complaints, *refunds* from shops and websites came first. About 40 in every 100.","warm"],
["*Failed payments*, where money did not come back, were 23.","serious"],
["*ATM* cash trouble, 16.","warm"],
["And money sent to the *wrong person*, 11.","soft"]]},
{t:"bars",b:[["1 day","Money sent to a person",20],["5 days","Payment to a shop, or ATM cash",100]],max:145,note:"The longest a bank may take to put your money back, counted after the day of payment.",say:[
["So on the 24th of December, the RBI joined its old rules into one clear rulebook.","bright"],
["If money sent to a *person* gets stuck, it must return by the next day.","warm"],
["For a *shop* payment, or an ATM that gave no cash, within five days.","warm"]]},
{t:"flow",n:[["phone","Payment fails, but money is cut"],["bank","The time limit passes"],["rupee","₹100 for each extra day, on its own"]],say:[
["And if the bank is late?","wonder"],
["The payment fails, but your money is cut.","warm"],
["The time limit passes.","serious"],
["Then the bank must add *100 rupees* for every late day. By itself. You should not have to ask.","bright"]]},
{t:"w5",title:"The system",r:[["What","One rulebook for failed digital payments"],["Why now","Payments grew 21% in a year. So did the need"],["How","Bank is late → bank pays → bank fixes it faster"],["Hit most","People with small balances"],["Why there","A stuck ₹500 can be the week's vegetables"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? One clear rulebook for failed digital payments.","bright"],
["*Why now*? UPI payments grew 21 percent in one year. More payments, more need for care.","warm"],
["*How*? If being late costs the bank money, the bank has a reason to hurry.","warm"],
["*Hit most*? People with small balances.","serious"],
["*Why there*? A stuck 500 rupees can be a week's vegetables.","soft"]]},
{t:"sys",core:"Late refund: ₹100 a day",r:[["home","Families","Get cash back","1 to 5 days"],["bank","Banks","Delay now costs","₹100 a day"],["phone","Apps","Complain inside","1 number"],["cart","Small shops","More trust","24.7 bn/month"]],say:[
["Now watch it ripple outward.","wonder"],
["*Families* know the date their money must return.","bright"],
["*Banks* lose money when they are slow. So they must mend their machines.","serious"],
["Payment *apps* must let you complain inside the same app, and give you a tracking number.","warm"],
["And *small shops* gain, when people trust the scan. India makes almost 25 billion such payments a month.","bright"]]},
{t:"w5",title:"Who's acting",r:[["RBI","Made the rule. It is already in force"],["Banks","Must add the money without being asked"],["Ombudsman","Hears you, free, if a month passes"],["You","Save the screenshot and the reference number"],["Example","Farida's shop refund is 3 days late: ₹300 extra"]],say:[
["So who is doing what?","warm"],
["The *RBI* made the rule. It began at once.","warm"],
["*Banks* must add the money without being asked. We should watch if they really do.","serious"],
["If a month passes with no answer, the RBI *ombudsman* will hear you, for free.","warm"],
["And *you*? Save the screenshot, and the reference number.","bright"],
["For example, if Farida's refund comes three days after the limit, she should also get 300 rupees.","soft"]]},
{t:"quote",text:"When your money is late, the bank should pay. Not wait for you to beg.",say:[
["So remember Farida, and that long, quiet queue.","soft"],
["When your money is late, the *bank* should pay. Not wait for you to beg.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["The RBI put its rules on failed digital payments into one rulebook on 24 December 2026.","Money sent to a person must come back by the next day. Shop and ATM payments, within five days.","After that, the bank owes ₹100 for each late day, without any complaint from you.","If the bank does not solve it in a month, the RBI ombudsman is free to use."],
quiz:[
{q:"What must a bank pay if your refund is late?",o:["₹100 for each late day","₹1 for each late day","Nothing","A new phone"],a:0,why:"It should be added on its own, without you asking."},
{q:"You sent money to a friend and it got stuck. When must it return?",o:["By the next day","In a month","In a year","Never"],a:0,why:"Person-to-person payments get one day. Shop payments and ATM cash get five."},
{q:"Among digital payment complaints, what came first?",o:["Refunds from shops and websites","Broken phones","Fake notes","Slow buses"],a:0,why:"About 40 in every 100 such complaints were about refunds from sellers."},
{q:"What should you always save?",o:["The screenshot and reference number","Your PIN on paper","The shop's bag","Nothing at all"],a:0,why:"They are your proof. Never share or write down your PIN."},
{q:"What is a likely ripple effect of this rule?",o:["Banks have a reason to fix failures faster","UPI will shut down","Shops must close","Cash will be banned"],a:0,why:"When delay costs money, hurrying becomes worth it."}
]},

/* Sources: PTI via The Week and Communications Today (24 Dec) for the offer size, sellers, revenue and profit; Sahyadri Startups' reading of the draft papers for debt, customers, regions, staff and Zinnov market data. The split per ₹100 is our own sum. SEBI has not cleared the offer; no price or date yet */
{id:"quest-global-ipo-dec-2026",day:"2026-12-27",cat:"industry",title:"The engineers behind other people's machines",tag:"Industry · Engineering · IPO · India",mins:4,
hook:"Before you buy a share, ask one thing. Where does my money go?",
teach:"Explain to a friend what an engineering services company does, and the difference between new shares and an offer for sale.",
scenes:[
{t:"quote",text:"Her name is not on the plane. But her work is.",say:[
["Nisha is an engineer in Bengaluru. All day, she tests one small part on a screen.","soft"],
["Somewhere far away, a plane takes off. Her name is not on it.","soft"],
["But a little of her work... is flying.","wonder"]]},
{t:"flow",n:[["plane","A big company needs a part designed"],["person","It hires outside engineers"],["chip","They design, test and send it back"]],say:[
["There is a whole industry like this. It is called *engineering services*.","warm"],
["A company that makes planes, power machines or chips needs something designed.","warm"],
["Instead of hiring everyone itself, it asks an outside team.","warm"],
["That team designs, tests, and sends the work back. *Quest Global* is one of the largest. About 23,000 people.","bright"]]},
{t:"bars",b:[["₹8,499","Year to March 2025",84],["₹10,147","Year to March 2026",100]],max:145,note:"Quest Global's sales, in crore rupees.",say:[
["On the 24th of December, it asked to join the Indian stock market.","bright"],
["The year before last, it sold about 8,500 crore rupees of work.","warm"],
["Last year, over *10,100 crore*. Up 19 percent. And its profit was about 898 crore.","bright"]]},
{t:"bars",b:[["₹45","Goes to the company, as new shares",82],["₹55","Goes to old owners who are selling",100]],max:145,note:"Out of every ₹100 raised in the planned ₹10,766 crore offer.",say:[
["Now the most important picture. Follow the money.","wonder"],
["Out of every 100 rupees raised, about 45 goes *into the company*. These are new shares.","warm"],
["About *55* goes to old owners who are selling, like the investor Carlyle. The company gets none of that.","serious"]]},
{t:"hbars",unit:"%",b:[["Americas",56.4],["Europe",20.7],["India",12.9]],say:[
["And who pays Quest? Mostly people far from India.","wonder"],
["The *Americas* bring 56 percent of its sales.","warm"],
["*Europe*, about 21.","warm"],
["*India*, about 13. So if factories in America slow down, desks in Bengaluru feel it.","serious"]]},
{t:"w5",title:"The system",r:[["What","A ₹10,766 crore share offer is planned"],["Why now","It moved its home from Singapore to India"],["How","New shares → cash → repay loans, buy firms"],["Hit most","Engineers, early investors, new buyers"],["Why there","India has many engineers at a lower cost"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? A planned share offer, of 10,766 crore rupees.","bright"],
["*Why now*? This year it moved its legal home, from Singapore to India.","warm"],
["*How*? New shares bring cash. Most of that will help repay loans abroad. Some may buy other firms.","warm"],
["*Hit most*? Its engineers, its early investors, and new buyers.","serious"],
["*Why there*? India has many skilled engineers, at a lower cost than America.","soft"]]},
{t:"sys",core:"₹10,766 crore share offer",r:[["person","Engineers","More design jobs","23,451 people"],["dollar","Rupee","Sales in dollars","56% Americas"],["scale","Lenders","Get paid back","₹2,941 cr"],["globe","Early owners","Take cash out","₹5,966 cr"]],say:[
["Now watch it ripple outward.","wonder"],
["*Engineers*. If the world sends out more design work, India can win more of these jobs.","bright"],
["The *rupee*. When it is weak, each dollar earned abroad becomes more rupees here.","warm"],
["*Lenders* get paid. About 2,941 crore is meant for loans in its units abroad.","warm"],
["And *early owners* take cash out. That is normal. But a buyer should know it.","serious"]]},
{t:"w5",title:"Who's acting",r:[["SEBI","Checks the papers. No date or price yet"],["Quest","Must say clearly how it will use the money"],["Customers","Top 10 bring 46% of sales. Losing one would hurt"],["You","Read where the money goes, before the price"],["Example","Nisha asks her friend: who is selling, and why?"]],say:[
["So who is doing what?","warm"],
["*SEBI*, the market watchdog, is checking the papers. There is no date, and no price yet.","warm"],
["*Quest* must say clearly how it will use the money.","warm"],
["Its top ten *customers* bring 46 percent of sales. Losing even one would hurt.","serious"],
["And *you*? Read where the money goes, before you look at the price.","bright"],
["For example, when a friend says, everyone is buying, Nisha asks. Who is selling? And why?","soft"]]},
{t:"quote",text:"Before you buy a share, ask one thing. Where does my money go?",say:[
["So remember Nisha, and the plane without her name.","soft"],
["Before you buy a share, ask one thing. *Where does my money go*?","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["Quest Global designs and tests parts for makers of planes, energy machines, vehicles and chips.","It filed papers on 24 December for a share offer of up to ₹10,766 crore.","About ₹45 of every ₹100 goes to the company. About ₹55 goes to old owners who are selling.","Sales rose 19% to ₹10,147 crore, but over half comes from the Americas and 46% from just ten customers."],
quiz:[
{q:"What does an engineering services company do?",o:["Designs and tests things for other companies","Sells vegetables","Runs trains","Prints money"],a:0,why:"Big makers of planes, machines and chips give it some of their design work."},
{q:"In this offer, who gets the bigger share of the money?",o:["Old owners who are selling","The company","The government","The engineers"],a:0,why:"About ₹55 of every ₹100 goes to selling owners. That is called an offer for sale."},
{q:"Where does most of its business come from?",o:["The Americas","India","Africa","Australia"],a:0,why:"About 56% of sales come from there, and only about 13% from India."},
{q:"Why is it a risk that ten customers bring 46% of sales?",o:["Losing one would hurt a lot","They pay in gold","They are all in one city","It is not a risk"],a:0,why:"When a few buyers matter so much, one goodbye can shake the whole company."},
{q:"If American factories cut spending, what could ripple to India?",o:["Less design work for engineers here","More rain","Free flights","Cheaper milk"],a:0,why:"The desks are in India, but many of the bills are paid abroad."}
]},

/* Sources: PTI via The Week (24 Dec), Inc42 (24 Dec) and YourStory (Dec) for Shoffr; Entrackr weekly report 21-26 Dec for startup funding. The dispute is before the company law tribunal; nothing has been decided */
{id:"shoffr-shutdown-dec-2026",day:"2026-12-27",cat:"investors",title:"The last ride of a lovely cab",tag:"Investors · Startups · India",mins:4,
hook:"Customers can love you. But only cash keeps the wheels turning.",
teach:"Explain to a friend why a cab company that people liked had to stop, using the word cash flow.",
scenes:[
{t:"quote",text:"Clean car. Quiet ride. Then one morning, no car came.",say:[
["Rohan flies often from Bengaluru. He always booked the same electric cab. Clean. Quiet. On time.","soft"],
["One day this December, his booking was cancelled. And his money came back.","serious"],
["Not because the driver was late. Because the *company* had stopped.","soft"]]},
{t:"hero",ic:"person",big:"115 customers",sub:"put in $1.1 million together in March 2024, because they loved the service",say:[
["The company was called *Shoffr*. It began in November 2022.","warm"],
["People loved it so much that 115 of its own customers invested in it.","bright"],
["It was once valued at about 100 crore rupees. So what went wrong?","wonder"]]},
{t:"flow",n:[["plane","March: it leases 70 more cars"],["scale","April: a new road tax on electric cars"],["cart","June: tries Hyderabad, but few riders come"],["coin","July: looks for money, and finds none"]],say:[
["Follow the year 2026, step by step.","soft"],
["In *March*, it agreed to lease 70 cars. They were registered in another state.","warm"],
["In *April*, Karnataka put road tax on all electric cars. The sums stopped working in Bengaluru.","serious"],
["In *June*, it took them to Hyderabad. Even with discounts, not enough people rode. It gave the cars back, and lost its deposit.","serious"],
["In *July*, it went looking for new money. It did not find it.","soft"]]},
{t:"meter",label:"Cars it could still run by the end of November, out of every 100. At most",val:50,max:100,lim:100,limLabel:"all",say:[
["Now see what running out of cash looks like.","serious"],
["By the end of November, it could run only *40 to 50* of every 100 cars.","serious"],
["A parked car earns nothing. But its bills do not sleep.","soft"],
["There was also a fight between shareholders. It is in a tribunal, and not decided yet.","warm"]]},
{t:"bars",b:[["$340 mn","14 to 19 December",100],["$198 mn","21 to 26 December",58]],max:145,note:"Money raised by Indian startups, week by week. Counted by Entrackr.",say:[
["And is money hard to find for everyone? It moves up and down.","wonder"],
["In the week before Christmas, Indian startups raised 340 million dollars.","warm"],
["Last week, about *198 million*. Down 42 percent. Holiday weeks are often slow.","serious"]]},
{t:"w5",title:"The system",r:[["What","Shoffr stopped its cabs in Delhi and Bengaluru"],["Why now","Cash ran out, and no new investor came"],["How","Fewer cars → late rides → less money → fewer cars"],["Hit most","Drivers, regular riders, small investors"],["Why there","Cars cost money every day, even when parked"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? Its cabs stopped in Delhi on the 1st of December, and in Bengaluru on the 6th.","serious"],
["*Why now*? The cash ran out, and no new investor came.","warm"],
["*How*? Fewer cars meant poorer service. Then less money. Then even fewer cars. A circle, going down.","serious"],
["*Hit most*? Drivers, regular riders, and those who invested with love.","soft"],
["*Why there*? A car costs money every day. Even when it is parked.","soft"]]},
{t:"sys",core:"Two cities, zero cabs left",r:[["person","Drivers","Must find work","2 cities"],["bolt","Rivals","Buy its cars","40+ cars sold"],["coin","Small backers","May lose money","115 people"],["chart","Investors","Get choosier","$198 mn week"]],say:[
["Now watch it ripple outward.","wonder"],
["*Drivers* must find new work.","serious"],
["*Rivals* grow. Another company has already bought over 40 of its cars.","warm"],
["*Small backers*, those loyal customers, may lose what they put in.","soft"],
["And *investors* choose more carefully. Yet cab fleet firms still raised almost 38 million dollars this year, nearly 90 percent more than last year.","bright"]]},
{t:"w5",title:"Who's acting",r:[["Shoffr","Says refunds were processed. Tells others to call"],["Tribunal","Next hearing on the owners' fight is in January"],["Rivals","Bigger fleets are adding cars and riders"],["You","Know which money you could afford to lose"],["Example","Rohan now keeps a second cab app ready"]],say:[
["So who is doing what?","warm"],
["*Shoffr* says refunds are done. Anyone still waiting should contact it.","warm"],
["The *tribunal* hears the owners' fight again in January.","warm"],
["*Rivals* with deeper pockets are adding cars.","warm"],
["And *you*? If you ever invest in a startup, use only money you could afford to lose.","bright"],
["For example, Rohan loved one cab app. Now, for early flights, he keeps two.","soft"]]},
{t:"quote",text:"Customers can love you. But only cash keeps the wheels turning.",say:[
["So remember Rohan, and the cab that never came.","soft"],
["Customers can love you. But only *cash* keeps the wheels turning.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["Shoffr, an electric cab startup, stopped in Delhi and Bengaluru in December 2026.","A new road tax, weak demand in Hyderabad, an owners' dispute and no fresh money all hit in one year.","By the end of November it could run only 40% to 50% of its cars.","Indian startups raised about $198 million last week, 42% less than the week before."],
quiz:[
{q:"What finally stopped Shoffr?",o:["It ran out of cash","Nobody liked it","Its cars were too slow","It was never real"],a:0,why:"Riders liked it. But bills came every day, and new money did not."},
{q:"How did 115 customers show their love?",o:["They invested in the company","They drove the cabs","They bought petrol","They wrote a song"],a:0,why:"They were part of a $1.1 million round in March 2024."},
{q:"What changed in Karnataka in April 2026?",o:["Road tax on all electric cars","Cabs were banned","Roads were closed","Petrol became free"],a:0,why:"Its newly leased cars, registered in another state, no longer made sense in Bengaluru."},
{q:"Why is a parked cab a problem?",o:["It costs money but earns nothing","It gets lonely","It uses more power","It is not a problem"],a:0,why:"Lease, parking and pay go on, even when no rider comes."},
{q:"What was a ripple effect for rivals?",o:["One bought over 40 of its cars","They all closed too","They stopped charging","They left India"],a:0,why:"When one company falls, others pick up its cars, and perhaps its riders."}
]},

/* Sources: PTI via Millennium Post (25 Dec) and Business Standard (24 Dec) on the Cabinet approval, citing sources and RBI data; treaty counts and FDI flows for 2025-26 from Surjit Bhalla's column via Business Today (2 Oct). Two counts of net FDI exist ($6.95 bn and $7.65 bn), so we say about $7 bn. The treaty text has not been published */
{id:"model-investment-treaty-dec-2026",day:"2026-12-27",cat:"policy",title:"A promise to the guest who builds a factory",tag:"Policy · Foreign investment · India",mins:4,
hook:"Money goes where a promise is easy to trust.",
teach:"Explain to a friend what an investment treaty is, and why India is making its rules softer now.",
scenes:[
{t:"quote",text:"Come, build here, they said. And if we fight? He asked.",say:[
["Daniel runs a machine company in Leeds, in England. He wants to build a factory in Gujarat.","soft"],
["Everyone is warm. Tea. Smiles. Land papers.","warm"],
["Then he asks one quiet question. If we ever disagree... who will decide, and *how long* will it take?","wonder"]]},
{t:"flow",n:[["factory","A foreign company invests here"],["doc","A treaty promises fair treatment"],["scale","If they fight, a neutral panel can decide"]],say:[
["The answer sits in a paper called an *investment treaty*. It is a promise between two countries.","warm"],
["A company from there builds here.","warm"],
["The treaty promises that it will be treated fairly. And our companies get the same promise there.","bright"],
["If there is a fight, a neutral panel outside both countries can decide.","warm"]]},
{t:"bars",b:[["73","Treaties in force, 2015",100],["8","By 2021, and for years after",11]],max:145,note:"India's investment treaties in force.",say:[
["India once had *73* such treaties in force.","warm"],
["Then some foreign companies took India to panels abroad, like Vodafone, over tax. So India wrote a stricter model, and ended most old treaties.","serious"],
["By 2021, only *eight* were left.","serious"]]},
{t:"bars",b:[["5 years","The old model rule",100],["3 years","In deals with UAE and Israel",60]],max:145,note:"Time a foreign company must first spend in Indian courts.",say:[
["The hardest rule was about waiting.","wonder"],
["A company had to fight in Indian courts for *five years*, before going to a panel outside.","serious"],
["For the UAE and Israel, India agreed to three.","warm"],
["On the 24th of December, the Cabinet approved a softer model. Now each country can bargain for a *shorter* wait.","bright"]]},
{t:"hbars",unit:"",b:[["Came in",94.5],["Taken back",-53.6],["Indian firms sent out",-33.3]],say:[
["Why now? Look at last year's foreign investment, in billion dollars.","wonder"],
["*94.5 billion* came in. That sounds wonderful.","bright"],
["But foreign companies took back about 54.","serious"],
["And Indian companies invested 33 outside. So what stayed was only about *7 billion*. A few years ago, it was about 40.","serious"]]},
{t:"w5",title:"The system",r:[["What","Cabinet cleared a softer investment treaty model"],["Why now","Net foreign investment fell to about $7 billion"],["How","Shorter wait → more trust → more factories, maybe"],["Hit most","Foreign builders, and Indian firms going abroad"],["Why there","A factory is a 20-year bet. Trust matters"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? The Cabinet cleared a softer model for these treaties.","bright"],
["*Why now*? The foreign investment that stays has become very small.","serious"],
["*How*? A shorter wait can build trust. Trust can bring factories. *Can*. It is not certain.","warm"],
["*Hit most*? Foreign builders. And Indian firms going abroad, who get the same shield.","warm"],
["*Why there*? A share can be sold in a second. A factory is a bet for 20 years.","soft"]]},
{t:"sys",core:"5-year wait → shorter",r:[["factory","Jobs","More plants, if it works","$94.5 bn came"],["rupee","Rupee","Steadier dollars","~$7 bn stayed"],["scale","Taxpayers","Could face claims","risk"],["bank","State banks","May open more","20% → 49%"]],say:[
["Now watch it ripple outward.","wonder"],
["*Jobs*. A factory brings work for guards, drivers, cooks and engineers.","bright"],
["The *rupee*. Money in factories does not run away overnight. So it steadies the rupee.","warm"],
["But *taxpayers* carry a risk. If India loses such a case, the public pays.","serious"],
["And *state banks*. The same day, a bill came to let foreigners own up to 49 percent of them, up from 20.","warm"]]},
{t:"w5",title:"Who's acting",r:[["Cabinet","Approved the model. The text is not public yet"],["Trade teams","Talking to UK, Oman, Qatar, Canada, Australia"],["Critics","Say: protect the right to make our own laws"],["You","Watch for the first treaty signed on this model"],["Example","Daniel asks for the waiting time in writing"]],say:[
["So who is doing what?","warm"],
["The *Cabinet* approved the model. But the full text is not public yet.","warm"],
["*Trade teams* are talking to at least five countries. The UK, Oman, Qatar, Canada and Australia.","warm"],
["Careful voices say, keep our right to make our own laws. That was the reason for the strict rule.","serious"],
["And *you*? Watch for the first treaty signed on this new model.","bright"],
["For example, Daniel will not only ask, am I welcome? He will ask, how many years? In writing.","soft"]]},
{t:"quote",text:"Money goes where a promise is easy to trust.",say:[
["So remember Daniel, and his one quiet question.","soft"],
["Money goes where a *promise* is easy to trust.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["An investment treaty is a promise between two countries to treat each other's companies fairly.","India's treaties in force fell from 73 in 2015 to 8 by 2021, after it chose a stricter model.","On 24 December the Cabinet approved a softer model. The five-year wait in Indian courts can now be shorter.","In 2025-26, $94.5 billion of foreign investment came in, but only about $7 billion stayed after money going out."],
quiz:[
{q:"What does an investment treaty promise?",o:["Fair treatment for each other's companies","Free land for all","No taxes ever","Free tickets"],a:0,why:"It also protects Indian companies that invest in the other country."},
{q:"What was the old rule that worried investors?",o:["Five years in Indian courts first","They had to speak Hindi","They could not hire people","They had to pay in gold"],a:0,why:"Only after that could they go to a neutral panel outside."},
{q:"In 2025-26, how much foreign investment stayed, after money going out?",o:["About $7 billion","About $94 billion","About $700 billion","None came in"],a:0,why:"A lot came in, but companies took back money, and Indian firms invested abroad."},
{q:"Why did India make the strict rule earlier?",o:["Companies had taken it to panels abroad","It had too many factories","Banks were closed","It wanted fewer jobs"],a:0,why:"Cases like Vodafone's tax fight made the government careful."},
{q:"What is one risk that could ripple to ordinary people?",o:["If India loses a case, public money pays","Factories make noise at night","Schools must shut","Petrol disappears"],a:0,why:"A softer promise builds trust, but every promise has a cost if it is broken."}
]},

/* Sources: Bloomberg via Yahoo Finance (26 Dec) on the last tankers; EU Commission, CREA, GIE and Kpler data via Yahoo Finance (17-18 Dec); prices via FinancialMarkets.com and Procurement Institute (17-19 Dec); EU Council (26 Jan). India: OilPrice.com (28 Oct) and S&P Global via Free Press Journal (23 Dec) */
{id:"eu-russian-lng-ban-dec-2026",day:"2026-12-27",cat:"policy",title:"The last ships before midnight",tag:"World · Gas · Europe and India",mins:4,
hook:"When one door closes on gas, the whole street feels the cold.",
teach:"Explain to a friend why Europe is stopping Russian gas in winter, and how that can reach a kitchen or a CNG auto in India.",
scenes:[
{t:"quote",text:"Two ships in the ice. One clock. Four days left.",say:[
["Far up in the Arctic, two ships full of gas are moving through the cold.","soft"],
["They are racing to Europe. Not against each other. Against a *clock*.","wonder"],
["When the new year begins, the door will close.","serious"]]},
{t:"flow",n:[["snow","Gas is chilled to about −160°C and becomes liquid"],["globe","A ship carries it across the sea"],["home","It is warmed back into gas for homes"]],say:[
["First, what is in those ships? *L N G*. Liquefied natural gas.","warm"],
["Gas is made so cold that it turns into liquid, and shrinks.","warm"],
["Then a ship can carry it, like water in a bottle.","warm"],
["At the other end, it is warmed into gas again. For heaters, stoves and factories.","soft"]]},
{t:"hero",ic:"globe",big:"1 January 2027",sub:"The day Europe stops buying Russian LNG, even under old long contracts",say:[
["From the *1st of January*, the European Union will not buy Russian LNG. Even on old contracts.","serious"],
["Why? Because of the war in Ukraine. Europe does not want to pay for it, or depend on Russia.","warm"],
["But until the last day, it is legal. So in November, Europe bought 84 percent more from Russia's Arctic plant than in October.","wonder"]]},
{t:"bars",b:[["70%","December 2025",100],["57%","December 2026",81]],max:145,note:"How full Europe's gas stores were in mid December.",say:[
["And here is the worry. It is winter, and the stores are low.","serious"],
["Last December, they were about 70 percent full.","warm"],
["This year, only about *57 percent*. The lowest for this time of year since records began in 2011.","serious"]]},
{t:"bars",b:[["€104","End of October",100],["€68","17 December",65]],max:145,note:"Price of gas in Europe, for one megawatt-hour.",say:[
["So is the price jumping? Not yet. Here is the surprise.","wonder"],
["At the end of October, it was about 104 euros.","warm"],
["By mid December, about *68*. A record number of gas ships came this month, many from America.","bright"],
["But it is still far above last year. And one very cold month could change it.","serious"]]},
{t:"w5",title:"The system",r:[["What","Europe closes its door to Russian LNG"],["Why now","The law's last date is here: 1 January"],["How","Russia sells to Asia → Europe buys from others"],["Hit most","European homes, and gas buyers in Asia"],["Why there","All of them shop in the same world market"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? Europe closes its door to Russian LNG.","serious"],
["*Why now*? The law was passed in January. Its last date is here.","warm"],
["*How*? Russia will send its gas to Asia. Europe will buy more from America and others. Ships change direction.","warm"],
["*Hit most*? European homes. And gas buyers in Asia.","serious"],
["*Why there*? Because they all shop in the same world market.","soft"]]},
{t:"sys",core:"Russian LNG to Europe → 0",r:[["globe","Ships","Longer trips","+5 weeks"],["home","City gas, CNG","May cost more","45% is LNG"],["food","Fertiliser","Runs on gas","29% of our gas"],["dollar","Russia","Loses a buyer","€86 mn a day"]],say:[
["Now watch it ripple outward.","wonder"],
["*Ships*. Going to Asia can add up to five weeks, one way. For a while, some gas may be stuck at sea.","serious"],
["In India, about 45 percent of our *city gas* comes from LNG. It goes to pipes in kitchens, and CNG in autos.","warm"],
["*Fertiliser* uses about 29 percent of India's gas. If gas gets costly, so does the farm bill.","serious"],
["And *Russia* loses a big buyer. In November, it earned about 86 million euros a day from LNG.","warm"]]},
{t:"w5",title:"Who's acting",r:[["Europe","Buying from the US and others, and saving gas"],["Russia","Turning its ships towards China"],["India","Buying more from the US, not only from Qatar"],["You","Watch gas prices if January is very cold there"],["Example","Imran's CNG auto in Delhi feels a German winter"]],say:[
["So who is doing what?","warm"],
["*Europe* is buying from America and others. Its next big check is in January.","warm"],
["*Russia* is turning its ships towards China.","warm"],
["*India* is spreading its risk. American gas to India nearly doubled this year, up to September.","bright"],
["And *you*? If January is very cold in Europe, watch gas prices here.","bright"],
["For example, Imran drives a CNG auto in Delhi. He has never seen Germany. But a German winter can reach his meter.","soft"]]},
{t:"quote",text:"When one door closes on gas, the whole street feels the cold.",say:[
["So remember those two ships, and the clock.","soft"],
["When one door closes on gas, the *whole street* feels the cold.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["LNG is gas cooled into a liquid, so ships can carry it.","From 1 January 2027 the European Union stops buying Russian LNG, even on long contracts.","Europe's gas stores were only about 57% full in mid December, the lowest for that time since 2011.","India imports about half of its gas, so world gas prices can reach kitchens, CNG autos and farms."],
quiz:[
{q:"What is LNG?",o:["Gas cooled into a liquid","A kind of coal","A type of ship","Solar power"],a:0,why:"As a liquid it takes much less space, so it can travel by sea."},
{q:"What happens on 1 January 2027?",o:["Europe stops buying Russian LNG","Gas becomes free","Russia joins Europe","All ships stop"],a:0,why:"Even old long-term contracts end. The reason is the war in Ukraine."},
{q:"Why is the timing risky?",o:["It is winter, and stores are low","It is a holiday","Ships are too new","Gas has gone bad"],a:0,why:"Stores were about 57% full, against about 70% a year before."},
{q:"Why did prices fall in December anyway?",o:["A record number of LNG cargoes came","Winter was cancelled","People stopped cooking","Russia gave gas free"],a:0,why:"Europe was heading for about 13 million tonnes in the month, much of it from America."},
{q:"How could this ripple to an auto driver in Delhi?",o:["CNG partly comes from imported gas","His roads go to Europe","His auto needs snow tyres","He must buy euros"],a:0,why:"If the world pays more for LNG, city gas in India can get costlier too."}
]},

/* Sources: IANS via Bhaskar Live, Education Post, UNI and Particle (citing The Statesman and Millennium Post), all 26 Dec; device data from UDISE+ 2025-26 via Education for All in India; teacher and dropout data from the CAG audit of 2019-24 via PTI/Careers360 (3 Aug 2026) */
{id:"bengal-schools-tablets-dec-2026",day:"2026-12-27",cat:"education",title:"The tablet and the one-teacher school",tag:"Education · Schools · West Bengal",mins:4,
hook:"A screen can open a door. But a teacher walks you through it.",
teach:"Explain to a friend what West Bengal plans for its schools, and what must happen for it to really help children.",
scenes:[
{t:"quote",text:"One room. Four classes. One teacher.",say:[
["In a village in Purulia, Sumitra didi teaches children from age five to nine.","soft"],
["Class 1 is reading. Class 4 is doing sums. She moves between them, all day.","soft"],
["Yesterday, there was news about schools like hers. She read it twice.","wonder"]]},
{t:"hero",ic:"cap",big:"12,000 centres",sub:"Small village learning centres in West Bengal to be raised to full primary schools",say:[
["On the 26th of December, West Bengal's chief minister made two promises for schools.","warm"],
["The first. 12,000 small village centres will become *regular primary schools*.","bright"],
["They began in 1997, for children who lived too far from a school.","soft"]]},
{t:"flow",n:[["rupee","Until now: ₹10,000 in cash in Class 11"],["phone","It was for a phone or a tablet"],["chip","Now: a learning tablet instead"]],say:[
["The second promise is about *Class 11*.","wonder"],
["Until now, each student got 10,000 rupees, to buy a phone or a tablet.","warm"],
["Phones help. But they also distract.","soft"],
["So now, the state says it will give a *learning tablet* instead. It may cost about 600 crore rupees more.","bright"]]},
{t:"bars",b:[["1.1%","West Bengal",4],["31%","All India",100]],max:145,note:"Schools with working tablets, 2025-26. Government school data.",say:[
["How far behind is the state? Look at this.","serious"],
["In West Bengal, only about *1 in 100* schools has working tablets.","serious"],
["Across India, 31 in 100.","warm"]]},
{t:"hbars",unit:"%",b:[["No money",53],["Lost interest",14],["Moved for work",13],["Early marriage",12]],say:[
["But why do children leave school? Auditors asked families in six districts.","wonder"],
["*Money* trouble. 53 in 100 parents said this.","serious"],
["The child did not want to go on. 14.","warm"],
["The family moved for work. 13.","warm"],
["And *early marriage*. 12. A tablet alone cannot solve these.","serious"]]},
{t:"w5",title:"The system",r:[["What","12,000 centres upgraded, tablets in Class 11"],["Why now","The state says it is fixing its schools"],["How","Better school + device → stay longer → learn more"],["Hit most","Village children, and Class 11 students"],["Why there","Far villages got a centre, not a full school"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? 12,000 centres raised to schools. And tablets in Class 11.","bright"],
["*Why now*? The state's new government says it is repairing its schools.","warm"],
["*How*? A better school, and a useful device, can keep a child learning longer.","warm"],
["*Hit most*? Children in villages, and students in Class 11.","warm"],
["*Why there*? Far villages were given a small centre. Not a full school.","soft"]]},
{t:"sys",core:"₹10,000 cash → a tablet",r:[["home","Families","Lose free choice","₹10,000 less"],["person","Teachers","More are needed","5,152 schools"],["factory","Makers","Get a big order","₹600 cr more"],["scale","State budget","Bigger bill","from 2027"]],say:[
["Now watch it ripple outward.","wonder"],
["*Families* had cash they could use their own way. Now they get a device.","warm"],
["*Teachers*. An audit found 5,152 schools with only one teacher. A new school needs people, not just a board.","serious"],
["Device *makers* could get a very big order.","warm"],
["And the *state budget* must carry it all, along with more help for girls from 2027.","serious"]]},
{t:"w5",title:"Who's acting",r:[["The state","Must still issue the order, budget and dates"],["Auditors","Found ₹395 crore for buildings went unused"],["Teachers","Need training to teach with tablets"],["You","Ask: who will teach, and who will repair?"],["Example","Sumitra didi asks for a second teacher first"]],say:[
["So who is doing what?","warm"],
["The *state* must still issue the order. There is no date, and no staff plan yet.","serious"],
["*Auditors* found that 395 crore rupees for school buildings was given back, unused. Between 2019 and 2024.","serious"],
["*Teachers* will need training, to use tablets well.","warm"],
["And *you*? When you hear about any new device in schools, ask. Who will teach? Who will repair it?","bright"],
["For example, Sumitra didi is happy. But the first thing she wants is a second teacher.","soft"]]},
{t:"quote",text:"A screen can open a door. But a teacher walks you through it.",say:[
["So remember Sumitra didi, and her four classes in one room.","soft"],
["A screen can open a door. But a *teacher* walks you through it.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["West Bengal plans to turn 12,000 village learning centres into regular primary schools.","Class 11 students will get a learning tablet instead of ₹10,000 in cash, at about ₹600 crore extra.","Only 1.1% of the state's schools have working tablets, against 31% across India.","No official order, date or staff plan is out yet, and an audit found 5,152 schools with just one teacher."],
quiz:[
{q:"What will happen to 12,000 village centres?",o:["They will become regular primary schools","They will be sold","They will become shops","They will close forever"],a:0,why:"They began in 1997 for children who lived far from any school."},
{q:"What will Class 11 students get instead of cash?",o:["A learning tablet","A bicycle","Two uniforms","A train pass"],a:0,why:"The state hopes for more study and less distraction than with a phone."},
{q:"What did most parents say was the reason children left school?",o:["Money trouble","Too many tablets","Bad weather","Too much sport"],a:0,why:"53 in 100 said so in the audit survey. A device alone cannot fix that."},
{q:"What is still missing from the plan?",o:["The official order, dates and staff","The idea","The name of the state","Any students"],a:0,why:"It was announced on 26 December. The details are yet to come."},
{q:"What is a ripple effect of making more full schools?",o:["Many more teachers are needed","Fewer books are needed","Villages must move","Exams disappear"],a:0,why:"5,152 schools already run with just one teacher, so hiring matters most."}
]}
);
