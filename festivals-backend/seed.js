const { getSession, closeDriver } = require('./db');
// Seed script for initializing the Neo4j database with starter festivals
const festivals = [
  {
    id: "diwali", name: "Diwali", country: "India", countryCode: "IN",
    month: 10, monthName: "October", category: "Religious",
    image: "/images/festivals/diwali.jpg",
    shortDescription: "The Festival of Lights, one of the most celebrated festivals in India and across the world.",
  },
  {
    id: "holi", name: "Holi", country: "India", countryCode: "IN",
    month: 3, monthName: "March", category: "Religious",
    image: "/images/festivals/holi.jpg",
    shortDescription: "The Festival of Colors, celebrating the arrival of spring with vibrant colored powders.",
  },
  {
    id: "hanami", name: "Hanami", country: "Japan", countryCode: "JP",
    month: 3, monthName: "March", category: "Seasonal",
    image: "/images/festivals/hanami.jpg",
    shortDescription: "The ancient Japanese tradition of enjoying the beauty of cherry blossoms.",
  },
  {
    id: "songkran", name: "Songkran", country: "Thailand", countryCode: "TH",
    month: 4, monthName: "April", category: "Seasonal",
    image: "/images/festivals/songkran.jpg",
    shortDescription: "Thailand's famous water festival marking the traditional New Year.",
  },
  {
    id: "oktoberfest", name: "Oktoberfest", country: "Germany", countryCode: "DE",
    month: 9, monthName: "September", category: "Cultural",
    image: "/images/festivals/oktoberfest.jpg",
    shortDescription: "The world's largest beer festival, held annually in Munich.",
  },
  {
    id: "la-tomatina", name: "La Tomatina", country: "Spain", countryCode: "ES",
    month: 8, monthName: "August", category: "Cultural",
    image: "/images/festivals/la-tomatina.jpg",
    shortDescription: "The world's largest food fight, where participants hurl tomatoes at each other.",
  },
  {
    id: "carnival", name: "Rio Carnival", country: "Brazil", countryCode: "BR",
    month: 2, monthName: "February", category: "Cultural",
    image: "/images/festivals/carnival.jpg",
    shortDescription: "The world's largest carnival celebration, featuring spectacular parades, samba dancing.",
  },
  {
    id: "day-of-dead", name: "Dia de los Muertos", country: "Mexico", countryCode: "MX",
    month: 11, monthName: "November", category: "Religious",
    image: "/images/festivals/day-of-dead.jpg",
    shortDescription: "A vibrant Mexican celebration honoring deceased loved ones with colorful altars.",
  },
  {
    id: "chinese-new-year", name: "Chinese New Year", country: "China", countryCode: "CN",
    month: 1, monthName: "January", category: "Cultural",
    image: "/images/festivals/chinese-new-year.jpg",
    shortDescription: "The most important traditional Chinese festival, celebrating the lunar new year.",
  },
  {
    id: "mardi-gras", name: "Mardi Gras", country: "United States", countryCode: "US",
    month: 2, monthName: "February", category: "Cultural",
    image: "/images/festivals/mardi-gras.jpg",
    shortDescription: "New Orleans' legendary carnival celebration with parades, jazz music.",
  }
];

const seedDatabase = async () => {
  const session = getSession();
  try {
    console.log('Clearing existing data...');
    await session.run('MATCH (n) DETACH DELETE n');

    console.log('Seeding countries, months, categories, and festivals...');
    
    for (const festival of festivals) {
      const cypher = `
        MERGE (c:Country {name: $country})
        ON CREATE SET c.code = $countryCode
        
        MERGE (m:Month {name: $monthName})
        ON CREATE SET m.value = $month
        
        MERGE (cat:Category {name: $category})
        
        MERGE (f:Festival {id: $id})
        ON CREATE SET 
          f.name = $name,
          f.image = $image,
          f.shortDescription = $shortDescription
        
        MERGE (f)-[:IN_COUNTRY]->(c)
        MERGE (f)-[:IN_MONTH]->(m)
        MERGE (f)-[:HAS_CATEGORY]->(cat)
      `;
      
      const params = {
        country: festival.country,
        countryCode: festival.countryCode,
        monthName: festival.monthName,
        month: neo4j.int(festival.month),
        category: festival.category,
        id: festival.id,
        name: festival.name,
        image: festival.image,
        shortDescription: festival.shortDescription
      };
      
      await session.run(cypher, params);
      console.log(`Seeded festival: ${festival.name}`);
    }

    console.log('Database seeding successful!');
  } catch (error) {
    console.error('Error during seeding:', error);
  } finally {
    await session.close();
    await closeDriver();
  }
};

const neo4j = require('neo4j-driver');
seedDatabase();
