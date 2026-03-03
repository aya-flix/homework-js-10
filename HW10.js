// ==========================================
// Задание 1: Среднее количество страниц
// ==========================================

// Массив из прошлой задачи (добавил сюда, чтобы функция могла с ним работать)
const books = [
    { title: "To Kill a Mockingbird", author: "Harper Lee", numberOfPages: 281, genre: "Fiction", awards: ["Pulitzer Prize"] },
    { title: "1984", author: "George Orwell", numberOfPages: 328, genre: "Dystopian", awards: ["Prometheus Hall of Fame Award"] },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", numberOfPages: 180, genre: "Classic", awards: ["Modern Library's Top 100"] },
    { title: "Moby Dick", author: "Herman Melville", numberOfPages: 635, genre: "Adventure", awards: ["Regarded as a Great American Novel"] },
    { title: "Pride and Prejudice", author: "Jane Austen", numberOfPages: 432, genre: "Romance", awards: ["BBC's Big Read"] }
];

function calculateAveragePages(booksArray) {
    let totalPages = 0;
    
    // Считаем сумму всех страниц
    for (let i = 0; i < booksArray.length; i++) {
        totalPages += booksArray[i].numberOfPages;
    }
    
    // Возвращаем среднее значение (сумма деленная на количество книг)
    return totalPages / booksArray.length;
}

console.log("Задание 1 (Среднее кол-во страниц):", calculateAveragePages(books));


// ==========================================
// Задание 2: Повторение строки
// ==========================================

function repeatString(str, n) {
    // В JavaScript есть удобный встроенный метод repeat() для строк
    return str.repeat(n);
}

console.log("Задание 2 (Повтор строки):", repeatString("hello", 3)); // Выведет: hellohellohello


// ==========================================
// Задание 3: Среднее значение массива чисел
// ==========================================

function calculateAverage(numbers) {
    let sum = 0;
    
    // Складываем все числа в массиве
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    
    // Возвращаем сумму, деленную на длину массива
    return sum / numbers.length;
}

console.log("Задание 3 (Среднее значение [10, 20, 30, 40, 50, 60]):", calculateAverage([10, 20, 30, 40, 50, 60])); // Выведет: 35


// ==========================================
// Задание 4: Фильтрация четных чисел
// ==========================================

function countEvenNumbers(numbers) {
    let evenNumbersArray = []; // Создаем пустой массив для четных чисел
    
    for (let i = 0; i < numbers.length; i++) {
        // Проверяем, делится ли число на 2 без остатка
        if (numbers[i] % 2 === 0) {
            evenNumbersArray.push(numbers[i]); // Добавляем четное число в новый массив
        }
    }
    
    return evenNumbersArray;
}

console.log("Задание 4 (Четные числа из [1, 2, 3, 4, 5, 6]):", countEvenNumbers([1, 2, 3, 4, 5, 6])); // Выведет: [2, 4, 6]