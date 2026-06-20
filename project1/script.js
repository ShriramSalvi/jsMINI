const buttons = document.querySelectorAll('.button');

// setting up buttons with random colors

buttons.forEach((but)=>{
let r = Math.floor(Math.random() * 256);
let g = Math.floor(Math.random() * 256);
let b = Math.floor(Math.random() * 256);
but.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
})


// now changing the body background color when a button is clicked with the color of that button

let body = document.querySelector('body');

buttons.forEach((but)=>{
    but.addEventListener('click', ()=>{
        body.style.backgroundColor = but.style.backgroundColor;
    })})