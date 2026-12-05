function one() {
    let obj = {a: 1, b: 2, c: 3}
    alert(
        `Первый способ: ${obj["c"]}\n` + 
        `Второй способ: ${obj.c}`
    )
}

function two() {
    let obj = {
        1: "Понедельник",
        2: "Вторник",
        3: "Среда",
        4: "Четверг",
        5: "Пятница",
        6: "Суббота",
        7: "Воскресенье"
    }

    let day = new Date().getDay();

    if (day == 0) {
        day = 7;
    }

    alert(obj[day]);
}

function three() {
    let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
    let sum = 0

    for (let i = 0; i < 20; ++i) {
        sum += arr[i]
    }

    alert(`Массив: ${arr}\nСреднее арифметическое элементов: ${sum / 20}`)
}

function four() {
    let arr1 = ['a' ,'b', 'c']
    let arr2 = [1, 2, 3]

    let res = arr1.concat(arr2)

    alert(res)
}

function five() {
    let arr = ['a', 'b', 'c']

    arr.push(1)
    arr.push(2)
    arr.push(3)

    alert(arr)
}

function six() {
    let arr = [1, 2, 3]
    
    arr.reverse()

    alert(arr)
}

function seven() {
    let arr = [1, 2, 3]

    arr.unshift(4)
    arr.unshift(5)
    arr.unshift(6)

    alert(arr)
}

function eight() {
    let arr = ['js', 'css', 'jq']

    alert(
        `Первый элемент: ${arr[0]}\n` + 
        `Второй элемент: ${arr[2]}`
    )
}

function nine() {
    let arr = [1, 2, 3, 4, 5]
    let newArr = arr.splice(3, 4)

    alert(newArr)
}

function ten() {
    let arr = [1, 2, 3, 4, 5]

    arr.splice(3, 0, 'a', 'b', 'c')
    alert(arr)
}

function eleven() {
    let arr = [3, 4, 1, 2, 7]
    arr.sort()
    alert(arr)
}

function twelve() {
    let obj = {
        js: 'test',
        jq: 'hello',
        css: 'world'
    }

    let arr = Object.keys(obj)
    alert(arr)
}

function thirteen() {
    let arr = []

    for (let i = 0; i < 20; ++i){
        arr.push(Math.floor(Math.random() * 100))
    }

    if (arr.includes(5)) {
        alert("да")
    } else alert('нет')

}

function fourteen() {
    let arr = []

    for (let i = 0; i < 20; ++i) {
        arr.push(Math.floor(Math.random() * (101)) - 50)
    }

    let newArr = arr.filter(function(num) {
        return num < 10 && num > 0
    })

    alert(newArr)

}

function fifteen() {
    let arr = [23, 34, 22, 9, 11]
    let newArr = arr.map(function(num) {
        return num ** 2
    })

    alert(newArr)
}

function sixteen() {
    let obj = {
        name: 'Маша',

        sayHello: function () {
            alert('Привет, меня зовут ' + this.name)
        }
    }
    obj.sayHello()
}

function seventeen() {
    let obj = {
        numbers: [],

        checkNumber: function(num) {
            if (this.numbers.includes(num)) {
                return num
            } else {
                alert("Такого числа нет в массиве. Добавляем его.")
                this.numbers.push(num)
            }
        }
    };

    for (let i = 0; i <= 20; i++) {
        obj.numbers.push(i)
    }

    alert(obj.checkNumber(5)) 
    obj.checkNumber(25)        

    alet(obj.numbers)
}

function eighteen() {
    function Student(name, surname) {
        this.name = name
        this.surname = surname

        this.sayHello = function() {
            alert("Привет, меня зовут " + this.name);
        }
    }


    let student1 = new Student("Маша", "Молькова")
    let student2 = new Student("Алексей", "Петров")
    let student3 = new Student("Иван", "Сидоров")

    student1.name = "Александр"
    student1.age = 18


    student1.sayHello()
    student2.sayHello()
    student3.sayHello()
}

function StudentInfo(name, surname, age, group = 'Не указана') {
    this.name = name
    this.surname = surname
    this.age = age
    this.group = group
}






function f(a, b, c) {
    if (a === b && c === b) {
        console.log('Равносторонний')
    } else if (a === b || a === c || b === c) {
        console.log('Равнобедренный')
    } else {
        console.log('Разносторонний')
    }
}