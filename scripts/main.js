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

let btnGeo = document.getElementById("Geolocat")
btnGeo.addEventListener('click', getGeo)

function showDistance(distance) {
    let footer = document.getElementsByTagName('footer')[0]
    let newp = document.createElement('p')
    newp.textContent = `Расстояние от Вас до 1 корпуса НГТУ: ${distance.toFixed(2)} км.`
    footer.append(newp)
}

function getGeo() {
    navigator.geolocation.getCurrentPosition(function(position){
        let rad = Math.PI / 180
        let lat = position.coords.latitude * rad
        let longitude = position.coords.longitude * rad
        let latNNSTU = 56.326552 * rad
        let longNNSTU = 44.024662 * rad
        let a = Math.sin((lat - latNNSTU) / 2) ** 2 + Math.cos(latNNSTU) * Math.cos(lat) * Math.sin((longitude - longNNSTU) / 2) ** 2
        let d = 2 * 6371 * Math.asin(Math.sqrt(a))
        showDistance(d)
    })
}

let xhr = new XMLHttpRequest()
xhr.open('GET', 'https://mcapi.org/server/status?ip=play.hypixel.net')
xhr.addEventListener('load', function() {
    if (this.status === 200) {
        let result = JSON.parse(this.response)
        document.getElementById('result').textContent = 
            `Сервер онлайн: ${result.online}
            Игроков сейчас: ${result.players.now}
            Максимум игроков: ${result.players.max}
            Версия протокола: ${result.server.protocol}`
    } 
})

xhr.addEventListener('error', function() {
    console.log('ERROR')
})
xhr.send()