const fs = require('fs');
const path = require('path');

const LOG_FILE = path.join(__dirname, 'logs.txt');

function setupLogger(app) {
  const events = ['server:started', 'server:stopped', 'request:received'];
  events.forEach((eventName) => {
    app.on(eventName, (data) => {
      const time = new Date().toISOString();
      const payload = data === undefined ? '-' : JSON.stringify(data);
      // Асинхронная запись в файл
      fs.appendFile(LOG_FILE, `[${time}] ${eventName}: ${payload}\n`, (err) => {
        if (err) console.error('Ошибка записи лога:', err.message);
      });
    });
  });
}

module.exports = { setupLogger };
