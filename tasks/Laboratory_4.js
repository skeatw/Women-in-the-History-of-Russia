function taskOne() {
    let num = 1
    num += 12
    num -= 14
    num *= 5
    num /= 7
    num++
    num--
    alert(num)
}

function taskTwo(){
    let a = 5
    let b = 27
    alert(`${a} + ${b} = ${a + b}\n` +
        `${a} - ${b} = ${a - b}\n` +
        `${a} * ${b} = ${a * b}\n` +
        `${a} / ${b} = ${a / b}\n`
    )
}

function taskThree() {
    let str1 = "Привет, "
    let str2 = "Мир!"
    alert(str1 + str2)
}

function taskFour() {
    let str = "abcde"
    alert(str[0] + " " + str[2] + " " + str[4])
}

function taskFive() {
    let num = Number(prompt("Введите число", "3"))
    if (num > 0 && num < 5) 
        alert("Верно")
    else 
        alert("Неверно")
}

function taskSix() {
    let str = "aaa@bbb@ccc"
    str = str.replaceAll("@", "!");
    alert(str)
}

function taskSeven() {
    let str = "Я учусь на ИРИТ!"
    alert(str.length)
}

function taskEight() {
    let str = ""
    for (let i = 1; i < 10; ++i){
        let s = ""
        for (let j = 0; j < i; ++j){
            s += String(i)
        }
        str += s + "\n"
    }
    alert(str)
}

function taskNine() {
    let n = 3
    let m = 4
    let k = Math.sqrt(n * n + m * m)
    alert(k)
}

function taskTen() {
    let btn = confirm("Нажмите ОК или Отмена")

    if (btn) {
        alert("ОК")
    } else {
        alert("Отмена")
    }
}

function taskTwelve() {
    let num1 = Number(prompt("Введите 1-ое число"))
    let num2 = Number(prompt("Введите 2-ое число"))
    let num3 = Number(prompt("Введите 3-ое число"))

    if (num1 >= num2 && num1 >= num3) {
        alert(num1)
    } else if (num2 >= num1 && num2 >= num3) {
        alert(num2)
    } else {
        alert(num3)
    }
}

function taskThirteen() {
    let num = Number(prompt("Введите трехзначное число", "555"))

    if (num > 99 && num < 1000) {
        if (num % 2 === 0){
            let sum = 0
            while (num > 0){
                sum += num % 10
                num = Math.floor(num / 10)
            }
            alert(sum)
        } else if (num % 2 !== 0) {
            let p = 1
            while (num > 0) {
                p *= num % 10
                num = Math.floor(num / 10)
            }
            alert(p)
        }
    } else {
        alert("Ошибка! Нужно ввести трехзначное число")
    }
}

function taskFourteen() {
    let num = Number(prompt("Введите число от 1 до 4", "4"))

    switch (num){
        case 1:
            alert("Весна")
            break

        case 2:
            alert("Лето")
            break
        
        case 3:
            alert("Осень")
            break

        case 4:
            alert("Зима")
            break
    }
}

function taskFifteen() {
    let num = Number(prompt("Введите число", "123"))

    let result = ""
    while (num > 0) {
        result += String(num % 10)
        num = Math.floor(num / 10)
    }

    alert(result)
}

function taskSixteen() {
    let num = Number(prompt("Введите число", "555"))

    let total = 0
    let cnt = 0

    while (num !== 0) {
        total += num
        cnt++

        num = Number(prompt("Введите число", "555"))
    }

    alert(
        `Количество введенных чисел: ${cnt}\n` + 
        `Сумма чисел: ${total}\n` +
        `Среднее арифметическое чисел: ${total / cnt}`
    )
}

function taskSeventeen(num) {
    return num ** 2
}

function taskEighteen(day) {
    switch (day){
        case 1:
            return "Понедельник"
        
        case 2:
            return "Вторник"

        case 3:
            return "Среда"

        case 4:
            return "Четверг"

        case 5:
            return "Пятница"

        case 6:
            return "Суббота"

        case 7:
            return "Воскресенье"
    }
}

function taskNineteen() {
    let n = Number(prompt("Введите количество рядов", "5"))
    let piramida = ""

    for (let i = 1; i < n + 1; ++i){
        let s = ""
        for (let j = 0; j < i; ++j){
            s += "x"
        }
        piramida += s + "\n"
    }

    alert("Ваша пирамида: \n" + piramida)
}

function taskTwenty() {
    let func = function(num) {
        return num > 0 && num < 10
    }

    let n = Number(prompt("Введите число", "5"))
    alert(func(n))
}

function taskTwentyOne() {
    let func = (a1, a2, a3, a4, a5, x) => {
        return a1 * x ** 4 + a2 * x ** 3 + a3 * x ** 2 + a4 * x + a5 
    }

    let a1 = Number(prompt("Введите значние параметра a1", "5"))
    let a2 = Number(prompt("Введите значние параметра a2", "5"))
    let a3 = Number(prompt("Введите значние параметра a3", "5"))
    let a4 = Number(prompt("Введите значние параметра a4", "5"))
    let a5 = Number(prompt("Введите значние параметра a5", "5"))
    let x = Number(prompt("Введите значние параметра x", "5"))

    alert(func(a1, a2, a3, a4, a5, x))
}

function fibonacci(num) {
    if (num === 1) {
        return 1
    } else if (num === 0) {
        return 0
    } else {
        return fibonacci(num - 2) + fibonacci(num - 1)
    }
}

function taskTwentyTwo(){
    let num = Number(prompt("Введите число", 1))

    alert(fibonacci(num))
}

function a(callback) {
    let num = Number(prompt("Введите число", "5"))
    callback(num)
}

function taskTwentyThree() {
    a(function(num) {
        console.log(num)
    })
}