// Создаем Promise
const myPromise = new Promise((resolve, reject) => {
  // Устанавливаем задержку в 3000 мс (3 секунды)
  setTimeout(() => {
    // Генерируем случайное целое число от 1 до 100
    const number = Math.floor(Math.random() * 100) + 1;

    // Проверяем число на четность
    if (number % 2 === 0) {
      // Если четное — успех
      resolve(number);
    } else {
      // Если нечетное — ошибка
      reject(number);
    }
  }, 3000);
});

// Обработка результата
myPromise
  .then((number) => {
    // Выполнится, если вызван resolve
    console.log(`Завершено успешно. Сгенерированное число — ${number}`);
  })
  .catch((number) => {
    // Выполнится, если вызван reject
    console.log(`Завершено с ошибкой. Сгенерированное число — ${number}`);
  });