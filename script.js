const bodyEl = document.querySelector("body")
const input = document.querySelector(".input")
const label = document.querySelector(".label")

// input.checked = 'true'
const checkMode = JSON.parse(localStorage.getItem('mode'))
input.checked = checkMode
if(checkMode){
    upDateMode()
}
input.addEventListener('change',function(){
    upDateMode()
    saveMode()
})
function upDateMode(){
    if(input.checked){
        bodyEl.style.backgroundColor = "black"
    }else{
        bodyEl.style.backgroundColor = "white"
    }
}

function saveMode(){
    localStorage.setItem('mode',JSON.stringify(input.checked))
}