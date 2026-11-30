// Servidor estático mínimo, sem dependências, só para os testes.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORTA = process.env.PORT || 3000;
http.createServer((req, res) => {
  const arquivo = path.join(__dirname, 'app', 'index.html');
  fs.readFile(arquivo, (erro, conteudo) => {
    if (erro) { res.writeHead(500); return res.end('Erro ao ler a página'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(conteudo);
  });
}).listen(PORTA, () => console.log(`Loja Exemplo em http://localhost:${PORTA}`));
