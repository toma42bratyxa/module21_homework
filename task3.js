// Определяем ключи, под которыми будем хранить данные
const KEY_NAME = 'myUserName';
const KEY_DATE = 'lastVisitDate';

// Пытаемся получить имя из localStorage
const storedName = localStorage.getItem(KEY_NAME);

if (storedName) {
  // === СЦЕНАРИЙ: Пользователь уже заходил ===
  
  // Получаем дату последнего визита
  const lastVisit = localStorage.getItem(KEY_DATE);
  
  // Выводим приветствие
  alert(`Добрый день, ${storedName}! Давно не виделись. В последний раз вы были у нас ${lastVisit}`);
  
  // Обновляем дату визита на текущую
  const now = new Date();
  // toLocaleString() автоматически форматирует дату и время в понятный вид
  localStorage.setItem(KEY_DATE, now.toLocaleString());
  
} else {
  // === СЦЕНАРИЙ: Пользователь зашел впервые ===
  
  // Запрашиваем имя
  const userName = prompt('Добро пожаловать! Назовите, пожалуйста, ваше имя');
  
  // Проверяем, что пользователь ввел имя и не нажал "Отмена"
  if (userName) {
    const now = new Date();
    
    // Записываем имя и текущую дату
    localStorage.setItem(KEY_NAME, userName);
    localStorage.setItem(KEY_DATE, now.toLocaleString());
  }
}