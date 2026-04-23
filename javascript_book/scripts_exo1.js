let SCRIPTS = require('./scripts.js')
let i = 0
list = SCRIPTS.slice(0,5)

console.log(list.map(script => script.name))
