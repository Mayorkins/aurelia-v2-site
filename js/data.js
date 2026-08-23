/* ============================================================
   AURELIA TRAVEL v2 — sample data layer
   Structured to map 1:1 onto future Supabase tables:
   destinations · experiences · journal_articles
   ============================================================ */

export const DESTINATIONS = [
  {
    id:'italy', name:'AMALFI COAST', country:'ITALY', continent:'europe',
    tagline:'Ancient lemon groves. Vertical villages. La dolce vita, distilled.',
    desc:'Seven miles of cliff, lemon terraces and impossible light — the coast that invented the art of the long lunch.',
    bestSeason:'APR – JUN', seasonKeys:['spring','autumn'], idealLength:'7–10 DAYS', price:4800,
    expCount:14, styles:['culture','romance','luxury'], img:'assets/img/dest-italy.jpg',
    map:{x:50.5,y:30.5},
    why:'The Amalfi Coast is not a checklist — it is a rhythm. Morning swims off a private boat, afternoons lost in Positano’s staircases, evenings that begin with a spritz and end when the last ferry’s light turns the corner of the bay. We base you in family-run cliffside hotels where the owner still chooses the fish at dawn.',
    places:[
      ['POSITANO','The vertical postcard — bougainvillea, linen shops and beach clubs carved into rock.'],
      ['RAVELLO','Garden villas floating 365 metres above the sea. Wagner wrote Parsifal here for a reason.'],
      ['AMALFI','The maritime republic — a cathedral of striped marble and a piazza built for espresso.'],
      ['CAPRI','A private boat day: the Blue Grotto before the crowds, lunch at a dock only locals use.'],
      ['PATH OF THE GODS','The Sentiero degli Dei at sunrise — the coast’s best walk, arranged with a picnic.'],
      ['NAPLES','Begin or end with the world’s greatest pizza and the chaos that invented it.'],
    ],
    food:'Campania cooks with three ingredients and four hundred years of opinion. Expect sfogliatelle still warm, lemons the size of grapefruits, and a table at a trattoria that doesn’t take reservations — except ours.',
    itinerary:[
      ['DAY 01','ARRIVE IN NAPLES','Private transfer south, a first pizza where it was invented, sunset on your terrace.'],
      ['DAY 02','DISCOVER POSITANO','A private walking orientation, then the afternoon is yours — beach club or boutique.'],
      ['DAY 03','PRIVATE BOAT EXPERIENCE','The coast from the water: hidden coves, swims off the bow, lunch in Nerano.'],
      ['DAY 04','AMALFI & RAVELLO','Cathedral cloisters in the morning, Villa Rufolo gardens by golden hour.'],
      ['DAY 05','PATH OF THE GODS','A guided sunrise walk above the clouds, recovery massage in the afternoon.'],
      ['DAY 06','CAPRI BY PRIVATE BOAT','The faraglioni, a silent grotto, and dinner back on the mainland.'],
      ['DAY 07','FAREWELL','A slow breakfast, good coffee, and a suitcase that smells faintly of lemons.'],
    ],
    tips:['Ferries beat roads in high season — we book the front seats and skippers who know the quiet coves.','May and late September offer the same light with half the crowd.','Pack less: Positano’s staircases punish heavy luggage.','Ravello concerts sell out — we hold tickets for guests.']
  },
  {
    id:'japan', name:'KYOTO & BEYOND', country:'JAPAN', continent:'asia',
    tagline:'Ancient traditions. Neon nights. Endless discovery.',
    desc:'Temples at dawn, ramen at midnight — a country that treats every detail as an art form.',
    bestSeason:'MAR – MAY', seasonKeys:['spring','autumn'], idealLength:'10–14 DAYS', price:3200,
    expCount:22, styles:['culture','adventure'], img:'assets/img/dest-japan.jpg',
    map:{x:83.8,y:33.5},
    why:'Japan rewards the traveler who slows down. Our Kyoto weeks pair a private tea master with temple gates opened before the crowds, then send you into the mountains for ryokan nights — cedar baths, kaiseki dinners, futons made while you soak. Expect precision: trains timed to the minute, guides who text you the platform photo.',
    places:[
      ['FUSHIMI INARI','Ten thousand torii gates — we go at 6 AM, when the mountain belongs to foxes.'],
      ['ARASHIYAMA','Bamboo groves and river boats on Kyoto’s western edge.'],
      ['GION','The geiko district at dusk, with a guide who explains what you’re actually seeing.'],
      ['NAOSHIMA','An island of art — Ando museums built into the hillside above the Seto Sea.'],
      ['HAKONE','Onsen ryokan with Fuji framed in the window on a clear morning.'],
      ['TOKYO','End where the future lives: depachika food halls, vinyl bars, quiet shrines between towers.'],
    ],
    food:'From a seven-seat counter in Pontocho Alley to a 4 AM tuna breakfast, Japan is the world’s deepest food country. We book the counters you can’t and translate the ones you shouldn’t miss.',
    itinerary:[
      ['DAY 01','ARRIVE IN TOKYO','A neon-soft landing: izakaya dinner with your guide, sleep by 22:00.'],
      ['DAY 02','TOKYO, QUIET SIDE','Meiji Shrine before the crowds, then depachika grazing and a vinyl bar.'],
      ['DAY 03','BULLET TRAIN WEST','First-class shinkansen to Kyoto — bento boxes and Fuji out the left window.'],
      ['DAY 04','KYOTO TEMPLES','Fushimi Inari at dawn, Kiyomizu by lantern light.'],
      ['DAY 05','TEA & CALLIGRAPHY','A private tea master, then the brush: your name in kanji to take home.'],
      ['DAY 06','ARASHIYAMA & GION','Bamboo at eight, river boat at ten, the geiko district at dusk.'],
      ['DAY 07','RYOKAN NIGHT','Cedar bath, kaiseki for twelve courses, futons turned down.'],
    ],
    tips:['Cash is still king outside cities — we pre-load an IC card for trains and konbini.','Cherry blossom books out 9 months ahead; we hold ryokan rooms for guests.','Shoes off often — pack your best socks.','Pocket Wi-Fi is arranged with your welcome pack.']
  },
  {
    id:'greece', name:'SANTORINI & THE CYCLADES', country:'GREECE', continent:'europe',
    tagline:'Whitewash and wine-dark seas. The light poets keep trying to describe.',
    desc:'Caldera sunsets, secret beaches and tavernas where the fish was swimming this morning.',
    bestSeason:'MAY – OCT', seasonKeys:['summer','autumn'], idealLength:'7–10 DAYS', price:2900,
    expCount:11, styles:['romance','luxury','relax'], img:'assets/img/dest-greece.jpg',
    map:{x:52.8,y:33.6},
    why:'Everyone sees the same Santorini sunset; almost nobody sees it from the right terrace. We place you in cave houses on the caldera’s quiet lip, charter skippered caïques to beaches with no road, and book the tavernas where the menu is whatever the boat brought in.',
    places:[
      ['OIA','The famous blue domes — at 7 AM, before the cruise ships wake.'],
      ['AKROTIRI','A Minoan city under volcanic ash; Pompeii’s older, sunnier cousin.'],
      ['FOLEGANDROS','The Cyclades’ best-kept secret — one square, three tavernas, no noise.'],
      ['AMOUDI BAY','Cliff-jump, then octopus at a dockside table with your feet near the water.'],
      ['SANTO WINES','Assyrtiko tasting on the caldera rim as the light goes gold.'],
      ['RED BEACH','Volcanic drama; go early, go by boat.'],
    ],
    food:'Greek island food is honesty on a plate: fava with capers, tomatokeftedes, grilled octopus, honey yogurt. We book the tables with the view and the ones the locals defend.',
    itinerary:[
      ['DAY 01','ARRIVE SANTORINI','Cave-house check-in, first caldera sunset from your own terrace.'],
      ['DAY 02','OIA BEFORE THE CROWDS','A private dawn walking tour, then pool hours and a slow lunch.'],
      ['DAY 03','PRIVATE CAÏQUE','Sail the caldera: hot springs, Red Beach, lunch anchored in a cove.'],
      ['DAY 04','WINE & AKROTIRI','Volcanic history, then assyrtiko at golden hour.'],
      ['DAY 05','FERRY TO FOLEGANDROS','The quiet island — square dinner under the bougainvillea.'],
      ['DAY 06','THE SECRET BEACHES','A local boat, a picnic, and water that doesn’t look real.'],
      ['DAY 07','FAREWELL','One last swim, one last freddo, Athens or home.'],
    ],
    tips:['Shoulder season (May, October) is the insider choice — same blue, half the boats.','Caldera stairs are no joke; we arrange porters for all transfers.','Ferries are wind-dependent — our itinerary buffers absorb it.','Sunset in Oia: go to the akrotiri lighthouse side instead.']
  },
  {
    id:'morocco', name:'MOROCCO', country:'MOROCCO', continent:'africa',
    tagline:'Medinas, mountains and a desert that erases your sense of scale.',
    desc:'Mint tea in a tiled courtyard, then a camel train into dunes taller than cathedrals.',
    bestSeason:'OCT – APR', seasonKeys:['autumn','winter','spring'], idealLength:'8–11 DAYS', price:2400,
    expCount:16, styles:['adventure','culture'], img:'assets/img/dest-morocco.jpg',
    map:{x:46.2,y:39.2},
    why:'Morocco is a sensory education. Our routes begin in a Marrakech riad hidden down an unmarked alley, cross the Atlas with Berber guides whose families live there, and end in a private Sahara camp where the stars feel like a ceiling. Every guide is a storyteller; every meal is an event.',
    places:[
      ['MARRAKECH','The medina — get joyfully lost with a guide who grew up in it.'],
      ['ATLAS MOUNTAINS','Berber villages, walnut valleys and the highest pass in North Africa.'],
      ['MERZOUGA','The Erg Chebbi dunes — camel-out, drum circle, sleep under canvas.'],
      ['FES','The medieval mind of Morocco — tanneries, scholars, and 9,000 alleys.'],
      ['CHEFCHAOUEN','The blue city; bring a camera and no schedule.'],
      ['ESSAOUIRA','Atlantic wind, grilled sardines, and a fortified seafront built for wandering.'],
    ],
    food:'Tagine, rfissa, pastilla, msemen with honey — Morocco’s kitchens are its other monuments. We arrange home dinners with families, not tourist shows.',
    itinerary:[
      ['DAY 01','MARRAKECH RIADS','Mint tea on arrival, a gentle wander as the square ignites at dusk.'],
      ['DAY 02','THE MEDINA','Souks with a master guide, then Jardin Majorelle at opening.'],
      ['DAY 03','ACROSS THE ATLAS','The Tizi n’Tichka pass to a kasbah hotel above the palmeraie.'],
      ['DAY 04','GORGES & DUNES','Todra Gorge walls at noon, camels into Erg Chebbi by sunset.'],
      ['DAY 05','THE SAHARA','Sunrise on the dunes, sand-boarding, drums and astronomy by fire.'],
      ['DAY 06','TO FES','Cedar forests and macaques en route to the medieval city.'],
      ['DAY 07','FES, UNFILTERED','Tanneries, weavers, and the world’s oldest university.'],
    ],
    tips:['Haggling is theatre — enjoy it, and let your guide close the deal.','Dress modestly in medinas; light layers solve everything.','Desert nights are cold even in spring — we provide proper blankets.','Fridays are prayer days; we time souk visits around them.']
  },
  {
    id:'switzerland', name:'SWITZERLAND', country:'SWITZERLAND', continent:'europe',
    tagline:'Railway windows designed by giants. Lakes that look retouched.',
    desc:'The Glacier Express, silent summits and hotels your grandchildren will hear about.',
    bestSeason:'JUN – SEP', seasonKeys:['summer','winter'], idealLength:'7–10 DAYS', price:3900,
    expCount:9, styles:['adventure','luxury','relax'], img:'assets/img/dest-swiss.jpg',
    map:{x:48.7,y:27.6},
    why:'Switzerland is infrastructure as poetry — trains that arrive on the second, climbing through scenery no filmmaker could afford. We stitch the great rail routes into one seamless journey: panoramic seats reserved, luggage forwarded hotel-to-hotel, fondue arranged at 2,000 metres.',
    places:[
      ['ZERMATT','The Matterhorn from your balcony — and from the Gornergrat at dawn.'],
      ['ST. MORITZ','Alpine glamour with actual substance: lakes, galleries and grand hotels.'],
      ['LUCERNE','Chapel Bridge, lake steamers and Rigi’s golden round-trip.'],
      ['INTERLAKEN','Between two lakes, under three giants — the Jungfrau in full.'],
      ['BERNESE OBERLAND','Valley of 72 waterfalls; walk the Mürren ledge path.'],
      ['LAKE GENEVA','Terraced vineyards of Lavaux with a tasting train below.'],
    ],
    food:'Beyond fondue: rösti done properly, alpine cheeses older than some countries, and valley restaurants reachable only by cable car — which is exactly why we love them.',
    itinerary:[
      ['DAY 01','ZURICH TO LUCERNE','Old town walk, lake steamer, first fondue.'],
      ['DAY 02','RIGI, QUEEN OF MOUNTAINS','Cogwheel up, boat back — the golden round trip.'],
      ['DAY 03','THE GLACIER EXPRESS','Eight hours, 291 bridges, the slowest fast train on earth.'],
      ['DAY 04','ZERMATT & THE MATTERHORN','Gornergrat railway to 3,089 m for the famous view.'],
      ['DAY 05','CAR-FREE VILLAGE LIFE','Hike the 5-lake trail or do nothing beautifully.'],
      ['DAY 06','INTERLAKEN & JUNGFRAU','Top of Europe: the Sphinx terrace at 3,454 m.'],
      ['DAY 07','FAREWELL','Chocolate, watches, and a train to the airport timed to the minute.'],
    ],
    tips:['The Swiss Half Fare Card pays for itself in two days — arranged with your documents.','Window seats are reserved months ahead; we hold them.','Summer trail passes and winter ski passes both pre-loaded.','Shops close Sundays — picnic supplies are suggested on day one.']
  },
  {
    id:'maldives', name:'THE MALDIVES', country:'MALDIVES', continent:'asia',
    tagline:'A thousand islands of impossible blue. Do nothing, exceptionally well.',
    desc:'Overwater villas, house reefs at your ladder and sunsets that reset your heartbeat.',
    bestSeason:'NOV – APR', seasonKeys:['winter','spring'], idealLength:'5–8 DAYS', price:5400,
    expCount:7, styles:['luxury','relax','romance'], img:'assets/img/dest-maldives.jpg',
    map:{x:65.5,y:52.5},
    why:'The Maldives is a lesson in subtraction. We match you to the right atoll for your season, time the seaplane to the minute, and reserve the sandbank dinner you’ll describe for years. Everything else is water, light and the slowest days of your life.',
    places:[
      ['YOUR HOUSE REEF','Turtles at 10 AM, rays at dusk — right off your villa ladder.'],
      ['SANDBANK EXCURSION','A private island for three hours: picnic, parasol, nobody.'],
      ['DOLPHIN CRUISE','Spinner dolphins at golden hour, riding the bow wake.'],
      ['THE SPA OVER WATER','Glass floor, marine life below, masseuse above.'],
      ['NIGHT SNORKEL','The reef after dark — an entirely different cast.'],
      ['MALÉ MARKETS','One hour of real life before or after your island.'],
    ],
    food:'Island dining is private by default: toes-in-sand barbecues, overwater teppanyaki, floating breakfasts. Menus are confirmed around your preferences before you land.',
    itinerary:[
      ['DAY 01','SEAPLANE ARRIVAL','Barefoot check-in, first swim before your bags arrive.'],
      ['DAY 02','THE HOUSE REEF','Guided snorkel orientation, floating lunch, sunset cruise.'],
      ['DAY 03','SANDBANK DAY','Your own island, a picnic, and photographs with no one in them.'],
      ['DAY 04','SPA & STILLNESS','Morning treatment, afternoon hammock, dinner on the deck.'],
      ['DAY 05','DIVE OR DOLPHINS','Two-tank dive or a dolphin quest — your call.'],
      ['DAY 06','FAREWELL','Last swim, last sunrise, seaplane home via Malé.'],
    ],
    tips:['November–April means calm seas and dry trade winds.','Resorts include reef-safe sunscreen — leave yours at home.','Half-board upgrades usually win over à-la-carte; we pre-run the math.','Seaplanes fly daylight only — we time international arrivals to match.']
  },
  {
    id:'cape-town', name:'CAPE TOWN', country:'SOUTH AFRICA', continent:'africa',
    tagline:'Where a mountain meets an ocean and a city meets its vineyards.',
    desc:'Table Mountain mornings, Cape Point drives and long wine-farm lunches in Stellenbosch.',
    bestSeason:'NOV – MAR', seasonKeys:['summer','spring'], idealLength:'7–10 DAYS', price:2700,
    expCount:8, styles:['adventure','culture','relax'], img:'assets/img/dest-capetown.jpg',
    map:{x:51.8,y:70.5},
    why:'Cape Town compresses a continent into a week: penguins at Boulders, the Cape of Good Hope at lunch, world-class wine twenty minutes from town. We pair it with a private reserve for a soft-safari finish — Big Five by day, stars by night.',
    places:[
      ['TABLE MOUNTAIN','Cable car at opening, or the Platteklip hike with a guide.'],
      ['CAPE POINT','The drive of the trip — Chapman’s Peak and the lighthouse.'],
      ['BOULDERS BEACH','African penguins an arm’s length away on the boardwalk.'],
      ['STELLENBOSCH','Cape Dutch gables and long-table wine-farm lunches.'],
      ['BO-KAAP','The technicolour quarter; best explored with a resident foodie.'],
      ['ROBBEN ISLAND','Solemn, essential history — first ferry, private guide.'],
    ],
    food:'Cape cuisine is a collision of Cape Malay spice, braai culture and serious fine dining at half the price of Europe. We hold the tables that book out months ahead.',
    itinerary:[
      ['DAY 01','V&A WATERFRONT','Arrive, exhale, sunset at the harbour with the mountain behind you.'],
      ['DAY 02','TABLE MOUNTAIN','Summit at opening, city bowl wander, Camps Bay for dusk.'],
      ['DAY 03','CAPE POINT','Chapman’s Peak drive, penguins at Boulders, seafood in Kalk Bay.'],
      ['DAY 04','WINELANDS','Stellenbosch cellar doors and a long-table lunch under the oaks.'],
      ['DAY 05','TO THE BUSH','Fly or drive to a private reserve; first game drive at golden hour.'],
      ['DAY 06','SAFARI','Dawn and dusk drives, siesta by the waterhole in between.'],
      ['DAY 07','FAREWELL','One last sighting, one last braai, home with red dust on your boots.'],
    ],
    tips:['Cape summer (Nov–Mar) is dry; pack a wind layer regardless.','Wine tram and tastings are pre-booked to avoid queues.','Table Mountain closes in wind — we keep your summit day flexible.','Malaria-free reserves are selected for family travel.']
  },
  {
    id:'patagonia', name:'PATAGONIA', country:'CHILE & ARGENTINA', continent:'south-america',
    tagline:'Granite cathedrals at the end of the world. Wind included, free of charge.',
    desc:'Torres del Paine, Perito Moreno and estancias a day’s ride from the nearest road.',
    bestSeason:'NOV – MAR', seasonKeys:['summer','spring'], idealLength:'10–14 DAYS', price:3600,
    expCount:6, styles:['adventure'], img:'assets/img/dest-patagonia.jpg',
    map:{x:29,y:77},
    why:'Patagonia is the antidote to over-planned travel — and it punishes the under-planned. Our routes thread Chilean and Argentine parks with the right refugios, the right guides and the right weather windows, so all you carry is a daypack and disbelief.',
    places:[
      ['TORRES DEL PAINE','The towers at sunrise — worth every step of the 4 AM start.'],
      ['PERITO MORENO','A glacier that calves house-sized ice as you watch from the walkways.'],
      ['EL CHALTÉN','Fitz Roy’s skyline and the best self-guided trails on earth.'],
      ['ESTANCIA DAY','Ride with gauchos, lamb asado at noon, silence at night.'],
      ['GREY GLACIER','Kayak among blue icebergs older than writing.'],
      ['USHUAIA','The end of the map — and the gateway to Antarctica.'],
    ],
    food:'Patagonian kitchens run on fire: whole lamb over coals, king crab in Puerto Natales, Calafate sours at sunset, and Malbec that tastes better after 20 km of trail.',
    itinerary:[
      ['DAY 01','PUNTA ARENAS','Fly south, feel the air change, rest for the trail.'],
      ['DAY 02','INTO THE PARK','Transfer to Torres del Paine; first sight of the massif.'],
      ['DAY 03','BASE OF THE TOWERS','The iconic sunrise hike — 18 km of meaning.'],
      ['DAY 04','FRENCH VALLEY','Hanging glaciers cracking above the amphitheatre.'],
      ['DAY 05','GREY GLACIER','Icebergs by kayak, then a slow refugio afternoon.'],
      ['DAY 06','CROSS TO ARGENTINA','Border crossing to El Calafate on the steppe road.'],
      ['DAY 07','PERITO MORENO','The calving glacier, boardwalks and optional ice-trek.'],
      ['DAY 08','ESTANCIA FAREWELL','Ride out with gauchos, asado, and stars without end.'],
    ],
    tips:['Wind is the weather — layered shells over puffy jackets.','November and March have the trails to themselves.','Refugios are rustic by design; private rooms are secured early.','Chile/Argentina logistics are handled — you just walk.']
  },
];

