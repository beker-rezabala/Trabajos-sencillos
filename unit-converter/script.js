const valueInput = document.getElementById("valueInput");
const conversionType = document.getElementById("conversionType");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

convertBtn.addEventListener("click", convert);

function convert() {
  const value = parseFloat(valueInput.value);
  if (isNaN(value)) {
    result.textContent = "Por favor ingresa un número válido";
    return;
  }

  let convertedValue;
  let text = "";

  switch (conversionType.value) {
    case "cToF":
      convertedValue = (value * 9/5) + 32;
      text = `${value} °C = ${convertedValue.toFixed(2)} °F`;
      break;
    case "fToC":
      convertedValue = (value - 32) * 5/9;
      text = `${value} °F = ${convertedValue.toFixed(2)} °C`;
      break;
    case "kmToMi":
      convertedValue = value * 0.621371;
      text = `${value} km = ${convertedValue.toFixed(2)} mi`;
      break;
    case "miToKm":
      convertedValue = value * 1.60934;
      text = `${value} mi = ${convertedValue.toFixed(2)} km`;
      break;
  }

  result.textContent = text;
}
