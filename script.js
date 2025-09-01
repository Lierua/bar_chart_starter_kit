import { randomNumber } from "./utility.js";

const list = document.querySelector("ul");

let barHeight = []
let barArrayLenght = barHeight.length

function createBar() {

if (barHeight.length < 10) {
    barHeight.push(`${randomNumber(100)}`);
    console.log(barHeight)
} else if (barHeight.length = 10) {
    barHeight.shift(`${randomNumber(100)}`);
    barHeight.push(`${randomNumber(100)}`);
    console.log(barHeight)    
}
barArrayLenght = barHeight.length
console.log(barArrayLenght)

const li = document.createElement("li");
li.style.setProperty("--height", `${barHeight[barArrayLenght -1]}`);
list.appendChild(li);
if (list.childElementCount > 10) {
    list.removeChild(list.firstElementChild);   
}
}

setInterval(createBar, 1000);
