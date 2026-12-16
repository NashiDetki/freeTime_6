const phrases =[
"отправить другу смешную гифку",
"посмотреть сериал",
"разобратся о чем поют рэперы",
"смотреть интересный блог",
"расставить книги на полке по цвету",
]

const images = [
   "image/1.gif",
   "image/2.png",
   "image/3.png",
   "image/4.png",
   "image/5.png",
   "image/6.png",
]

const button = document.querySelector(".button");
const image = document.querySelector(".image");
const phrase = document.querySelector(".phrase");

function getRandomNumber(){
  return Math.floor(Math.random() * 6);
}

function buttonClick() {
   const randomNumber = getRandomNumber();
   image.src = images[randomNumber];
   phrase.textContent = phrases[randomNumber];
}

button.addEventListener("click", buttonClick);

const Месяцы = ["Декабрь", "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль"];

console.log(Месяцы);
console.log(Месяцы [4]);








