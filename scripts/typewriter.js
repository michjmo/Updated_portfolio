// typewriter.js
// scripts/typewriter.js
const words = ["Stack Developer Trainee  "];
let i = 0;
let j = 0;
let currentWord = words[i];
let isDeleting = false;
const pauseNext = 500;

function type() {
  const display = currentWord.substring(0, j);
  document.getElementById("typewriter").textContent = display;

  if (!isDeleting && j < currentWord.length) {
    j++;
  } else if (isDeleting && j > 0) {
    j--;
  }

  let delay = isDeleting ? 60 : 120;

  if (j === currentWord.length) {
    isDeleting = true;
    delay = 1000;
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % words.length;
    currentWord = words[i];
    delay = pauseNext;
  }

  setTimeout(type, delay);
}

type();
