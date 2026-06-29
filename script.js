let btn = document.querySelector(".btn")

function color(){
    const letter = '0123456789ABCDEF'
    let colors = '#'
    for(let i=0; i<6; i++){
        colors += letter[Math.floor(Math.random()*16)]
    }
    return colors;
}
btn.addEventListener("click",()=>{
    document.body.style.backgroundColor = color()
})

