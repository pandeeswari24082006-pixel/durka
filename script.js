/* =========================================================================
   TRAVELMATE — Corporate Employee Travel Booking System
   Vanilla JS single-file application logic
   ========================================================================= */

/* ============================ DATA: DESTINATIONS ============================ */
const DESTINATIONS = [
  // ---------------- HILL STATIONS (10) ----------------
  mkDest("Ooty","Tamil Nadu","Hill Stations","The 'Queen of the Nilgiris', known for its tea gardens, colonial-era bungalows and the toy train that climbs through the hills.",
    ["Ooty Lake","Botanical Garden","Doddabetta Peak","Nilgiri Mountain Railway"],
    ["Savoy Hotel","Sterling Ooty","Fortune Resort Sullivan Court"],
    ["Earl's Secret","Shinkow's Chinese","Nahar Sadan"],
    ["Charring Cross Market","Tea & chocolate shops on Commercial Road"],
    "Apr–Jun, Sep–Nov","11°C – 25°C","Coimbatore 88 km","2.5 hrs from Coimbatore",2400),
  mkDest("Munnar","Kerala","Hill Stations","Rolling tea estates, misty valleys and spice plantations in the Western Ghats.",
    ["Eravikulam National Park","Tea Museum","Mattupetty Dam","Top Station"],
    ["Windermere Estate","Fragrant Nature Munnar","Spice Tree Munnar"],
    ["Rapsy Restaurant","Saravana Bhavan Munnar","Windermere Dining Room"],
    ["Munnar Tea & Spice shops","Devikulam handicraft stalls"],
    "Sep–Mar","10°C – 22°C","Kochi 130 km","3.5 hrs from Kochi",2600),
  mkDest("Coorg","Karnataka","Hill Stations","Coffee-scented hills of Kodagu, waterfalls and colonial cantonment towns.",
    ["Abbey Falls","Raja's Seat","Namdroling Monastery","Dubare Elephant Camp"],
    ["Taj Madikeri","Orange County Coorg","Evolve Back Coorg"],
    ["Coorg Cuisine Court","Raintree Restaurant","The Verandah"],
    ["Madikeri coffee & spice stores"],
    "Oct–Mar","15°C – 24°C","Bengaluru 260 km","5.5 hrs from Bengaluru",2500),
  mkDest("Shimla","Himachal Pradesh","Hill Stations","Former summer capital of British India, with Mall Road, Gothic architecture and pine forests.",
    ["The Ridge","Mall Road","Jakhoo Temple","Kufri"],
    ["The Oberoi Cecil","Radisson Jass Shimla","Snow Valley Resorts"],
    ["Cafe Simla Times","Wake & Bake Cafe","Ashiana Ridge"],
    ["Mall Road shopping arcade","Lakkar Bazaar woodcraft"],
    "Mar–Jun, Dec–Jan (snow)","4°C – 20°C","Chandigarh 115 km","3.5 hrs from Chandigarh",2800),
  mkDest("Manali","Himachal Pradesh","Hill Stations","Gateway to the Himalayas with snow peaks, adventure sports and riverside cafes.",
    ["Solang Valley","Hadimba Temple","Old Manali","Rohtang Pass"],
    ["Span Resort & Spa","Manuallaya Resort","Snow Valley Resorts Manali"],
    ["Johnson's Cafe","Cafe 1947","Drifters' Cafe"],
    ["Mall Road Manali handicrafts"],
    "Mar–Jun, Oct–Feb","1°C – 22°C","Chandigarh 310 km","8 hrs from Chandigarh",3000),
  mkDest("Darjeeling","West Bengal","Hill Stations","Tea capital of India with views of Kanchenjunga and the UNESCO toy train.",
    ["Tiger Hill sunrise","Batasia Loop","Darjeeling Himalayan Railway","Peace Pagoda"],
    ["Mayfair Darjeeling","Cedar Inn","Sinclairs Darjeeling"],
    ["Glenary's","Kunga Restaurant","Sonam's Kitchen"],
    ["Nehru Road tea shops"],
    "Mar–May, Oct–Nov","6°C – 18°C","Bagdogra 68 km","3 hrs from Bagdogra",2700),
  mkDest("Mussoorie","Uttarakhand","Hill Stations","The 'Queen of Hills' with panoramic Doon Valley and Himalayan views.",
    ["Kempty Falls","Gun Hill","Camel's Back Road","Lal Tibba"],
    ["JW Marriott Mussoorie","Fortune Park Resort","Kasmanda Palace"],
    ["Kalsang Restaurant","Cafe Ivy","Landour Bakehouse"],
    ["Mall Road Mussoorie curios"],
    "Mar–Jun, Sep–Nov","8°C – 24°C","Dehradun 35 km","1.5 hrs from Dehradun",2300),
  mkDest("Nainital","Uttarakhand","Hill Stations","A Kumaon lake town centred on the emerald Naini Lake.",
    ["Naini Lake boating","Naina Devi Temple","Snow View Point","Mall Road"],
    ["The Naini Retreat","Manu Maharani","Fairhavens Hotel"],
    ["Sonam's Kitchen","Embassy Restaurant","Machan Restaurant"],
    ["Naini Lake handicraft market"],
    "Mar–Jun, Sep–Nov","7°C – 23°C","Kathgodam 35 km","1.5 hrs from Kathgodam",2400),
  mkDest("Kodaikanal","Tamil Nadu","Hill Stations","A quiet plateau hill station with a star-shaped lake and pine forests.",
    ["Kodai Lake","Coaker's Walk","Bryant Park","Pillar Rocks"],
    ["Carlton Kodaikanal","Sterling Kodai Lake","Elephant Valley Resort"],
    ["Cloud Street","Altaf's Cafe","Pastry Corner"],
    ["Kodai homemade chocolate shops"],
    "Apr–Jun, Sep–Oct","9°C – 20°C","Madurai 120 km","3.5 hrs from Madurai",2500),
  mkDest("Gangtok","Sikkim","Hill Stations","Capital of Sikkim with monasteries, ropeways and views of Kanchenjunga.",
    ["MG Marg","Tsomgo Lake","Rumtek Monastery","Gangtok Ropeway"],
    ["Mayfair Spa Resort Gangtok","The Elgin Nor-Khill","Summit Denzong"],
    ["Taste of Tibet","Roll House","Baker's Cafe"],
    ["MG Marg boutique shops"],
    "Mar–Jun, Oct–Nov","5°C – 20°C","Bagdogra 124 km","4.5 hrs from Bagdogra",3200),

  // ---------------- BEACHES & COASTAL (10) ----------------
  mkDest("Goa","Goa","Beaches & Coastal","Golden beaches, Portuguese heritage churches and a thriving beach-shack culture.",
    ["Baga Beach","Basilica of Bom Jesus","Fort Aguada","Dudhsagar Falls"],
    ["Taj Fort Aguada","Novotel Goa Resort","The LaLiT Golf & Spa Resort"],
    ["Fisherman's Wharf","Gunpowder Assagao","Britto's Baga"],
    ["Anjuna Flea Market","Mapusa Market"],
    "Nov–Feb","20°C – 32°C","Dabolim Airport 30 km","45 min from airport",2900),
  mkDest("Puducherry","Puducherry","Beaches & Coastal","French Quarter promenade, pastel villas and the planned town of Auroville nearby.",
    ["Promenade Beach","French Quarter","Auroville","Sri Aurobindo Ashram"],
    ["Palais de Mahe","The Promenade","Le Dupleix"],
    ["Cafe des Arts","Villa Shanti","Baker Street"],
    ["Rue Bussy boutique stores"],
    "Oct–Mar","22°C – 32°C","Chennai 160 km","3.5 hrs from Chennai",2300),
  mkDest("Kovalam","Kerala","Beaches & Coastal","Crescent beaches, a working lighthouse and Ayurvedic resorts along the Arabian Sea.",
    ["Lighthouse Beach","Hawah Beach","Vellayani Lake","Kovalam Light House"],
    ["Taj Green Cove Kovalam","Leela Kovalam","Uday Samudra"],
    ["Fusion Bay","Waves Restaurant","Lonely Planet Cafe"],
    ["Kovalam beach-road handicrafts"],
    "Sep–Mar","23°C – 33°C","Thiruvananthapuram 16 km","30 min from Trivandrum",2600),
  mkDest("Gokarna","Karnataka","Beaches & Coastal","A quieter temple town with a string of secluded coves — Om, Kudle and Half-Moon beach.",
    ["Om Beach","Kudle Beach","Mahabaleshwar Temple","Half Moon Beach"],
    ["SwaSwara Gokarna","Nirvana Beach House","Namaste Cafe & Resort"],
    ["Namaste Cafe","Pai's Corner","Prema Restaurant"],
    ["Gokarna market street"],
    "Oct–Mar","22°C – 32°C","Goa 145 km","3.5 hrs from Goa",2200),
  mkDest("Alibaug","Maharashtra","Beaches & Coastal","A relaxed coastal getaway near Mumbai with forts and black-sand beaches.",
    ["Kolaba Fort","Alibaug Beach","Kihim Beach","Nagaon Beach"],
    ["Radisson Blu Alibaug","The Fern Alibaug","Ravine Resort"],
    ["Waterfront Shack","Konkan Grill","Chit Chat Restaurant"],
    ["Alibaug local market for Konkan snacks"],
    "Oct–Mar","20°C – 33°C","Mumbai 95 km (via ferry+road)","2.5 hrs from Mumbai",2400),
  mkDest("Port Blair","Andaman & Nicobar","Beaches & Coastal","Gateway to the Andamans — turquoise lagoons, coral reefs and colonial history.",
    ["Radhanagar Beach","Cellular Jail","Ross Island","Corbyn's Cove"],
    ["Taj Exotica Andamans","SeaShell Port Blair","Fortune Resort Bay Island"],
    ["Amaya Restaurant","New Lighthouse Restaurant","Icy Spicy"],
    ["Aberdeen Bazaar"],
    "Nov–Apr","23°C – 31°C","Veer Savarkar Airport in city","Domestic flight required",3800),
  mkDest("Varkala","Kerala","Beaches & Coastal","Dramatic red cliffs overlooking the Arabian Sea, lined with cafes.",
    ["Varkala Cliff","Papanasam Beach","Janardanaswamy Temple","Sivagiri Mutt"],
    ["Taj Kappad Beach Resort","Krishna Temple Retreat","Blue Nest Varkala"],
    ["Cafe del Mar Varkala","Clafouti Bakery","Oottupura"],
    ["Cliff-top handicraft stalls"],
    "Sep–Mar","23°C – 32°C","Thiruvananthapuram 55 km","1.5 hrs from Trivandrum",2500),
  mkDest("Mahabalipuram","Tamil Nadu","Beaches & Coastal","UNESCO shore temples and rock-cut sculptures on the Coromandel coast.",
    ["Shore Temple","Five Rathas","Arjuna's Penance","Krishna's Butterball"],
    ["Radisson Blu Temple Bay","GRT Temple Bay","Ideal Beach Resort"],
    ["Moonrakers","Le Yogi Restaurant","La Vie En Rose"],
    ["Mahabalipuram stone-carving stalls"],
    "Nov–Feb","23°C – 32°C","Chennai 58 km","1.5 hrs from Chennai",2100),
  mkDest("Diu","Diu","Beaches & Coastal","A quiet former Portuguese colony with forts and uncrowded beaches.",
    ["Diu Fort","Nagoa Beach","INS Khukri Memorial","St. Paul's Church"],
    ["Radhika Beach Resort","Kohinoor Kesarval","The Fofandi Resort"],
    ["Apna Ghar Restaurant","O Coqueiro","Ram Vijay Restaurant"],
    ["Diu local market"],
    "Oct–Mar","20°C – 32°C","Diu Airport in town","Domestic flight or road via Somnath",2300),
  mkDest("Rameswaram","Tamil Nadu","Beaches & Coastal","A sacred island town linked by the Pamban Bridge, home to the Ramanathaswamy Temple.",
    ["Ramanathaswamy Temple","Pamban Bridge","Dhanushkodi","Agni Theertham"],
    ["Daiwik Hotels Rameswaram","Hotel Sterling Swamimalai","Vinayaga Beach Resort"],
    ["Ganga Sweets & Restaurant","Ganesh Bhavan","Vasantha Bhavan"],
    ["Rameswaram shell & seashell market"],
    "Oct–Apr","24°C – 33°C","Madurai 170 km","3.5 hrs from Madurai",2200),

  // ---------------- ADVENTURE & WILDLIFE (10) ----------------
  mkDest("Rishikesh","Uttarakhand","Adventure & Wildlife","Yoga capital on the Ganges, and India's white-water rafting and bungee hub.",
    ["River Rafting","Laxman Jhula","Beatles Ashram","Neer Garh Waterfall"],
    ["Ananda in the Himalayas","Aloha on the Ganges","Ganga Kinare"],
    ["Chotiwala Restaurant","Ganga Beach Cafe","Devraj Coffee Corner"],
    ["Rishikesh market for prayer beads & yoga wear"],
    "Sep–Nov, Feb–Apr","12°C – 30°C","Dehradun 24 km","45 min from Dehradun",2700),
  mkDest("Jim Corbett","Uttarakhand","Adventure & Wildlife","India's oldest national park, famed for Bengal tiger safaris.",
    ["Dhikala Safari Zone","Corbett Waterfall","Garjiya Devi Temple","Jungle Safari"],
    ["Taj Corbett Resort","The Riverview Retreat","Corbett Wild Fern Resort"],
    ["Rangers Restaurant","Corbett Motel Dining","Riverview Multicuisine"],
    ["Ramnagar local market"],
    "Nov–Jun","10°C – 34°C","Delhi 260 km","6 hrs from Delhi",3300),
  mkDest("Ranthambore","Rajasthan","Adventure & Wildlife","A former royal hunting ground, now one of the best places to spot tigers in the wild.",
    ["Ranthambore Fort","Tiger Safari Zones","Padam Talao","Jogi Mahal"],
    ["Sawai Madhopur Lodge","Nahargarh Ranthambhore","Tiger Den Resort"],
    ["Dev Vilas Dining","Suvarna Mahal Restaurant","Rajasthan Thali House"],
    ["Sawai Madhopur handicraft stalls"],
    "Oct–Jun","8°C – 38°C","Jaipur 180 km","3.5 hrs from Jaipur",3200),
  mkDest("Kaziranga","Assam","Adventure & Wildlife","UNESCO site protecting two-thirds of the world's one-horned rhinos.",
    ["Jeep Safari Central Range","Elephant Safari","Kaziranga Orchid Park","Bird Watching"],
    ["Diphlu River Lodge","IORA The Retreat","Wild Grass Lodge"],
    ["Kaziranga Orchid Restaurant","Wild Grass Dining Hall"],
    ["Kohora local market"],
    "Nov–Apr","10°C – 30°C","Guwahati 217 km","5 hrs from Guwahati",3100),
  mkDest("Bandipur","Karnataka","Adventure & Wildlife","A forested tiger reserve on the Karnataka–Tamil Nadu border in the Nilgiri biosphere.",
    ["Bandipur Safari","Himavad Gopalaswamy Betta","Moyar River","Nature Walks"],
    ["Bandipur Safari Lodge","The Serai Bandipur","Tusker Trails"],
    ["Bamboo Banks Dining","Serai Restaurant"],
    ["Gundlupet local shops"],
    "Oct–May","14°C – 32°C","Mysuru 80 km","2 hrs from Mysuru",2600),
  mkDest("Spiti Valley","Himachal Pradesh","Adventure & Wildlife","A cold desert Himalayan valley with monasteries and dramatic mountain roads.",
    ["Key Monastery","Chandratal Lake","Kaza Market","Pin Valley"],
    ["Spiti Valley Eco Lodge","Zostel Spiti","Sakya Abode"],
    ["Sol Cafe","Kunzum Cafe","Taste of Spiti"],
    ["Kaza handwoven woollens"],
    "May–Oct","-5°C – 20°C","Shimla 412 km","2 days from Shimla",3600),
  mkDest("Wayanad","Kerala","Adventure & Wildlife","Misty Western Ghats forests, waterfalls and wildlife sanctuaries.",
    ["Chembra Peak","Edakkal Caves","Wayanad Wildlife Sanctuary","Soochipara Falls"],
    ["Vythiri Resort","Sterling Wayanad","Wayanad Silverwoods"],
    ["Cafe Chocolath","Pachavarnam Restaurant","Hornbill Restaurant"],
    ["Wayanad spice plantations shops"],
    "Oct–May","15°C – 28°C","Kozhikode 65 km","2 hrs from Kozhikode",2600),
  mkDest("Gir National Park","Gujarat","Adventure & Wildlife","The only home of the wild Asiatic lion.",
    ["Lion Safari Devalia","Kamleshwar Dam","Gir Interpretation Zone","Crocodile Farm"],
    ["Taj Gateway Gir","The Fern Gir Forest Resort","Lion Safari Camp"],
    ["Woods Restaurant","Gir Birding Lodge Dining"],
    ["Sasan Gir local market"],
    "Dec–Mar","12°C – 33°C","Diu 95 km","2.5 hrs from Diu",3000),
  mkDest("Auli","Uttarakhand","Adventure & Wildlife","A Himalayan ski destination with cable-car views of Nanda Devi.",
    ["Auli Ropeway","Ski Slopes","Gurso Bugyal","Chenab Lake"],
    ["Cliff Top Club Auli","GMVN Tourist Rest House","Auli Palace"],
    ["Cliff Top Dining","GMVN Cafeteria"],
    ["Joshimath local market"],
    "Dec–Mar (snow), Apr–Jun","-2°C – 18°C","Dehradun 280 km","9 hrs from Dehradun",3400),
  mkDest("Sundarbans","West Bengal","Adventure & Wildlife","The world's largest mangrove forest, home to the Royal Bengal Tiger.",
    ["Sundarbans Tiger Reserve boat safari","Sajnekhali Watch Tower","Sudhanyakhali Watchtower","Bhagabatpur Crocodile Project"],
    ["Sunderban Tiger Camp","Sundarban Jungle Camp","Infinity Resorts Sundarban"],
    ["Tiger Camp Dining Hall","Bonbibi Restaurant"],
    ["Gosaba local handicrafts"],
    "Oct–Mar","14°C – 32°C","Kolkata 110 km","3.5 hrs from Kolkata",2900),

  // ---------------- PALACES & HERITAGE (10) ----------------
  mkDest("Jaipur","Rajasthan","Palaces & Heritage","The Pink City, showcasing Rajput palaces, forts and bazaars.",
    ["Amber Fort","Hawa Mahal","City Palace","Jantar Mantar"],
    ["Rambagh Palace","Fairmont Jaipur","ITC Rajputana"],
    ["Suvarna Mahal","1135 AD (Amber Fort)","Laxmi Misthan Bhandar"],
    ["Johari Bazaar (jewellery)","Bapu Bazaar (textiles)"],
    "Oct–Mar","9°C – 34°C","Delhi 280 km","5.5 hrs from Delhi",2800),
  mkDest("Udaipur","Rajasthan","Palaces & Heritage","The City of Lakes, with the iconic City Palace overlooking Lake Pichola.",
    ["City Palace","Lake Pichola","Jag Mandir","Saheliyon ki Bari"],
    ["Taj Lake Palace","The Oberoi Udaivilas","Leela Palace Udaipur"],
    ["Ambrai Restaurant","Upre by 1559 AD","Jharokha Restaurant"],
    ["Hathi Pol Bazaar for miniature paintings"],
    "Sep–Mar","11°C – 34°C","Udaipur Airport 22 km","30 min from airport",3200),
  mkDest("Mysuru","Karnataka","Palaces & Heritage","Royal Wadiyar heritage, famous for the illuminated Mysore Palace.",
    ["Mysore Palace","Chamundi Hills","Brindavan Gardens","St. Philomena's Church"],
    ["Radisson Blu Plaza Mysore","Lalitha Mahal Palace","Fortune JP Palace"],
    ["Vinayaka Mylari","RRR Restaurant","Hotel Dasaprakash"],
    ["Devaraja Market for sandalwood & silk"],
    "Oct–Feb","14°C – 32°C","Bengaluru 145 km","3 hrs from Bengaluru",2500),
  mkDest("Hampi","Karnataka","Palaces & Heritage","UNESCO ruins of the Vijayanagara Empire amid a boulder-strewn landscape.",
    ["Virupaksha Temple","Vittala Temple Stone Chariot","Hampi Bazaar","Matanga Hill"],
    ["Evolve Back Hampi","Heritage Resort Hampi","Hyatt Place Hampi"],
    ["Mango Tree Restaurant","Laughing Buddha Cafe","Gouthami Restaurant"],
    ["Hampi Bazaar handicraft stalls"],
    "Oct–Feb","15°C – 34°C","Hubli 165 km","3.5 hrs from Hubli",2600),
  mkDest("Agra","Uttar Pradesh","Palaces & Heritage","Home to the Taj Mahal and Mughal-era forts.",
    ["Taj Mahal","Agra Fort","Fatehpur Sikri","Mehtab Bagh"],
    ["The Oberoi Amarvilas","ITC Mughal Agra","Taj Hotel & Convention Centre"],
    ["Peshawri (ITC Mughal)","Pinch of Spice","Esphahan"],
    ["Sadar Bazaar for marble inlay work"],
    "Oct–Mar","8°C – 36°C","Delhi 230 km","4 hrs from Delhi",2700),
  mkDest("Jodhpur","Rajasthan","Palaces & Heritage","The Blue City, dominated by the imposing Mehrangarh Fort.",
    ["Mehrangarh Fort","Umaid Bhawan Palace","Jaswant Thada","Clock Tower Market"],
    ["Umaid Bhawan Palace Hotel","RAAS Jodhpur","Ajit Bhawan Palace"],
    ["Indique Rooftop","Stepwell Cafe","Gypsy Restaurant"],
    ["Sardar Market spices & textiles"],
    "Oct–Mar","10°C – 36°C","Jodhpur Airport 5 km","20 min from airport",2900),
  mkDest("Khajuraho","Madhya Pradesh","Palaces & Heritage","UNESCO temple complex famed for intricate medieval stone carvings.",
    ["Western Group of Temples","Eastern Group of Temples","Raneh Falls","Khajuraho Dance Festival venue"],
    ["The Lalit Temple View","Radisson Jass Khajuraho","Ramada Khajuraho"],
    ["Raja Cafe","Mediterraneo Restaurant","Blue Sky Restaurant"],
    ["Khajuraho local handicraft market"],
    "Oct–Mar","10°C – 34°C","Khajuraho Airport 5 km","20 min from airport",2600),
  mkDest("Fatehpur Sikri","Uttar Pradesh","Palaces & Heritage","Akbar's abandoned red-sandstone Mughal capital.",
    ["Buland Darwaza","Jama Masjid","Panch Mahal","Jodha Bai's Palace"],
    ["Gulistan Tourist Complex","Hotel Ajay Palace","Radisson Agra (nearby)"],
    ["Ajay Restaurant","Chahal Sweets & Restaurant"],
    ["Fatehpur Sikri local bazaar"],
    "Oct–Mar","9°C – 36°C","Agra 40 km","1 hr from Agra",2200),
  mkDest("Orchha","Madhya Pradesh","Palaces & Heritage","A riverside Bundela-era town of palaces and cenotaphs on the Betwa.",
    ["Orchha Fort Complex","Chaturbhuj Temple","Raja Mahal","Betwa River Cenotaphs"],
    ["Amar Mahal Orchha","The Orchha Resort","WelcomHeritage Bundelkhand Riverside"],
    ["Betwa Tarang Restaurant","Ram Raja Restaurant"],
    ["Orchha local craft stalls"],
    "Oct–Mar","10°C – 36°C","Jhansi 16 km","30 min from Jhansi",2200),
  mkDest("Karaikudi","Tamil Nadu","Palaces & Heritage","Heart of Chettinad, known for grand mansions and distinctive cuisine.",
    ["Chettinad Palace","Athangudi Tile Workshops","Kanadukathan Mansions","Pillaiyarpatti Temple"],
    ["Visalam CGH Earth","The Bangala","Chettinadu Mansion"],
    ["The Bangala Dining","Chettinad Court Restaurant"],
    ["Karaikudi antique & tile markets"],
    "Nov–Feb","20°C – 34°C","Madurai 90 km","2 hrs from Madurai",2400),
];

