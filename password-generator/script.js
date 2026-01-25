const lengthInput = document.getElementById("length");
const uppercaseCheck = document.getElementById("uppercase");
const numbersCheck = document.getElementById("numbers");
const symbolsCheck = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");
const resultInput = document.getElementById("result");

const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+[]{}<>?/";

generateBtn.addEventListener("click", generatePassword);

function generatePassword() {
  let chars = lowercase;

  if (uppercaseCheck.checked) chars += uppercase;
  if (numbersCheck.checked) chars += numbers;
  if (symbolsCheck.checked) chars += symbols;

  const length = parseInt(lengthInput.value);
  let password = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  resultInput.value = password;
}
