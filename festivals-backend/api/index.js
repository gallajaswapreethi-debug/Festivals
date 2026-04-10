const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
require('dotenv').config();
const { getSession, closeDriver } = require('../db');

const app = express();

// Apply Global Middlewares
app.use(helmet()); // Secure HTTP headers
app.use(compression()); // Gzip payload compression
app.use(morgan('dev')); // API Request Logger
app.use(cors());
app.use(express.json());

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});

// Wrapper to handle session lifecycle and async errors DRY
const withDbSession = (handler) => {
  return async (req, res, next) => {
    const session = getSession();
    try {
      await handler(req, res, session);
    } catch (error) {
      next(error);
    } finally {
      await session.close();
    }
  };
};

// GET /api/festivals — return all festivals
app.get('/api/festivals', withDbSession(async (req, res, session) => {
  const result = await session.run(`
    MATCH (f:Festival)-[:IN_COUNTRY]->(c:Country), 
          (f)-[:IN_MONTH]->(m:Month), 
          (f)-[:HAS_CATEGORY]->(cat:Category)
    RETURN f{.*, country: c.name, monthName: m.name, month: m.value, category: cat.name} AS festival
    ORDER BY festival.name
  `);
  const festivals = result.records.map(record => record.get('festival'));
  res.json(festivals);
}));

// GET /api/festivals/:name — return one festival by name
app.get('/api/festivals/:name', withDbSession(async (req, res, session) => {
  const name = req.params.name;
  const result = await session.run(`
    MATCH (f:Festival)-[:IN_COUNTRY]->(c:Country), 
          (f)-[:IN_MONTH]->(m:Month), 
          (f)-[:HAS_CATEGORY]->(cat:Category)
    WHERE toLower(f.name) = toLower($name) OR f.id = $name
    RETURN f{.*, country: c.name, monthName: m.name, month: m.value, category: cat.name} AS festival
  `, { name });
  
  if (result.records.length === 0) {
    return res.status(404).json({ error: 'Festival not found' });
  }
  const festival = result.records[0].get('festival');
  res.json(festival);
}));

// GET /api/countries — return all countries with their festivals
app.get('/api/countries', withDbSession(async (req, res, session) => {
  const result = await session.run(`
    MATCH (c:Country)<-[:IN_COUNTRY]-(f:Festival)
    RETURN c.name AS country, collect(f{.*}) AS festivals
    ORDER BY country
  `);
  const countries = result.records.map(record => ({
    country: record.get('country'),
    festivals: record.get('festivals')
  }));
  res.json(countries);
}));

// GET /api/months/:month — return festivals in that month
app.get('/api/months/:month', withDbSession(async (req, res, session) => {
  const month = parseInt(req.params.month, 10);
  
  if (isNaN(month) || month < 1 || month > 12) {
    return res.status(400).json({ error: 'Invalid month provided. Must be an integer between 1 and 12.' });
  }

  const result = await session.run(`
    MATCH (m:Month)<-[:IN_MONTH]-(f:Festival),
          (f)-[:IN_COUNTRY]->(c:Country),
          (f)-[:HAS_CATEGORY]->(cat:Category)
    WHERE m.value = $month
    RETURN f{.*, country: c.name, monthName: m.name, month: m.value, category: cat.name} AS festival
  `, { month });
  const festivals = result.records.map(record => record.get('festival'));
  res.json(festivals);
}));

// GET /api/categories/:category — return festivals by category
app.get('/api/categories/:category', withDbSession(async (req, res, session) => {
  const category = req.params.category;
  const result = await session.run(`
    MATCH (cat:Category)<-[:HAS_CATEGORY]-(f:Festival),
          (f)-[:IN_COUNTRY]->(c:Country),
          (f)-[:IN_MONTH]->(m:Month)
    WHERE toLower(cat.name) = toLower($category)
    RETURN f{.*, country: c.name, monthName: m.name, month: m.value, category: cat.name} AS festival
  `, { category });
  const festivals = result.records.map(record => record.get('festival'));
  res.json(festivals);
}));

// GET /api/search?q=term — search festivals by name
app.get('/api/search', withDbSession(async (req, res, session) => {
  const term = req.query.q || '';
  if (!term.trim()) {
      return res.json([]);
  }

  const result = await session.run(`
    MATCH (f:Festival)-[:IN_COUNTRY]->(c:Country), 
          (f)-[:IN_MONTH]->(m:Month), 
          (f)-[:HAS_CATEGORY]->(cat:Category)
    WHERE toLower(f.name) CONTAINS toLower($term) 
       OR toLower(c.name) CONTAINS toLower($term)
       OR toLower(cat.name) CONTAINS toLower($term)
       OR toLower(f.shortDescription) CONTAINS toLower($term)
    RETURN f{.*, country: c.name, monthName: m.name, month: m.value, category: cat.name} AS festival
  `, { term });
  const festivals = result.records.map(record => record.get('festival'));
  res.json(festivals);
}));

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('API Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start the server (for local dev), but export for Vercel
if (require.main === module) {
  const PORT = process.env.PORT || 3001;
  const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

  // Graceful shutdown handling
  const shutdown = async () => {
    console.log('\nShutting down API server smoothly...');
    server.close(async () => {
      console.log('HTTP server closed.');
      await closeDriver();
      console.log('Neo4j connection closed safely.');
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

module.exports = app;
