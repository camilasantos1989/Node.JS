const path = require('path')

let arquivo = './at03path.js'

console.log("Extensão: ", path.extname(arquivo))
console.log("Nome Completo: ", path.basename(arquivo))
console.log("Unidade base: ", path.dirname(arquivo))
console.log("Caminho absoluto: ", path.resolve(arquivo))

