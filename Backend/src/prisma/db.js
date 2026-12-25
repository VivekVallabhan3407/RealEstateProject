
require('dotenv/config');

const postgres = require('@prisma/orm-postgres/runtime').default;
const { contractFromJson } = require('@prisma/orm-postgres/static');
const contractJson = require('./contract.json');

const contract = contractFromJson(contractJson);

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
    throw new Error('DATABASE_URL is missing from the .env file');
}

const db = postgres({
    contract,
    url: databaseUrl,
});

module.exports = { db, contract };
