
const http = require('http');
const { request } = require('https');
const PORT = 3000;

const server = http.createServer(async (request, response) => {
  if(request.method === 'GET' && request.url === '/') {
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.writeHead(200);

    
    response.end(`
      <form action="/save" method="POST">
        <input name="username" placeholder="Ваше имя" />
            <button type="submit">Отправить</button>
      </form>`)
  } else if(request.method === 'POST' && request.url === '/save') {
      const body = [];

      request.on('data', (chunk) => {
        body.push(chunk);
        console.log(`Чанки прилетели: ${chunk}`) // получили данные по кусочкам 
      });

       request.on('end', () => {
         const parsedBody = Buffer.concat(body).toString('utf-8');
         const decodedString = decodeURIComponent(parsedBody);

         console.log(`Полное тело запроса: ${decodedString}`);
         response.statusCode = 200
         response.setHeader('Content-TYpe', 'text/plain; charset=utf-8');

         response.end(`Имя запроса ${decodedString}`)
        });
  } else if (request.method === 'GET' && (request.url === '/servers' || request.url === '/users' || request.url === '/weather')) {
    // const data = await fetch('https://gusic.xyz/stats');
    // const jsonData = await data.json();
    const data = await fetch('https://api.open-meteo.com/v1/forecast?latitude=55.75&longitude=37.61&current_weather=true')
    const jsonData = await data.json();

    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.statusCode = 200
    if(request.url === '/weather') {
      response.end(`<h1>Температура за бортом: ${jsonData.current_weather.temperature}</h1>,
      <h1>Время: ${jsonData.current_weather.time}</h1>`)

      // console.log(jsonData)
      
    }
  }
});

server.listen(PORT);
console.log(`Сервер запущен http://localhost:${PORT}`)