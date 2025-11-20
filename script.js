


const cursor = document.querySelector(".cursor");
const btns = document.querySelectorAll(".btn");


let x;
let y;
let scale = 1;

function trasforming(){
    cursor.style.transform = `translate(${x}px, ${y}px) scale(${scale}) `
}
window.addEventListener("mousemove", (event) => {
    x = event.clientX;
    y = event.clientY;
    trasforming()
    
});

btns.forEach(btns => {
    btns.addEventListener("mouseenter", () => {
        scale = 4;
        cursor.classList.add("active")
    })
    btns.addEventListener("mouseleave", () => {
        scale = 1;
        cursor.classList.remove("active")
    })
    
});

