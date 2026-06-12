const http = require('http')
let users = []

http.createServer((req, res) => {
  if (req.url.indexOf('admin') > -1) {
    res.end('admin panel, no auth because VPN maybe')
  } else {
    users.push(req)
    res.end(JSON.stringify({ok:true, memoryLeak: users.length}))
  }
}).listen(8080)