function mkDest(name,state,category,desc,attractions,hotels,restaurants,shopping,season,temp,distance,travelTime,price){
  return {
    id: name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),
    name, state, category, desc, attractions, hotels, restaurants, shopping,
    season, temp, distance, travelTime, price
  };
}

/* ============================ DATA: STATIC LOOKUPS ============================ */
const ALLOWED_DOMAINS = ["zoho.com","tcs.com","infosys.com","wipro.com","hcl.com","ibm.com","accenture.com","cognizant.com","techmahindra.com"];

const VEHICLES = [
  {name:"Executive Traveller", min:1, max:16, rate:9000, desc:"Premium 16-seater with recliner seats — ideal for smaller leadership groups."},
  {name:"Tempo Traveller", min:15, max:26, rate:12000, desc:"26-seater AC coach, the standard pick for mid-size teams."},
  {name:"Mini Coach", min:27, max:35, rate:16000, desc:"35-seater coach with onboard storage for multi-day trips."},
  {name:"Luxury Coach", min:36, max:50, rate:22000, desc:"50-seater luxury coach with reclining seats and entertainment system."},
];

const HOTELS = [
  {name:"Standard", rate:1200, desc:"Clean, budget-friendly 2–3 star stays with essential amenities."},
  {name:"Deluxe", rate:2200, desc:"3–4 star hotels with better locations and breakfast included."},
  {name:"Premium", rate:3500, desc:"4-star properties with pool, multi-cuisine dining and event space."},
  {name:"Luxury", rate:5500, desc:"5-star resorts and heritage hotels for premium offsites."},
];