/* ---------- travel collections (home tiles) ---------- */
export const COLLECTIONS = [
  { id:'luxury', name:'LUXURY ESCAPES', count:'34 JOURNEYS', img:'assets/img/col-luxury.jpg', blurb:'Villas, yachts and the art of doing nothing well.' },
  { id:'adventure', name:'ADVENTURE', count:'28 JOURNEYS', img:'assets/img/col-adventure.jpg', blurb:'Summits, deserts and stories told at altitude.' },
  { id:'culture', name:'CULTURAL JOURNEYS', count:'41 JOURNEYS', img:'assets/img/col-culture.jpg', blurb:'Temples at dawn, tables with locals, context included.' },
  { id:'romance', name:'ROMANTIC GETAWAYS', count:'19 JOURNEYS', img:'assets/img/col-romance.jpg', blurb:'For two people and one very good decision.' },
];

/* ---------- the Amalfi Experience (home story) ---------- */
export const JOURNEY_AMALFI = {
  dest:'italy', title:'THE AMALFI EXPERIENCE', days:'7 DAYS', from:4800,
  steps:[
    { n:'DAY 01', t:'ARRIVE IN NAPLES', img:'assets/img/jr-arrive.jpg',
      p:'Land in the chaos capital of Italian food. Private transfer down the coast, first pizza where it was invented, sunset on your cliffside terrace.' },
    { n:'DAY 02', t:'DISCOVER POSITANO', img:'assets/img/jr-positano.jpg',
      p:'A private orientation through the staircases — the linen shops, the hidden bar, the right beach club — then the afternoon is entirely yours.' },
    { n:'DAY 03', t:'PRIVATE BOAT EXPERIENCE', img:'assets/img/jr-boat.jpg',
      p:'The coast as it was meant to be seen: from the water. Swim coves, prosecco on the bow, lunch at a dock-only trattoria in Nerano.' },
    { n:'DAY 04', t:'AMALFI & RAVELLO', img:'assets/img/hero-amalfi.jpg',
      p:'Striped-marble cathedral cloisters in the morning; Ravello’s garden villas floating above the sea by golden hour; dinner you’ll write home about.' },
  ],
};

