/* //const useJson = process.env.USE_JSON_DB === 'true'

if (useJson) {
  module.exports = require('./jsondb')
} else {
  const mysql = require('mysql2')

  const db = mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'movies_db',
    waitForConnections: true,
    connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT, 10) || 10,
    queueLimit: parseInt(process.env.DB_QUEUE_LIMIT, 10) || 0
  })

  module.exports = db
}//*
 */4
 module.exports = require('./jsondb')