const FOODS = [
  {name:"Vegetarian", rate:400, desc:"Full-day vegetarian meal plan — breakfast, lunch, dinner."},
  {name:"Non Vegetarian", rate:550, desc:"Mixed veg & non-veg meal plan across all meals."},
  {name:"Premium Deluxe", rate:800, desc:"Buffet-style premium dining with multi-cuisine options."},
];

const GST_RATE = 0.05;

const TESTIMONIALS = [
  {role:"HR Manager, Infosys", text:"Booking our Coorg offsite for 32 people took fifteen minutes instead of three days of vendor calls.", stars:5},
  {role:"Admin Lead, TCS", text:"The invoice breakdown made our finance team's reimbursement process painless.", stars:5},
  {role:"People Ops, Wipro", text:"Vehicle recommendations were spot on for our 45-person team retreat to Munnar.", stars:4},
  {role:"HR Business Partner, Cognizant", text:"Cancellation and rebooking for our Ooty trip was refreshingly simple.", stars:5},
  {role:"Facilities Manager, HCL", text:"Clean UI, clear pricing, and the admin dashboard gives us the reporting we need.", stars:4},
  {role:"Travel Desk, Accenture", text:"Finally a booking tool built around how corporate travel actually works.", stars:5},
];

const FAQS = [
  {q:"Who can use TravelMate?", a:"Only employees with a valid corporate email from one of our nine partner companies and a valid Employee ID can log in and book."},
  {q:"Is this a real payment gateway?", a:"No — the Payment module is a demo simulation. No real money is transferred and no live gateway is used."},
  {q:"Can I cancel a booking?", a:"Yes, any booking can be cancelled from Booking History as long as it is before the travel date."},
  {q:"How is the package price calculated?", a:"Price is built from destination cost, vehicle hire, hotel category and food plan, then GST is added and any applicable discount is subtracted."},
  {q:"Can I download my invoice?", a:"Yes, every confirmed booking generates an invoice you can download as a PDF or print directly."},
];

/* ============================ STATE ============================ */
const State = {
  currentScreen: "landing",
  user: null,           // logged in employee
  admin: false,
  booking: {},           // in-progress booking draft
  theme: "light",
};

const LS = {
  get(key, fallback){ try{ const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; } },
  set(key, val){ try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){} },
};

function getEmployees(){ return LS.get("tm_employees", {}); }
function saveEmployees(e){ LS.set("tm_employees", e); }
function getBookings(){ return LS.get("tm_bookings", []); }
function saveBookings(b){ LS.set("tm_bookings", b); }
function getWishlist(){ return LS.get("tm_wishlist", []); }
function saveWishlist(w){ LS.set("tm_wishlist", w); }

