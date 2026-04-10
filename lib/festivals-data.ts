export interface Festival {
  id: string
  name: string
  country: string
  countryCode: string
  continent: string
  date: string
  month: number
  monthName: string
  category: "Religious" | "Cultural" | "Harvest" | "National" | "Seasonal"
  image: string
  shortDescription: string
  historicalBackground: string
  culturalSignificance: string
  rituals: string[]
  traditionalFood: string[]
  dressCode: string
  interestingFacts: string[]
  nextDate: string
}

export const festivals: Festival[] = [
  {
    id: "diwali",
    name: "Diwali",
    country: "India",
    countryCode: "IN",
    continent: "Asia",
    date: "October - November",
    month: 10,
    monthName: "October",
    category: "Religious",
    image: "/images/festivals/diwali.jpg",
    shortDescription:
      "The Festival of Lights, one of the most celebrated festivals in India and across the world.",
    historicalBackground:
      "Diwali, also known as Deepavali, has its origins in ancient India. The festival commemorates the return of Lord Rama to Ayodhya after 14 years of exile and his victory over the demon king Ravana. The people of Ayodhya lit rows of oil lamps to welcome him home, symbolizing the triumph of light over darkness, good over evil, and knowledge over ignorance. The festival has been celebrated for thousands of years and holds significance across multiple religions including Hinduism, Jainism, Sikhism, and Buddhism.",
    culturalSignificance:
      "Diwali represents the spiritual victory of light over darkness, good over evil, and knowledge over ignorance. It is a time of renewal, hope, and new beginnings. Families clean and decorate their homes, buy new clothes, exchange gifts, and share sweets. The festival strengthens community bonds and is one of the most important economic periods in India, with massive spending on gold, clothing, and consumer goods.",
    rituals: [
      "Lighting oil lamps (diyas) and candles throughout homes and public spaces",
      "Creating intricate rangoli patterns at doorsteps using colored powders and flowers",
      "Performing Lakshmi Puja to invoke the goddess of wealth and prosperity",
      "Bursting firecrackers and fireworks to celebrate",
      "Exchanging gifts, sweets, and dry fruits with family and friends",
    ],
    traditionalFood: [
      "Gulab Jamun - deep-fried milk dumplings in sugar syrup",
      "Kaju Katli - cashew nut fudge",
      "Ladoo - round sweet balls made from flour, sugar, and ghee",
      "Jalebi - crispy, spiral-shaped sweets soaked in saffron syrup",
      "Namak Pare - savory diamond-shaped snacks",
    ],
    dressCode:
      "People wear new, colorful clothes, typically in vibrant shades of red, gold, and orange. Women often wear traditional sarees or lehenga cholis adorned with jewelry, while men wear kurta pajamas or sherwanis. Gold jewelry is especially prominent during this festival.",
    interestingFacts: [
      "Diwali is celebrated by over 1 billion people worldwide",
      "The festival spans five days, each with its own significance",
      "NASA satellite images can capture the increased light across India during Diwali",
      "Over 10 billion dollars is spent on gold purchases during Diwali season in India",
      "The city of Ayodhya holds the Guinness World Record for lighting the most oil lamps",
    ],
    nextDate: "2026-10-20",
  },
  {
    id: "carnival",
    name: "Rio Carnival",
    country: "Brazil",
    countryCode: "BR",
    continent: "South America",
    date: "February - March",
    month: 2,
    monthName: "February",
    category: "Cultural",
    image: "/images/festivals/carnival.jpg",
    shortDescription:
      "The world's largest carnival celebration, featuring spectacular parades, samba dancing, and vibrant costumes.",
    historicalBackground:
      "The Rio Carnival has its roots in the Portuguese tradition of 'Entrudo,' a pre-Lenten celebration brought to Brazil in the 17th century. Over time, it evolved by incorporating African rhythms and dance traditions, particularly samba, introduced by enslaved Africans. By the early 20th century, the carnival had transformed into the massive, organized celebration we know today, with samba schools competing in elaborate parades at the purpose-built Sambadrome.",
    culturalSignificance:
      "The carnival is the ultimate expression of Brazilian culture, blending European, African, and indigenous traditions. It represents freedom, creativity, and the democratic spirit of celebration where social barriers dissolve. Samba schools serve as community organizations that provide social cohesion and pride in their neighborhoods. The event generates billions in tourism revenue and is Brazil's most iconic cultural export.",
    rituals: [
      "Samba school parades at the Sambadrome with elaborate floats and costumes",
      "Street parties (blocos) throughout the city with live music and dancing",
      "The crowning of the Carnival King (Rei Momo) who symbolically receives the keys to the city",
      "The traditional Carnival Ball at the Copacabana Palace",
      "Choosing the Carnival Queen through competitions showcasing dance and costume",
    ],
    traditionalFood: [
      "Feijoada - black bean stew with pork, the national dish",
      "Coxinha - chicken croquettes shaped like drumsticks",
      "Acaraje - deep-fried black-eyed pea fritters from Bahia",
      "Caipirinha - the national cocktail made with cachaca, lime, and sugar",
      "Brigadeiro - chocolate truffle balls rolled in sprinkles",
    ],
    dressCode:
      "Carnival costumes are the most elaborate in the world, featuring massive feathered headdresses, sequined bodysuits, and glittering accessories. Samba dancers wear iconic bikini-style costumes covered in crystals and feathers. Street revelers often wear colorful costumes, masks, and face paint reflecting the year's themes.",
    interestingFacts: [
      "Approximately 2 million people celebrate on the streets each day during Carnival",
      "Samba schools spend up to $3 million on costumes and floats for the parade",
      "The Sambadrome can hold 90,000 spectators",
      "Carnival generates over $1 billion in tourism revenue annually",
      "Some samba schools have over 4,000 members participating in the parade",
    ],
    nextDate: "2027-02-13",
  },
  {
    id: "hanami",
    name: "Hanami",
    country: "Japan",
    countryCode: "JP",
    continent: "Asia",
    date: "March - April",
    month: 3,
    monthName: "March",
    category: "Seasonal",
    image: "/images/festivals/hanami.jpg",
    shortDescription:
      "The ancient Japanese tradition of enjoying the beauty of cherry blossoms, symbolizing the fleeting nature of life.",
    historicalBackground:
      "Hanami dates back over 1,000 years to the Nara period (710-794 AD), when it originally involved viewing plum blossoms. During the Heian period, cherry blossoms (sakura) became the preferred flower. The custom was initially an aristocratic pursuit, with imperial court members writing poetry under blooming trees. Emperor Saga of the Heian period held the first known cherry blossom viewing party. By the Edo period, the tradition had spread to common people.",
    culturalSignificance:
      "Hanami embodies the Japanese concept of 'mono no aware' - a bittersweet awareness of the impermanence of things. Cherry blossoms, which bloom brilliantly but fall quickly, serve as a metaphor for the beauty and transience of life. The tradition strengthens social bonds as families, friends, and colleagues gather together to appreciate nature's beauty and the arrival of spring.",
    rituals: [
      "Gathering under cherry blossom trees for picnics with friends and family",
      "Yozakura - evening cherry blossom viewing under illuminated trees",
      "Writing haiku and poetry inspired by the blossoms",
      "The Japan Meteorological Agency issues a 'cherry blossom forecast' tracking the bloom front",
      "Placing blue tarps early in the morning to reserve prime viewing spots in parks",
    ],
    traditionalFood: [
      "Sakura Mochi - pink rice cake wrapped in a pickled cherry leaf",
      "Hanami Dango - tri-colored rice dumplings on a skewer",
      "Bento boxes with seasonal spring ingredients",
      "Sakura-flavored sweets and drinks including cherry blossom tea",
      "Onigiri - rice balls with various fillings",
    ],
    dressCode:
      "Many attendees wear traditional kimono or yukata in spring colors - soft pinks, whites, and pastels that complement the cherry blossoms. Modern Japanese also wear casual, comfortable clothing suitable for outdoor picnics. Spring-themed patterns and floral prints are popular choices.",
    interestingFacts: [
      "Japan has over 200 varieties of cherry blossom trees",
      "The 'cherry blossom front' moves from south to north across Japan over several weeks",
      "Some viewing spots in Tokyo require arriving before dawn to secure a good location",
      "Japan gifted 3,000 cherry trees to Washington D.C. in 1912, creating the famous Tidal Basin display",
      "Cherry blossoms typically only last 1-2 weeks before falling",
    ],
    nextDate: "2026-03-25",
  },
  {
    id: "oktoberfest",
    name: "Oktoberfest",
    country: "Germany",
    countryCode: "DE",
    continent: "Europe",
    date: "September - October",
    month: 9,
    monthName: "September",
    category: "Cultural",
    image: "/images/festivals/oktoberfest.jpg",
    shortDescription:
      "The world's largest beer festival, held annually in Munich with traditional Bavarian food, music, and merriment.",
    historicalBackground:
      "Oktoberfest originated on October 12, 1810, when Crown Prince Ludwig (later King Ludwig I) married Princess Therese of Saxe-Hildburghausen. The citizens of Munich were invited to celebrate on the fields in front of the city gates, later named Theresienwiese ('Therese's Meadow') in honor of the bride. The celebration was so popular that it became an annual event, gradually evolving from a horse race and agricultural show into the massive beer festival we know today.",
    culturalSignificance:
      "Oktoberfest is the pinnacle of Bavarian culture and identity. It celebrates centuries of German brewing tradition, communal gathering, and folk culture. The festival serves as a symbol of German hospitality and is a major source of civic pride for Munich. It has become a global phenomenon, with Oktoberfest celebrations held in cities worldwide, making it one of the most recognized cultural events on Earth.",
    rituals: [
      "The Lord Mayor of Munich taps the first keg with the declaration 'O'zapft is!' (It's tapped!)",
      "The grand opening parade with horse-drawn beer wagons and traditional bands",
      "Singing traditional Bavarian songs like 'Ein Prosit' while raising beer steins",
      "Visiting the 14 large beer tents, each run by a different Munich brewery",
      "Enjoying fairground rides and attractions on the festival grounds",
    ],
    traditionalFood: [
      "Schweinshaxe - roasted pork knuckle with crispy skin",
      "Weisswurst - traditional Bavarian white sausage with sweet mustard",
      "Brezen - large, soft Bavarian pretzels",
      "Hendl - roasted half chicken",
      "Obatzda - Bavarian cheese spread with onions and paprika",
    ],
    dressCode:
      "Traditional Bavarian attire is strongly encouraged. Men wear Lederhosen (leather shorts) with checkered shirts, knee-high socks, and felt hats. Women wear Dirndl dresses with puffy-sleeved blouses, aprons, and decorative bodices. The position of the Dirndl bow indicates relationship status: left means single, right means taken.",
    interestingFacts: [
      "Over 6 million visitors attend Oktoberfest each year",
      "Approximately 7.7 million liters of beer are consumed during the festival",
      "Only six Munich breweries are allowed to serve beer at Oktoberfest",
      "A special Oktoberfest beer (Marzen) with higher alcohol content is brewed specifically for the event",
      "The festival grounds cover an area equivalent to 42 football fields",
    ],
    nextDate: "2026-09-19",
  },
  {
    id: "holi",
    name: "Holi",
    country: "India",
    countryCode: "IN",
    continent: "Asia",
    date: "March",
    month: 3,
    monthName: "March",
    category: "Religious",
    image: "/images/festivals/holi.jpg",
    shortDescription:
      "The Festival of Colors, celebrating the arrival of spring with vibrant colored powders, water, and joyous revelry.",
    historicalBackground:
      "Holi has ancient origins dating back to the 4th century CE, with mentions in Sanskrit texts and temple carvings. The festival celebrates the divine love of Radha and Krishna, who is said to have playfully applied colors to Radha's face. It also commemorates the legend of Holika and Prahlad, symbolizing the victory of good over evil. The demon king Hiranyakashipu's sister Holika tried to kill his son Prahlad by sitting with him in fire, but divine protection saved Prahlad while Holika perished.",
    culturalSignificance:
      "Holi is a great equalizer - during the celebration, social hierarchies dissolve as people of all backgrounds play together with colors. It marks the end of winter and the arrival of spring, celebrating renewal and fertility. The festival strengthens community bonds, encourages forgiveness of past grievances, and repairs broken relationships. The phrase 'Bura na mano, Holi hai' (Don't be upset, it's Holi) captures the spirit of letting go.",
    rituals: [
      "Holika Dahan - lighting bonfires on the eve of Holi to symbolize the burning of evil",
      "Playing with dry colored powders (gulal) and wet colors (rang)",
      "Water balloon and water gun fights in the streets",
      "Drinking bhang (an edible preparation of cannabis) and thandai as part of tradition",
      "Visiting friends and family to apply colors and exchange sweets",
    ],
    traditionalFood: [
      "Gujiya - crescent-shaped pastries filled with dried fruits and sweetened khoya",
      "Thandai - spiced milk drink with almonds, saffron, and rose petals",
      "Puran Poli - sweet flatbread stuffed with jaggery and lentil mixture",
      "Malpua - sweet pancakes dipped in sugar syrup",
      "Dahi Bhalle - lentil dumplings in yogurt with spices",
    ],
    dressCode:
      "People typically wear white or light-colored old clothes that they don't mind getting stained, as the entire point is to get covered in colors. After celebrations, people bathe and change into clean, bright festive clothes to visit friends and family. Traditional white kurtas are the classic Holi outfit.",
    interestingFacts: [
      "Holi colors were traditionally made from natural sources like turmeric, neem, and flower extracts",
      "The celebration in Mathura and Vrindavan (Krishna's birthplace) lasts 16 days",
      "Lathmar Holi in Barsana features women playfully hitting men with sticks",
      "Holi celebrations have spread globally, inspiring 'color run' events worldwide",
      "In some regions, the bonfires are lit exactly at the full moon's peak",
    ],
    nextDate: "2026-03-03",
  },
  {
    id: "chinese-new-year",
    name: "Chinese New Year",
    country: "China",
    countryCode: "CN",
    continent: "Asia",
    date: "January - February",
    month: 1,
    monthName: "January",
    category: "Cultural",
    image: "/images/festivals/chinese-new-year.jpg",
    shortDescription:
      "The most important traditional Chinese festival, celebrating the lunar new year with family reunions and festivities.",
    historicalBackground:
      "Chinese New Year, also known as Spring Festival, has a history of over 3,500 years. According to legend, a fearsome beast called 'Nian' would attack villagers at the beginning of each new year. People discovered that the beast was afraid of loud noises, fire, and the color red, leading to the traditions of firecrackers, fireworks, and red decorations. The festival evolved from ancient sacrificial ceremonies honoring deities and ancestors to the elaborate family celebration it is today.",
    culturalSignificance:
      "Chinese New Year is the most significant holiday in Chinese culture, triggering the largest annual human migration as hundreds of millions travel home for family reunions. It marks a time of renewal, honoring ancestors, and welcoming prosperity. The celebration reinforces family bonds, cultural identity, and traditional values. Each year is associated with one of 12 zodiac animals, influencing predictions and celebrations for the entire year ahead.",
    rituals: [
      "Thoroughly cleaning the house before New Year to sweep away bad luck",
      "Decorating with red lanterns, spring couplets, and paper cutouts",
      "Family reunion dinner (Nian Ye Fan) on New Year's Eve",
      "Giving red envelopes (hongbao) filled with money to children and unmarried adults",
      "Watching lion and dragon dances in the streets with drums and firecrackers",
    ],
    traditionalFood: [
      "Jiaozi - dumplings shaped like ancient gold ingots for prosperity",
      "Nian Gao - sticky rice cake symbolizing growth and advancement",
      "Spring Rolls - golden rolls representing wealth and fortune",
      "Tangyuan - sweet glutinous rice balls symbolizing family togetherness",
      "Whole Fish - served complete to represent abundance and surplus",
    ],
    dressCode:
      "Red is the dominant color as it symbolizes luck and prosperity. People wear new red clothing, especially traditional garments like qipao (cheongsam) for women and tangzhuang for men. Gold accents and embroidered dragon or phoenix motifs are popular. Children often wear red from head to toe.",
    interestingFacts: [
      "Chinese New Year triggers the world's largest annual migration with 3 billion trips made",
      "Over 1.5 billion people worldwide celebrate Chinese New Year",
      "The celebration lasts 15 days, ending with the Lantern Festival",
      "More fireworks are set off during Chinese New Year than any other global celebration",
      "Each zodiac animal year comes in a 12-year cycle, with 2027 being the Year of the Sheep",
    ],
    nextDate: "2027-02-06",
  },
  {
    id: "la-tomatina",
    name: "La Tomatina",
    country: "Spain",
    countryCode: "ES",
    continent: "Europe",
    date: "August",
    month: 8,
    monthName: "August",
    category: "Cultural",
    image: "/images/festivals/la-tomatina.jpg",
    shortDescription:
      "The world's largest food fight, where participants hurl tomatoes at each other in the streets of Bunol, Spain.",
    historicalBackground:
      "La Tomatina began spontaneously in 1945 during a parade in Bunol, when a group of young people started a food fight using tomatoes from a nearby vegetable stall. The event was so enjoyable that participants returned the following year with their own tomatoes. Despite being banned several times by authorities, popular demand kept bringing it back. It was officially recognized as a festival in 1957 and has grown into one of Spain's most famous events.",
    culturalSignificance:
      "La Tomatina represents the spontaneous, fun-loving spirit of Spanish culture. It has become a symbol of community celebration and the joy of shared absurdity. The festival brings together locals and tourists in a unique act of communal playfulness that breaks down social barriers. It also highlights the importance of festivals in Spanish culture as expressions of local identity and pride.",
    rituals: [
      "The 'palo jabon' - climbing a greased pole to retrieve a ham, which signals the start",
      "Cannons fire water to signal the beginning of the tomato fight",
      "One hour of pure tomato-throwing mayhem through the streets",
      "Squashing tomatoes before throwing them to avoid injury",
      "Fire trucks wash down the streets after the battle, cleaning everything spotless",
    ],
    traditionalFood: [
      "Paella - the iconic Spanish rice dish with saffron and seafood or meat",
      "Gazpacho - cold tomato soup, fittingly appropriate for the occasion",
      "Jamon Iberico - premium cured ham, the prize atop the greased pole",
      "Sangria - red wine punch with fruit, flowing freely during celebrations",
      "Churros con Chocolate - fried dough sticks with thick hot chocolate",
    ],
    dressCode:
      "Participants wear old clothes they are willing to sacrifice, as everything gets completely drenched in tomato juice. White t-shirts are a popular choice, allowing the bright red stains to create memorable patterns. Goggles are recommended to protect eyes, and closed-toe shoes with good grip are essential on the slippery streets.",
    interestingFacts: [
      "Approximately 150,000 tomatoes (40 metric tons) are used each year",
      "The festival is limited to 20,000 participants who must purchase tickets",
      "The entire town is cleaned within hours after the event thanks to the acid in tomatoes",
      "La Tomatina has inspired similar events in countries like Colombia, China, and India",
      "The tomatoes used are specifically grown for the festival and are not suitable for eating",
    ],
    nextDate: "2026-08-26",
  },
  {
    id: "mardi-gras",
    name: "Mardi Gras",
    country: "United States",
    countryCode: "US",
    continent: "North America",
    date: "February - March",
    month: 2,
    monthName: "February",
    category: "Cultural",
    image: "/images/festivals/mardi-gras.jpg",
    shortDescription:
      "New Orleans' legendary carnival celebration with parades, jazz music, masked balls, and iconic beaded necklaces.",
    historicalBackground:
      "Mardi Gras was brought to Louisiana by French-Canadian explorer Jean Baptiste Le Moyne de Bienville in 1699. The first American Mardi Gras celebration took place in Mobile, Alabama in 1703. New Orleans held its first Mardi Gras in 1718 and the first parade occurred in 1837. The tradition of 'krewes' - social organizations that host parades and balls - began in 1857 with the Mistick Krewe of Comus. The celebration has evolved into one of America's most iconic festivals.",
    culturalSignificance:
      "Mardi Gras is the cultural heartbeat of New Orleans, reflecting the city's unique blend of French, African, Spanish, and Creole influences. The festival embodies the city's motto 'Laissez les bons temps rouler' (Let the good times roll). It supports a vibrant ecosystem of artisans, musicians, and performers while generating over $1 billion in annual economic impact. The celebration is deeply tied to the city's identity and resilience.",
    rituals: [
      "Elaborate parades with krewes throwing beads, doubloons, and trinkets from decorated floats",
      "Masquerade balls hosted by various krewes throughout the season",
      "The Rex Parade on Mardi Gras day, led by the King of Carnival",
      "Second line parades with brass bands leading spontaneous street dancing",
      "Wearing masks and costumes, with purple, gold, and green as the official colors",
    ],
    traditionalFood: [
      "King Cake - a sweet, circular cake with purple, gold, and green icing containing a hidden baby figurine",
      "Crawfish Etouffee - crawfish smothered in a rich, spiced roux sauce",
      "Gumbo - thick, hearty stew with okra, seafood, or sausage",
      "Beignets - square French doughnuts covered in powdered sugar",
      "Po'boys - crispy French bread sandwiches stuffed with fried seafood",
    ],
    dressCode:
      "The official Mardi Gras colors are purple (justice), gold (power), and green (faith). Costumes range from elaborate ball gowns and tuxedos for formal events to creative, often outrageous street costumes. Masks are essential and range from simple domino masks to ornate, handcrafted pieces. Feathered boas, beaded necklaces, and colorful wigs complete the look.",
    interestingFacts: [
      "Mardi Gras means 'Fat Tuesday' in French, referring to the last day of rich food before Lent",
      "Over 1.4 million visitors come to New Orleans for Mardi Gras each year",
      "The tradition of throwing beads started in the 1880s with glass bead necklaces",
      "The Zulu Social Aid and Pleasure Club's hand-painted coconuts are the most prized throws",
      "Mardi Gras is a legal holiday in Louisiana and some other Gulf Coast communities",
    ],
    nextDate: "2027-02-16",
  },
  {
    id: "songkran",
    name: "Songkran",
    country: "Thailand",
    countryCode: "TH",
    continent: "Asia",
    date: "April",
    month: 4,
    monthName: "April",
    category: "Seasonal",
    image: "/images/festivals/songkran.jpg",
    shortDescription:
      "Thailand's famous water festival marking the traditional New Year, known as the world's largest water fight.",
    historicalBackground:
      "Songkran has roots in the ancient Hindu solar calendar and marks the sun's transit into the constellation of Aries. The word 'Songkran' comes from the Sanskrit 'Sankranti' meaning 'astrological passage.' Traditionally, it was a gentle ceremony of cleansing, where people sprinkled water on Buddha statues and elders' hands as a sign of respect. Over the centuries, the gentle water-pouring evolved into the massive, joyful water battle celebrated across Thailand today.",
    culturalSignificance:
      "Songkran represents renewal and purification. Water symbolizes the washing away of bad luck and sins from the past year. Despite the modernized water fights, the festival retains deep spiritual meaning. Families come together to pay respect to elders, visit temples, and make merit by offering food to monks. It is a time of reconciliation, gratitude, and community bonding.",
    rituals: [
      "Pouring water over Buddha images and monks' hands in gentle, respectful ceremonies",
      "Rod Nam Dam Hua - pouring scented water over the hands of elders to ask for blessings",
      "Building sand pagodas (chedis) at temples decorated with colorful flags",
      "Massive water fights in the streets using water guns, hoses, and buckets",
      "Releasing captive birds and fish as acts of making merit",
    ],
    traditionalFood: [
      "Khao Chae - rice soaked in jasmine-scented water with elaborate side dishes",
      "Som Tum - spicy green papaya salad",
      "Pad Thai - stir-fried rice noodles with shrimp, peanuts, and lime",
      "Mango Sticky Rice - sweet coconut sticky rice with ripe mango",
      "Tom Yum Goong - spicy and sour soup with prawns",
    ],
    dressCode:
      "Floral-print Hawaiian-style shirts (known as 'Songkran shirts') are the most iconic attire. Many people wear bright, colorful clothing that they don't mind getting soaked. Traditional Thai silk outfits are worn for temple visits and formal ceremonies. Waterproof phone cases and bags are essential accessories.",
    interestingFacts: [
      "Songkran is recognized by UNESCO as an Intangible Cultural Heritage",
      "The water fights on Silom Road and Khao San Road in Bangkok are legendary",
      "An estimated 22 million liters of water are used during the festival in Bangkok alone",
      "The Thai government extended the holiday to reduce road accidents from travelers",
      "Elephants participate in the water festivities in some regions",
    ],
    nextDate: "2026-04-13",
  },
  {
    id: "day-of-dead",
    name: "Dia de los Muertos",
    country: "Mexico",
    countryCode: "MX",
    continent: "North America",
    date: "November 1-2",
    month: 11,
    monthName: "November",
    category: "Religious",
    image: "/images/festivals/day-of-dead.jpg",
    shortDescription:
      "A vibrant Mexican celebration honoring deceased loved ones with colorful altars, marigolds, and sugar skulls.",
    historicalBackground:
      "Dia de los Muertos has pre-Columbian origins dating back over 3,000 years to Aztec, Toltec, and other Nahua people who considered mourning the dead disrespectful. The Aztecs dedicated a month to the dead, presided over by the goddess Mictecacihuatl ('Lady of the Dead'). After Spanish colonization, indigenous death rituals blended with Catholic All Saints' and All Souls' Day traditions, creating the unique celebration that exists today. UNESCO recognized it as an Intangible Cultural Heritage of Humanity in 2008.",
    culturalSignificance:
      "The celebration reflects the Mexican view that death is a natural part of life's cycle, not something to be feared. It reinforces family bonds across generations, keeping the memory and spirit of departed loved ones alive. The festival demonstrates the beautiful syncretism of indigenous and Catholic traditions that defines Mexican culture. It teaches children about family history and the importance of remembering those who came before.",
    rituals: [
      "Building elaborate ofrendas (altars) with photos, favorite foods, and belongings of the deceased",
      "Decorating graves with marigolds (cempasuchil), whose scent is believed to guide spirits home",
      "Creating and eating sugar skulls (calaveras de azucar) inscribed with names of the departed",
      "Face painting with intricate skull designs (Catrina makeup)",
      "Lighting candles and incense to welcome spirits back to the world of the living",
    ],
    traditionalFood: [
      "Pan de Muerto - sweet bread decorated with bone-shaped pieces and dusted with sugar",
      "Sugar Skulls - decorative skulls made from pressed sugar, often personalized with names",
      "Tamales - corn dough stuffed with meats or sweet fillings, wrapped in corn husks",
      "Mole Negro - rich, complex sauce with chocolate, chilies, and dozens of spices",
      "Atole - warm, thick corn-based drink flavored with cinnamon and vanilla",
    ],
    dressCode:
      "Women often dress as La Catrina, the iconic elegant skeleton figure, with elaborate face paint, flower crowns, and colorful traditional Mexican dresses. Men may dress as her counterpart, El Catrin, in suits with skeleton face paint. Bright, colorful clothing with floral patterns and traditional embroidery (huipil) is common. Marigold flowers are worn as accessories.",
    interestingFacts: [
      "Marigolds are called 'flor de muerto' (flower of the dead) and their scent is believed to attract souls",
      "The celebration was featured prominently in Pixar's 'Coco' (2017), boosting global awareness",
      "In some regions, families spend the entire night at the cemetery on November 1st",
      "La Catrina, the iconic skeleton figure, was originally a political cartoon by Jose Guadalupe Posada",
      "Each element of the ofrenda has symbolic meaning - water for thirst, salt for purification, bread for sustenance",
    ],
    nextDate: "2026-11-01",
  },
  {
    id: "lantern-festival",
    name: "Yi Peng Lantern Festival",
    country: "Thailand",
    countryCode: "TH",
    continent: "Asia",
    date: "November",
    month: 11,
    monthName: "November",
    category: "Religious",
    image: "/images/festivals/lantern-festival.jpg",
    shortDescription:
      "A magical festival where thousands of paper lanterns are released into the night sky, creating a breathtaking spectacle.",
    historicalBackground:
      "Yi Peng has its origins in the ancient Lanna Kingdom of northern Thailand, dating back over 700 years. The festival coincides with the full moon of the second month of the Lanna calendar. It is rooted in Buddhist traditions and the belief that releasing a lantern helps to let go of misfortunes and bad luck. The tradition was originally a way to pay respect to the Buddha and has been an integral part of northern Thai culture for centuries.",
    culturalSignificance:
      "Yi Peng represents the release of negative energy and the welcoming of positive change. The floating lanterns symbolize the letting go of misfortunes, grudges, and negative thoughts. It is a deeply spiritual event that combines Buddhist devotion with community celebration. The festival has become one of the most photographed events in the world, drawing visitors from every corner of the globe to witness the ethereal beauty of thousands of lanterns ascending into the night sky.",
    rituals: [
      "Releasing khom loi (sky lanterns) into the night sky while making a wish",
      "Decorating homes, temples, and public spaces with hanging paper lanterns",
      "Floating krathong (small decorated boats) on rivers and waterways",
      "Attending temple ceremonies and making offerings to monks",
      "Participating in candlelit processions around ancient temples",
    ],
    traditionalFood: [
      "Khao Soi - northern Thai coconut curry noodle soup",
      "Sai Oua - spiced northern Thai sausage",
      "Kanom Jeen Nam Ngiao - rice noodles in spicy tomato and pork broth",
      "Sticky Rice - served as the staple accompaniment to northern Thai dishes",
      "Nam Prik Ong - northern Thai chili dip with minced pork and tomatoes",
    ],
    dressCode:
      "Attendees often wear traditional Lanna-style clothing in white or light pastel colors. Women may wear a traditional sinh (Thai skirt) with a simple top. Many visitors choose comfortable, light-colored clothing. White is particularly popular as it symbolizes purity and enhances the ethereal atmosphere of the lantern release.",
    interestingFacts: [
      "The mass lantern release creates one of the most photographed events in the world",
      "The lanterns can rise up to several hundred meters into the sky",
      "Yi Peng is different from Loy Krathong, though they often coincide - Yi Peng involves sky lanterns while Loy Krathong features water lanterns",
      "Chiang Mai is the epicenter of the celebration and hosts the largest events",
      "Modern eco-friendly lanterns made from rice paper and bamboo are now preferred",
    ],
    nextDate: "2026-11-04",
  },
]

export const categories = ["Religious", "Cultural", "Harvest", "National", "Seasonal"] as const

export const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

export const countries = [...new Set(festivals.map((f) => f.country))].sort()
