/* Lessons for 21 Dec 2026, from the news brief. One object per story. */
LESSONS.push(
{id:"rbi-repo-dec-2026",day:"2026-12-21",cat:"economy",title:"Why RBI made loans costlier",tag:"Economy · India",mins:4,
hook:"Prices too hot? RBI turns down the flame.",
teach:"Explain to a friend, in two or three lines, why Meera's EMI went up.",
scenes:[
{t:"quote",text:"Why would anyone make loans cost more… on purpose?",say:[
["Meera's mother came home from the market, shaking her head.","soft"],
["Vegetables, petrol, everything... costing more than last year.","soft"],
["A few days later, Meera's bank sent her a message. Her home loan *EMI was going up*.","serious"],
["Two pieces of news. But really... they are *one story*.","wonder"]]},
{t:"meter",label:"Retail inflation, October 2026",val:6.09,lim:6,max:8,limLabel:"RBI limit 6%",say:[
["First, let's look at prices.","warm"],
["In October, prices in India were *6.09 percent* higher than a year before.","warm"],
["The Reserve Bank of India tries to keep this below *6 percent*. That is its upper limit.","serious"],
["So prices had crossed the line.","serious"]]},
{t:"flow",n:[["food","Food got costlier"],["oil","Crude oil up, because of West Asia conflict"],["rupee","Weak rupee, so imports cost more"],["fire","Price rises spread to everything"]],say:[
["Why were prices rising? Three pushes, all at once.","warm"],
["*Food* became costlier.","warm"],
["*Crude oil* went up, because of conflict in West Asia.","warm"],
["And a *weak rupee* made everything we import more expensive.","serious"],
["Slowly, price rises spread beyond food and fuel... into everything else.","serious"]]},
{t:"hero",ic:"bank",big:"Repo rate",sub:"The interest banks pay when they borrow from RBI",say:[
["So, what can RBI do? It has one powerful tool. The *repo rate*.","wonder"],
["Think of RBI as the bank... *for banks*.","warm"],
["When banks need money, they borrow from RBI. The interest they pay is the repo rate.","warm"]]},
{t:"bars",b:[["5.50%","Before",55],["6.00%","After 4 Dec 2026",60]],max:64,note:"All 6 members voted yes. Markets expected only +0.25%.",say:[
["On the fourth of December, RBI raised the repo rate from *5.5 percent*...","warm"],
["to *6 percent*. A jump of half a percent.","bright"],
["All six members of the committee voted yes. Markets had expected only a quarter percent. So this was a *strong signal*.","serious"]]},
{t:"flow",n:[["bank","RBI's rate goes up"],["coin","Banks charge more on loans"],["cart","People and companies borrow and spend less"],["snow","Prices slowly cool"]],say:[
["Now watch how one number travels through the whole country.","wonder"],
["RBI's rate goes up.","warm"],
["So banks charge more on their loans.","warm"],
["So people and companies borrow a little less... and spend a little less.","soft"],
["And with less spending, *prices slowly cool*. Like turning down the flame under a boiling pot.","soft"]]},
{t:"hero",ic:"home",big:"+₹1,600",sub:"Extra EMI a month, about, on a ₹50 lakh, 20-year home loan",say:[
["This is where Meera feels it.","soft"],
["On a fifty lakh rupee home loan for twenty years, the EMI can rise by about *sixteen hundred rupees a month*.","serious"],
["That's the flame being turned down... in her own home.","soft"]]},
{t:"flow",n:[["chart","Economy grew 7.9% last quarter"],["scale","Strong enough to take a small slowdown"],["chart","RBI now expects 7.5% growth this year"]],say:[
["But wait. Doesn't slowing spending hurt the economy?","wonder"],
["Here's why RBI felt it could act now. The economy grew *7.9 percent* last quarter. That's strong.","warm"],
["A strong economy can take a small slowdown without much pain.","warm"],
["RBI even raised its growth forecast for this year, to *7.5 percent*.","bright"]]},
{t:"flow",n:[["dollar","US Fed raised rates on 9 Dec"],["globe","Investors move money to the dollar"],["rupee","Rupee fell to a record ₹96.83 in May"],["bank","Higher Indian rates draw money back. Rupee near ₹92 now"]],say:[
["There is one more player in this story. *America*.","wonder"],
["On the ninth of December, the US central bank also raised its rate.","warm"],
["When US rates rise, investors around the world move their money *towards the dollar*.","warm"],
["That is one reason the rupee fell this year, to a record low of 96.83 per dollar in May.","serious"],
["Higher rates in India make India attractive again, and that *supports the rupee*. It is near 92 now.","bright"]]},
{t:"line",p:[["2025","RBI cut rates by 1.25% in total"],["7 Oct 2026","First hike, +0.25%"],["4 Dec 2026","Second hike, +0.50%, to 6%"],["3 to 5 Feb 2027","Next RBI meeting"]],say:[
["Let's zoom out on the timeline.","warm"],
["In 2025, RBI was *cutting* rates, by 1.25 percent in total.","warm"],
["Then prices turned. On the seventh of October, the first hike.","serious"],
["On the fourth of December, the second, bigger one.","serious"],
["The next meeting is on the third to fifth of February. *Watch it*.","bright"]]},
{"t": "w5", "title": "The system", "r": [["What", "RBI raised the repo rate from 5.50% to 6.00% on 4 Dec"], ["Why now", "Inflation hit 6.09%, above the 6% limit, while growth was a strong 7.9%"], ["How", "Costlier loans → less borrowing and spending → prices cool"], ["Hit most", "People with loans linked to rates, like home loans"], ["Why there", "Their EMI follows the repo rate, so it moves first"]], "say": [["Now let's see the whole system, in one picture.", "wonder"], ["*What* happened? RBI raised the repo rate to 6 percent.", "warm"], ["*Why now*? Prices crossed the 6 percent line, and the economy was strong enough to take it.", "warm"], ["*How* does it work? Costlier loans, less spending, cooler prices.", "warm"], ["*Who feels it most*? People with home loans and other loans linked to rates.", "serious"], ["*Why them*? Because their EMI follows the repo rate, so it moves first.", "soft"]]},
{"t": "sys", "core": "Repo rate 5.50% → 6.00%", "r": [["home", "Home buyers", "EMI up about ₹1,600 a month", "₹50 lakh loan"], ["cart", "Shoppers", "Spend a little less, so prices cool", "6.09% now"], ["rupee", "The rupee", "Higher rates pull money back to India", "near ₹92"], ["rocket", "Startups", "Investors get more careful", "funding −38%"]], "say": [["One decision. Now watch it ripple outward.", "wonder"], ["*Home buyers*. Meera's EMI rises by about sixteen hundred rupees a month.", "warm"], ["*Shoppers* spend a little less, and that slowly cools prices.", "warm"], ["*The rupee*. Higher rates pull foreign money back to India, so the rupee steadies near 92.", "bright"], ["And even *startups*. With money costlier, investors got careful, and funding fell 38 percent in one week.", "serious"]]},
{"t": "w5", "title": "Who's acting", "r": [["RBI", "Watching prices. Next meeting 3 to 5 Feb 2027"], ["Banks", "Pass the higher rate on to loans"], ["You", "If your EMI rises, ask your bank: pay more each month, or pay for longer?"], ["Example", "Meera can keep her EMI the same and repay for a few more months instead"]], "say": [["So who is doing what about it?", "warm"], ["*RBI* is watching prices. Its next meeting is from the third to the fifth of February.", "warm"], ["*Banks* pass the higher rate on to their loans.", "warm"], ["And *you*? If your EMI rises, ask your bank. Pay more each month, or pay for longer?", "bright"], ["For example, Meera can keep her EMI the same, and simply repay for a few more months.", "soft"]]},
{t:"quote",text:"Prices too hot? RBI turns down the flame.",say:[
["So remember Meera's two pieces of news.","soft"],
["Prices got too hot. RBI *turned down the flame*, by making loans costlier.","warm"],
["Her EMI went up... so that her mother's vegetables can stop rising so fast.","soft"],
["Now, let's see what stayed with you.","bright"]]}
],
keys:["Repo rate: the interest banks pay when they borrow from RBI. It is RBI's main tool.","Inflation hit 6.09% in October, above RBI's 6% limit. So on 4 December RBI raised the repo rate from 5.50% to 6.00%.","The chain: rate up, loans cost more, people borrow and spend less, prices cool.","Strong growth of 7.9% gave RBI room to act.","When the US raises rates, money moves to the dollar. Higher Indian rates help pull it back and support the rupee."],
quiz:[
{q:"What is the repo rate?",o:["The interest banks pay when they borrow from RBI","The rate at which prices rise","The tax on home loans","The rupee's value against the dollar"],a:0,why:"RBI is the bank for banks. The repo rate is what banks pay RBI to borrow, and it flows into every loan."},
{q:"Why did RBI raise rates in December?",o:["Inflation was 6.09%, above its 6% limit","The economy was shrinking","Banks asked for higher profits","The US told it to"],a:0,why:"Prices rose 6.09% in October, crossing RBI's upper limit of 6%."},
{q:"Rate goes up, then loans get costlier. What comes next?",o:["People and companies borrow and spend less","Prices jump straight away","Salaries go up","The rupee gets weaker"],a:0,why:"Costlier loans mean less borrowing and spending, and that slowly cools prices."},
{q:"Why could RBI act without much worry about growth?",o:["The economy grew a strong 7.9% last quarter","Startup funding was rising","Petrol prices were falling","Parliament asked it to"],a:0,why:"A strong economy can take a small slowdown. RBI even raised its growth forecast to 7.5%."},
{q:"How does a US rate hike affect the rupee?",o:["Money moves to the dollar, so the rupee weakens","The rupee gets stronger","Nothing changes in India","Indian loans get cheaper"],a:0,why:"Higher US rates pull global money towards the dollar. That is one reason the rupee hit ₹96.83 in May."},
{q:"What is the repo rate now?",o:["6.00%","5.50%","6.09%","7.5%"],a:0,why:"It went from 5.50% to 6.00% on 4 December. 6.09% was inflation, and 7.5% is the growth forecast."},
{q:"Which of these was NOT pushing prices up?",o:["Startup funding falling","Costlier food","Crude oil rising","A weak rupee"],a:0,why:"Food, crude oil and a weak rupee pushed prices up. Startup funding is a different story."},
{"q": "Which of these is a RIPPLE effect of RBI's rate hike?", "o": ["Startup investors got more careful", "Phone exports rose", "Farm output fell", "Parliament added sittings"], "a": 0, "why": "Costlier money makes investors careful. Startup funding fell 38% in one week."}
]},

{id:"gdp-sectors-dec-2026",day:"2026-12-21",cat:"economy",title:"India grew 7.9%: who ran fastest",tag:"Economy · India",mins:4,
hook:"Finance and factories ran. Farms and mines walked.",
teach:"Explain to a friend which parts of India's economy grew fastest, which were weak, and why it matters.",
scenes:[
{t:"quote",text:"7.9%. But not every part of India grew the same.",say:[
["Imagine India's economy as one giant market... with many shops.","soft"],
["From July to September 2026, the whole market grew *7.9 percent*. That's fast.","warm"],
["But some shops were booming... and some were struggling.","wonder"],
["Let's walk through them, one by one.","warm"]]},
{t:"hero",ic:"chart",big:"7.9%",sub:"India's GDP growth, July to September 2026",say:[
["*GDP* is the total value of everything a country makes and sells.","warm"],
["India's GDP grew 7.9 percent compared to a year before.","warm"],
["Remember this number. It is the same strength that let RBI raise rates without much fear.","serious"]]},
{t:"hbars",unit:"%",b:[["Finance, real estate, IT",11.8],["Construction",9.8],["Manufacturing",9.3],["Trade, hotels, transport",6.9],["Agriculture",2.1],["Mining",-5.2]],say:[
["Here are the shops, from fastest to slowest.","warm"],
["*Finance, real estate and IT services* grew 11.8 percent. Banks are lending fast, and IT services are strong.","bright"],
["*Construction* grew 9.8 percent. More cement, more bricks, more building.","warm"],
["*Factories* grew 9.3 percent, led by electronics.","warm"],
["Trade, hotels and transport grew 6.9 percent. Normal growth.","warm"],
["*Farming* grew only 2.1 percent. A weak monsoon and bad weather hurt crops.","soft"],
["And *mining* actually shrank, by 5.2 percent.","serious"]]},
{t:"flow",n:[["bank","Strong growth gave RBI room to raise rates"],["person","Fast sectors show where jobs and skills are in demand"],["food","Weak farming hurts villages and can push food prices up"]],say:[
["So why should you care?","wonder"],
["First, strong growth gave RBI room to raise rates.","warm"],
["Second, the fast sectors show where jobs and skills are in demand. Finance, IT, construction and factories.","bright"],
["Third, weak farming matters. Many Indians depend on it, and poor crops can push food prices up.","serious"]]},
{"t": "w5", "title": "The system", "r": [["What", "India's GDP grew 7.9% in July to September 2026"], ["Why now", "Finance, IT, construction and factories boomed"], ["How", "Banks lent fast, IT stayed strong, electronics led factories"], ["Weakest", "Farms grew 2.1%. Mining shrank 5.2%"], ["Why there", "A weak monsoon and bad weather hurt crops"]], "say": [["Let's put the whole system in one picture.", "wonder"], ["*What*? India's economy grew 7.9 percent.", "warm"], ["*Why now*? Finance, IT, construction and factories were booming.", "warm"], ["*How*? Banks lent fast, IT services stayed strong, and electronics led the factories.", "warm"], ["*Where was it weakest*? Farms, and mines.", "serious"], ["*Why there*? A weak monsoon and bad weather hurt the crops.", "soft"]]},
{"t": "sys", "core": "Growth 7.9%", "r": [["bank", "RBI", "Room to raise rates without much fear", "repo 6%"], ["person", "Jobs", "Demand in finance, IT, building, factories", "finance +11.8%"], ["food", "Villages", "Weak crops hurt farm incomes", "farms +2.1%"], ["cart", "Food prices", "Poor harvests can push them up", "inflation 6.09%"]], "say": [["Now see how this one number touches other stories.", "wonder"], ["*RBI*. Strong growth gave it room to raise rates.", "warm"], ["*Jobs*. The fast sectors are where skills are in demand.", "bright"], ["*Villages*. Weak crops hurt the many families who depend on farming.", "soft"], ["And *food prices*. Poor harvests can push them up, and that feeds inflation.", "serious"]]},
{"t": "w5", "title": "Who's acting", "r": [["RBI", "Raised its growth forecast to 7.5% for this year"], ["Job seekers", "Skills in finance, IT and factories are in demand"], ["You", "Follow where growth is, to choose skills and jobs"], ["Example", "A student picking a course can lean towards the fastest-growing sectors"]], "say": [["So what are people doing with this?", "warm"], ["*RBI* raised its growth forecast for the year, to 7.5 percent.", "bright"], ["*Job seekers* can see that finance, IT and factory skills are in demand.", "warm"], ["And *you* can follow where growth is, to choose your skills.", "warm"], ["For example, a student picking a course can lean towards the fastest-growing sectors.", "soft"]]},
{t:"quote",text:"Finance and factories ran. Farms and mines walked.",say:[
["So remember the race.","soft"],
["Finance and factories ran. Farms and mines walked.","warm"],
["Now, let's see what stayed with you.","bright"]]}
],
keys:["GDP is the total value of everything a country makes. India's grew 7.9% in July to September 2026.","Fastest: finance, real estate and IT (11.8%), construction (9.8%), manufacturing (9.3%, led by electronics).","Slowest: agriculture 2.1% (weak monsoon) and mining, which shrank 5.2%.","Strong growth is why RBI could raise rates. Fast sectors show where jobs are."],
quiz:[
{q:"What does GDP measure?",o:["The total value of everything a country makes","The money the government spends","The price of food and fuel","The value of the rupee"],a:0,why:"GDP adds up the value of all goods and services a country produces."},
{q:"Which part of the economy grew fastest?",o:["Finance, real estate and IT, at 11.8%","Agriculture, at 2.1%","Mining, at 5.2%","Trade and hotels, at 6.9%"],a:0,why:"Finance, real estate and IT grew 11.8%, because banks lent fast and IT services were strong."},
{q:"Why did farming grow only 2.1%?",o:["A weak monsoon and bad weather hurt crops","Farmers moved to factories","Food exports were banned","RBI raised rates"],a:0,why:"A weak monsoon and bad weather hurt crops. Dairy, poultry and fishing still grew."},
{q:"What led factory growth?",o:["Electronics","Coal","Cars","Textiles"],a:0,why:"Manufacturing grew 9.3%, led by electronics such as phones."},
{q:"Which sector shrank?",o:["Mining, by 5.2%","Construction","Finance","Manufacturing"],a:0,why:"Mining was the only sector that shrank. The source gives no reason."},
{q:"How did strong growth connect to RBI's decision?",o:["It gave RBI room to raise rates without much fear","It forced RBI to cut rates","It had no link","It made inflation fall"],a:0,why:"A strong economy can take a small slowdown, so RBI could raise rates to fight prices."},
{"q": "How can weak farming affect people in cities too?", "o": ["Poor harvests can push food prices up", "It makes phones cheaper", "It lowers home loan EMIs", "It raises startup funding"], "a": 0, "why": "Farming grew only 2.1%. Poor crops can push food prices up, and that feeds inflation everywhere."}
]},

{id:"electronics-dec-2026",day:"2026-12-21",cat:"industry",title:"How India became a phone exporter",tag:"Industry · India",mins:4,
hook:"First we assembled. Now we make the parts.",
teach:"Explain to a friend why companies like Apple are making more phones in India, and what is changing now.",
scenes:[
{t:"quote",text:"More and more iPhones now say “Assembled in India”.",say:[
["Pick up an iPhone in London or New York.","soft"],
["There's a good chance it was put together... in India.","wonder"],
["How did that happen? And what comes next?","warm"]]},
{t:"hero",ic:"phone",big:"$32 billion",sub:"India's electronics exports, April to September 2026. Up 44%. Smartphones were $18 billion of it",say:[
["In just six months, India exported *32 billion dollars* of electronics.","bright"],
["That's 44 percent more than a year before.","warm"],
["And phones, mostly iPhones, were *18 billion* of it.","warm"]]},
{t:"flow",n:[["globe","Apple wants a second base outside China"],["person","India has a large workforce"],["coin","PLI scheme pays companies extra to make more here"],["doc","New trade deals with the US and EU"]],say:[
["Why India? Four reasons.","warm"],
["Global companies like Apple want a *second factory base outside China*, so one country's problems can't stop them.","serious"],
["India has a *large workforce*.","warm"],
["The government's *PLI scheme*, production linked incentive, pays companies extra for making more in India.","warm"],
["And trade tension between the US and China, plus India's new trade deals, make India a safer bet.","bright"]]},
{t:"bars",b:[["$63 Mn","Parts exports, before",3],["$2 Bn+","Parts exports, now",100]],max:100,note:"Circuit boards and components, not just finished phones.",say:[
["Here's the real change.","wonder"],
["India used to export only about 63 million dollars of phone parts.","warm"],
["Now it's over *2 billion dollars*. That's more than thirty times more.","bright"]]},
{t:"flow",n:[["phone","Step 1: assemble phones from imported parts"],["chip","Step 2: make the parts too"],["chart","Made-in-India share of a phone: under 20% now, about 50% in six years"]],say:[
["Think of it like cooking.","soft"],
["At first, India only *assembled* phones, like heating a ready meal.","warm"],
["Now it's starting to *make the ingredients*, the parts, too.","warm"],
["Experts expect the share of a phone's value made in India to rise from under 20 percent to about *50 percent* in six years.","bright"]]},
{t:"hero",ic:"factory",big:"Chennai · Bengaluru · Noida",sub:"Ports, factories already running, skilled workers",say:[
["Where is this happening? Mostly around *Chennai, Bengaluru and Noida*.","warm"],
["Why there? Ports, factories already running... and skilled workers.","warm"]]},
{"t": "w5", "title": "The system", "r": [["What", "Electronics exports up 44% to $32 billion in six months"], ["Why now", "Companies want a base outside China"], ["How", "PLI incentives, a big workforce, new trade deals"], ["Where most", "Chennai, Bengaluru and Noida"], ["Why there", "Ports, factories already running, skilled workers"]], "say": [["Let's see the whole system in one picture.", "wonder"], ["*What*? India's electronics exports jumped 44 percent, to 32 billion dollars.", "bright"], ["*Why now*? Global companies want a second base outside China.", "warm"], ["*How*? Government incentives, a big workforce, and new trade deals.", "warm"], ["*Where*? Mostly around Chennai, Bengaluru and Noida.", "warm"], ["*Why there*? Ports, running factories, and skilled workers.", "warm"]]},
{"t": "sys", "core": "Phones made in India", "r": [["chip", "Parts makers", "Parts exports jump", ">30×"], ["person", "Workers", "More factory jobs in the hubs", "3 hubs"], ["factory", "Factories", "Manufacturing grows faster", "+9.3%"], ["globe", "Trade", "India becomes a phone exporter", "$18 Bn phones"]], "say": [["Now watch it ripple outward.", "wonder"], ["*Parts makers*. Parts exports jumped from 63 million to over 2 billion dollars.", "bright"], ["*Workers*. More factory jobs in the three hubs.", "warm"], ["*Factories* overall. Manufacturing grew 9.3 percent, led by electronics.", "warm"], ["And *trade*. India now sells phones to the world, 18 billion dollars in six months.", "bright"]]},
{"t": "w5", "title": "Who's acting", "r": [["Government", "PLI pays companies extra for making more in India"], ["Companies", "Moving from assembling phones to making parts"], ["Goal", "Made-in-India share: under 20% now, about 50% in six years"], ["Example", "Your next phone may carry an Indian-made circuit board"]], "say": [["So who is pushing this forward?", "warm"], ["The *government*, through PLI, which pays companies extra for making more here.", "warm"], ["*Companies* are moving from assembling phones to making the parts.", "warm"], ["The *goal*: from under 20 percent made in India, to about half in six years.", "bright"], ["For example, your next phone may carry an Indian-made circuit board inside.", "soft"]]},
{t:"quote",text:"First we assembled. Now we make the parts.",say:[
["So remember this line.","soft"],
["First we assembled. Now we make the parts.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["Electronics exports rose 44% to about $32 billion in April to September 2026. Smartphones, mostly iPhones, were $18 billion.","Why India: companies want a base outside China, a large workforce, PLI incentives, and new trade deals with the US and EU.","The shift: from assembling phones to making parts. Parts exports jumped from $63 million to over $2 billion.","Made-in-India share of a phone's value: under 20% now, about 50% expected in six years.","Hubs: Chennai, Bengaluru and Noida, for ports, factories and skilled workers."],
quiz:[
{q:"How much did India's electronics exports grow in April to September 2026?",o:["44%, to about $32 billion","10%, to $18 billion","200%, to $2 billion","They fell"],a:0,why:"Exports rose 44% to about $32 billion. Phones were $18 billion of that."},
{q:"Why do companies like Apple want to make phones in India?",o:["To have a second base outside China","Because phones are banned in China","Because India has no taxes","To sell only in India"],a:0,why:"A second base means one country's problems can't stop their supply."},
{q:"What does the PLI scheme do?",o:["Pays companies extra for making more in India","Taxes imported phones","Lends money to buyers","Sets phone prices"],a:0,why:"PLI means production linked incentive. Make more in India, earn more support."},
{q:"What is the big change happening now?",o:["India is starting to make phone parts, not just assemble","India stopped making phones","Apple left India","Phone prices fell"],a:0,why:"Parts exports jumped from $63 million to over $2 billion."},
{q:"Where are most electronics factories?",o:["Chennai, Bengaluru and Noida","Mumbai, Pune and Goa","Kolkata, Patna and Ranchi","Jaipur, Lucknow and Bhopal"],a:0,why:"These areas have ports, running factories and skilled workers."},
{q:"What share of a phone's value is expected to be made in India in six years?",o:["About 50%","About 5%","100%","Under 20%"],a:0,why:"It is under 20% now, and expected to reach about 50%."},
{"q": "Which change shows India moving beyond just assembling phones?", "o": ["Parts exports jumped from $63 million to over $2 billion", "Phone prices fell", "Apple left China completely", "Farm exports rose"], "a": 0, "why": "Making parts, not just assembling, is the deeper shift."}
]},

{id:"datacentres-dec-2026",day:"2026-12-21",cat:"industry",title:"Why Google is betting $15 billion on Vizag",tag:"Industry · AI · Investors",mins:4,
hook:"AI runs on buildings, power and cables. India is building them.",
teach:"Explain to a friend what a data centre is, why Google chose Vizag, and why the world is spending so much on AI.",
scenes:[
{t:"quote",text:"Every time you ask an AI a question… a giant building somewhere does the work.",say:[
["When you watch a video, send a photo, or ask an AI something...","soft"],
["the work doesn't happen in your phone.","wonder"],
["It happens in a huge building, full of computers, called a *data centre*.","warm"]]},
{t:"bars",b:[["~2 GW","India now (5× in 5 years)",20],["~10 GW","Possible in next 5 years",100]],max:100,note:"A business worth about $45 billion in power, cooling, building and cables.",say:[
["Data centres are measured by the electricity they use. Gigawatts.","warm"],
["India's capacity grew about five times in five years, to around *2 gigawatts*.","warm"],
["It could reach about *10 gigawatts* in the next five years. That's roughly a 45 billion dollar opportunity.","bright"]]},
{t:"hero",ic:"server",big:"$15 billion",sub:"Google's investment in India, 2026 to 2030. Main site: a 1 GW AI hub in Visakhapatnam, with AdaniConneX and Airtel",say:[
["The biggest bet? *Google*.","wonder"],
["It is investing *15 billion dollars* in India from 2026 to 2030.","warm"],
["Its main site is a 1 gigawatt AI hub in *Visakhapatnam*, Vizag, built with AdaniConneX and Airtel. Its second largest data centre outside the US.","warm"]]},
{t:"flow",n:[["bolt","Power: the right kind of energy"],["globe","Undersea internet cables land nearby"],["home","Room to grow"],["person","Workers, and close to Asia-Pacific markets"]],say:[
["Why Vizag? Google gave its reasons.","warm"],
["*Power*. Data centres eat electricity.","warm"],
["*Connectivity*. Undersea internet cables.","warm"],
["*Room to grow*.","warm"],
["And *workers*, plus being close to Asia-Pacific markets.","warm"]]},
{t:"hero",ic:"chart",big:"$725 billion",sub:"What Google, Amazon, Microsoft and Meta plan to spend on AI infrastructure in 2026, up 77% from 2025",say:[
["Now zoom out to the whole world.","wonder"],
["Google, Amazon, Microsoft and Meta plan to spend about *725 billion dollars* this year on data centres, chips and power.","bright"],
["That's up 77 percent in one year. Demand for AI is bigger than supply.","serious"]]},
{t:"flow",n:[["chip","Winners: chip makers like Nvidia"],["server","Memory makers, power companies, builders"],["scale","Risk: spending may run ahead of what AI earns"]],say:[
["Who wins from this spending?","warm"],
["*Chip makers*, like Nvidia.","warm"],
["*Memory makers*, power companies and builders.","warm"],
["But there's a risk. Some investors worry companies are spending faster than AI earns money.","serious"]]},
{"t": "w5", "title": "The system", "r": [["What", "Google is investing $15 billion in India, 2026 to 2030"], ["Why now", "Demand for AI is bigger than supply"], ["How", "Big Tech plans $725 billion on chips, power and buildings"], ["Where most", "A 1 GW AI hub in Vizag"], ["Why there", "Power, undersea cables, room to grow, workers"]], "say": [["Let's see the whole system in one picture.", "wonder"], ["*What*? Google is investing 15 billion dollars in India.", "bright"], ["*Why now*? The world wants more AI than it can run today.", "warm"], ["*How*? Big Tech plans 725 billion dollars of spending on chips, power and buildings this year.", "warm"], ["*Where*? A 1 gigawatt AI hub in Vizag.", "warm"], ["*Why there*? Power, undersea cables, room to grow, and workers.", "warm"]]},
{"t": "sys", "core": "AI building boom", "r": [["bolt", "Power", "Data centres eat electricity", "2 → 10 GW"], ["chip", "Chip makers", "Sell more AI chips", "e.g. Nvidia"], ["factory", "Builders", "Cooling, buildings, cables", "~$45 Bn"], ["scale", "Investors", "Risk: spending ahead of earnings", "+77%"]], "say": [["Now watch it ripple outward.", "wonder"], ["*Power*. India's data centres could grow from 2 to 10 gigawatts.", "warm"], ["*Chip makers*, like Nvidia, sell more.", "warm"], ["*Builders*. Cooling, buildings and cables, about a 45 billion dollar chance in India.", "bright"], ["And *investors*. Spending rose 77 percent, and some worry it's running ahead of what AI earns.", "serious"]]},
{"t": "w5", "title": "Who's acting", "r": [["Google", "Building in Vizag with AdaniConneX and Airtel"], ["India", "Capacity grew 5 times in 5 years"], ["Watch", "Whether AI earnings catch up with spending"], ["Example", "Every photo you back up runs on a data centre's power"]], "say": [["So who is doing what?", "warm"], ["*Google* is building in Vizag with AdaniConneX and Airtel.", "warm"], ["*India's* capacity has already grown five times in five years.", "bright"], ["*Watch* whether AI earnings catch up with all this spending.", "serious"], ["For example, every photo you back up runs on a data centre's power.", "soft"]]},
{t:"quote",text:"AI runs on buildings, power and cables. India is building them.",say:[
["So remember.","soft"],
["AI runs on buildings, power and cables. And India is building them.","warm"],
["Let's test it.","bright"]]}
],
keys:["A data centre is a huge building of computers that runs apps, cloud and AI. Measured in gigawatts of power.","India's capacity: about 2 GW now (5 times in 5 years), possibly 10 GW in the next five years.","Google is investing $15 billion in India (2026 to 2030), with a 1 GW AI hub in Vizag, with AdaniConneX and Airtel.","Why Vizag: power, undersea cables, room to grow, workers, closeness to Asia-Pacific.","Big Tech plans about $725 billion of AI spending in 2026, up 77%. Winners: chips, memory, power, builders. Risk: spending ahead of earnings."],
quiz:[
{q:"What is a data centre?",o:["A huge building of computers that runs apps, cloud and AI","A call centre","A government data office","A phone factory"],a:0,why:"Your apps and AI questions are processed in data centres, not on your phone."},
{q:"Where is Google building its 1 GW AI hub in India?",o:["Visakhapatnam (Vizag)","Mumbai","Chennai","Noida"],a:0,why:"Vizag, Andhra Pradesh, with AdaniConneX and Airtel."},
{q:"Which is NOT a reason Google gave for choosing Vizag?",o:["Lowest taxes in India","Power","Undersea internet cables","Room to grow"],a:0,why:"Google named power, connectivity, room to grow, workers and closeness to Asia-Pacific."},
{q:"How much do Big Tech companies plan to spend on AI infrastructure in 2026?",o:["About $725 billion","About $15 billion","About $45 billion","About $2 billion"],a:0,why:"About $725 billion, up 77% from about $410 billion in 2025."},
{q:"What is the main risk investors worry about?",o:["Spending faster than AI earns money","Too few people using phones","Data centres being too small","Chips getting cheaper"],a:0,why:"If AI earnings don't catch up with spending, investors could lose money."},
{q:"How are data centres usually measured?",o:["By the electricity they use, in gigawatts","By number of floors","By number of workers","By internet speed"],a:0,why:"Power use, in megawatts or gigawatts, shows how much computing they can run."},
{"q": "Which is a ripple effect of the AI building boom?", "o": ["More demand for electricity", "Cheaper home loans", "Fewer phone exports", "Lower farm output"], "a": 0, "why": "Data centres eat electricity. India's capacity could grow from about 2 to 10 gigawatts."}
]},

{id:"foreign-unis-dec-2026",day:"2026-12-21",cat:"education",title:"Foreign degrees, now in India",tag:"Education · India",mins:4,
hook:"Abroad got costlier, so abroad came home.",
teach:"Explain to a friend why foreign universities are opening campuses in India, and who it helps.",
scenes:[
{t:"quote",text:"What if you could get a UK degree… without leaving India?",say:[
["Riya dreamed of studying in England.","soft"],
["But the fees in pounds kept rising, and the visa rules kept getting tighter.","soft"],
["Then she heard something surprising... England was coming to her.","wonder"]]},
{t:"hero",ic:"cap",big:"13",sub:"Foreign universities taking admissions on Indian campuses for 2026-27: 7 from the UK, 5 from Australia, 1 from the US. 91 courses",say:[
["For 2026 to 27, *13 foreign universities* have opened admissions on Indian campuses.","bright"],
["Seven from the UK, five from Australia, and one from the US.","warm"],
["Together, they offer 91 courses. At least 30 universities are expected within five years.","warm"]]},
{t:"flow",n:[["doc","Pull: NEP 2020 and UGC 2023 rules now allow foreign campuses"],["plane","Push: countries are cutting work visas after study"],["rupee","Push: weak rupee makes foreign fees costlier"]],say:[
["Why is this happening? One pull, and two pushes.","warm"],
["The pull: India's *National Education Policy* of 2020, and UGC rules in 2023, now let top foreign universities open here.","warm"],
["The first push: countries abroad are *cutting work visas* after study.","serious"],
["The second push: the *weak rupee*, which hit a record low of 96.83 per dollar in May, makes foreign fees much more expensive.","serious"]]},
{t:"bars",b:[["100%","Home campus abroad",100],["~36%","Same degree in India",36],["~18%","Top Indian private university",18]],max:100,note:"Same foreign degree at about a third of the cost.",say:[
["Now the money part.","warm"],
["Studying at the home campus abroad costs the full amount.","warm"],
["The *same degree in India* costs about 36 percent of that.","bright"],
["But it's still about twice the fees of top Indian private universities.","serious"]]},
{t:"meter",label:"Young Indians of college age in higher education, 2024",val:28,lim:37,max:50,limLabel:"World 37%",say:[
["Here's why investors see education as a growth sector.","wonder"],
["Only about *28 percent* of young Indians of college age are in higher education.","warm"],
["The world average is about 37 percent. That gap is a huge opportunity.","serious"]]},
{t:"flow",n:[["bank","GIFT City, Gujarat: own regulator (IFSCA), easier rules"],["factory","Gurugram: next to Delhi NCR's big job market"],["person","Still small: fewer than 3,000 students expected in 2026-27"]],say:[
["Where are they opening? In five cities.","warm"],
["*GIFT City* in Gujarat has its own regulator, with easier rules.","warm"],
["*Gurugram* sits next to Delhi NCR's big job market.","warm"],
["But it's still small. All 13 campuses together expect fewer than 3,000 students this year.","soft"]]},
{"t": "w5", "title": "The system", "r": [["What", "13 foreign universities admit students on Indian campuses"], ["Why now", "A weak rupee and tighter work visas abroad"], ["How", "NEP 2020 and UGC 2023 rules allow campuses"], ["Where most", "GIFT City and Gurugram"], ["Why there", "Easier rules, and Delhi NCR's job market"]], "say": [["Let's see the whole system in one picture.", "wonder"], ["*What*? Thirteen foreign universities are admitting students in India.", "bright"], ["*Why now*? A weak rupee and tighter work visas abroad.", "warm"], ["*How*? New rules, from 2020 and 2023, allow foreign campuses.", "warm"], ["*Where*? GIFT City and Gurugram, among five cities.", "warm"], ["*Why there*? Easier rules in GIFT City, and big job markets near Delhi.", "warm"]]},
{"t": "sys", "core": "Abroad comes home", "r": [["person", "Students", "Same degree at about a third of the cost", "~36%"], ["rupee", "Families", "Pay in rupees, not pounds", "₹96.83 low"], ["cap", "Indian universities", "More competition", "2× top private fees"], ["chart", "Education sector", "Room to grow", "28% vs 37%"]], "say": [["Now watch it ripple outward.", "wonder"], ["*Students* get the same degree at about a third of the cost.", "bright"], ["*Families* pay in rupees, safe from a falling rupee.", "warm"], ["*Indian universities* face new competition.", "warm"], ["And the whole *education sector* has room to grow. Only 28 percent of young Indians are in higher education, against 37 worldwide.", "serious"]]},
{"t": "w5", "title": "Who's acting", "r": [["Government", "NEP 2020 and UGC 2023 rules opened the door"], ["Universities", "At least 30 expected within five years"], ["Students", "Compare cost, degree and job chances first"], ["Example", "Riya gets a UK degree in Gurugram, at about a third of the cost"]], "say": [["So who is doing what?", "warm"], ["The *government* opened the door with new rules.", "warm"], ["*Universities* are coming. At least 30 are expected within five years.", "bright"], ["*Students* should compare cost, degree and job chances first.", "warm"], ["For example, Riya can get her UK degree in Gurugram, at about a third of the cost.", "soft"]]},
{t:"quote",text:"Abroad got costlier, so abroad came home.",say:[
["So remember Riya.","soft"],
["Abroad got costlier... so abroad came home.","warm"],
["Let's test it.","bright"]]}
],
keys:["13 foreign universities (7 UK, 5 Australia, 1 US) opened admissions on Indian campuses for 2026-27, with 91 courses.","Pull: NEP 2020 and UGC 2023 rules. Push: tighter work visas abroad and a weak rupee.","Cost: about 36% of studying at the home campus, but about 2 times top Indian private universities.","Only about 28% of young Indians are in higher education vs about 37% worldwide. That gap makes education a growth sector.","Hubs: GIFT City (own regulator, easier rules) and Gurugram (near Delhi NCR jobs). Still small: under 3,000 students."],
quiz:[
{q:"How many foreign universities opened admissions on Indian campuses for 2026-27?",o:["13","3","30","91"],a:0,why:"13 universities. 91 is the number of courses, and 30 is the number expected in five years."},
{q:"Which rules made foreign campuses possible?",o:["NEP 2020 and UGC 2023 rules","GST changes","RBI's rate hike","The PLI scheme"],a:0,why:"The National Education Policy and the UGC's 2023 rules opened the door."},
{q:"Which of these PUSHES students to study in India instead?",o:["A weak rupee and tighter work visas abroad","Cheaper flights","Higher Indian fees","More scholarships abroad"],a:0,why:"A weak rupee makes foreign fees costlier, and fewer post-study work visas reduce the payoff."},
{q:"How do Indian-campus fees compare?",o:["About 36% of the home campus, about 2× top Indian private universities","The same as abroad","Free","Cheaper than Indian private universities"],a:0,why:"Cheaper than going abroad, but still pricier than top Indian private universities."},
{q:"Why is education a big growth sector in India?",o:["Only about 28% of young Indians are in higher education, vs 37% worldwide","Too many universities already","Fees are falling","Students are moving abroad faster"],a:0,why:"The gap between 28% and 37% means millions more students over time."},
{q:"Why is GIFT City attractive for foreign universities?",o:["It has its own regulator with easier rules","It is the capital","It has the most students","It has no buildings"],a:0,why:"GIFT City's regulator, IFSCA, makes rules easier."},
{"q": "Why does a weak rupee push students towards Indian campuses?", "o": ["Foreign fees cost more in rupees", "Indian campuses are free", "Visas get easier", "Indian fees rise"], "a": 0, "why": "With the rupee at a record low, fees in pounds or dollars cost far more rupees."}
]},

{id:"startups-ipo-dec-2026",day:"2026-12-21",cat:"investors",title:"Startup money slows, IPOs rise",tag:"Investors · India",mins:3,
hook:"When private money gets shy, strong companies go public.",
teach:"Explain to a friend why startup funding fell this week but more companies listed on the stock market.",
scenes:[
{t:"quote",text:"Investors got careful… so startups went to the public.",say:[
["Imagine you run a startup, and you need money to grow.","soft"],
["You knock on investors' doors. This week, many of them said... not now.","soft"],
["So some companies knocked on a much bigger door. The stock market.","wonder"]]},
{t:"bars",b:[["~$408 Mn","Week before",100],["$253 Mn","14 to 18 Dec",62]],max:100,note:"38% less. No company raised $100 million or more.",say:[
["Indian startups raised *253 million dollars* in the week of 14 to 18 December.","warm"],
["That's *38 percent less* than the week before.","serious"],
["And not a single company raised 100 million dollars or more.","serious"]]},
{t:"flow",n:[["cart","Skillmatics, kids' learning games: $65 Mn"],["factory","Prozo, warehousing and delivery: $36 Mn"],["food","Country Delight, milk and groceries: $25 Mn (Temasek)"],["person","Sugar.fit, diabetes care app: $17 Mn"]],say:[
["Who still got money? Look closely.","wonder"],
["*Skillmatics*, learning games for kids. 65 million.","warm"],
["*Prozo*, warehousing and delivery. 36 million.","warm"],
["*Country Delight*, milk and daily groceries. 25 million, from Temasek.","warm"],
["*Sugar.fit*, a diabetes care app. 17 million.","warm"]]},
{t:"flow",n:[["scale","Investors pick safer, proven consumer brands"],["rocket","Smaller bets on deeptech, space and defence"],["bank","Rising interest rates make money careful"]],say:[
["See the pattern?","wonder"],
["Investors are picking *safer, proven brands* that people already pay for.","warm"],
["They are making smaller bets on deeptech, space and defence.","warm"],
["Why now? Rates are going up and it's late in the year, so investors are more careful.","serious"]]},
{t:"hero",ic:"chart",big:"4 IPOs",sub:"Tech companies listed on the stock market in one week, the most this year. Atomberg (fans, appliances) had the best debut",say:[
["But here's the twist.","wonder"],
["In the same week, *four tech companies listed* on the stock market. The most in a single week this year.","bright"],
["*Atomberg*, which makes fans and home appliances, had the best debut.","bright"]]},
{t:"flow",n:[["person","Private company: owned by founders and investors"],["chart","IPO: shares sold to the public on the stock market"],["coin","The company raises money from many people at once"]],say:[
["What's an IPO? Initial public offering.","warm"],
["Before it, a company is owned privately, by founders and investors.","warm"],
["In an IPO, it sells shares to the public, on the stock market.","warm"],
["So it raises money from many people at once. Profitable companies are using this door while it's open.","bright"]]},
{"t": "w5", "title": "The system", "r": [["What", "Startup funding fell 38% to $253 million in a week"], ["Why now", "Interest rates are rising, and it's late in the year"], ["How", "Investors pick safe, proven brands"], ["Hit most", "Big rounds: none of $100 million or more"], ["Why there", "The biggest bets carry the most risk"]], "say": [["Let's see the whole system in one picture.", "wonder"], ["*What*? Startup funding fell 38 percent in one week.", "serious"], ["*Why now*? Rising interest rates, and the end of the year.", "warm"], ["*How*? Investors chose safe brands people already pay for.", "warm"], ["*Who was hit most*? The big rounds. None reached 100 million dollars.", "serious"], ["*Why there*? The biggest bets carry the most risk.", "soft"]]},
{"t": "sys", "core": "Money gets careful", "r": [["cart", "Consumer brands", "Still get funded", "Skillmatics $65 Mn"], ["rocket", "Deeptech, space", "Smaller bets", "no $100 Mn round"], ["chart", "Stock market", "More companies list", "4 IPOs in a week"], ["bank", "Interest rates", "Make all money costlier", "repo 6%"]], "say": [["Now watch it ripple outward.", "wonder"], ["*Consumer brands* still get money. Skillmatics raised 65 million.", "warm"], ["*Deeptech and space* get smaller bets.", "warm"], ["The *stock market* gets busier. Four tech companies listed in one week.", "bright"], ["All tied to *interest rates*, now at 6 percent.", "serious"]]},
{"t": "w5", "title": "Who's acting", "r": [["Investors", "Backing companies people already pay for"], ["Strong companies", "Raising money through IPOs"], ["Founders", "Show real customers and profits"], ["Example", "Atomberg sells fans people buy every day, and had the best debut"]], "say": [["So who is doing what?", "warm"], ["*Investors* are backing companies people already pay for.", "warm"], ["*Strong companies* are raising money from the public, through IPOs.", "bright"], ["*Founders* need to show real customers and profits.", "warm"], ["For example, Atomberg sells fans people buy every day, and it had the best debut.", "soft"]]},
{t:"quote",text:"When private money gets shy, strong companies go public.",say:[
["So remember.","soft"],
["When private money gets shy, strong companies go public.","warm"],
["Let's test it.","bright"]]}
],
keys:["Startups raised $253 million in 14 to 18 December, 38% less than the week before. No round of $100 million or more.","Top deals: Skillmatics $65M, Prozo $36M, Country Delight $25M (Temasek), Sugar.fit $17M.","Investors prefer safer, proven consumer brands, with smaller bets on deeptech, space and defence. Rising rates make them careful.","Four tech companies listed in one week, the most this year. Atomberg had the best debut.","IPO: a company sells shares to the public to raise money from many people at once."],
quiz:[
{q:"How much did startup funding fall this week?",o:["38%","8%","80%","It rose 38%"],a:0,why:"Startups raised $253 million, 38% less than the week before."},
{q:"What kind of companies are investors choosing now?",o:["Safer, proven consumer brands","Only space startups","Companies with no customers","Only foreign companies"],a:0,why:"Proven brands like milk delivery and kids' learning games still got money."},
{q:"What is an IPO?",o:["When a company sells shares to the public on the stock market","A government loan","A type of tax","A startup competition"],a:0,why:"Initial public offering: the company raises money from many public investors."},
{q:"Why are investors more careful right now?",o:["Interest rates are rising and it's late in the year","Startups are banned","The stock market is closed","Inflation is zero"],a:0,why:"Higher rates make money costlier, so investors pick safer bets."},
{q:"Which company had the best stock market debut?",o:["Atomberg","Skillmatics","Prozo","Sugar.fit"],a:0,why:"Atomberg, which makes fans and home appliances, had the best debut."},
{"q": "How did rising interest rates reach startups?", "o": ["Money got costlier, so investors got careful", "Startups were banned", "IPOs stopped", "Phone exports fell"], "a": 0, "why": "When money costs more, investors pick safer bets, and funding falls."}
]},

{id:"parliament-dec-2026",day:"2026-12-21",cat:"policy",title:"Parliament's short session: GST and banks",tag:"Policy · India",mins:4,
hook:"Parliament is where business rules get rewritten.",
teach:"Explain to a friend what the GST and banking bills try to change, and why businesses care.",
scenes:[
{t:"quote",text:"7 sittings. 6 new bills. 10 days.",say:[
["Today, Parliament opens its Winter Session.","warm"],
["It's short. Only *seven sittings*, from the 21st to the 30th of December.","serious"],
["And the government wants to pass *six new bills*. Some of them change how business works in India.","wonder"]]},
{t:"line",p:[["8 Oct 2026","GST Council's 57th meeting agrees the GST changes"],["20 Dec","All-party meeting asks for no disruption"],["21 to 30 Dec","Winter Session, 7 sittings"]],say:[
["Here's how we got here.","warm"],
["On the 8th of October, the *GST Council* agreed on changes to GST.","warm"],
["On the 20th of December, the government held an *all-party meeting*, asking everyone to let Parliament run.","warm"],
["And today, the session begins.","bright"]]},
{t:"flow",n:[["doc","Remove arrest provisions"],["scale","Raise the amount before a case can be prosecuted"],["coin","Change input tax credit and refund rules"]],say:[
["First, the *GST bills*. GST is the one tax on goods and services you pay on almost everything.","warm"],
["The three GST bills would *remove arrest provisions*.","warm"],
["*Raise the amount* at which a case can be taken to court.","warm"],
["And change rules on *tax credit and refunds*. The aim: make GST easier for businesses.","bright"]]},
{t:"hero",ic:"bank",big:"Banking reform bill",sub:"Updates the laws that run government-owned banks to modern global standards. The opposition worries about foreign investment limits",say:[
["Second, the *banking reform bill*.","warm"],
["It updates the laws that run *government-owned banks*, to follow modern global standards.","warm"],
["The opposition is worried about changes to *foreign investment limits* in these banks.","serious"]]},
{t:"flow",n:[["factory","Less fear of jail for honest mistakes"],["coin","Simpler credit and refund rules can free up cash"],["globe","Bank rules affect how much foreigners can invest"]],say:[
["Why should business care?","wonder"],
["Less fear of jail for small, honest mistakes makes it easier to run a company. An older company law bill also removes jail for small mistakes.","warm"],
["Simpler credit and refund rules can free up cash for businesses.","warm"],
["And bank rules shape how much foreign money can come in.","serious"]]},
{t:"flow",n:[["doc","SIR: the revision of voter lists"],["person","Tribal rights"],["bank","The banking changes, and why the session is so short"]],say:[
["The opposition has its own list.","serious"],
["The *SIR*, the special revision of voter lists.","warm"],
["*Tribal rights*.","warm"],
["And the banking changes. They also asked why the session is so short. The government hasn't given a reason.","serious"]]},
{"t": "w5", "title": "The system", "r": [["What", "6 bills in 7 sittings, 21 to 30 December"], ["Why now", "GST changes agreed on 8 Oct need a law"], ["How", "Remove arrest provisions, simplify refunds"], ["Hit most", "Businesses that pay GST, and government banks"], ["Why there", "These bills rewrite their exact rules"]], "say": [["Let's see the whole system in one picture.", "wonder"], ["*What*? Six bills, in just seven sittings.", "warm"], ["*Why now*? The GST changes agreed in October need a law.", "warm"], ["*How*? By removing arrest provisions and simplifying refunds.", "warm"], ["*Who feels it most*? Businesses that pay GST, and government banks.", "serious"], ["*Why them*? These bills rewrite their exact rules.", "soft"]]},
{"t": "sys", "core": "New business rules", "r": [["factory", "Small businesses", "Less fear of jail for honest mistakes", "3 GST bills"], ["coin", "Cash flow", "Simpler credit and refunds", "faster refunds"], ["bank", "Government banks", "Laws updated to global standards", "1 bill"], ["globe", "Foreign investors", "Limits may change", "opposition worried"]], "say": [["Now watch it ripple outward.", "wonder"], ["*Small businesses*. Less fear of jail for honest mistakes.", "warm"], ["*Cash flow*. Simpler credit and refunds can free up money.", "bright"], ["*Government banks* get updated laws.", "warm"], ["And *foreign investors*. Their limits in these banks may change, which worries the opposition.", "serious"]]},
{"t": "w5", "title": "Who's acting", "r": [["Government", "Wants all 6 bills passed by 30 Dec"], ["Opposition", "Raising SIR, tribal rights and the bank changes"], ["You", "Watch which bills pass by the 30th"], ["Example", "A shop owner's honest GST slip would no longer risk arrest"]], "say": [["So who is doing what?", "warm"], ["The *government* wants all six bills passed by the 30th.", "warm"], ["The *opposition* is raising voter lists, tribal rights, and the bank changes.", "serious"], ["*You* can watch which bills pass by the 30th.", "warm"], ["For example, a shop owner's honest GST slip would no longer risk arrest.", "soft"]]},
{t:"quote",text:"Parliament is where business rules get rewritten.",say:[
["So remember.","soft"],
["Parliament is where business rules get rewritten. Watch which bills pass by the 30th.","warm"],
["Let's test it.","bright"]]}
],
keys:["Winter Session: 21 to 30 December, only 7 sittings. The government wants to pass 6 bills.","3 GST bills: remove arrest provisions, raise the amount before prosecution, change tax credit and refund rules. Agreed at the GST Council on 8 October.","Banking reform bill: modernises laws for government-owned banks. Opposition worries about foreign investment limits.","Why business cares: less fear of jail for honest mistakes, simpler refunds, rules on foreign money.","Opposition will raise SIR (voter lists), tribal rights and the banking changes."],
quiz:[
{q:"How many sittings does the Winter Session have?",o:["7","6","30","21"],a:0,why:"7 sittings, from 21 to 30 December. 6 is the number of new bills."},
{q:"What do the GST bills mainly try to do?",o:["Make GST easier for businesses","Raise GST rates","Remove GST completely","Create a new income tax"],a:0,why:"They remove arrest provisions, raise prosecution limits and change credit and refund rules."},
{q:"Where were the GST changes agreed?",o:["At the GST Council's 57th meeting on 8 October","At RBI","At the all-party meeting","In the Supreme Court"],a:0,why:"The GST Council agreed them on 8 October 2026."},
{q:"What worries the opposition about the banking bill?",o:["Changes to foreign investment limits in government banks","Higher interest rates","Closing banks","Cutting bank jobs"],a:0,why:"They are concerned about foreign investment limits."},
{q:"Which is NOT on the opposition's list?",o:["Lowering the repo rate","SIR of voter lists","Tribal rights","The banking changes"],a:0,why:"The repo rate is set by RBI, not Parliament."},
{"q": "Which group feels the GST bills most directly?", "o": ["Businesses that pay GST", "Students abroad", "Data centre builders", "Home loan borrowers"], "a": 0, "why": "The GST bills change arrest, prosecution, credit and refund rules for businesses."}
]}
);