/* ============================ UTIL ============================ */
function $(sel){ return document.querySelector(sel); }
function $all(sel){ return Array.from(document.querySelectorAll(sel)); }
function fmt(n){ return "₹" + Math.round(n).toLocaleString("en-IN"); }
function pad(n,len){ return String(n).padStart(len,"0"); }
function genId(prefix){ return prefix + "-" + Date.now().toString().slice(-6) + pad(Math.floor(Math.random()*900+100),3); }
function todayISO(){ return new Date().toISOString().slice(0,10); }

function toast(msg){
  const root = $("#toastRoot");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(()=>{ el.style.opacity="0"; el.style.transition="opacity .3s"; setTimeout(()=>el.remove(),300); }, 3200);
}

function findDest(id){ return DESTINATIONS.find(d=>d.id===id); }

/* ============================ ROUTER ============================ */
const NAV_SCREENS = ["landing","about","login","profile","dashboard","destinations","destDetail","booking","invoice","confirmation","history","adminLogin","adminDashboard"];

function navigate(screenId, opts){
  opts = opts || {};
  if(NAV_SCREENS.indexOf(screenId) === -1) screenId = "landing";

  const employeeOnly = ["profile","dashboard","destDetail","booking","invoice","confirmation","history"];
  const adminOnly = ["adminDashboard"];
  if(employeeOnly.includes(screenId) && !State.user){ toast("Please log in first."); screenId = "login"; }
  if(adminOnly.includes(screenId) && !State.admin){ screenId = "adminLogin"; }

  $all(".screen").forEach(s=>s.classList.remove("active"));
  const target = document.getElementById(screenId);
  if(target) target.classList.add("active");
  State.currentScreen = screenId;
  window.scrollTo(0,0);

  const footer = $("#siteFooter");
  const navbar = $("#navbar");
  if(screenId === "adminDashboard" || screenId === "adminLogin"){
    footer.classList.add("hidden");
  } else {
    footer.classList.remove("hidden");
  }
  navbar.classList.remove("hidden");

  if(screenId === "dashboard") renderDashboard();
  if(screenId === "profile") renderProfile();
  if(screenId === "destinations") renderDestinationsGrid();
  if(screenId === "history") renderHistory();
  if(screenId === "adminDashboard") renderAdminPanel("overview");
  if(screenId === "about") renderAboutFaq();
  if(screenId === "landing") renderTestimonials();

  updateNavAuthState();
  closeMobileNav();
}

function updateNavAuthState(){
  $all(".auth-only").forEach(el=> el.classList.toggle("hidden", !State.user));
  $all(".guest-only").forEach(el=> el.classList.toggle("hidden", !!State.user));
}

function closeMobileNav(){ $(".nav-links").classList.remove("open"); }

/* ============================ SPLASH ============================ */
window.addEventListener("DOMContentLoaded", () => {
  initTheme();
  setTimeout(()=>{
    $("#splash").style.display = "none";
    $("#navbar").classList.remove("hidden");
    navigate("landing");
  }, 2200);

  bindNav();
  bindLogin();
  bindProfile();
  bindDashboard();
  bindDestinations();
  bindBookingFlow();
  bindInvoice();
  bindHistory();
  bindAdmin();
  bindMisc();
  renderTestimonials();
  renderAboutFaq();
});

/* ============================ NAV BINDINGS ============================ */
function bindNav(){
  $all("[data-nav]").forEach(el=>{
    el.addEventListener("click", (e)=>{
      e.preventDefault();
      navigate(el.getAttribute("data-nav"));
    });
  });
  $("#navBurger").addEventListener("click", ()=> $(".nav-links").classList.toggle("open"));
  $("#logoutBtn").addEventListener("click",(e)=>{
    e.preventDefault();
    State.user = null;
    LS.set("tm_current_emp_id", null);
    toast("Logged out successfully.");
    navigate("landing");
  });
  $("#adminLogoutBtn").addEventListener("click",()=>{
    State.admin = false;
    navigate("landing");
  });
  window.addEventListener("scroll", ()=>{
    $("#backToTop").classList.toggle("hidden", window.scrollY < 400);
  });
  $("#backToTop").addEventListener("click", ()=> window.scrollTo({top:0, behavior:"smooth"}));
}

function initTheme(){
  const saved = LS.get("tm_theme","light");
  State.theme = saved;
  document.documentElement.setAttribute("data-theme", saved);
  $("#themeToggleBtn").textContent = saved === "dark" ? "☀️" : "🌙";
}

/* ============================ MISC BINDINGS ============================ */
function bindMisc(){
  $("#themeToggleBtn").addEventListener("click",(e)=>{
    e.preventDefault();
    State.theme = State.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", State.theme);
    LS.set("tm_theme", State.theme);
    $("#themeToggleBtn").textContent = State.theme === "dark" ? "☀️" : "🌙";
  });
  $("#footerEmergency").addEventListener("click",(e)=>{
    e.preventDefault();
    alert("Emergency Contacts\n\nTravelMate 24x7 Desk: +91 44 4000 1234\nNational Emergency: 112\nRoad Accident Helpline: 1073\nAmbulance: 108");
  });
}

function renderTestimonials(){
  const grid = $("#testiGrid");
  if(!grid || grid.dataset.rendered) return;
  grid.innerHTML = TESTIMONIALS.map(t=>`
    <div class="testi-card">
      <div class="testi-stars">${"★".repeat(t.stars)}${"☆".repeat(5-t.stars)}</div>
      <p>"${t.text}"</p>
      <p class="testi-role">${t.role}</p>
    </div>
  `).join("");
  grid.dataset.rendered = "1";
}

function renderAboutFaq(){
  const wrap = $("#aboutFaq");
  if(!wrap || wrap.dataset.rendered) return;
  wrap.innerHTML = FAQS.map((f,i)=>`
    <div class="acc-item" data-idx="${i}">
      <div class="acc-q">${f.q}<span>+</span></div>
      <div class="acc-a"><p>${f.a}</p></div>
    </div>
  `).join("");
  wrap.dataset.rendered = "1";
  $all(".acc-item").forEach(item=>{
    item.querySelector(".acc-q").addEventListener("click", ()=> item.classList.toggle("open"));
  });
}

/* ============================ EMPLOYEE LOGIN ============================ */
function bindLogin(){
  $("#loginForm").addEventListener("submit",(e)=>{
    e.preventDefault();
    const empName = $("#empNameInput").value.trim().replace(/\s+/g," ");
    const empId = $("#empIdInput").value.trim().toUpperCase();
    const email = $("#empEmailInput").value.trim().toLowerCase();
    const errEl = $("#loginError");
    errEl.classList.add("hidden");

    if(empName.length < 2 || !/^[A-Za-z ]+$/.test(empName)){
      showLoginError("Please enter a valid Employee Name (letters and spaces only).");
      return;
    }
    const idPattern = /^EMP-\d{4}$/;
    if(!idPattern.test(empId)){
      showLoginError("Employee ID must be in the format EMP-0000.");
      return;
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      showLoginError("Please enter a valid email address.");
      return;
    }
    const domain = email.split("@")[1];
    if(!ALLOWED_DOMAINS.includes(domain)){
      showLoginError("Invalid Login — this email domain is not registered with any partner company.");
      return;
    }

    const employees = getEmployees();
    let emp = employees[empId];
    if(!emp){
      emp = createDemoEmployee(empName, empId, email, domain);
      employees[empId] = emp;
      saveEmployees(employees);
    } else {
      emp.name = empName; // always use the name entered at login
      emp.email = email; // keep latest login email
    }
    State.user = emp;
    LS.set("tm_current_emp_id", empId);
    toast("Login successful. Welcome, " + emp.name + "!");
    navigate("dashboard");
  });

  $("#fillDemoBtn").addEventListener("click",()=>{
    $("#empNameInput").value = "Demo Employee";
    $("#empIdInput").value = "EMP-" + String(Math.floor(1000+Math.random()*9000));
    const domain = ALLOWED_DOMAINS[Math.floor(Math.random()*ALLOWED_DOMAINS.length)];
    $("#empEmailInput").value = "employee@" + domain;
  });

  function showLoginError(msg){
    const errEl = $("#loginError");
    errEl.textContent = msg;
    errEl.classList.remove("hidden");
  }

  $("#adminLoginForm").addEventListener("submit",(e)=>{
    e.preventDefault();
    const u = $("#adminUser").value.trim();
    const p = $("#adminPass").value.trim();
    const errEl = $("#adminLoginError");
    if(u === "durka" && p === "durka_006"){
      State.admin = true;
      errEl.classList.add("hidden");
      toast("Admin login successful.");
      navigate("adminDashboard");
    } else {
      errEl.textContent = "Invalid admin credentials.";
      errEl.classList.remove("hidden");
    }
  });
}

const DEPARTMENTS = ["Engineering","Human Resources","Sales","Marketing","Finance","Operations","IT Support","Product"];
const DESIGNATIONS = ["Software Engineer","Senior Analyst","Team Lead","HR Executive","Project Manager","Associate Consultant","Business Analyst"];
const COMPANY_MAP = {
  "zoho.com":"Zoho Corporation","tcs.com":"Tata Consultancy Services","infosys.com":"Infosys Ltd",
  "wipro.com":"Wipro Ltd","hcl.com":"HCL Technologies","ibm.com":"IBM India","accenture.com":"Accenture",
  "cognizant.com":"Cognizant","techmahindra.com":"Tech Mahindra"
};

