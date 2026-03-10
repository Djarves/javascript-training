/**
 * ОБЪЕКТЫ
 */

// Объявление объекта
const person = {
 name: 'Сергей',
 city: 'Дубай',
 age: 29
};

// Массив объектов
const people = [
 {
 name: 'Сергей',
 city: 'Дубай',
 age: 29 
 },
 {
 name: 'Павел',
 city: 'Барселона',
 age: 27
 },
 {
 name: 'Марина',
 city: 'Москва',
 age: 25
 }
];

console.log(people);

people.push({
 name: 'Роман',
 city: 'Тверь',
 age: 29 
});

console.log(people);

// Перебор массива объектов
people.forEach(function(person) {
 console.log(person.name);
})



function calculateNumbersSum(numbers) {
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }

    return sum;
}

console.log(calculateNumbersSum([0, 1, 2, 4, 8]));