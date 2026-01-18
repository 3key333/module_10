//первые два задания обьеденнены 
// const btn = document.querySelector('button')
// const svgDis = document.querySelector('.dis-svg')
// const svgActive = document.querySelector('.active-svg')

// btn.addEventListener('click', ()=>{
//     svgDis.classList.toggle('withoutClick')
//     svgDis.classList.toggle('afterClick')
// alert(`Ширина вашего экрана:${window.innerWidth} Высота вашего экрана:${window.innerHeight}`)
//     svgActive.classList.toggle('withoutClick')
//     svgActive.classList.toggle('afterClick')
// })



//задание 3

const inputTextMessage = document.querySelector('.chat-input-text')
const btnSend = document.querySelector('.btn-send')
const btnGeoLoc = document.querySelector('.btn-geo')
const chat = document.querySelector('.chat')

const wsURL = 'wss://ws.ifelse.io'
const websocket = new WebSocket(wsURL)



function writeToChat(message){
    let par = document.createElement('p')
    par.innerHTML = message
    chat.appendChild(par)
}

websocket.onopen = function(event){
    writeToChat('✅успешно')
}
websocket.onclose = function(event){
    writeToChat('❌отключено')
}
websocket.onmessage = function(event){
    writeToChat(event.data)
}

btnSend.addEventListener('click', ()=>{
    const message = inputTextMessage.value
    writeToChat(message)
    websocket.send(message)
})

btnGeoLoc.addEventListener('click', (event)=>{
    navigator.geolocation.getCurrentPosition((position)=>{
        const firstPos = position.coords.latitude
        const secondPos = position.coords.longitude
        const map = `https://www.openstreetmap.org/#map=15/${firstPos}/${secondPos}`

        writeToChat(`<a href="${map}">карта</a>`)
    })
})