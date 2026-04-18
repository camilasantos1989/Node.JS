//server.js
const http = require('http')

//Cria o serviço HTTP com uma callback que processa e responde as requisições
const server = http.createServer((req, res) => {
    
    //Rota: exibir formulário
    if (req.method === 'GET' && req.url === '/') {
        res.setHeader('Content-Type', 'text/html')
        
        res.end(`
        <head> <meta charset="UTF-8"></head>
        <body>
            <h1>Login</h1>
            <form method="POST" action="/login">
                <input type="text" name="username" placeholder="Username" required>
                <button type="submit">Entrar</button>
            </form>
        </body>
    `)
}

// ROTA: receber dados do formulário
  else if (req.method === 'POST' && req.url === '/login') {
    let body = ''

    req.on('data', chunk => {
      body += chunk.toString()
    })

    req.on('end', () => {
      const usuario = body.split('=')[1]

      res.setHeader('Content-Type', 'text/html')
      res.end(`
        <h1>Bem-vindo, ${usuario} 🎉</h1>
      `)
    })
  }

})

server.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000')
})