const http = require('http');
const EventEmitter = require('events');

// ===== Задание 1: HTTP-сервер на событиях =====
class AppServer extends EventEmitter {
  constructor() {
    super();
    this.server = null;
  }

  start(port) {
    this.server = http.createServer((req, res) => {
      this.emit('request:received', { url: req.url, method: req.method });
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Hello from Event-Driven Server!');
    });
    this.server.listen(port, () => {
      this.emit('server:started', port);
    });
  }

  stop() {
    if (!this.server) return;
    this.server.close(() => {
      this.emit('server:stopped');
    });
  }
}

// ===== Задание 3: обработка заказов =====
class OrderHandler extends EventEmitter {
  processOrder(orderId) {
    this.emit('order:start', orderId);
    setTimeout(() => {
      this.emit('order:processing', orderId, 'Идёт обработка...');
      setTimeout(() => {
        const sum = Math.floor(Math.random() * 901) + 100; // 100..1000
        this.emit('order:complete', orderId, sum);
      }, 2000);
    }, 2000);
  }
}

// Число Пи по формуле Мэчина: π = 16·atan(1/5) − 4·atan(1/239)
function calcPi() {
  const atanInv = (x) => {
    let term = 1 / x;
    let sum = term;
    for (let n = 1; n < 30; n++) {
      term = -term / (x * x);
      sum += term / (2 * n + 1);
    }
    return sum;
  };
  const pi = 16 * atanInv(5) - 4 * atanInv(239);
  return (Math.floor(pi * 1e7) / 1e7).toFixed(7); // 7 знаков (отсечение): 3.1415926
}

const app = new AppServer();
const orders = new OrderHandler();

// Задание 1: обработчики
app.on('server:started', (port) => console.log(`🚀 Сервер запущен на порту ${port}`));
app.on('request:received', ({ method, url }) => console.log(`📨 Получен запрос: ${method} ${url}`));
app.on('server:stopped', () => console.log('🛑 Сервер остановлен'));

// Задание 3: обработчики заказов
orders.on('order:start', (id) => console.log(`[order:start] Заказ #${id} начат`));
orders.on('order:processing', (id, text) => console.log(`[order:processing] Заказ #${id}: ${text}`));
orders.on('order:complete', (id, sum) => {
  console.log(`💰 Заказ #${id} завершён на сумму ${sum} руб. PI = ${calcPi()}`);
});

// Эндпоинт /order/<id>: слушаем запросы сервера
app.on('request:received', ({ method, url }) => {
  const match = url.match(/^\/order\/(\w+)$/);
  if (method === 'GET' && match) orders.processOrder(match[1]);
});

// Задание 2: логгер
const logger = require('./logger');
logger.setupLogger(app);

app.start(3000);

// Эмуляция остановки через 10 секунд
setTimeout(() => {
  app.stop();
}, 10000);
