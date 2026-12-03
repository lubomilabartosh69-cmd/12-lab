const EventEmitter = require('events');

// Задание 5: кастомное событие с объектом
class UserTracker extends EventEmitter {
  trackAction(userId, action, metadata) {
    this.emit('user:action', {
      userId: userId,
      action: action,
      timestamp: new Date().toISOString(),
      metadata: metadata,
      id: Math.random().toString(36).substr(2, 9), // уникальный ID события
    });
  }
}

const tracker = new UserTracker();

tracker.on('user:action', (e) => {
  console.log(`👤 Пользователь ${e.userId} совершил действие "${e.action}"`);
  console.log(`   Время: ${e.timestamp}`);
  console.log(`   ID события: ${e.id}`);
  console.log(`   Доп. данные: ${JSON.stringify(e.metadata)}`);
});

tracker.trackAction(1, 'login', { ip: '192.168.0.10' });
tracker.trackAction(2, 'purchase', { item: 'book', price: 25 });
tracker.trackAction(3, 'logout', { reason: 'timeout' });

module.exports = { UserTracker };
