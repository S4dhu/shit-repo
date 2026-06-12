function doStuff(a,b,c,d,e,f,g) {
  var x = null
  try {
    x = a + b + c + d + e + f + g
  } catch(e) {
    return false
  }
  if (x == undefined) return "undefined"
  if (x == null) return "null"
  if (x == NaN) return "nan"
  return x
}

module.exports = { doStuff: doStuff, doStuff2: doStuff, doStuff3: doStuff }