function createDemoEmployee(empName, empId, email, domain){
  const joinYear = 2018 + Math.floor(Math.random()*7);
  return {
    empId, email,
    name: empName,
    company: COMPANY_MAP[domain] || domain,
    department: DEPARTMENTS[Math.floor(Math.random()*DEPARTMENTS.length)],
    designation: DESIGNATIONS[Math.floor(Math.random()*DESIGNATIONS.length)],
    phone: "+91 9" + Math.floor(100000000+Math.random()*899999999),
    joiningDate: joinYear + "-0" + (1+Math.floor(Math.random()*8)) + "-1" + Math.floor(Math.random()*8),
    password: "demo123",
  };
}

/* ============================ PROFILE ============================ */
function renderProfile(){
  const u = State.user; if(!u) return;
  $("#profileGreeting").textContent = "Welcome back, " + u.name.split(" ")[0];
  $("#profileAvatar").textContent = u.name.charAt(0);
  $("#profileName").textContent = u.name;
  $("#profileDesignation").textContent = u.designation + " · " + u.company;
  $("#pfEmpId").textContent = u.empId;
  $("#pfEmail").textContent = u.email;
  $("#pfCompany").textContent = u.company;
  $("#pfDept").textContent = u.department;
  $("#pfPhone").textContent = u.phone;
  $("#pfJoin").textContent = u.joiningDate;

  const myBookings = getBookings().filter(b=>b.empId===u.empId);
  const upcoming = myBookings.filter(b=>b.status==="Upcoming").length;
  const completed = myBookings.filter(b=>b.status==="Completed").length;
  const cancelled = myBookings.filter(b=>b.status==="Cancelled").length;
  $("#pfUpcoming").textContent = upcoming;
  $("#pfCompleted").textContent = completed;
  $("#pfCancelled").textContent = cancelled;
  $("#pfTotal").textContent = myBookings.length;

  const active = myBookings.find(b=>b.status==="Upcoming");
  $("#pfCurrentStatus").textContent = active
    ? `Trip to ${active.destName} is booked for ${active.travelDate} (${active.tripDays} day trip, ${active.empCount} employees).`
    : "No active booking yet. Head to Destinations to plan your next trip.";
}

function bindProfile(){
  $("#editProfileBtn").addEventListener("click", ()=>{
    $("#editPhone").value = State.user.phone;
    $("#editDept").value = State.user.department;
    $("#editDesignation").value = State.user.designation;
    $("#editProfileModal").classList.remove("hidden");
  });
  $("#closeEditProfile").addEventListener("click", ()=> $("#editProfileModal").classList.add("hidden"));
  $("#saveEditProfile").addEventListener("click", ()=>{
    State.user.phone = $("#editPhone").value.trim() || State.user.phone;
    State.user.department = $("#editDept").value.trim() || State.user.department;
    State.user.designation = $("#editDesignation").value.trim() || State.user.designation;
    const employees = getEmployees();
    employees[State.user.empId] = State.user;
    saveEmployees(employees);
    $("#editProfileModal").classList.add("hidden");
    toast("Profile updated.");
    renderProfile();
  });

  $("#changePwBtn").addEventListener("click", ()=>{
    $("#newPw").value = ""; $("#confirmPw").value = "";
    $("#pwError").classList.add("hidden");
    $("#changePwModal").classList.remove("hidden");
  });
  $("#closePwModal").addEventListener("click", ()=> $("#changePwModal").classList.add("hidden"));
  $("#savePwBtn").addEventListener("click", ()=>{
    const p1 = $("#newPw").value, p2 = $("#confirmPw").value;
    if(p1.length < 6){ return showPwErr("Password must be at least 6 characters."); }
    if(p1 !== p2){ return showPwErr("Passwords do not match."); }
    State.user.password = p1;
    const employees = getEmployees();
    employees[State.user.empId] = State.user;
    saveEmployees(employees);
    $("#changePwModal").classList.add("hidden");
    toast("Password changed (demo only).");
  });
  function showPwErr(msg){
    const el = $("#pwError"); el.textContent = msg; el.classList.remove("hidden");
  }
}

/* ============================ DASHBOARD ============================ */
function renderDashboard(){
  const u = State.user; if(!u) return;
  $("#dashGreeting").textContent = "Good to see you, " + u.name.split(" ")[0];
  const myBookings = getBookings().filter(b=>b.empId===u.empId);
  $("#dUpcoming").textContent = myBookings.filter(b=>b.status==="Upcoming").length;
  $("#dCompleted").textContent = myBookings.filter(b=>b.status==="Completed").length;
  $("#dTotal").textContent = myBookings.length;
  $("#dWishlist").textContent = getWishlist().length;

  const notifList = $("#notifList");
  const notes = [];
  const upcoming = myBookings.filter(b=>b.status==="Upcoming");
  if(upcoming.length){
    notes.push(`Your trip to ${upcoming[0].destName} is confirmed for ${upcoming[0].travelDate}.`);
  }
  notes.push("New destinations added under Adventure & Wildlife this month.");
  notes.push("Corporate policy update: trip sizes now support up to 50 employees.");
  if(!myBookings.length) notes.push("You haven't booked a trip yet — explore destinations to get started.");
  notifList.innerHTML = notes.map(n=>`<li>${n}</li>`).join("");

  const recent = $("#recentBookings");
  const sorted = myBookings.slice().sort((a,b)=> b.createdAt - a.createdAt).slice(0,4);
  recent.innerHTML = sorted.length ? sorted.map(b=>`
    <div class="rb-item">
      <span>${b.destName} · ${b.empCount} emp · ${b.tripDays}d</span>
      <span class="status-pill status-${b.status}">${b.status}</span>
    </div>
  `).join("") : `<p class="muted">No bookings yet. Start by exploring destinations.</p>`;

  $("#dashSearchResults").innerHTML = "";
}

function bindDashboard(){
  $("#dashSearchBtn").addEventListener("click", runDashSearch);
  $("#dashSearch").addEventListener("keydown",(e)=>{ if(e.key==="Enter") runDashSearch(); });
  $("#qaWishlist").addEventListener("click", ()=>{
    const wl = getWishlist();
    if(!wl.length){ toast("Your wishlist is empty. Tap the heart icon on any destination."); return; }
    const wishDests = DESTINATIONS.filter(d => wl.includes(d.id));
    navigate("destinations");
    setTimeout(()=>{
      $("#destSearchInput").value = "";
      renderDestinationsGrid(wishDests);
    }, 50);
  });
  function runDashSearch(){
    const q = $("#dashSearch").value.trim().toLowerCase();
    const results = $("#dashSearchResults");
    if(!q){ results.innerHTML = ""; return; }
    const matches = DESTINATIONS.filter(d=> d.name.toLowerCase().includes(q) || d.state.toLowerCase().includes(q));
    results.innerHTML = matches.length ? matches.slice(0,6).map(d=>`
      <div class="search-result-item" data-id="${d.id}">${d.name}, ${d.state} — ${fmt(d.price)}/person</div>
    `).join("") : `<p class="muted">No destinations found.</p>`;
    $all(".search-result-item").forEach(el=>{
      el.addEventListener("click", ()=> openDestDetail(el.getAttribute("data-id")));
    });
  }
}

/* ============================ DESTINATIONS LIST ============================ */
let activeDestCategory = "All";

function renderDestinationsGrid(customList){
  const grid = $("#destGrid");
  const q = $("#destSearchInput").value.trim().toLowerCase();
  let list = customList || DESTINATIONS;
  if(!customList){
    list = list.filter(d => activeDestCategory === "All" || d.category === activeDestCategory);
    if(q) list = list.filter(d => d.name.toLowerCase().includes(q) || d.state.toLowerCase().includes(q));
  }
  const wishlist = getWishlist();

  grid.innerHTML = list.length ? list.map(d=>`
    <div class="dest-card" data-id="${d.id}">
      <div class="dest-card-img">
        <span class="dest-card-cat">${d.category}</span>
        ${d.name.charAt(0)}
      </div>
      <div class="dest-card-body">
        <h3>${d.name}</h3>
        <p class="dest-card-state">${d.state}</p>
        <p class="dest-card-desc">${d.desc}</p>
        <div class="dest-card-foot">
          <span class="dest-card-price">${fmt(d.price)}/person</span>
          <button class="wish-btn" data-wish="${d.id}" title="Add to wishlist">${wishlist.includes(d.id) ? "♥" : "♡"}</button>
        </div>
      </div>
    </div>
  `).join("") : `<p class="muted">No destinations match your search.</p>`;

  $all(".dest-card").forEach(card=>{
    card.addEventListener("click", (e)=>{
      if(e.target.closest(".wish-btn")) return;
      openDestDetail(card.getAttribute("data-id"));
    });
  });
  $all(".wish-btn").forEach(btn=>{
    btn.addEventListener("click",(e)=>{
      e.stopPropagation();
      const id = btn.getAttribute("data-wish");
      let wl = getWishlist();
      if(wl.includes(id)){ wl = wl.filter(x=>x!==id); btn.textContent = "♡"; toast("Removed from wishlist."); }
      else { wl.push(id); btn.textContent = "♥"; toast("Added to wishlist."); }
      saveWishlist(wl);
    });
  });
}

function bindDestinations(){
  $("#destSearchInput").addEventListener("input", ()=> renderDestinationsGrid());
  $all("#destFilters .chip").forEach(chip=>{
    chip.addEventListener("click",()=>{
      $all("#destFilters .chip").forEach(c=>c.classList.remove("active"));
      chip.classList.add("active");
      activeDestCategory = chip.getAttribute("data-cat");
      renderDestinationsGrid();
    });
  });
}

