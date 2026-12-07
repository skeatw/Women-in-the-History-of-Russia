let video = document.getElementById('video')
let btnBackVideo = document.getElementById('backwardVideo')

btnBackVideo.addEventListener('click', function() {
    video.currentTime -= 15
})

let btnpausevideo = document.getElementById('pauseVideo')
btnpausevideo.addEventListener('click', function(){
    video.pause()
})

let btngovideo = document.getElementById('goVideo')
btngovideo.addEventListener('click', function() {
    video.play()
})

let btnforwardvideo = document.getElementById('forwardVideo')
btnforwardvideo.addEventListener('click', function() {
    video.currentTime += 15
})

let audio = document.getElementById('audio')
let btnBackAudio = document.getElementById('backwardAudio')

btnBackAudio.addEventListener('click', function() {
    audio.currentTime -= 15
})

let btnpauseaudio = document.getElementById('pauseAudio')
btnpauseaudio.addEventListener('click', function(){
    audio.pause()
})

let btngoaudio = document.getElementById('goAudio')
btngoaudio.addEventListener('click', function() {
    audio.play()
})

let btnforwardaudio = document.getElementById('forwardAudio')
btnforwardaudio.addEventListener('click', function() {
    audio.currentTime += 15
})