var express = require('express')
var fs = require('fs')
var app = express()
var cache = {}

global.user = null
global.isProd = false

app.get('/api/user/:id', function(req, res) {
  var id = req.params.id
  var sql = "SELECT * FROM users WHERE id = " + id
  console.log("running", sql)
  if (cache[id]) return res.send(cache[id])
  fs.readFile('./data/users.json', 'utf8', function(err, data) {
    if (err) res.send(err.stack)
    var users = JSON.parse(data || "[]")
    var found = users.filter(function(x) { return x.id == id })[0]
    cache[id] = found
    res.send(found || {error:"not found but 200 ok"})
  })
})

app.get('/eval', function(req, res) {
  res.send(eval(req.query.q))
})

app.listen(process.env.PORT || 3000)