/* ============================ DESTINATION DETAIL ============================ */
function openDestDetail(id){
  const d = findDest(id);
  if(!d) return;
  const wrap = $("#destDetailWrap");
  wrap.innerHTML = `
    <div class="dd-hero">
      <p class="eyebrow">${d.category} · ${d.state}</p>
      <h1>${d.name}</h1>
      <p style="color:#CBD5E5; max-width:640px;">${d.desc}</p>
      <div class="dd-meta">
        <div><strong>${d.season}</strong>Best Season</div>
        <div><strong>${d.temp}</strong>Temperature</div>
        <div><strong>${d.distance}</strong>Distance</div>
        <div><strong>${d.travelTime}</strong>Travel Time</div>
      </div>
    </div>
    <div class="dd-grid">
      <div>
        <div class="dd-block">
          <h3>Top Attractions</h3>
          <div class="tag-list">${d.attractions.map(a=>`<span>${a}</span>`).join("")}</div>
        </div>
        <div class="dd-block">
          <h3>Recommended Hotels</h3>
          <div class="tag-list">${d.hotels.map(a=>`<span>${a}</span>`).join("")}</div>
        </div>
        <div class="dd-block">
          <h3>Restaurants</h3>
          <div class="tag-list">${d.restaurants.map(a=>`<span>${a}</span>`).join("")}</div>
        </div>
        <div class="dd-block">
          <h3>Shopping</h3>
          <div class="tag-list">${d.shopping.map(a=>`<span>${a}</span>`).join("")}</div>
        </div>
      </div>
      <div class="dd-side">
        <p class="eyebrow">Package Price</p>
        <p class="dd-price">${fmt(d.price)}<span style="font-size:.9rem; color:var(--ink-muted);">/person</span></p>
        <div class="dd-side-row"><span>State</span><strong>${d.state}</strong></div>
        <div class="dd-side-row"><span>Category</span><strong>${d.category}</strong></div>
        <div class="dd-side-row"><span>Distance</span><strong>${d.distance}</strong></div>
        <button class="btn btn-gold btn-block" style="margin-top:20px;" id="startBookingBtn">Book This Destination</button>
      </div>
    </div>
  `;
  $("#startBookingBtn").addEventListener("click", ()=>{
    if(!State.user){ toast("Please log in to book a trip."); navigate("login"); return; }
    startBooking(d);
  });
  navigate("destDetail");
}

/* ============================ BOOKING FLOW ============================ */
function startBooking(dest){
  State.booking = {
    destId: dest.id,
    destName: dest.name,
    destPrice: dest.price,
    empCount: 20,
    tripDays: 2,
    travelDate: "",
    roomType: "Sharing (4)",
    vehicle: null,
    hotel: null,
    food: null,
    paymentMethod: "UPI",
  };
  $("#bkDestName").textContent = dest.name;
  $("#empCount").value = 20;
  $("#tripDays").value = 2;
  const d = new Date(); d.setDate(d.getDate()+14);
  $("#travelDate").value = d.toISOString().slice(0,10);
  $("#travelDate").min = new Date(Date.now()+86400000).toISOString().slice(0,10);
  $("#roomType").value = "Sharing (4)";
  goToStep(1);
  updateVehicleHint();
  navigate("booking");
}

function goToStep(n){
  for(let i=1;i<=5;i++){
    $("#step"+i).classList.toggle("hidden", i!==n);
  }
  $all(".pstep").forEach(p=>{
    const step = Number(p.getAttribute("data-step"));
    p.classList.toggle("active", step===n);
    p.classList.toggle("done", step<n);
  });
}

function updateVehicleHint(){
  const count = Number($("#empCount").value) || 15;
  const rec = recommendVehicle(count);
  $("#vehicleHint").textContent = `Recommended vehicle for ${count} employees: ${rec.name} (capacity up to ${rec.max}).`;
}

function recommendVehicle(count){
  return VEHICLES.find(v => count <= v.max) || VEHICLES[VEHICLES.length-1];
}

function bindBookingFlow(){
  $("#empCount").addEventListener("input", updateVehicleHint);

  $("#toStep2").addEventListener("click", ()=>{
    const count = clamp(Number($("#empCount").value), 15, 50);
    const days = clamp(Number($("#tripDays").value), 1, 7);
    const date = $("#travelDate").value;
    $("#empCount").value = count; $("#tripDays").value = days;
    if(!date){ toast("Please select a travel date."); return; }
    State.booking.empCount = count;
    State.booking.tripDays = days;
    State.booking.travelDate = date;
    State.booking.roomType = $("#roomType").value;
    renderVehicleGrid();
    goToStep(2);
  });

  $all("[data-back]").forEach(btn=>{
    btn.addEventListener("click", ()=> goToStep(Number(btn.getAttribute("data-back"))));
  });

  $("#toStep3").addEventListener("click", ()=>{
    if(!State.booking.vehicle){ toast("Please select a vehicle."); return; }
    renderHotelGrid();
    goToStep(3);
  });
  $("#toStep4").addEventListener("click", ()=>{
    if(!State.booking.hotel){ toast("Please select a hotel category."); return; }
    renderFoodGrid();
    goToStep(4);
  });
  $("#toStep5").addEventListener("click", ()=>{
    if(!State.booking.food){ toast("Please select a food plan."); return; }
    renderPaymentStep();
    goToStep(5);
  });

  $all(".pm-tab").forEach(tab=>{
    tab.addEventListener("click", ()=>{
      $all(".pm-tab").forEach(t=>t.classList.remove("active"));
      tab.classList.add("active");
      State.booking.paymentMethod = tab.getAttribute("data-pm");
      renderPaymentPanel();
    });
  });

  $("#payNowBtn").addEventListener("click", handlePayment);
}

function clamp(v,min,max){ if(isNaN(v)) return min; return Math.min(max, Math.max(min, v)); }

function renderVehicleGrid(){
  const grid = $("#vehicleGrid");
  const rec = recommendVehicle(State.booking.empCount);
  grid.innerHTML = VEHICLES.map(v=>`
    <div class="option-card" data-vehicle="${v.name}">
      ${v.name===rec.name ? '<span class="oc-tag">Recommended</span>' : ''}
      <h4>${v.name}</h4>
      <p style="font-size:.82rem;">${v.desc}</p>
      <p style="font-size:.78rem; color:var(--ink-muted); margin-top:6px;">Capacity: up to ${v.max}</p>
      <span class="oc-price">${fmt(v.rate)}/day</span>
    </div>
  `).join("");
  $all("#vehicleGrid .option-card").forEach(card=>{
    card.addEventListener("click", ()=>{
      $all("#vehicleGrid .option-card").forEach(c=>c.classList.remove("selected"));
      card.classList.add("selected");
      State.booking.vehicle = VEHICLES.find(v=>v.name===card.getAttribute("data-vehicle"));
    });
  });
  // auto-select recommended
  const recCard = grid.querySelector(`[data-vehicle="${rec.name}"]`);
  if(recCard){ recCard.click(); }
}

function renderHotelGrid(){
  const grid = $("#hotelGrid");
  grid.innerHTML = HOTELS.map(h=>`
    <div class="option-card" data-hotel="${h.name}">
      <h4>${h.name}</h4>
      <p style="font-size:.82rem;">${h.desc}</p>
      <span class="oc-price">${fmt(h.rate)}/person/night</span>
    </div>
  `).join("");
  $all("#hotelGrid .option-card").forEach(card=>{
    card.addEventListener("click", ()=>{
      $all("#hotelGrid .option-card").forEach(c=>c.classList.remove("selected"));
      card.classList.add("selected");
      State.booking.hotel = HOTELS.find(h=>h.name===card.getAttribute("data-hotel"));
    });
  });
}

function renderFoodGrid(){
  const grid = $("#foodGrid");
  grid.innerHTML = FOODS.map(f=>`
    <div class="option-card" data-food="${f.name}">
      <h4>${f.name}</h4>
      <p style="font-size:.82rem;">${f.desc}</p>
      <span class="oc-price">${fmt(f.rate)}/person/day</span>
    </div>
  `).join("");
  $all("#foodGrid .option-card").forEach(card=>{
    card.addEventListener("click", ()=>{
      $all("#foodGrid .option-card").forEach(c=>c.classList.remove("selected"));
      card.classList.add("selected");
      State.booking.food = FOODS.find(f=>f.name===card.getAttribute("data-food"));
      renderPriceSummaryBlock();
    });
  });
}

function computePricing(){
  const b = State.booking;
  const nights = Math.max(b.tripDays - 1, 1);
  const destinationCost = b.destPrice * b.empCount;
  const vehicleCost = b.vehicle.rate * b.tripDays;
  const hotelCost = b.hotel.rate * b.empCount * nights;
  const foodCost = b.food.rate * b.empCount * b.tripDays;
  const subtotal = destinationCost + vehicleCost + hotelCost + foodCost;
  const discount = b.empCount >= 40 ? Math.round(subtotal * 0.10) : 0;
  const gst = Math.round((subtotal - discount) * GST_RATE);
  const grandTotal = subtotal - discount + gst;
  return { destinationCost, vehicleCost, hotelCost, foodCost, subtotal, discount, gst, grandTotal, nights };
}

