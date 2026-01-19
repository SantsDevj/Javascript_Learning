const startStopBtn = document.querySelector('.startStopBtn')
const resetBtn = document.querySelector('.resetBtn')

//variables for time values

let second = 0
let minutes = 0
let hours = 0


//Variables for leading zero

let leadingSeconds = 0
let leadingMinutes = 0
let leadingHours  = 0

//variables to set Interval & timestatus
let timeInterval = null
let timeStatus = 'stopped'



//stop watch function

function stopWatch(){


    second++

    if(second / 60 === 1){
        second = 0
        minutes++

        if(minutes / 60 === 1){
            minutes = 0
            hours++
        }
    }


    if(second < 10){
        leadingSeconds = '0' + second.toString()
    } else{
        leadingSeconds = second
    }
     if(minutes < 10){
        leadingMinutes = '0' + minutes.toString()
    } else{
        leadingMinutes = minutes
    }
     if(hours < 10){
        leadingHours = '0' + hours.toString()
    } else{
        leadingHours = hours
    }

    let displayTime = document.querySelector('.timer').innertText = leadingHours + ':' + leadingMinutes + ':' + leadingSeconds
}

window.setInterval(stopWatch, 1000)

startStopBtn.addEventListener('click', () =>{
    if(timeStatus === 'stopped'){
        timeInterval =  window.setInterval(stopWatch, 1000)
        document.querySelector('.startStopBtn').innerHTML = `<i class="fa-solid fa-pause id="pause"></i>`
        timeStatus = 'started'
    } else{
        window.clearInterval(timeInterval)
        document.querySelector('.startStopBtn').innerHTML = `<i class="fa-solid fa-play" id="play"></i>`
        timeStatus = 'stopped'
    }
})