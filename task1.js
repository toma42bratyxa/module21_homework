// 1. Входная строка XML (данные для проверки)
const xmlString = `
<list>
    <student>
        <name lang="en">
            <first>Ivan</first>
            <second>Ivanov</second>
        </name>
        <age>35</age>
        <prof>teacher</prof>
    </student>
    <student>
        <name lang="ru">
            <first>Петр</first>
            <second>Петров</second>
        </name>
        <age>58</age>
        <prof>driver</prof>
    </student>
    <student>
        <name lang="en">
            <first>John</first>
            <second>Doe</second>
        </name>
        <age>40</age>
        <prof>engineer</prof>
    </student>
    <student>
        <name lang="ru">
            <first>Анна</first>
            <second>Смирнова</second>
        </name>
        <age>32</age>
        <prof>doctor</prof>
    </student>
    <student>
        <name lang="en">
            <first>Sarah</first>
            <second>Johnson</second>
        </name>
        <age>45</age>
        <prof>lawyer</prof>
    </student>
    <student>
        <name lang="ru">
            <first>Михаил</first>
            <second>Иванов</second>
        </name>
        <age>50</age>
        <prof>manager</prof>
    </student>
    <student>
        <name lang="en">
            <first>Emily</first>
            <second>Williams</second>
        </name>
        <age>28</age>
        <prof>architect</prof>
    </student>
    <student>
        <name lang="ru">
            <first>Екатерина</first>
            <second>Павлова</second>
        </name>
        <age>37</age>
        <prof>accountant</prof>
    </student>
    <student>
        <name lang="en">
            <first>Michael</first>
            <second>Brown</second>
        </name>
        <age>48</age>
        <prof>scientist</prof>
    </student>
    <student>
        <name lang="ru">
            <first>Дмитрий</first>
            <second>Кузнецов</second>
        </name>
        <age>42</age>
        <prof>musician</prof>
    </student>
    <student>
        <name lang="en">
            <first>Lisa</first>
            <second>Miller</second>
        </name>
        <age>30</age>
        <prof>artist</prof>
    </student>
    <student>
        <name lang="ru">
            <first>Ольга</first>
            <second>Алексеева</second>
        </name>
        <age>25</age>
        <prof>designer</prof>
    </student>
</list>
`;

// 2. Создание экземпляра парсера
const parser = new DOMParser();

// 3. Парсинг XML строки в DOM-объект
const xmlDOM = parser.parseFromString(xmlString, "text/xml");

// 4. Получение всех узлов student
const studentNodes = xmlDOM.querySelectorAll("student");

// 5. Преобразование данных и формирование массива
const list = Array.from(studentNodes).map(studentNode => {
  // Получаем узел name, чтобы извлечь атрибут lang и дочерние элементы
  const nameNode = studentNode.querySelector("name");
  const lang = nameNode.getAttribute("lang");
  const first = nameNode.querySelector("first").textContent;
  const second = nameNode.querySelector("second").textContent;
  
  // Получаем возраст и профессию
  const ageNode = studentNode.querySelector("age");
  const profNode = studentNode.querySelector("prof");

  return {
    name: `${first} ${second}`, // Склеиваем имя и фамилию
    age: Number(ageNode.textContent), // Преобразуем возраст в число
    prof: profNode.textContent,
    lang: lang
  };
});

// 6. Формирование итогового объекта
const result = {
  list: list
};

// 7. Вывод результата в консоль
console.log(result);