/* ---------- experiences marketplace ---------- */
export const EXPERIENCES = [
  { id:'santorini-sail', title:'PRIVATE SANTORINI SAIL', cat:'ROMANCE', days:3, price:1200, dest:'greece',
    includes:['PRIVATE SKIPPER','SUNSET SAIL','LOCAL DINING'], img:'assets/img/exp-sail.jpg' },
  { id:'kyoto-tea', title:'KYOTO TEA & TEMPLES', cat:'CULTURE', days:2, price:480, dest:'japan',
    includes:['TEA MASTER','PRIVATE TEMPLE','CALLIGRAPHY'], img:'assets/img/exp-tea.jpg' },
  { id:'atlas-trek', title:'ATLAS MOUNTAINS EXPEDITION', cat:'ADVENTURE', days:5, price:1850, dest:'morocco',
    includes:['BERBER GUIDES','MOUNTAIN LODGES','DESERT CAMP'], img:'assets/img/dest-morocco.jpg' },
  { id:'maldives-dive', title:'MALDIVES HOUSE REEF DIVE', cat:'ADVENTURE', days:4, price:2100, dest:'maldives',
    includes:['PRIVATE DIVE GUIDE','NIGHT SNORKEL','DHONI CHARTER'], img:'assets/img/dest-maldives.jpg' },
  { id:'tuscan-table', title:'THE TUSCAN TABLE', cat:'FOOD', days:4, price:1950, dest:'italy',
    includes:['TRUFFLE HUNT','WINE ESTATE','CHEF’S TABLE'], img:'assets/img/testimonial.jpg' },
  { id:'aurora-lodge', title:'NORTHERN LIGHTS, PRIVATELY', cat:'LUXURY', days:5, price:3400, dest:'switzerland',
    includes:['GLASS SUITE','PRIVATE GUIDE','HUSKY SAFARI'], img:'assets/img/exp-lights.jpg' },
  { id:'island-reset', title:'THE ISLAND RESET', cat:'WELLNESS', days:6, price:2600, dest:'maldives',
    includes:['OVERWATER SPA','SUNRISE YOGA','PERSONAL CHEF'], img:'assets/img/col-luxury.jpg' },
  { id:'amalfi-two', title:'THE AMALFI COAST, FOR TWO', cat:'LUXURY', days:5, price:3200, dest:'italy',
    includes:['CLIFFSIDE SUITE','PRIVATE BOAT','CANDLELIT DINNER'], img:'assets/img/col-romance.jpg' },
];
export const EXPERIENCE_CATS = ['ALL','LUXURY','ADVENTURE','CULTURE','FOOD','WELLNESS','ROMANCE'];

