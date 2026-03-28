const url = require("url")
let uri = 'https://www.google.com.br/search?q=node+js&rlz=1C1BNSD_pt-BRBR946BR946'

let partUrl = new url.URL(uri)

console.log("Destino: ", partUrl.host)
console.log("Caminho ou rota: ", partUrl.pathname)
console.log("Query String: ", partUrl.search)
console.log("Parâmetros: ", partUrl.searchParams)
console.log("Valor do parâmetro q: ", partUrl.searchParams.get('q'))
console.log("Valor do parânmetro rlz: ", partUrl.searchParams.get('rlz'))