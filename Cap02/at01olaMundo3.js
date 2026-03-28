let prompt = require('prompt-sync')

interface = prompt({sigint: true})

console.log("Olá, mundo")

const name = interface("Qual seu nome? ")

console.log(`Olá, ${name}!\n`)

console.log("Olá node!")
