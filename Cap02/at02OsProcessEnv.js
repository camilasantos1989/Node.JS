const os = require('os')

console.log("Procesador: ", os.cpus())
console.log("Quantidade memória livre: ", os.freemem())
console.log("Diret[orio do usuário: ", os.homedir())
console.log("Família do OS", os.type())

console.log(process.env)