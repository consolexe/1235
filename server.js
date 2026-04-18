// API: список фильмов
app.get('/api/movies', (req, res) => {
  db.query('SELECT * FROM movies', [], (err, results) => {
    if (err) {
      console.error(err)
      return res.status(500).json({ error: 'db error' })
    }
    res.json(results)
  })
})
const express = require('express')
const path = require('path')
const fs = require('fs')
const app = express()
const port = 3000
const db = require('./db')

// Serve a minimal client app (React via CDN) for quick testing
app.use('/client', express.static(path.join(__dirname, 'client')))

// Shortcut to open client index
app.get('/app', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'index.html'))
})

app.get('/', (req, res) => {
  res.send('Hello World!')
})

function getMovie(req, res) {
  if (!req.filename) return res.status(500).send('No filename provided')
  let videoPath = path.resolve(__dirname, 'movies', req.filename)
  let stat
  try {
    console.log('getMovie: trying', videoPath)
    stat = fs.statSync(videoPath)
  } catch (err) {
    try {
      videoPath = path.resolve(__dirname, req.filename)
      console.log('getMovie: fallback trying', videoPath)
      stat = fs.statSync(videoPath)
    } catch (err2) {
      console.error(err2)
      return res.status(404).send('File not found')
    }
  }
  const fileSize = stat.size
  const range = req.headers.range
  if (range) {
    const parts = range.replace(/bytes=/, '').split('-')
    const start = parseInt(parts[0], 10)
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1
    if (start >= fileSize) {
      return res.status(416).send('Requested range not satisfiable')
    }
    const chunkSize = end - start + 1
    const file = fs.createReadStream(videoPath, { start, end })
    const head = {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': 'video/mp4'
    }
    res.writeHead(206, head)
    file.pipe(res)
  } else {
    const head = {
      'Content-Length': fileSize,
      'Content-Type': 'video/mp4'
    }
    res.writeHead(200, head)
    fs.createReadStream(videoPath).pipe(res)
  }
}
app.get('/movies/:id', (req, res) => {
  const id = req.params.id
  db.query('SELECT * FROM movies WHERE id = ?', [id], (err, results) => {
    if (err) {
      console.error(err)
      return res.status(500).send('Internal server error')
    }
    if (!results || results.length === 0) {
      return res.status(404).send('Movie not found')
    }
    req.filename = results[0].filename
    getMovie(req, res)
  })
})

app.get('/movie/:filename', (req, res) => {
  req.filename = req.params.filename
  getMovie(req, res)
})

app.get('/watch/:filename', (req, res) => {
  const filename = req.params.filename
  const src = `/movie/${encodeURIComponent(filename)}`
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Watch ${filename}</title></head><body style="display:flex;align-items:center;justify-content:center;height:100vh;margin:0;background:#111;color:#fff"><div style="width:100%;max-width:900px;padding:16px"><h3 style="margin:0 0 12px">${filename}</h3><video controls style="width:100%;background:#000" src="${src}">Your browser does not support HTML5 video.</video></div></body></html>`
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.send(html)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
