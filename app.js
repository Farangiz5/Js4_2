// Задача 1

let count = +prompt('Введите количество Бананов:')

for (let i = 1; i <= count; i++) {
    let word = (i === 1) ? 'banana' : ' bananas';
    console.log (i + " " + word);
}



// Задача 2


let limit = +prompt('Введите число для расчета суммы четных:');
let sum = 0;

for (let i = 0; i <= limit; i++) {
    // Если число четное (остаток от деления на 2 равен 0), прибавляем его
    i % 2 === 0 ? sum += i : null;
}

console.log('Сумма всех четных чисел до ' + limit + ' равна: ' + sum);




//  Задача 3

let number = +prompt('Введите число:');
let power = +prompt('Введите степень:');
let result = 1;

// Цикл выполняется столько раз, какова степень
for (let i = 0; i < power; i++) {
    result = result * number;
}

alert('Результат: ' + result);


