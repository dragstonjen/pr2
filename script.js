"use strict";

console.log("Підключено JavaScript для Практичної роботи №2");

function greet() {
    console.log("Привіт, світ!");
}
greet();
greet();

const multiply = function(a, b) {
    return a * b;
};
console.log("Добуток (4 * 5):", multiply(4, 5));

const divide = (a, b) => a / b;
console.log("Ділення (20 / 4):", divide(20, 4));

function square(x) {
    return x * x;
}
console.log("Квадрат числа 6:", square(6));

if (true) {
    let localVar = "Я в блоці";
    console.log("Всередині блоку:", localVar);
}

function createCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}
const counter = createCounter();
console.log("Лічильник 1:", counter());
console.log("Лічильник 2:", counter());

const person = {
    name: "Олена",
    sayHello() {
        console.log(`Привіт, мене звуть ${this.name}`);
    }
};
person.sayHello();

function add(a) {
    return function(b) {
        return a + b;
    };
}
const addTen = add(10);
console.log("Каррінг (10 + 5):", addTen(5));



function createSurvey() {
    let name = prompt("Введіть ваше ім'я:");
    let ageString = prompt("Введіть ваш вік:");
    let city = prompt("Введіть ваше місто:");

    let age = Number(ageString);
    let isAdult = age >= 18;

    return { name, age, city, isAdult };
}

function displaySurvey(surveyData) {
    let message = `--- Дані анкети ---
Ім'я: ${surveyData.name}
Вік: ${surveyData.age}
Повнолітній: ${surveyData.isAdult ? "Так" : "Ні"}
Місто: ${surveyData.city}`;

    console.log(message);
    alert(message);
}

function runSurvey() {
    const data = createSurvey();
    displaySurvey(data);
}


function createConverter(addFirst, multiplyBy, addLast) {
    return function(temperature) {
        return (temperature + addFirst) * multiplyBy + addLast;
    };
}

const celsiusToFahrenheit = createConverter(0, 9/5, 32);

const fahrenheitToCelsius = createConverter(-32, 5/9, 0);

function runTemperatureConverter() {
    let tempInput = prompt("Введіть числове значення температури:");
    let temp = Number(tempInput);

    if (isNaN(temp)) {
        alert("Помилка: Введено не число!");
        return;
    }

    let direction = prompt("Введіть напрямок конвертації: 'C to F' або 'F to C'");
    let result;

    if (direction === "C to F") {
        result = celsiusToFahrenheit(temp);
        let msg = `${temp}°C дорівнює ${result.toFixed(2)}°F`;
        console.log(msg);
        alert(msg);
    } else if (direction === "F to C") {
        result = fahrenheitToCelsius(temp);
        let msg = `${temp}°F дорівнює ${result.toFixed(2)}°C`;
        console.log(msg);
        alert(msg);
    } else {
        alert("Невідомий напрямок конвертації. Використовуйте 'C to F' або 'F to C'.");
    }
}