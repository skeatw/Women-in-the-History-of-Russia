let form = document.getElementById('lalala')

form.addEventListener('submit', function(event) {
    event.preventDefault()
    let name = document.getElementById('user_name').value
    let email = document.getElementById('emaill').value
    let text = document.getElementById('otziv').value
    localStorage.setItem('name', name)
    localStorage.setItem('email', email)
    localStorage.setItem('text', text)
    form.style.display = 'none'
    document.getElementById('hello').textContent = ''
    document.getElementById('success').textContent = 'Форма отправлена!'
})

document.addEventListener('DOMContentLoaded', function() {
    let name = localStorage.getItem('name')
    let text = localStorage.getItem('text')
    if (name !== null) {
        document.getElementById('hello').textContent = `Добрый день, ${name}`
        document.getElementById('otziv').value = text 
    }
})