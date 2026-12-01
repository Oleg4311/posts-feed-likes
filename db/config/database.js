require('dotenv').config();

const config = {
  username: process.env.DB_USER,
  password: process.env.DB_USERPASSWORD,
  database: process.env.DATABASE,
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 5432,
  dialect: 'postgres',
  logging: false,
};

module.exports = { development: config, test: config, production: config };
