alertify.set('notifier', 'position', 'top-right')
alertify.set('notifier', 'delay', 4)
alertify.set('notifier', 'maxItems', 3)

$('#feedback').on('submit', function(event){
    event.preventDefault()
    let name = $('#name').val()
    let email = $('#email').val()
    let favoriteHeroine = $('#favoriteHeroine').val()
    let rating = $('input[name="rating"]:checked').val() || ''
    let text = $('#review').val()
    let feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || []

    let feedback ={
        name: name,
        email: email, 
        favoriteHeroine: favoriteHeroine,
        rating: rating,
        text: text
    }

    feedbacks.push(feedback)
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks))
    alertify.success('Отзыв успешно отправлен!')

    showReview(feedback)
    this.reset()
})

function showReview(r) {
    let noReviews = document.getElementById('noReviews')

    if (noReviews) {
        noReviews.remove()
    }

    let article = $('<article>')
    let heading = $('<h3>').text(r.name)
    let paragraph = $('<p>').text(r.text)

    article.append(heading, paragraph)
    $('#reviews').append(article)

}

function getReviews() {
    let arr = JSON.parse(localStorage.getItem('feedbacks')) || []
    let countOfReviews = arr.length
    let noReviews = document.getElementById('noReviews')

    if (arr.length > 0 && noReviews) {
        noReviews.remove()
    }

    for (let i  = 0; i < countOfReviews; ++i) {
        showReview(arr[i])
    }
}

getReviews()