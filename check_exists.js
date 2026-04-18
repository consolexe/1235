const fs = require('fs')
const path = require('path')
const p = path.resolve(__dirname, 'videoplayback.mp4')
console.log(p + ' | exists=' + fs.existsSync(p))
