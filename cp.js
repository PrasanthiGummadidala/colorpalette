const generateBtn = document.getElementById("generate-btn");
const colorBoxes = document.querySelectorAll(".color-box");

generateBtn.onclick = generatePalette;

function generatePalette() {
  for (let i = 0; i < colorBoxes.length; i++) {
    const color = getRandomColor();
    colorBoxes[i].querySelector(".color").style.backgroundColor = color;
    colorBoxes[i].querySelector(".hex-value").innerText = color;
  }
}

function getRandomColor() {
  let color = "#";
  const letters = "0123456789ABCDEF";

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.onclick = function () {
    const colorText = this.previousElementSibling.innerText;
    navigator.clipboard.writeText(colorText);
    alert("Copied: " + colorText);
  };
});

generatePalette();
