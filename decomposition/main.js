function usdToRub(usd) {
    let rub = usd * 79.15;

    if (usd > 0) {
        rub = usd * 79.15;
    } else {
        rub = 'ошибка';
    }

    return rub;
}

//let usdFromUser = prompt('Введите сумму в долорах', 1);

//let usd = parseInt(usdFromUser);

//let rub = usdToRub(usd);

//alert(`В рублях: ${rub} руб.`);


function calculateExpansesUSDToRUB(expensesUSD) {
    let expansesRUB = 0;
    
    for(let i = 0; i < expensesUSD.length; i++) {
        let rub = usdToRub(expensesUSD[i]);

        expansesRUB = expansesRUB + rub;
    }
   return expansesRUB; 
}

// let expansesUSD = [100, 235, 147, 56];

// let expansesRUB = calculateExpansesUSDToRUB(expansesUSD);

// alert(`Сумма всех покупок в рублях: ${expansesRUB} руб.`)



function getExpansesUSDFromUser() {
    let expansesCount = 0;
    let expansesUSD = [];
    
    expansesCount = prompt('Введите количество покупок в usd', 0);
    
    for (let i = 0; i < expansesCount; i++) {
        let usdFromUser = prompt(`Введите cумму покупки в usd ${i + 1}`, 0);
        
        let usd = parseInt(usdFromUser);
        
        expansesUSD.push(usd);
    }
    
    return expansesUSD;
}


let expansesUSD = getExpansesUSDFromUser();

let expansesRUB = calculateExpansesUSDToRUB(expansesUSD);

alert(`Сумма всех покупок в рублях: ${expansesRUB} руб.`);