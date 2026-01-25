const quotes = [
  {
    text: "El éxito es la suma de pequeños esfuerzos repetidos cada día.",
    author: "Robert Collier"
  },
  {
    text: "No cuentes los días, haz que los días cuenten.",
    author: "Muhammad Ali"
  },
  {
    text: "La mejor manera de empezar es dejar de hablar y comenzar a hacer.",
    author: "Walt Disney"
  },
  {
    text: "Hazlo o no lo hagas, pero no lo intentes.",
    author: "Yoda"
  },
  {
    text: "La disciplina tarde o temprano vence a la inteligencia.",
    author: "Anónimo"
  }
];

const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", generateQuote);

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = `"${quotes[randomIndex].text}"`;
  authorText.textContent = `— ${quotes[randomIndex].author}`;
}
