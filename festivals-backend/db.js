const neo4j = require('neo4j-driver');
require('dotenv').config();

const uri = process.env.NEO4J_URI;
const user = process.env.NEO4J_USER;
const password = process.env.NEO4J_PASSWORD;

let driver;

if (!uri || !user || !password) {
  console.error('CRITICAL: Missing Neo4j Database Credentials in .env file.');
  process.exit(1);
}

try {
  driver = neo4j.driver(uri, neo4j.auth.basic(user, password));
  console.log('Neo4j Driver initialized');
} catch (error) {
  console.error('Failed to initialize Neo4j driver:', error);
}

const getSession = () => {
  return driver.session();
};

const closeDriver = async () => {
  await driver.close();
};

module.exports = {
  getSession,
  closeDriver,
};
