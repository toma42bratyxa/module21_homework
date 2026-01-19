// 1. Создаем JS-объект
const person = {
  name: "Anton",
  age: 36,
  skills: ["Javascript", "HTML", "CSS"],
  salary: 80000
};

// 2. Преобразуем объект в JSON-строку
const jsonString = JSON.stringify(person);

// 3. Выводим результат в консоль
console.log(jsonString);