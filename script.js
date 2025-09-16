const leftInputColor = document.getElementById("left-color");
const rightInputColor = document.getElementById("right-color");
const bodyTag = document.getElementById("body");
const cssDisc = document.getElementById("color-css");

function updateBackground(){
  const leftColor=leftInputColor.value;
  const rightColor=rightInputColor.value;
  const bgCol = "linear-gradient(to right, " + leftColor+", "+rightColor+")"
  bodyTag.style.background=bgCol;
  cssDisc.innerHTML="";
  const textNode = document.createTextNode(bgCol);
  cssDisc.appendChild(textNode);
  // console.log(bgCol);
  // console.log(rightColor); 
}

updateBackground();