/* DARK / LIGHT MODE
*/
const toggle = document.querySelector(".mode-toggle");
toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    toggle.textContent = document.body.classList.contains("light") ? "🌞" : "🌙";
});


/* 
   TYPING EFFECT*/
const typingText = document.getElementById("typing-text");
const words = ["Frontend Developer", "Estudante de TI", "Criador de Interfaces"];
let wordIndex = 0, charIndex = 0;
const typingDelay = 150, erasingDelay = 80, newWordDelay = 100;

function type() {
    if (charIndex < words[wordIndex].length) {
        typingText.textContent += words[wordIndex].charAt(charIndex++);
        setTimeout(type, typingDelay);
    } else {
        setTimeout(erase, newWordDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typingText.textContent = words[wordIndex].substring(0, charIndex--);
        setTimeout(erase, erasingDelay);
    } else {
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, typingDelay + 200);
    }
}
document.addEventListener("DOMContentLoaded", () => {
    if(words.length) setTimeout(type, newWordDelay);
});


