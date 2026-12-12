var HOME_CURRENCY = "PKR";

var countries = [
  {
    id: "pakistan",
    name: "Pakistan",
    region: "Asia",
    capital: "Islamabad",
    language: "Urdu, English",
    currency: "Pakistani Rupee",
    code: "PKR",
    rate: 278,
    hero: "Muhammad Ali Jinnah",
    nationalDay: "March 23",
    about: "A country of towering northern peaks, ancient Indus civilization roots, bustling cities, and warm hospitality.",
    life: "Local life in Pakistan revolves around family, food, and community. Most people start their day early, with chai and paratha for breakfast, and markets get busy by morning. In cities like Lahore and Karachi, life is fast with traffic, bazaars, and street food everywhere, while in villages life is slower and more connected to farming. People love to gather for weddings, religious festivals, and evening chai with friends. Cricket is a huge part of daily conversation, and hospitality is very important, guests are always treated with respect. Evenings are often spent at food streets, mosques, or with family at home.",
    places: [
      { name: "Badshahi Mosque, Lahore", image: "images/badshahi-mosque.jpg", focus: "top" },
      { name: "Faisal Mosque, Islamabad", image: "images/faisal-mosque.jpg", focus: "top" },
      { name: "Hunza Valley", image: "images/hunza-valley.jpg" }
    ]
  },
  {
    id: "japan",
    name: "Japan",
    region: "Asia",
    capital: "Tokyo",
    language: "Japanese",
    currency: "Japanese Yen",
    code: "JPY",
    rate: 152,
    hero: "Emperor Meiji",
    nationalDay: "February 23",
    about: "An East Asian island nation where historic shrines and peaceful gardens meet bullet trains and modern cityscapes.",
    life: "Local life in Japan is organized, clean, and full of respect. People wake up early, use trains to go to school or work, and follow a strict routine. Convenience stores, vending machines, and small ramen shops are part of daily life. In cities like Tokyo, life is fast and technology driven, while in countryside areas it is quiet and close to nature. People value politeness, punctuality, and hard work. Weekends are often spent with family, in parks, or visiting temples and shrines.",
    places: [
      { name: "Mount Fuji", image: "images/mount-fuji.jpg" },
      { name: "Fushimi Inari Shrine, Kyoto", image: "images/fushimi-inari-shrine.jpg", focus: "top" },
      { name: "Kyoto Temples", image: "images/kyoto-temples.jpg", focus: "top" }
    ]
  },
  {
    id: "turkiye",
    name: "Türkiye",
    region: "Asia",
    capital: "Ankara",
    language: "Turkish",
    currency: "Turkish Lira",
    code: "TRY",
    rate: 34.5,
    hero: "Mustafa Kemal Atatürk",
    nationalDay: "October 29",
    about: "Bridging Europe and Asia across Anatolia and Thrace, rich in Roman, Byzantine, and Ottoman landmarks.",
    life: "Local life in Turkiye is a beautiful mix of tradition and modern life. Mornings often start with a big Turkish breakfast of cheese, olives, bread, and tea. Bazaars and local markets are the heart of daily shopping, where people buy fresh vegetables, spices, and clothes. Family is very important, and elders are deeply respected. In Istanbul, life is fast with ferries, trams, and busy streets, while in smaller towns it is peaceful and community based. Turkish coffee and tea are part of almost every conversation.",
    places: [
      { name: "Hagia Sophia, Istanbul", image: "images/hagia-sophia.jpg", focus: "top" },
      { name: "Cappadocia", image: "images/cappadocia.jpg" },
      { name: "Pamukkale", image: "images/pamukkale.jpg" }
    ]
  },
  {
    id: "south-korea",
    name: "South Korea",
    region: "Asia",
    capital: "Seoul",
    language: "Korean",
    currency: "South Korean Won",
    code: "KRW",
    rate: 1390,
    hero: "Yi Sun-sin",
    nationalDay: "October 3",
    about: "A peninsula in East Asia blending royal palaces, volcanic islands, mountain trails, and vibrant modern cities.",
    life: "Local life in South Korea is modern, busy, and highly connected. Students study very hard, and office workers often have long days. Seoul is full of cafes, street food, subways, and late-night shops that stay open till morning. Food is central to social life, with BBQ, kimchi, and fried chicken shared with friends. K-pop, beauty, and fashion influence daily style. Despite the fast pace, family respect and community remain strong.",
    places: [
      { name: "Gyeongbokgung Palace, Seoul", image: "images/gyeongbokgung-palace.jpg", focus: "top" },
      { name: "N Seoul Tower", image: "images/n-seoul-tower.jpg", focus: "top" },
      { name: "Jeju Island", image: "images/jeju-island.jpg" }
    ]
  },
  {
    id: "france",
    name: "France",
    region: "Europe",
    capital: "Paris",
    language: "French",
    currency: "Euro",
    code: "EUR",
    rate: 0.92,
    hero: "Joan of Arc",
    nationalDay: "July 14",
    about: "Known across Europe for classic architecture, world-famous art museums, regional cuisine, and scenic landscapes.",
    life: "Local life in France is calm, stylish, and centered around good food and social time. People enjoy fresh bread from local bakeries, coffee at small cafes, and long lunches with family or friends. In Paris, people walk or take the metro, while in small towns life is slower with weekly markets and quiet streets. Work-life balance is important, and Sundays are often for rest and family. Art, fashion, and cinema are part of everyday life, not just for tourists.",
    places: [
      { name: "Eiffel Tower, Paris", image: "images/eiffel-tower.jpg", focus: "top" },
      { name: "Louvre Museum", image: "images/louvre-museum.jpg", focus: "top" },
      { name: "Mont Saint-Michel", image: "images/mont-saint-michel.jpg", focus: "top" }
    ]
  },
  {
    id: "spain",
    name: "Spain",
    region: "Europe",
    capital: "Madrid",
    language: "Spanish",
    currency: "Euro",
    code: "EUR",
    rate: 0.92,
    hero: "Miguel de Cervantes",
    nationalDay: "October 12",
    about: "Located on the Iberian Peninsula, celebrated for Moorish palaces, modernist architecture, plazas, and coastal life.",
    life: "Local life in Spain is lively and social, with a late rhythm. People usually have a light breakfast, a big lunch around 2 pm, and dinner quite late at night. Siesta is still common in smaller towns, where shops close in the afternoon. Evenings are for walking, tapas with friends, and enjoying the outdoors. Football is a big part of life, and festivals bring whole towns together with music, dancing, and food.",
    places: [
      { name: "Alhambra, Granada", image: "images/alhambra.jpg", focus: "top" },
      { name: "Park Güell, Barcelona", image: "images/park-guell.jpg", focus: "top" },
      { name: "Sagrada Familia, Barcelona", image: "images/sagrada-familia.jpg", focus: "top" }
    ]
  },
  {
    id: "united-states",
    name: "United States",
    region: "North America",
    capital: "Washington, D.C.",
    language: "English",
    currency: "US Dollar",
    code: "USD",
    rate: 1,
    hero: "George Washington",
    nationalDay: "July 4",
    about: "Stretching from the Atlantic to the Pacific, featuring national parks, major cities, and varied regional traditions.",
    life: "Local life in the United States is very diverse and depends on where you live. In big cities like New York, people use subways, grab coffee on the go, and live a fast life. In suburbs and small towns, life is more relaxed with cars, backyard barbecues, and school sports. Americans value independence, work, and personal freedom. Food varies from burgers and pizza to food from every culture in the world. Weekends are often for sports, shopping, movies, or outdoor activities.",
    places: [
      { name: "Grand Canyon, Arizona", image: "images/grand-canyon.jpg" },
      { name: "Golden Gate Bridge, San Francisco", image: "images/golden-gate-bridge.jpg", focus: "top" },
      { name: "Statue of Liberty, New York", image: "images/statue-of-liberty.jpg", focus: "top" }
    ]
  },
  {
    id: "mexico",
    name: "Mexico",
    region: "North America",
    capital: "Mexico City",
    language: "Spanish",
    currency: "Mexican Peso",
    code: "MXN",
    rate: 20.2,
    hero: "Benito Juárez",
    nationalDay: "September 16",
    about: "Connecting North and Central America, rich in Maya and Aztec heritage, colorful traditions, and coastal beaches.",
    life: "Local life in Mexico is colorful, warm, and family oriented. Markets are full of fresh fruits, tacos, and handmade crafts. People love to celebrate, and every town has festivals with music, dancing, and traditional food. Family gatherings are frequent, and Sunday lunch is very important. In cities, life is busy with traffic and work, while in villages it is calm and close to nature. Mexican people are known for being friendly, cheerful, and proud of their culture.",
    places: [
      { name: "Chichén Itzá", image: "images/chichen-itza.jpg", focus: "top" },
      { name: "Cancún Beaches", image: "images/cancun-beaches.jpg" },
      { name: "Teotihuacan", image: "images/teotihuacan.jpg" }
    ]
  },
  {
    id: "brazil",
    name: "Brazil",
    region: "South America",
    capital: "Brasília",
    language: "Portuguese",
    currency: "Brazilian Real",
    code: "BRL",
    rate: 5.8,
    hero: "Tiradentes",
    nationalDay: "September 7",
    about: "The largest nation in South America, home to the Amazon rainforest, lively coastal cities, and rich music traditions.",
    life: "Local life in Brazil is full of energy, music, and outdoor living. People love football, beaches, and spending time with friends. In Rio, life is relaxed with samba, street food, and sunset walks. Food like feijoada, acai, and fresh juices is part of daily life. Family is very important, and celebrations are big and loud. Despite challenges, Brazilians are known for being positive, welcoming, and full of joy.",
    places: [
      { name: "Christ the Redeemer, Rio", image: "images/christ-the-redeemer.jpg", focus: "top" },
      { name: "Iguazu Falls", image: "images/iguazu-falls.jpg" },
      { name: "Amazon Rainforest", image: "images/amazon-rainforest.jpg" }
    ]
  },
  {
    id: "peru",
    name: "Peru",
    region: "South America",
    capital: "Lima",
    language: "Spanish, Quechua",
    currency: "Peruvian Sol",
    code: "PEN",
    rate: 3.72,
    hero: "José de San Martín",
    nationalDay: "July 28",
    about: "Spanning Pacific coast, Andes highlands, and Amazon basin, home to Inca ruins and high mountain lakes.",
    life: "Local life in Peru is rich in tradition and community. In Lima, life is modern with busy streets, cafes, and markets. In the Andes mountains, people live a simpler life connected to farming and ancient customs. Peruvian food is world famous, with dishes like ceviche and lomo saltado eaten daily. Family, respect for elders, and local festivals are central to life. Music, dance, and colorful traditional clothes are still proudly part of everyday culture.",
    places: [
      { name: "Machu Picchu", image: "images/machu-picchu.jpg", focus: "top" },
      { name: "Lake Titicaca", image: "images/lake-titicaca.jpg" },
      { name: "Sacred Valley", image: "images/sacred-valley.jpg" }
    ]
  },
  {
    id: "egypt",
    name: "Egypt",
    region: "Africa",
    capital: "Cairo",
    language: "Arabic",
    currency: "Egyptian Pound",
    code: "EGP",
    rate: 49.5,
    hero: "Saad Zaghloul",
    nationalDay: "July 23",
    about: "Linking northeast Africa with the Middle East along the Nile River, renowned for ancient monuments and history.",
    life: "Local life in Egypt is social, lively, and centered around family and faith. People start their day with ful medames, bread, and tea. Cairo is busy with traffic, markets, and street life that continues late into the night. Tea houses are where friends meet to talk and play games. Family gatherings, weddings, and religious festivals are a big part of life. Egyptians are known for their humor, kindness, and strong sense of community..",
    places: [
      { name: "Pyramids of Giza", image: "images/pyramids-of-giza.jpg", focus: "top" },
      { name: "Karnak Temple, Luxor", image: "images/karnak-temple.jpg", focus: "top" },
      { name: "Valley of the Kings", image: "images/valley-of-the-kings.jpg" }
    ]
  },
  {
    id: "south-africa",
    name: "South Africa",
    region: "Africa",
    capital: "Pretoria",
    language: "English, Zulu",
    currency: "South African Rand",
    code: "ZAR",
    rate: 18.1,
    hero: "Nelson Mandela",
    nationalDay: "April 27",
    about: "At the southern tip of Africa, known for wildlife reserves, dramatic capes, and diverse cultural heritage.",
    life: "Local life in South Africa is diverse, with many languages, cultures, and traditions living together. People enjoy braais, which are outdoor barbecues with family and friends. In cities like Johannesburg and Cape Town, life is modern with work, schools, and shopping malls. In rural areas, life is closer to nature and community. Music, dance, and sports like rugby and football bring people together. South Africans are known for being warm, strong, and proud of their heritage.",
    places: [
      { name: "Kruger National Park", image: "images/kruger-national-park.jpg", focus: "top" },
      { name: "Cape of Good Hope", image: "images/cape-of-good-hope.jpg" },
      { name: "Table Mountain, Cape Town", image: "images/table-mountain.jpg" }
    ]
  },
  {
    id: "australia",
    name: "Australia",
    region: "Oceania",
    capital: "Canberra",
    language: "English",
    currency: "Australian Dollar",
    code: "AUD",
    rate: 1.54,
    hero: "Cathy Freeman",
    nationalDay: "January 26",
    about: "A country and continent in Oceania celebrated for harbor cities, coral reefs, red desert landscapes, and unique wildlife.",
    life: "Local life in Australia is relaxed, outdoorsy, and friendly. People love beaches, barbecues, and sports like cricket and rugby. In Sydney and Melbourne, life is modern with cafes, trains, and multicultural food. In smaller towns, life is quiet and close to nature. Australians value work-life balance and often spend weekends surfing, hiking, or with family. The culture is open, casual, and welcoming.",
    places: [
      { name: "Great Barrier Reef", image: "images/great-barrier-reef.jpg" },
      { name: "Sydney Opera House", image: "images/sydney-opera-house.jpg" },
      { name: "Uluru", image: "images/uluru.jpg" }
    ]
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    region: "Oceania",
    capital: "Wellington",
    language: "English, Māori",
    currency: "New Zealand Dollar",
    code: "NZD",
    rate: 1.7,
    hero: "Edmund Hillary",
    nationalDay: "February 6",
    about: "An island nation in the southwestern Pacific famous for fjords, geothermal springs, green hills, and film locations.",
    life: "Local life in New Zealand is peaceful, natural, and community focused. People love the outdoors, with hiking, fishing, and camping being common. Cities like Auckland and Wellington are clean, safe, and modern. In small towns, everyone knows each other and life is slow. Kiwis, as locals are called, are friendly, humble, and love nature. Family time, sports, and respect for Maori culture are important parts of daily life.",
    places: [
      { name: "Milford Sound", image: "images/milford-sound.jpg" },
      { name: "Hobbiton", image: "images/hobbiton.jpg" },
      { name: "Rotorua", image: "images/rotorua.jpg" }
    ]
  }
];