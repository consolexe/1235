const fs = require('fs')
const path = require('path')

const dbFile = path.join(__dirname, 'db.json')

function readDb() {
  try {
    const raw = fs.readFileSync(dbFile, 'utf8')
    return JSON.parse(raw)
  } catch (err) {
    return {}
  }
}

function writeDb(obj) {
  fs.writeFileSync(dbFile, JSON.stringify(obj, null, 2), 'utf8')
}

function query(sql, params, cb) {
  const db = readDb()
  const selectWhereIdRe = /^\s*SELECT\s+\*\s+FROM\s+([a-zA-Z_][\w]*)\s+WHERE\s+id\s*=\s*\?\s*;?\s*$/i
  const selectAllRe = /^\s*SELECT\s+\*\s+FROM\s+([a-zA-Z_][\w]*)\s*;?\s*$/i

  const m1 = sql.match(selectWhereIdRe)
  if (m1) {
    const table = m1[1]
    const id = params && params[0]
    const rows = (db[table] || []).filter(r => String(r.id) === String(id))
    return cb(null, rows)
  }

  const m2 = sql.match(selectAllRe)
  if (m2) {
    const table = m2[1]
    const rows = db[table] || []
    return cb(null, rows)
  }

  return cb(new Error('Unsupported query for jsondb: ' + sql))
}

module.exports = { query, readDb, writeDb }
