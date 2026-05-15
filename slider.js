const slides=document.querySelector(".slides");
const slide = document.querySelectorAll(".Slide");
let index=0;
function showslide(){
    slides.style.transform = `translateX(-${index*100}%)`;
}
document.querySelector(".next").addEventListener("click",()=>{
    index++;
    if (index >= slide.length) index=0;
    showslide();
});

document.querySelector(".prev").addEventListener("click",()=>{
    index--;
    if (index < 0) index=slide.length-1;
    showslide();
});
document.getElementById("button2").onclick=function(){
    window.location.href="captcha.html"
}
