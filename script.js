let video = document.getElementById("video")

// SOS ALERT
function sendSOS(){

navigator.geolocation.getCurrentPosition(function(position){

let latitude = position.coords.latitude
let longitude = position.coords.longitude

fetch("http://127.0.0.1:5000/sos",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
latitude:latitude,
longitude:longitude
})
})

alert("SOS Alert Sent!")

})
}


// VOICE COMMAND
function startVoice(){

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

if(!SpeechRecognition){
alert("Voice recognition not supported")
return
}

const recognition = new SpeechRecognition()

recognition.onresult = function(event){

let command = event.results[0][0].transcript.toLowerCase()

console.log("Voice:",command)

if(command.includes("help") || command.includes("sos")){
sendSOS()
}

}

recognition.start()

}


// FIND POLICE
function findPolice(){

navigator.geolocation.getCurrentPosition(function(position){

let lat = position.coords.latitude
let lon = position.coords.longitude

let url = `https://www.google.com/maps/search/police+station+near+me/@${lat},${lon},15z`

window.open(url)

})

}


// LIVE TRACKING
function startTracking(){

navigator.geolocation.watchPosition(function(position){

console.log("Live Location:",
position.coords.latitude,
position.coords.longitude)

})

alert("Live tracking started")

}


// ALARM
function playAlarm(){

let audio = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg")

audio.loop = true

audio.play()

}


// CAMERA
function startCamera(){

navigator.mediaDevices.getUserMedia({video:true})
.then(function(stream){

video.srcObject = stream

})

}


// CAPTURE PHOTO
function capturePhoto(){

let canvas = document.getElementById("canvas")

let context = canvas.getContext("2d")

context.drawImage(video,0,0,320,240)

let image = canvas.toDataURL("image/png")

console.log("Image:",image)

alert("Photo Captured!")

}