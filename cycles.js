/**
 * ЦИКЛЫ
 */

// Цикл while
const plan = 10;
let laps = 0;

function run() {
    laps = laps + 1;
}

while (laps < plan) {
    run()
    console.log(laps);
}

console.log('закончили тренировку');

// Цикл do-while
do {
    run()
    console.log(laps);
} while (laps < plan);

// Цикл for
for (let laps = 0; laps < 10; laps++) {
    console.log(laps);
}

console.log('Закончили тренировку');