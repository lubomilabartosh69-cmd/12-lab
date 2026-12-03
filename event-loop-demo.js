// Задание 4: порядок выполнения асинхронных операций

setTimeout(() => {
  console.log('1. setTimeout');
}, 0);

setImmediate(() => {
  console.log('2. setImmediate');
});

process.nextTick(() => {
  console.log('3. process.nextTick');
});

Promise.resolve().then(() => {
  console.log('4. Promise.then');
});

console.log('5. Синхронный код');

/*
Порядок вывода:
  5. Синхронный код
  3. process.nextTick
  4. Promise.then
  1. setTimeout
  2. setImmediate

Объяснение:
1) Сначала выполняется весь синхронный код главного модуля (call stack) -> "5".
2) После завершения текущей операции, ещё до перехода к фазам цикла событий,
   Node.js выполняет очередь process.nextTick -> "3".
3) Затем очередь микрозадач (Promise.then) -> "4".
4) Далее начинается цикл событий. Фаза timers выполняет setTimeout(0) -> "1".
5) Фаза check выполняет колбэки setImmediate -> "2".

Примечание: порядок setTimeout(0) и setImmediate в главном модуле не гарантирован
(зависит от загруженности процесса), но обычно timers идёт раньше check.
*/