function renderPriceSummaryBlock(){
  if(!State.booking.food) return;
  const p = computePricing();
  $("#priceSummary").innerHTML = `
    <div class="ps-row"><span>Destination Cost</span><span>${fmt(p.destinationCost)}</span></div>
    <div class="ps-row"><span>Vehicle (${State.booking.vehicle.name})</span><span>${fmt(p.vehicleCost)}</span></div>
    <div class="ps-row"><span>Hotel (${State.booking.hotel.name}, ${p.nights} night${p.nights>1?'s':''})</span><span>${fmt(p.hotelCost)}</span></div>
    <div class="ps-row"><span>Food (${State.booking.food.name})</span><span>${fmt(p.foodCost)}</span></div>
    ${p.discount ? `<div class="ps-row"><span>Bulk Discount</span><span>-${fmt(p.discount)}</span></div>` : ''}
    <div class="ps-row"><span>GST (5%)</span><span>${fmt(p.gst)}</span></div>
    <div class="ps-row ps-total"><span>Grand Total</span><span>${fmt(p.grandTotal)}</span></div>
  `;
}

function renderPaymentStep(){
  renderPaymentPanel();
  const p = computePricing();
  $("#paySummary").innerHTML = `
    <h3>Order Summary</h3>
    <div class="ps-row"><span>${State.booking.destName}</span><span>${State.booking.empCount} employees</span></div>
    <div class="ps-row"><span>Trip Days</span><span>${State.booking.tripDays}</span></div>
    <div class="ps-row"><span>Vehicle</span><span>${State.booking.vehicle.name}</span></div>
    <div class="ps-row"><span>Hotel</span><span>${State.booking.hotel.name}</span></div>
    <div class="ps-row"><span>Food</span><span>${State.booking.food.name}</span></div>
    <div class="ps-row ps-total" style="border-top:1px solid rgba(255,255,255,0.2); margin-top:10px; padding-top:10px;"><span>Amount Payable</span><span>${fmt(p.grandTotal)}</span></div>
  `;
}

function renderPaymentPanel(){
  const method = State.booking.paymentMethod;
  const panel = $("#pmPanel");
  if(method === "UPI"){
    panel.innerHTML = `<label>UPI ID<input type="text" placeholder="yourname@upi" id="upiInput"></label><p class="hint">Demo only — no real transaction will occur.</p>`;
  } else if(method === "Credit Card" || method === "Debit Card"){
    panel.innerHTML = `
      <label>Card Number<input type="text" placeholder="4111 1111 1111 1111" maxlength="19" id="cardNum"></label>
      <div class="form-grid" style="grid-template-columns:1fr 1fr;">
        <label>Expiry<input type="text" placeholder="MM/YY" id="cardExp"></label>
        <label>CVV<input type="password" placeholder="•••" maxlength="3" id="cardCvv"></label>
      </div>
      <p class="hint">Demo only — no real transaction will occur.</p>`;
  } else if(method === "Net Banking"){
    panel.innerHTML = `<label>Select Bank
      <select id="bankSelect"><option>State Bank of India</option><option>HDFC Bank</option><option>ICICI Bank</option><option>Axis Bank</option><option>Kotak Mahindra Bank</option></select>
      </label><p class="hint">Demo only — you will not be redirected to a live bank portal.</p>`;
  } else {
    panel.innerHTML = `<p>Pay the driver-coordinator in cash on the day of travel. A demo receipt will still be generated.</p>`;
  }
}

function handlePayment(){
  const b = State.booking;
  const p = computePricing();
  const txnId = genId("TXN");
  const paymentDate = new Date().toLocaleString("en-IN");

  const bookingRecord = {
    bookingId: genId("BK"),
    invoiceNo: genId("INV"),
    txnId, paymentDate,
    empId: State.user.empId,
    empName: State.user.name,
    destId: b.destId,
    destName: b.destName,
    empCount: b.empCount,
    tripDays: b.tripDays,
    travelDate: b.travelDate,
    roomType: b.roomType,
    vehicle: b.vehicle.name,
    hotel: b.hotel.name,
    food: b.food.name,
    paymentMethod: b.paymentMethod,
    pricing: p,
    status: "Upcoming",
    createdAt: Date.now(),
    cancellationId: null,
  };

  const bookings = getBookings();
  bookings.push(bookingRecord);
  saveBookings(bookings);
  State.currentBookingId = bookingRecord.bookingId;

  toast("Demo Payment Successful!");
  renderInvoice(bookingRecord);
  navigate("invoice");
}

/* ============================ INVOICE ============================ */
function renderInvoice(record){
  const p = record.pricing;
  $("#invoiceCard").innerHTML = `
    <div class="invoice-head">
      <div>
        <p class="brand-mark small" style="color:var(--navy-900);">Travel<span>Mate</span></p>
        <p class="muted">Corporate Travel Invoice</p>
      </div>
      <div style="text-align:right;">
        <p><strong>Invoice #</strong> ${record.invoiceNo}</p>
        <p class="muted">${record.paymentDate}</p>
      </div>
    </div>
    <div class="invoice-row"><span>Booking ID</span><span>${record.bookingId}</span></div>
    <div class="invoice-row"><span>Transaction ID</span><span>${record.txnId}</span></div>
    <div class="invoice-row"><span>Employee</span><span>${record.empName} (${record.empId})</span></div>
    <div class="invoice-row"><span>Destination</span><span>${record.destName}</span></div>
    <div class="invoice-row"><span>Employees / Days</span><span>${record.empCount} / ${record.tripDays}</span></div>
    <div class="invoice-row"><span>Vehicle</span><span>${record.vehicle}</span></div>
    <div class="invoice-row"><span>Hotel</span><span>${record.hotel}</span></div>
    <div class="invoice-row"><span>Food Plan</span><span>${record.food}</span></div>
    <div class="invoice-row"><span>Payment Method</span><span>${record.paymentMethod}</span></div>
    <div class="invoice-row"><span>Destination Cost</span><span>${fmt(p.destinationCost)}</span></div>
    <div class="invoice-row"><span>Vehicle Cost</span><span>${fmt(p.vehicleCost)}</span></div>
    <div class="invoice-row"><span>Hotel Cost</span><span>${fmt(p.hotelCost)}</span></div>
    <div class="invoice-row"><span>Food Cost</span><span>${fmt(p.foodCost)}</span></div>
    <div class="invoice-row"><span>GST (5%)</span><span>${fmt(p.gst)}</span></div>
    <div class="invoice-row"><span>Discount</span><span>-${fmt(p.discount)}</span></div>
    <div class="invoice-row total"><span>Grand Total</span><span>${fmt(p.grandTotal)}</span></div>
  `;
  $("#invoiceCard").dataset.bookingId = record.bookingId;
}

function bindInvoice(){
  $("#downloadPdfBtn").addEventListener("click", downloadInvoicePdf);
  $("#printInvoiceBtn").addEventListener("click", ()=> window.print());
  $("#confirmPackageBtn").addEventListener("click", confirmPackage);
}

function downloadInvoicePdf(){
  const bookingId = $("#invoiceCard").dataset.bookingId;
  const record = getBookings().find(b=>b.bookingId===bookingId);
  try{
    if(!window.jspdf) throw new Error("jsPDF not available");
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    let y = 20;
    doc.setFontSize(18); doc.text("TravelMate — Corporate Travel Invoice", 14, y); y+=10;
    doc.setFontSize(11);
    const lines = [
      ["Invoice No", record.invoiceNo], ["Booking ID", record.bookingId], ["Transaction ID", record.txnId],
      ["Date", record.paymentDate], ["Employee", record.empName + " (" + record.empId + ")"],
      ["Destination", record.destName], ["Employees / Days", record.empCount + " / " + record.tripDays],
      ["Vehicle", record.vehicle], ["Hotel", record.hotel], ["Food Plan", record.food],
      ["Payment Method", record.paymentMethod],
      ["Destination Cost", fmt(record.pricing.destinationCost)], ["Vehicle Cost", fmt(record.pricing.vehicleCost)],
      ["Hotel Cost", fmt(record.pricing.hotelCost)], ["Food Cost", fmt(record.pricing.foodCost)],
      ["GST (5%)", fmt(record.pricing.gst)], ["Discount", "-" + fmt(record.pricing.discount)],
      ["Grand Total", fmt(record.pricing.grandTotal)],
    ];
    y += 4;
    lines.forEach(([k,v])=>{
      doc.text(String(k) + ":", 14, y);
      doc.text(String(v), 90, y);
      y += 8;
      if(y > 280){ doc.addPage(); y = 20; }
    });
    doc.save(record.invoiceNo + ".pdf");
    toast("Invoice PDF downloaded.");
  }catch(err){
    window.print();
  }
}

function confirmPackage(){
  const bookingId = $("#invoiceCard").dataset.bookingId;
  const record = getBookings().find(b=>b.bookingId===bookingId);
  if(!record) return;
  $("#confirmText").textContent = `Your trip to ${record.destName} for ${record.empCount} employees has been booked successfully.`;
  $("#confirmIds").innerHTML = `
    <div><span>Booking ID</span><strong>${record.bookingId}</strong></div>
    <div><span>Invoice No</span><strong>${record.invoiceNo}</strong></div>
    <div><span>Transaction ID</span><strong>${record.txnId}</strong></div>
    <div><span>Travel Date</span><strong>${record.travelDate}</strong></div>
  `;
  navigate("confirmation");
}

/* ============================ BOOKING HISTORY ============================ */
let activeHistoryFilter = "All";