/* ---------- journal ---------- */
export const ARTICLES = [
  { id:'48-hours-kyoto', cat:'DESTINATIONS', title:'48 HOURS IN KYOTO', img:'assets/img/journal-kyoto.jpg',
    dek:'Two days, four temples, one perfect bowl of ramen — how to touch the soul of Japan’s old capital without rushing it.',
    author:'EMI TANAKA', date:'AUG 12, 2026', read:'7 MIN READ',
    body:[
      'Kyoto rewards the early riser so completely it feels like a secret the city keeps on purpose. Arrive at Fushimi Inari at six and the thousand gates belong to you, the foxes and the mist — by ten, it belongs to everyone.',
      'Day one belongs to the east: Kiyomizu at opening, the lanes of Sannenzaka before the shops lift their shutters, and lunch at a counter where the soba is rolled by hand in front of you. In the afternoon, a private tea master in Gion will slow your heartbeat to match the room.',
      'Day two, go west and go slow: the bamboo of Arashiyama at eight, a rowboat on the Hozu river, and a final bowl of ramen so good you’ll check if flights can be moved. They can. We checked for you.',
    ],
    quote:'Kyoto doesn’t ask for your attention. It assumes you brought it.' },
  { id:'secret-beaches-greece', cat:'INSPIRATION', title:'THE SECRET BEACHES OF GREECE', img:'assets/img/journal-greece.jpg',
    dek:'No sunbeds, no DJ, no road. Ten coves the islanders would prefer we didn’t publish — reached the right way.',
    author:'NICO PAPPAS', date:'JUL 30, 2026', read:'5 MIN READ',
    body:[
      'Every Greek island has two beach lists: the one in the brochures, and the one recited quietly over coffee. The second kind rarely has a name you can Google, and almost never has a road. That is rather the point.',
      'The rule of the secret beach is simple: arrive by water or on foot, arrive before eleven, leave nothing but a donation in the taverna nearest the trailhead. Our skippers carry the second list and know which cove is sheltered from which wind.',
      'Bring a mask — the Aegean hides octopus gardens in three metres of water — and bring less than you think. Shade, water, bread, cheese: the Greeks perfected this picnic several thousand years ago.',
    ],
    quote:'The best beach club in Greece has no membership, no music, and no membership.' },
  { id:'morocco-next-adventure', cat:'ADVENTURE', title:'WHY MOROCCO SHOULD BE YOUR NEXT ADVENTURE', img:'assets/img/journal-morocco.jpg',
    dek:'One country, four worlds — medina, mountain, desert and ocean, all within a day’s drive of each other.',
    author:'YUSRA BENALI', date:'JUL 18, 2026', read:'6 MIN READ',
    body:[
      'Few countries compress this much planet into a manageable map. Where else can breakfast be a riad courtyard in a medieval medina and dinner be a drum circle under dunes taller than your hotel back home?',
      'The Atlas Mountains are Morocco’s backbone and its best-kept hiking secret — walnut valleys, Berber villages and passes where the only traffic is goats with opinions. Cross them south and the Sahara begins like an afterthought the earth decided to take seriously.',
      'Go between October and April: the light is lower, the crowds are thinner, and the desert nights are crisp enough to make the campfires mean something.',
    ],
    quote:'In the Sahara, silence is not the absence of sound. It is a texture.' },
  { id:'art-of-slow-travel', cat:'TRAVEL TIPS', title:'THE ART OF SLOW TRAVEL', img:'assets/img/journal-slow.jpg',
    dek:'One city, one week, no checklist. Why the best souvenir is a routine you miss when you land.',
    author:'AMELIE ROUX', date:'JUN 26, 2026', read:'4 MIN READ',
    body:[
      'There is a particular joy in knowing where your coffee comes from on day four of a trip. The same bar, the same table, the same nod from the owner — travel research is full of sights, but memory is built from repetitions.',
      'Slow travel is not doing less; it is noticing more. Choose one neighbourhood, learn its rhythm, shop at its market, and let a place stop performing for you. The second visit to a restaurant is always better than the first.',
      'Pack the itinerary with anchors, not bookings: one reservation, one walk, one wild card per day. The rest is the trip.',
    ],
    quote:'Nobody falls in love with a city on a schedule. They fall in love on day four.' },
  { id:'marrakech-riads', cat:'CULTURE', title:'THE HIDDEN RIADS OF MARRAKECH', img:'assets/img/dest-morocco.jpg',
    dek:'Behind unmarked doors in a thousand-year-old maze: the courtyard houses that taught the world what calm means.',
    author:'YUSRA BENALI', date:'JUN 09, 2026', read:'6 MIN READ',
    body:[
      'The medina of Marrakech presents a flat, pink, indifferent face to the street — and that is the trick. Riads turn inward. Push open an unmarked cedar door and the noise of the souk falls a floor away, replaced by fountains, orange trees and geometry.',
      'The architecture is a philosophy: zellige tilework that took apprentices a decade to learn, tadelakt plaster burnished by hand, and a courtyard designed to pull hot air up and cool air down centuries before air conditioning.',
      'Stay in one with fewer than ten rooms, where the manager’s family still lives upstairs. Your mint tea will taste like hospitality rather than policy.',
    ],
    quote:'A riad is a house that minds its own business — and quietly changes yours.' },
  { id:'eat-naples', cat:'FOOD', title:'HOW TO EAT NAPLES', img:'assets/img/jr-arrive.jpg',
    dek:'Pizza is the beginning, not the story. A walking guide to the most opinionated food city on earth.',
    author:'SOFIA MARINO', date:'MAY 28, 2026', read:'5 MIN READ',
    body:[
      'Naples does not care what you think of it, and that is precisely why its food is untouchable. Recipes here are not reinvented; they are defended. The margherita was perfected in 1889 and the city has seen no reason to update the firmware.',
      'Begin standing: a portafoglio pizza folded like a wallet at a 40-centimetre counter. Continue with sfogliatelle still dangerous from the oven, cuoppo of fried anchovies from a cart, and an espresso taken at the bar — sitting down costs more and impresses no one.',
      'End where the city goes quiet: a family trattoria in the Spanish Quarter, where the ragù has been on the stove since Sunday and the owner decides what you’re having. Say yes. Always say yes.',
    ],
    quote:'In Naples, “what do you recommend?” is the only menu question that matters.' },
];
export const ARTICLE_CATS = ['ALL','DESTINATIONS','TRAVEL TIPS','FOOD','CULTURE','ADVENTURE','INSPIRATION'];

/* ---------- planner / booking constants ---------- */
export const TRAVEL_STYLES = ['LUXURY','ADVENTURE','CULTURE','RELAXATION','ROMANCE'];
export const STYLE_FACTORS = { LUXURY:1.55, ADVENTURE:1.1, CULTURE:1.0, RELAXATION:1.05, ROMANCE:1.2 };
export const BUDGETS = [
  { id:'b1', range:'$3K – $5K', label:'SIGNATURE', min:3000 },
  { id:'b2', range:'$5K – $8K', label:'PREMIUM', min:5000 },
  { id:'b3', range:'$8K – $15K', label:'LUXE', min:8000 },
  { id:'b4', range:'$15K+', label:'BESPOKE', min:15000 },
];

export const byId = (arr, id)=> arr.find(x=> x.id === id);
export const money = (n)=> '$' + Math.round(n).toLocaleString('en-US');
