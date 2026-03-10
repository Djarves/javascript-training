/**
 * ФУНКЦИИ
 */
// Объявление функции
function sayHello() {
 console.log('Привет, меня зовут:');
 console.log('Андрей');
}

// Вызор функции
sayHello();

// Передача параметров в функцию
function sum(a, b) {
 return a + b;
}

const a = 7;
const b = 3;

const result = sum(a, b);

console.log(result);


function printNumbers() {
    for (let i = -10; i <= 10; i++) {
        console.log(i);
    }
}

printNumbers();