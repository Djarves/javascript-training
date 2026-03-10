/**
 * МАССИВЫ
 */

// Объявление массива
const classA = [];

// Объявление массива + инициализация
const classB = ['Сергей', 'Павел', 'Света'];

console.log(classB[0]);

// Добавление элементов в массив
classA.push('Андрей');

console.log(classB.length);

// Перебор элементов массива
for (let i = 0; i < classB.length; i++) {
 console.log(classB[i]);
}

classB.forEach(function (element) {
 console.log(element);
});