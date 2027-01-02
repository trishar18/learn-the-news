/* Lessons for 2 Jan 2027, from the news of 1 and 2 Jan 2027. One object per story. */
LESSONS.push(
/* Sources: Finance Ministry provisional GST data for December 2026 (released 1 Jan) via Business Today, The Indian Wire and The Federal (KPMG, EY and Tax Connect comments). Share of each 100 rupees and share of the increase are from the same reports. Soap tax cut is the September 2025 GST change. Farida and her shop are imagined */
{id:"gst-dec-2026",day:"2027-01-02",cat:"economy",title:"The cash box that filled up faster",tag:"Economy · GST · India",mins:4,
hook:"A big number is a door, not an answer. Open it, and look inside.",
teach:"Explain to a friend why GST rose 24%, and why that does not mean Indians bought 24% more things.",
scenes:[
{t:"quote",text:"Every bar of soap she sells drops a small coin into the country's cash box.",say:[
["In Surat, Farida runs a small shop. Soap, biscuits, tea.","soft"],
["With every sale, a tiny part of the price is tax. It is called *GST*.","warm"],
["Yesterday, the country counted all those coins together. And the box was heavy.","wonder"]]},
{t:"bars",b:[["1.75","Dec 2025",81],["2.16","Dec 2026",100]],max:145,note:"GST collected in the month, in lakh crore rupees, before refunds.",say:[
["In December 2025, the box held 1.75 lakh crore rupees.","warm"],
["This December, *2.16 lakh crore*. Up 24 percent.","bright"]]},
{t:"hbars",unit:"%",b:[["Tax on imports",38.3],["Refunds paid",44.2],["Tax on home sales",17.9],["Left after refunds",19.9]],say:[
["But don't clap yet. Let's open the box.","wonder"],
["Tax on things that came from *other countries* grew 38 percent.","serious"],
["Refunds, the money given back to businesses, grew 44 percent.","warm"],
["Tax on sales *inside India* grew about 18. That is good. But slower.","warm"],
["So after refunds, the real growth was about 20.","serious"]]},
{t:"bars",b:[["₹67","Home sales",100],["₹33","Imports",49]],max:145,note:"Out of every ₹100 of GST in December.",say:[
["Make it small. Think of 100 rupees of GST.","wonder"],
["67 came from things sold inside India.","warm"],
["33 came from things bought from abroad. And these imports brought *almost half* of all the extra money.","serious"]]},
{t:"flow",n:[["cart","More sold: Diwali and weddings"],["chart","Higher prices: same soap, more rupees"],["globe","More imports, in a weaker rupee"],["coin","All three make the box heavier"]],say:[
["Why can a tax box grow?","wonder"],
["One. People buy more. December's tax is mostly from November sales. Diwali, and weddings.","bright"],
["Two. Prices rise. The same soap, for more rupees, brings more tax.","serious"],
["Three. More things come from abroad. And a weaker rupee makes each of them cost more.","serious"],
["The box cannot tell you which. You have to ask.","soft"]]},
{t:"w5",title:"The system",r:[["What","GST for December: ₹2.16 lakh crore, up 24%"],["Why now","Festival sales, and a big jump in imports"],["How","More rupees spent → more tax → fuller box"],["Hit most","Shops, importers and state governments"],["Why there","They collect the tax, pay it, or share it"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? 2.16 lakh crore in one month. Up 24 percent.","bright"],
["*Why now*? Festival sales. And a big jump in imports.","warm"],
["*How*? More rupees spent, means more tax, means a fuller box.","warm"],
["*Hit most*? Shops, importers, and state governments.","serious"],
["*Why there*? Because they collect the tax, or pay it, or share it.","soft"]]},
{t:"sys",core:"GST in December: +24%",r:[["bank","Budget","More room","₹19.1 lakh cr"],["factory","Exporters","Cash comes back","₹15,003 cr"],["globe","Home makers","Foreign rivals","imports +38%"],["home","States","Uneven luck","UP 31, MH 8%"]],say:[
["Now watch it ripple outward.","wonder"],
["The *Budget* gets more room. In nine months, the box collected 19.1 lakh crore.","bright"],
["*Exporters* got 15,000 crore back in December. That is cash for their next order.","bright"],
["But *Indian makers* see more foreign goods coming in. That is the worry inside this good news.","serious"],
["And *states* have uneven luck. Uttar Pradesh grew 31 percent. Maharashtra, the biggest, only 8.","warm"]]},
{t:"w5",title:"Who's acting",r:[["Centre","Cut many GST rates in September 2025"],["Experts","Say: check why so much is imported"],["Watch","January to March, after the festivals end"],["You","Ask: more things sold, or just higher prices?"],["Example","Farida sells 100 soaps, at a higher price"]],say:[
["So who is doing what?","warm"],
["The *Centre* cut many GST rates in September 2025. Soap went from 18 percent to 5. And still, the box filled up.","bright"],
["*Tax experts* say India should check why so much is bought from abroad. Help for factories may need a change.","serious"],
["The real *test* is January to March, when festival shopping is over.","warm"],
["And *you*? When a number jumps, ask. More things sold? Or just higher prices?","bright"],
["For example, Farida sold 100 soaps last year, and 100 this year. But the price went up. Her sales look bigger. Her shelf is the same.","soft"]]},
{t:"quote",text:"A big number is a door, not an answer. Open it, and look inside.",say:[
["So remember Farida, and her small coins.","soft"],
["A big number is a *door*, not an answer. Open it... and look inside.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["India collected ₹2.16 lakh crore of GST in December 2026, 24% more than a year ago.","Tax on imports rose 38.3%, but tax on sales inside India rose 17.9%.","After refunds, the growth was 19.9%.","GST counts rupees, not things. Higher prices can also make it grow."],
quiz:[
{q:"How much did GST collection rise in December?",o:["24%","2%","It fell","100%"],a:0,why:"From 1.75 to 2.16 lakh crore rupees, before refunds."},
{q:"Which part grew faster?",o:["Tax on imports","Tax on sales inside India","Both the same","Neither grew"],a:0,why:"Imports grew 38.3%, and home sales 17.9%."},
{q:"Can GST grow even if people buy the same number of things?",o:["Yes, if prices rise","No, never","Only on Sundays","Only if shops close"],a:0,why:"GST is a part of the price. A higher price brings more tax."},
{q:"Why is the growth smaller after refunds?",o:["More money was given back to businesses","The box was lost","Shops stopped paying","Tax was made zero"],a:0,why:"Refunds rose 44.2%, to about 41,800 crore rupees."},
{q:"How can this fuller box ripple to you?",o:["The government has more room in the Budget","Soap becomes free","Your salary doubles","Imports stop"],a:0,why:"More tax money can mean more spending, or less borrowing."}
]},

/* Sources: PTI in Deccan Herald (1 Jan; SIAM data and estimates by Maruti Suzuki's Partho Banerjee), The Pioneer, Deccan Chronicle and company filings of 1 Jan. 53.5 lakh is an industry estimate of factory-to-dealer dispatches. The car price and EMI sums are our own (small petrol car, GST 29% to 18%; ₹6 lakh for 5 years at 9% and 9.75%). The Joshis are imagined */
{id:"car-sales-2026",day:"2027-01-02",cat:"industry",title:"The year India bought fifty lakh cars",tag:"Industry · Cars · India",mins:4,
hook:"When the price drops a little, a waiting crowd starts to move.",
teach:"Explain to a friend what helped India buy a record number of cars in 2026, and why December still fell.",
scenes:[
{t:"quote",text:"For six years, the whole family rode on one scooter.",say:[
["The Joshis live in Indore. Father, mother, and a little girl in the middle. One scooter.","soft"],
["When it rained, all three got wet.","soft"],
["In 2026, they bought a small car. And they were not alone.","bright"]]},
{t:"bars",b:[["45.05","2025",84],["53.5","2026",100]],max:145,note:"Cars, SUVs and vans sent from factories to dealers in India, in lakh. The 2026 number is an industry estimate.",say:[
["In 2025, factories sent about 45 lakh cars to Indian dealers.","warm"],
["In 2026, about *53 and a half lakh*. The first time above fifty. Ever.","bright"]]},
{t:"flow",n:[["doc","GST on small cars cut, in September 2025"],["rupee","Less income tax for many families"],["bank","Cheaper loans at the start"],["cart","So a waiting crowd came to buy"]],say:[
["What changed? A top officer at Maruti names three helpers.","wonder"],
["One. The tax on cars was cut.","bright"],
["Two. Many families paid less income tax.","bright"],
["Three. Loans had become cheaper.","bright"],
["Together, they pushed a waiting crowd into the showroom.","warm"]]},
{t:"bars",b:[["₹6.45 lakh","Old tax",100],["₹5.9 lakh","New tax",91]],max:145,note:"Our own sum: a small petrol car that costs ₹5 lakh before tax, with GST at 29%, then 18%.",say:[
["Let's do the Joshis' sum. A small car. 5 lakh rupees, before tax.","wonder"],
["With the old tax, 6 lakh 45 thousand.","warm"],
["With the new tax, 5 lakh 90 thousand. That is *55,000 rupees* saved.","bright"]]},
{t:"hbars",unit:"%",b:[["Mahindra",23],["Tata",20],["Hyundai",8.6],["Maruti",-27.5]],say:[
["But in December, the music slowed. Look at each company.","wonder"],
["Mahindra grew 23 percent.","bright"],
["Tata grew 20.","bright"],
["Hyundai, almost 9.","warm"],
["And Maruti, the biggest of all, *fell 27 percent*. Do you remember the fire at its parts supplier? This is the bill.","serious"]]},
{t:"w5",title:"The system",r:[["What","About 53.5 lakh cars in 2026, a record"],["Why now","Lower tax and cheaper loans"],["How","Lower price → more buyers → full factories"],["Hit most","First-time buyers in the small car market"],["Why there","For them, ₹50,000 decides yes or no"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? About 53 and a half lakh cars. A record.","bright"],
["*Why now*? Lower tax, and cheaper loans.","warm"],
["*How*? A lower price brings more buyers. And more buyers fill the factories.","warm"],
["*Hit most*? Families buying their first car.","bright"],
["*Why there*? Because for them, 50,000 rupees decides... yes, or no.","soft"]]},
{t:"sys",core:"Cars: 45 → 53.5 lakh",r:[["factory","Parts makers","More orders","8 lakh more"],["bolt","Electric cars","Tata's doubled","1.56 lakh"],["oil","Petrol","More is needed","88.7% bought"],["bank","Car loans","Now cost more","RBI 6%"]],say:[
["Now watch it ripple outward.","wonder"],
["*Parts makers* get more orders. Tyres, glass, seats, for 8 lakh more cars.","bright"],
["*Electric cars* grow too. Tata alone sold 1.56 lakh. Almost double.","bright"],
["But more cars need more *petrol*. And India buys almost 89 percent of its oil from abroad.","serious"],
["And *car loans* now cost more. The RBI has raised its rate to 6 percent.","serious"]]},
{t:"w5",title:"Who's acting",r:[["Maruti","Has 2 lakh orders waiting for a car"],["RBI","Raised its rate by 0.75 points, in two steps"],["Rivals","Filled the gap in December"],["You","Count the EMI, petrol and insurance too"],["Example","A ₹6 lakh loan: about ₹220 more a month"]],say:[
["So who is doing what?","warm"],
["*Maruti* has more than 2 lakh orders waiting. It needs its parts back.","warm"],
["The *RBI* has raised its rate by three quarters of a point, to cool prices. So one helper has gone away.","serious"],
["*Rivals* like Mahindra and Tata kept growing in December.","warm"],
["And *you*? Before you buy, count all of it. The EMI, the petrol, the insurance.","bright"],
["For example, take a 6 lakh loan for five years. If the bank passes on the full rise, it costs about 220 rupees more, every month.","soft"]]},
{t:"quote",text:"When the price drops a little, a waiting crowd starts to move.",say:[
["So remember the Joshis, dry in the rain at last.","soft"],
["When the price drops a *little*... a waiting crowd starts to move.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["Indian dealers got about 53.5 lakh cars in 2026, the first time above 50 lakh.","Three things helped: lower GST, less income tax, and cheaper loans.","In December, sales dipped to about 3.9 lakh, because Maruti fell 27.5% after a fire at a parts supplier.","The RBI has now raised its rate to 6%, so one of the three helpers is gone."],
quiz:[
{q:"About how many cars went to Indian dealers in 2026?",o:["53.5 lakh","5 lakh","5 crore","25 lakh"],a:0,why:"It crossed 50 lakh in a year for the first time."},
{q:"Which of these helped car sales?",o:["A cut in GST","Higher petrol use","A ban on scooters","Free cars"],a:0,why:"Lower GST, lower income tax and cheaper loans were the three helpers."},
{q:"Why did Maruti fall in December?",o:["A fire at a parts supplier","People hate small cars","It closed down","Snow in Indore"],a:0,why:"Without parts, cars cannot be finished. Rivals kept growing."},
{q:"Which helper has now gone away?",o:["Cheap loans","Lower GST","Lower income tax","None"],a:0,why:"The RBI raised its rate to 6%, so new loans can cost more."},
{q:"How does a car boom ripple to the country's oil?",o:["India needs to buy more from abroad","Oil becomes free","India sells more oil","No link at all"],a:0,why:"India imports about 88.7% of its crude oil."}
]},

/* Sources: Inc42 annual funding report for 2026 (equity deals to 20 Dec) and Inc42 2027 outlook (1 Jan). Rupee value is our own sum at about ₹93.5 a dollar. Ritu is imagined */
{id:"startup-funding-2026",day:"2027-01-02",cat:"investors",title:"More seeds, smaller watering cans",tag:"Startups · Funding · India",mins:4,
hook:"Money does not vanish. It walks to where it feels sure.",
teach:"Explain to a friend where startup money went in India in 2026, and who found it hard to get.",
scenes:[
{t:"quote",text:"She sent the same email to forty investors. One wrote back.",say:[
["Ritu lives in Bengaluru. She is building a small machine, that checks the health of old batteries.","soft"],
["She wrote to 40 investors. 39 were silent.","soft"],
["Then, one evening, one reply. Can we talk?","bright"]]},
{t:"bars",b:[["$10.2 bn","2025",92],["$11.1 bn","2026",100]],max:145,note:"Money put into Indian startups, counted by Inc42. $11.1 billion is about ₹1.04 lakh crore.",say:[
["In 2025, Indian startups raised 10.2 billion dollars.","warm"],
["In 2026, *11.1 billion*. That is the most in four years.","bright"]]},
{t:"bars",b:[["$1.16 bn","Seed",22],["$5.33 bn","Growth",100],["$4.2 bn","Late",79]],max:145,note:"Where the money went in 2026, by the age of the company.",say:[
["Think of a startup like a plant.","wonder"],
["*Seed* money is for a tiny plant. It got 1.16 billion, in 511 small deals.","warm"],
["*Growth* money is for a plant that already stands. It got the most. 5.33 billion. Up 28 percent.","bright"],
["*Late* money is for a big tree. It fell 13 percent.","serious"]]},
{t:"hbars",unit:"",b:[["Money apps",2.24],["AI",2.19],["Online shopping",1.53],["Clean energy",1.1],["Hardware",0.95]],say:[
["And which kind of company? In billion dollars.","wonder"],
["Money and payment apps came first. 2.24.","warm"],
["But look at A I. *2.19*. Almost four times last year.","bright"],
["Online shopping got 1.53. That is 18 percent less.","serious"],
["Clean energy, 1.1. Up 84 percent.","bright"],
["And hardware, real machines, 0.95. Up 78 percent. Ritu smiled at this one.","warm"]]},
{t:"meter",label:"Founders who tried to raise money in 2026, and could not finish",val:29,max:100,lim:100,limLabel:"all",say:[
["But there is a quieter number.","soft"],
["In Inc42's survey, out of every 100 founders who tried, *29 could not* finish the round.","serious"],
["And the usual seed cheque became about 10 percent smaller. More seeds. Smaller watering cans.","soft"]]},
{t:"w5",title:"The system",r:[["What","Startups raised $11.1 billion, up 8%"],["Why now","AI and clean energy showed real use"],["How","Real customers → trust → bigger cheques"],["Hit most","Old-style shopping startups, lone founders"],["Why there","Investors ask for proof, not only a dream"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? Startups raised 11.1 billion dollars. Up 8 percent.","warm"],
["*Why now*? AI and clean energy showed that people really use them.","bright"],
["*How*? Real customers build trust. And trust brings bigger cheques.","warm"],
["*Hit most*? Old style shopping startups. And founders without proof.","serious"],
["*Why there*? Because investors now ask for proof. Not only a dream.","soft"]]},
{t:"sys",core:"Startup money: $11.1 bn",r:[["person","New founders","First cheque","607, up 22%"],["cap","Young people","Hiring may grow","13-15% in 2027"],["home","Bengaluru","Takes the most","47 of ₹100"],["bank","Interest rates","Slow it down","RBI 6%"]],say:[
["Now watch it ripple outward.","wonder"],
["*New founders*. 607 startups raised money for the first time. Up 22 percent.","bright"],
["*Young people*. Recruiters think startup hiring can grow 13 to 15 percent in 2027. But hiring of freshers was flat.","warm"],
["*Bengaluru* takes 47 of every 100 rupees. So other cities feel far away.","serious"],
["And *interest rates* slow it down. When a bank pays more, a risky bet must promise more.","serious"]]},
{t:"w5",title:"Who's acting",r:[["Investors","Fewer old trees, bigger cheques for each"],["Companies","22 startups went to the share market"],["Inc42","Expects $12.1 billion in 2027"],["You","Have an idea? Find ten paying users first"],["Example","Ritu tested 200 batteries before asking again"]],say:[
["So who is doing what?","warm"],
["*Investors* choose fewer big companies. But they give each one more.","warm"],
["*Older startups* went to the share market instead. 22 of them in 2026. A record.","bright"],
["*Inc42* expects 12.1 billion dollars in 2027. That is a guess. Last year, its guess was too high.","serious"],
["And *you*? If you have an idea, first find ten people who will pay for it.","bright"],
["For example, Ritu tested 200 old batteries for a scooter shop. Then she asked again. And this time, she had proof.","soft"]]},
{t:"quote",text:"Money does not vanish. It walks to where it feels sure.",say:[
["So remember Ritu, and her one reply.","soft"],
["Money does not vanish. It *walks*... to where it feels sure.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["Indian startups raised $11.1 billion in 2026, up 8%, the most in four years.","Growth-stage companies got the most, $5.33 billion. Late-stage money fell 13%.","AI startups raised $2.19 billion, almost four times the year before.","29% of founders who tried to raise money could not finish."],
quiz:[
{q:"How much did Indian startups raise in 2026?",o:["$11.1 billion","$1 billion","$111 billion","Nothing"],a:0,why:"That is 8% more than 2025, by Inc42's count."},
{q:"Which companies got the most money?",o:["Growing companies that already have customers","Brand new ideas","Only very old companies","Foreign companies"],a:0,why:"Growth-stage startups raised 5.33 billion dollars, up 28%."},
{q:"Which sector grew almost four times?",o:["AI","Online shopping","Airlines","Newspapers"],a:0,why:"AI startups raised 2.19 billion dollars in 2026."},
{q:"What does the 29% number tell us?",o:["Many founders still could not raise money","29% of startups are rich","29 cities have startups","Loans cost 29%"],a:0,why:"A good total can hide many people who went home with nothing."},
{q:"How do higher interest rates ripple to startups?",o:["Investors become more careful with risky bets","Startups get free money","Nothing changes","All startups close"],a:0,why:"When safe savings pay more, a risky bet must promise much more."}
]},

/* Sources: IT Minister Ashwini Vaishnaw on 1 Jan (PTI) via Deccan Herald, Business Today and a Financial Express summary on The Reader; The Sentinel, Assam (30 Dec: exports from April 2027, Assam's export mix); The Federal (incentives, women trainees, trial runs); Electronics Ministry year-end review via PIB (12 projects, 5 producing). "Asia's largest" is the minister's claim. Jonali is imagined */
{id:"assam-chip-plant-jan-2027",day:"2027-01-02",cat:"tech",title:"The tea country that will wrap chips",tag:"Tech · Chips · Assam",mins:4,
hook:"The smallest thing in your phone may change the biggest thing in a town.",
teach:"Explain to a friend what the Assam chip plant will do, and what it will not do yet.",
scenes:[
{t:"quote",text:"Her grandmother picked tea leaves. She will hold something smaller than a seed.",say:[
["Jonali is 22. She lives near Jagiroad, in Assam.","soft"],
["Her grandmother picked tea leaves, all her life. Fast, gentle fingers.","soft"],
["Jonali is learning to work with something much smaller. A *chip*.","wonder"]]},
{t:"hero",ic:"chip",big:"4.8 crore",sub:"chips a day is what the Jagiroad plant is built to handle, when it is full. Today it is only in trial runs",say:[
["Yesterday, India's IT minister said, this plant will open in the *first half of this year*.","bright"],
["When it is full, it can handle 4.8 crore chips. Every single day.","wonder"],
["He calls it Asia's largest of its kind. But today, it is only doing trial runs.","serious"]]},
{t:"flow",n:[["globe","A thin disc of chips is made, mostly abroad"],["factory","In Assam: cut it into tiny pieces"],["doc","Wrap each one, and add tiny legs"],["bolt","Test it. Bad ones are thrown away"],["phone","Good ones go into cars and phones"]],say:[
["So what will it do? Not what most people think.","wonder"],
["The chip itself is first made on a thin round disc. For now, mostly in other countries.","serious"],
["In Assam, the disc is *cut* into tiny pieces.","warm"],
["Each piece is *wrapped*, to keep it safe, and gets tiny legs, to connect it.","warm"],
["Then it is *tested*. Bad ones are thrown away.","warm"],
["The good ones go into cars, and phones. It is like a tailor. Someone else weaves the cloth. Assam makes the shirt.","bright"]]},
{t:"meter",label:"Part of the plant's ₹27,000 crore cost that governments promised to help with",val:52,max:100,lim:100,limLabel:"all",say:[
["Who pays for this?","wonder"],
["The plant costs about 27,000 crore rupees.","warm"],
["The Centre and Assam together promised about 14,000 crore. That is *52 rupees of every 100*.","serious"],
["So it is Tata's plant. But it is also, partly, your money.","soft"]]},
{t:"line",p:[["Feb 2024","The Cabinet says yes"],["Aug 2024","Building work begins"],["Oct 2026","First clean room ready. Trials start"],["Apr 2027","Assam hopes to send out the first exports"]],say:[
["See how fast it moved.","warm"],
["In August 2024, building work began.","warm"],
["By October 2026, the first clean room was ready. A room with almost no dust at all.","bright"],
["And Assam hopes to send its first chips abroad, this April.","wonder"]]},
{t:"w5",title:"The system",r:[["What","A giant chip wrapping and testing plant"],["Why now","India wants its own chips, not only phones"],["How","Public money → plant → jobs → more firms"],["Hit most","Jagiroad, a small town in Assam"],["Why there","Land, water, and a state ready to pay"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? A giant plant, to wrap and test chips.","warm"],
["*Why now*? India makes many phones. Now it wants the chips inside them too.","warm"],
["*How*? Public money helps build the plant. The plant brings jobs. Jobs bring more companies.","bright"],
["*Hit most*? Jagiroad. A small town in Assam.","serious"],
["*Why there*? Land, water, and a state that was ready to pay.","soft"]]},
{t:"sys",core:"Assam: tea → chips",r:[["person","Jobs","Direct + nearby","about 27,000"],["food","Tea","No longer alone","48% of exports"],["oil","Water","Needs a lot","1.1 cr litres"],["factory","Other plants","India's chip map","5 of 12 work"]],say:[
["Now watch it ripple outward.","wonder"],
["*Jobs*. About 27,000, inside the plant and around it. That is the hope.","bright"],
["*Tea*. Today, it is 48 percent of what Assam sells abroad. Soon, chips may sit beside it.","warm"],
["*Water*. The plant needs about 1.1 crore litres a day. The town must watch this carefully.","serious"],
["And *other plants*. India has approved 12 chip projects. Five are already making chips to sell.","bright"]]},
{t:"w5",title:"Who's acting",r:[["Centre","₹1.27 lakh crore for its second chip plan"],["Tata","A second clean room is being built"],["Assam","Nearly 500 women are in training"],["You","Learn electronics: testing needs many people"],["Example","Jonali learns to spot one broken wire"]],say:[
["So who is doing what?","warm"],
["The *Centre* has a second chip plan, worth more than 1.27 lakh crore rupees.","warm"],
["*Tata* is building a second clean room. And Dholera in Gujarat, the plant that will make the discs, is expected in 2028.","bright"],
["In *Assam*, nearly 500 women are in training.","bright"],
["And *you*? If you like electronics, testing and repair skills will be needed in many cities.","bright"],
["For example, Jonali spends her mornings at a microscope, learning to spot one broken wire.","soft"]]},
{t:"quote",text:"The smallest thing in your phone may change the biggest thing in a town.",say:[
["So remember Jonali, and her grandmother's gentle fingers.","soft"],
["The *smallest* thing in your phone... may change the biggest thing in a town.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["Tata's chip plant at Jagiroad, Assam, should open in the first half of 2027, the IT minister says.","It will cut, wrap and test chips. The chips themselves will first be made elsewhere, mostly abroad for now.","It costs about ₹27,000 crore, and governments promised about ₹14,000 crore of help.","At full size it can handle 4.8 crore chips a day. Today it is in trial runs."],
quiz:[
{q:"What will the Assam plant do?",o:["Cut, wrap and test chips","Grow tea","Design phones","Dig for sand"],a:0,why:"The discs of chips come from elsewhere. Assam finishes and tests them."},
{q:"Is the plant already making 4.8 crore chips a day?",o:["No, it is in trial runs","Yes, since 2024","Yes, and more","It was cancelled"],a:0,why:"4.8 crore is the full size it is built for, not today's number."},
{q:"Who helps to pay for the plant?",o:["The Centre and Assam, with about half the cost","Only school fees","Nobody","Tea shops"],a:0,why:"They promised about 14,000 of the 27,000 crore rupees."},
{q:"How many of India's 12 approved chip projects are making chips to sell?",o:["5","12","0","50"],a:0,why:"Five have started. Others are still being built."},
{q:"What is one ripple that the town must watch?",o:["Water use","Too much snow","Loss of the sea","Longer nights"],a:0,why:"The plant needs about 1.1 crore litres of water a day."}
]},

/* Sources: Axios (1-2 Jan: strikes, B-1 bombers, truce history), IANS via The Hawk (2 Jan, 7:17 AM IST), Associated Press via Kyiv Independent, Marketcalls timeline (2 Jan) with PPAC import dependence and Hardeep Puri's 12 March 2026 statement on Hormuz and LPG; Brent close from HDFC Sky and The Eastern Herald (31 Dec); IMF PortWatch ship counts via Global Oil Shock; jet fuel and LPG prices from PTI in The Federal (1 Jan). Written at about 8 AM IST on 2 Jan; the news is still moving. Vimala and Anoop are imagined */
{id:"iran-strikes-jan-2027",day:"2027-01-02",cat:"policy",title:"The price that heard the footsteps",tag:"World · Iran war · Oil · India",mins:4,
hook:"Markets do not wait for the storm. They move when the wind changes.",
teach:"Explain to a friend why oil jumped before the new strikes on Iran began, and how this can reach an Indian home.",
scenes:[
{t:"quote",text:"Her phone rang before sunrise. Amma, I am safe.",say:[
["Vimala lives in Kollam, in Kerala. Her son Anoop works in Dubai.","soft"],
["This morning, her phone rang before sunrise. Amma, he said. I am safe. Don't worry.","soft"],
["She sat down slowly. Far away, a war had opened its eyes again.","serious"]]},
{t:"line",p:[["28 Feb 2026","The US and Israel go to war with Iran"],["June","A truce. It soon breaks down"],["31 Dec","Trump is said to be weighing new strikes"],["2 Jan, dawn","US and Israel strike Iran. Iran fires back"]],say:[
["This war began in February last year.","serious"],
["In June, there was a truce. It did not last.","soft"],
["On the last day of December, American news reports said President Trump was *thinking* about new attacks. He said, nothing is imminent.","serious"],
["Before sunrise today, Indian time, the US and Israel struck several Iranian cities. Iran fired missiles at Israel.","serious"]]},
{t:"bars",b:[["$84.32","30 December",93],["$90.33","31 December",100]],max:145,note:"Price of one barrel of Brent oil, when the market closed. It was shut on 1 January.",say:[
["Now look closely at the dates.","wonder"],
["On the 30th, one barrel of oil cost about 84 dollars.","warm"],
["On the 31st, *90 dollars*. Up 7 percent in one day. No new attack had begun. The price moved on a *maybe*.","serious"]]},
{t:"flow",n:[["person","A trader hears: more war is possible"],["globe","Ships may not pass. Oil may be late"],["cart","So he buys today, to be safe"],["chart","Everyone does it. The price jumps"]],say:[
["Why would a price move before anything happens?","wonder"],
["A trader hears that war may come back.","warm"],
["He thinks, ships may not pass. My oil may be late.","serious"],
["So he buys now, to be safe.","warm"],
["When everyone does this together, the price jumps. It is the price of *fear*.","serious"]]},
{t:"bars",b:[["419","A year ago",100],["17","21-27 Dec",5]],max:145,note:"Ships that passed the Strait of Hormuz in one week, by the IMF's ship tracker.",say:[
["And the fear has a reason. Remember the narrow sea, Hormuz?","soft"],
["A year ago, more than 400 ships passed it in one week.","warm"],
["In the week of Christmas... about *17*.","serious"]]},
{t:"w5",title:"The system",r:[["What","The US and Israel strike Iran again"],["Why now","Talks failed. Trump blames Iran's nuclear work"],["How","War → risk for ships → costlier oil"],["Hit most","Buyers of Gulf oil and gas, like India"],["Why there","India imports about 88.7% of its crude oil"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? The US and Israel have struck Iran again.","serious"],
["*Why now*? Talks failed. Trump says Iran was going back to nuclear weapons. Iran has always denied it.","serious"],
["*How*? War makes ships unsafe. And unsafe ships make oil costly.","warm"],
["*Hit most*? Countries that buy oil and gas from the Gulf. Like India.","serious"],
["*Why there*? Because India brings almost 89 percent of its oil from abroad.","soft"]]},
{t:"sys",core:"Oil +7% in one day",r:[["fire","Kitchens","Gas from Gulf","60% of imports"],["rupee","Rupee","Gets weaker","about 93.6 a $"],["plane","Flights","Fuel may rise","₹95 a litre"],["home","Families","Worry and wait","calls home"]],say:[
["Now watch it ripple outward.","wonder"],
["*Kitchens*. Before the war, about 60 percent of India's imported cooking gas came from the Gulf.","serious"],
["The *rupee*. Costly oil needs more dollars. It closed near 93 rupees 60 a dollar on Friday.","serious"],
["*Flights*. Jet fuel was cut 17 percent on New Year's Day, because December oil was cheaper. That relief may be short.","warm"],
["And *families*, with a son or a daughter in the Gulf. They wait for the phone to ring.","soft"]]},
{t:"w5",title:"Who's acting",r:[["US, Israel","Say they are ready for a long campaign"],["Iran","Fires missiles, and warns of more"],["India","70% of its oil now avoids Hormuz"],["You","Don't rush to fill up. Trust official news"],["Example","Vimala follows the embassy, not forwards"]],say:[
["So who is doing what?","warm"],
["The *US* warns, if Iran hits oil sites in the Gulf, it will destroy Iran's own energy. *Israel* says it is ready for a long campaign.","serious"],
["*Iran* has fired a first wave of missiles. Saudi Arabia and Britain had asked for talks, until the last hours.","serious"],
["*India* had prepared. By March, about 70 percent of its oil came by routes that avoid Hormuz. Before the war, it was 55.","bright"],
["And *you*? Don't rush to the petrol pump. Pump prices have not changed. And this news is still moving, so check it again tonight.","warm"],
["For example, Vimala follows the Indian embassy's page. Not the scary messages, forwarded at midnight.","soft"]]},
{t:"quote",text:"Markets do not wait for the storm. They move when the wind changes.",say:[
["So remember Vimala, and the call before sunrise.","soft"],
["Markets do not wait for the *storm*. They move... when the wind changes.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["Before dawn on 2 January 2027, Indian time, the US and Israel struck Iran again, and Iran fired missiles at Israel.","Oil had already jumped 7%, to $90.33, on 31 December, only on reports that strikes might come.","Very few ships now pass the Strait of Hormuz: about 17 in a week, against 419 a year ago.","India imports about 88.7% of its crude oil, but about 70% now comes by routes that avoid Hormuz."],
quiz:[
{q:"When did oil jump 7%?",o:["Before the strikes, on reports that they might come","One month after","It never moved","In 2020"],a:0,why:"The market closed at 90.33 dollars on 31 December. The strikes came later."},
{q:"Why do traders buy oil when war may come?",o:["They fear it may be late or costly later","They like ships","Oil becomes cheaper in war","The law asks them to"],a:0,why:"When many people buy at once, out of fear, the price rises."},
{q:"How many ships passed Hormuz in the last week of December?",o:["About 17","About 419","About 10,000","None for ten years"],a:0,why:"A year before, it was 419 in one week."},
{q:"What has India done to lower the risk?",o:["Brought more oil by routes that avoid Hormuz","Stopped using oil","Closed all airports","Bought only from Iran"],a:0,why:"About 70% of its oil now avoids the strait, up from 55%."},
{q:"How can this war ripple to an Indian kitchen?",o:["Much imported cooking gas comes from the Gulf","Rice grows in the strait","Stoves are made in Iran","It cannot"],a:0,why:"About 60% of imported cooking gas came from Gulf countries before the war."}
]},

/* Sources: CBSE circular dated 9 Dec 2026 (Rules 13 and 14 of the Examination Bye-Laws) via AglaSem and KollegeApply; registrations from Shiksha; exam start date from Education Bytes and News Darpan; 2024 action from CBSE press release of 6 Nov 2024; coaching market size as in our 29 Dec story. The 200-day sum is our own. Aditya is imagined */
{id:"cbse-attendance-jan-2027",day:"2027-01-02",cat:"education",title:"The boy who was on two lists",tag:"Education · Board exams · India",mins:4,
hook:"A name on a register is not the same as a child in a classroom.",
teach:"Explain to a friend what a dummy school is, and what CBSE is doing about it this week.",
scenes:[
{t:"quote",text:"On paper, he was in Class 12. His bench had never met him.",say:[
["Aditya is 17. Every day, he studies in a coaching centre in Kota.","soft"],
["But his name is on another list too. Class 12, in a school 400 kilometres away.","wonder"],
["He has seen that school only twice. His bench there is always empty.","soft"]]},
{t:"flow",n:[["home","A family wants a top college"],["cap","The child goes to coaching all day"],["doc","A school keeps only the name"],["person","It is called a dummy school"]],say:[
["How does this happen?","wonder"],
["A family dreams of a top college.","warm"],
["So the child goes to coaching, all day long.","warm"],
["And some school takes a fee, and keeps only the name.","serious"],
["People call it a *dummy school*. The register is full. The room is empty.","serious"]]},
{t:"meter",label:"Days a CBSE student must be present to sit the Class 10 or 12 board exam",val:75,max:100,lim:75,limLabel:"75%",say:[
["But the board has a rule. *75 percent*.","serious"],
["If your school ran for 200 days, you must be there for 150.","warm"],
["And this year, the counting stopped yesterday. The first of January.","wonder"]]},
{t:"line",p:[["1 Jan","Schools count each child's days"],["7 Jan","Last day to send cases below 75%"],["7 Feb","The board decides who gets relief"],["16 Feb","Board exams begin"]],say:[
["Now the clock is running.","serious"],
["By the 7th of January, schools must send the name of every child below 75. After that, no case is accepted.","serious"],
["By the 7th of February, the board decides.","warm"],
["And on the 16th, the exams begin.","warm"]]},
{t:"bars",b:[["26.5 lakh","Class 10",100],["19.8 lakh","Class 12",75]],max:145,note:"Students registered for the CBSE board exams of 2027.",say:[
["How many children does this touch?","wonder"],
["About 26 and a half lakh in Class 10.","warm"],
["And almost 20 lakh in Class 12. Together, more than *46 lakh*. Most of them are regular. For them, nothing changes.","bright"]]},
{t:"w5",title:"The system",r:[["What","Below 75% present, you may not sit the exam"],["Why now","Attendance is counted up to 1 January"],["How","Empty bench → report → check → yes or no"],["Hit most","Students in coaching, with a dummy school"],["Why there","Their real classroom is not the one on paper"]],say:[
["Let's see the whole system in one picture.","wonder"],
["*What*? Below 75 percent, you may not sit the exam.","serious"],
["*Why now*? Because attendance is counted up to the first of January.","warm"],
["*How*? An empty bench becomes a report. Then a check. Then a yes, or a no.","warm"],
["*Hit most*? Students in coaching, with a dummy school.","serious"],
["*Why there*? Because their real classroom is not the one on paper.","soft"]]},
{t:"sys",core:"The rule: 75% present",r:[["home","Families","Pay two fees","school + class"],["cap","Coaching","A big business","₹58,000 crore"],["bank","Schools","Can lose status","21 in 2024"],["person","Sick children","Can get relief","up to 25%"]],say:[
["Now watch it ripple outward.","wonder"],
["*Families* pay two fees. One for the school on paper. One for the class that is real.","serious"],
["*Coaching* is a business of about 58,000 crore rupees. Dummy schools help it fill the day.","warm"],
["*Schools* can lose their status. In 2024, the board checked 27 schools by surprise. 21 lost their link with the board.","serious"],
["And *sick children* are not forgotten. With real medical papers, the board can forgive up to 25 percent.","bright"]]},
{t:"w5",title:"Who's acting",r:[["CBSE","Can visit any school without warning"],["Schools","Must warn parents in writing"],["Parents","Keep every leave letter and doctor's note"],["You","Check your attendance number this week"],["Example","Aditya asks his school for the real count"]],say:[
["So who is doing what?","warm"],
["The *board* can visit any school without warning, and match the register with the room.","serious"],
["*Schools* must warn parents in writing, when a child falls short.","warm"],
["*Parents* should keep every leave letter, and every doctor's note.","warm"],
["And *you*? If you, or a cousin, has boards this year, ask for the attendance number. Before the seventh.","bright"],
["For example, Aditya called his school, and asked for the true count. It was a hard call. But better now, than in February.","soft"]]},
{t:"quote",text:"A name on a register is not the same as a child in a classroom.",say:[
["So remember Aditya, and his empty bench.","soft"],
["A *name* on a register... is not the same as a child in a classroom.","warm"],
["Let's test what stayed with you.","bright"]]}
],
keys:["CBSE students need 75% attendance to sit the Class 10 and 12 board exams of 2027.","Schools must send all cases below 75% by 7 January. Exams begin on 16 February.","A dummy school keeps a child's name while the child studies only at coaching.","Sick children and a few other real cases can get relief of up to 25%, but it is not automatic."],
quiz:[
{q:"How much attendance does CBSE ask for?",o:["75%","25%","10%","100%"],a:0,why:"In a year of 200 school days, that is 150 days."},
{q:"What is a dummy school?",o:["A school that keeps the name while the child studies elsewhere","A school for toys","A school with no roof","A free online school"],a:0,why:"The register is full, but the classroom is empty."},
{q:"What must schools do by 7 January?",o:["Send all cases below 75%","Hold the exams","Close for a year","Give everyone full marks"],a:0,why:"After that day, no case is accepted."},
{q:"Can a child who was very ill still get a chance?",o:["Yes, with real medical papers","No, never","Only if rich","Only in Class 5"],a:0,why:"The board can forgive up to 25%, but it checks each case."},
{q:"How does a dummy school ripple to a family's money?",o:["They often pay two fees","They pay no fees","School pays them","It has no cost"],a:0,why:"One fee is for the school on paper, and one for the coaching class."}
]}
);
