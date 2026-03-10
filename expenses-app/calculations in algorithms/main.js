function usdToRub(usd) {
    let rub = usd * 79.15;

    if (usd > 0) {
        rub = usd * 79.15;
    } else {
        rub = 'ошибка';
    }

    return rub;
}

let usdFromUser = prompt('Введите сумму в долорах', 1);

let usd = parseInt(usdFromUser);

let rub = usdToRub(usd);

alert(`В рублях: ${rub} руб.`);