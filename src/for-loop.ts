import http from 'http';

const server = http.createServer((req: http.IncomingMessage, res: http.ServerResponse) => {
   res.writeHead(200, { 'Content-Type': 'text/html' });

   for (let i: number = 1; i <= 20; i++) {
       res.write(i + '<br />');
       console.log(i);
   }

   res.end();
});

server.listen(4000);