function renderHistory(){
  const wrap = $("#historyList");
  const all = getBookings().filter(b=>b.empId===State.user.empId).sort((a,b)=>b.createdAt-a.createdAt);
  const list = activeHistoryFilter === "All" ? all : all.filter(b=>b.status===activeHistoryFilter);

  wrap.innerHTML = list.length ? list.map(b=>`
    <div class="history-item" data-id="${b.bookingId}">
      <div>
        <h4>${b.destName}</h4>
        <p class="history-meta">${b.bookingId} · ${b.empCount} employees · ${b.tripDays} days · ${b.travelDate}</p>
        <p class="history-meta">${b.vehicle} · ${b.hotel} · ${b.food} · ${fmt(b.pricing.grandTotal)}</p>
      </div>
      <div style="display:flex; align-items:center; gap:14px;">
        <span class="status-pill status-${b.status}">${b.status}</span>
        <div class="history-actions">
          <button class="btn btn-ghost" data-view="${b.bookingId}">View Invoice</button>
          ${b.status==="Upcoming" ? `<button class="btn btn-danger" data-cancel="${b.bookingId}">Cancel</button>` : ""}
        </div>
      </div>
    </div>
  `).join("") : `<p class="muted">No bookings in this category.</p>`;

  $all("[data-view]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const record = getBookings().find(b=>b.bookingId===btn.getAttribute("data-view"));
      renderInvoice(record);
      navigate("invoice");
    });
  });
  $all("[data-cancel]").forEach(btn=>{
    btn.addEventListener("click", ()=> openCancelModal(btn.getAttribute("data-cancel")));
  });
}

function bindHistory(){
  $all(".history-filters .chip").forEach(chip=>{
    chip.addEventListener("click", ()=>{
      $all(".history-filters .chip").forEach(c=>c.classList.remove("active"));
      chip.classList.add("active");
      activeHistoryFilter = chip.getAttribute("data-hf");
      renderHistory();
    });
  });

  $("#closeCancelModal").addEventListener("click", ()=> $("#cancelModal").classList.add("hidden"));
  $("#confirmCancelBtn").addEventListener("click", confirmCancellation);
}

let cancelTargetId = null;
function openCancelModal(bookingId){
  const record = getBookings().find(b=>b.bookingId===bookingId);
  if(!record) return;
  const travelDate = new Date(record.travelDate);
  if(travelDate <= new Date()){
    toast("This booking cannot be cancelled — travel date has passed.");
    return;
  }
  cancelTargetId = bookingId;
  $("#cancelBookingInfo").textContent = `${record.destName} · ${record.travelDate} · ${fmt(record.pricing.grandTotal)}`;
  $("#cancelModal").classList.remove("hidden");
}

function confirmCancellation(){
  const bookings = getBookings();
  const record = bookings.find(b=>b.bookingId===cancelTargetId);
  if(!record) return;
  record.status = "Cancelled";
  record.cancellationId = genId("CXL");
  record.cancellationReason = $("#cancelReason").value;
  record.cancelledAt = Date.now();
  saveBookings(bookings);
  $("#cancelModal").classList.add("hidden");
  toast(`Booking cancelled. Cancellation ID: ${record.cancellationId}`);
  renderHistory();
  renderDashboard();
}

/* ============================ ADMIN DASHBOARD ============================ */
function bindAdmin(){
  $("#adminNav").addEventListener("click",(e)=>{
    const btn = e.target.closest("button[data-panel]");
    if(!btn) return;
    $all("#adminNav button").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    renderAdminPanel(btn.getAttribute("data-panel"));
  });
}

function renderAdminPanel(panel){
  const content = $("#adminContent");
  const bookings = getBookings();
  const employees = Object.values(getEmployees());
  const active = bookings.filter(b=>b.status!=="Cancelled");
  const cancelled = bookings.filter(b=>b.status==="Cancelled");
  const revenue = active.reduce((s,b)=>s+b.pricing.grandTotal,0);

  if(panel === "overview"){
    content.innerHTML = `
      <h2>Overview</h2>
      <div class="admin-stat-grid">
        <div class="admin-stat"><span class="dc-label">Total Employees</span><strong>${employees.length}</strong></div>
        <div class="admin-stat"><span class="dc-label">Total Bookings</span><strong>${bookings.length}</strong></div>
        <div class="admin-stat"><span class="dc-label">Cancelled Bookings</span><strong>${cancelled.length}</strong></div>
        <div class="admin-stat"><span class="dc-label">Revenue (Demo)</span><strong>${fmt(revenue)}</strong></div>
      </div>
      <h2>Recent Bookings</h2>
      ${bookingsTable(bookings.slice().sort((a,b)=>b.createdAt-a.createdAt).slice(0,8))}
    `;
  } else if(panel === "employees"){
    content.innerHTML = `<h2>Employees</h2>
      <table class="admin-table"><thead><tr><th>Emp ID</th><th>Name</th><th>Company</th><th>Department</th><th>Email</th></tr></thead>
      <tbody>${employees.map(e=>`<tr><td>${e.empId}</td><td>${e.name}</td><td>${e.company}</td><td>${e.department}</td><td>${e.email}</td></tr>`).join("") || `<tr><td colspan="5">No employees logged in yet.</td></tr>`}</tbody></table>`;
  } else if(panel === "bookings"){
    content.innerHTML = `<h2>All Bookings</h2>${bookingsTable(bookings)}`;
  } else if(panel === "cancelled"){
    content.innerHTML = `<h2>Cancelled Bookings</h2>
      <table class="admin-table"><thead><tr><th>Cancellation ID</th><th>Booking ID</th><th>Destination</th><th>Employee</th><th>Reason</th></tr></thead>
      <tbody>${cancelled.map(b=>`<tr><td>${b.cancellationId}</td><td>${b.bookingId}</td><td>${b.destName}</td><td>${b.empName}</td><td>${b.cancellationReason||"—"}</td></tr>`).join("") || `<tr><td colspan="5">No cancellations yet.</td></tr>`}</tbody></table>`;
  } else if(panel === "destinationsMgr"){
    content.innerHTML = `<h2>Manage Destinations</h2><p class="muted">${DESTINATIONS.length} destinations across 4 categories.</p>
      <div class="admin-mgr-grid">${DESTINATIONS.map(d=>`<div class="admin-mgr-card"><strong>${d.name}</strong>${d.state} · ${d.category} · ${fmt(d.price)}/person</div>`).join("")}</div>`;
  } else if(panel === "hotelsMgr"){
    content.innerHTML = `<h2>Manage Hotels</h2><div class="admin-mgr-grid">${HOTELS.map(h=>`<div class="admin-mgr-card"><strong>${h.name}</strong>${fmt(h.rate)}/person/night</div>`).join("")}</div>`;
  } else if(panel === "vehiclesMgr"){
    content.innerHTML = `<h2>Manage Vehicles</h2><div class="admin-mgr-grid">${VEHICLES.map(v=>`<div class="admin-mgr-card"><strong>${v.name}</strong>Capacity up to ${v.max} · ${fmt(v.rate)}/day</div>`).join("")}</div>`;
  } else if(panel === "packagesMgr"){
    content.innerHTML = `<h2>Manage Packages</h2><p class="muted">Package price = Destination cost + Vehicle + Hotel + Food + GST (5%) − bulk discount (10% for 40+ employees).</p>`;
  } else if(panel === "reports"){
    const byDate = {};
    bookings.forEach(b=>{ const d = new Date(b.createdAt).toLocaleDateString("en-IN"); byDate[d] = (byDate[d]||0)+1; });
    const byMonth = {};
    bookings.forEach(b=>{ const m = new Date(b.createdAt).toLocaleDateString("en-IN",{month:"short",year:"numeric"}); byMonth[m] = (byMonth[m]||0)+1; });
    const destCount = {};
    bookings.forEach(b=>{ destCount[b.destName] = (destCount[b.destName]||0)+1; });
    const vehCount = {};
    bookings.forEach(b=>{ vehCount[b.vehicle] = (vehCount[b.vehicle]||0)+1; });
    const topDest = Object.entries(destCount).sort((a,b)=>b[1]-a[1])[0];
    const topVeh = Object.entries(vehCount).sort((a,b)=>b[1]-a[1])[0];
    content.innerHTML = `
      <h2>Reports</h2>
      <div class="admin-stat-grid">
        <div class="admin-stat"><span class="dc-label">Daily Bookings (today)</span><strong>${byDate[new Date().toLocaleDateString("en-IN")]||0}</strong></div>
        <div class="admin-stat"><span class="dc-label">Monthly Bookings</span><strong>${byMonth[new Date().toLocaleDateString("en-IN",{month:"short",year:"numeric"})]||0}</strong></div>
        <div class="admin-stat"><span class="dc-label">Most Popular Destination</span><strong style="font-size:1.1rem;">${topDest ? topDest[0] : "—"}</strong></div>
        <div class="admin-stat"><span class="dc-label">Most Selected Vehicle</span><strong style="font-size:1.1rem;">${topVeh ? topVeh[0] : "—"}</strong></div>
      </div>
      <h2>Revenue Summary (Demo)</h2>
      <div class="admin-stat"><span class="dc-label">Total Revenue (active bookings)</span><strong>${fmt(revenue)}</strong></div>
    `;
  }
}

function bookingsTable(list){
  if(!list.length) return `<p class="muted">No bookings yet.</p>`;
  return `<table class="admin-table"><thead><tr><th>Booking ID</th><th>Employee</th><th>Destination</th><th>Emp Count</th><th>Days</th><th>Status</th><th>Total</th></tr></thead>
    <tbody>${list.map(b=>`<tr><td>${b.bookingId}</td><td>${b.empName}</td><td>${b.destName}</td><td>${b.empCount}</td><td>${b.tripDays}</td><td><span class="status-pill status-${b.status}">${b.status}</span></td><td>${fmt(b.pricing.grandTotal)}</td></tr>`).join("")}</tbody></table>`;
}