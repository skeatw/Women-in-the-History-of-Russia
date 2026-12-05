let header = document.querySelector('.text-gradient').textContent
console.log(header)

let btn = document.getElementById('date')
btn.addEventListener('click', getdate)

function getdate() {
    let currentDate = new Date()
    alert(
        `Текущее время: ${currentDate.toLocaleTimeString()}\n` + 
        `Текущая дата: ${currentDate.toLocaleDateString()}`
    )
}

