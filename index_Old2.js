const phrases =[
"отправить другу смешную гифку",
"посмотреть сериал",
"разобратся о чем поют рэперы",
"смотреть интересный блог",
"расставить книги на полке по цвету",
]

const button = document.querySelector(".button");
const image = document.querySelector(".image");
const phrase = document.querySelector(".phrase");


function getRandomNumber(){
  return Math.floor(Math.random() * 6)+1;
}

function getRandomImage(randomNumber){
    if(randomNumber === 1){
        image.src = `./image/${randomNumber}.gif`;
    } else {
        image.src = `./image/${randomNumber}.png`;
    }
    console.log(image.src);
}


function buttonClick() {
   const randomNumber = getRandomNumber();
   getRandomImage(randomNumber);
   phrase.textContent = phrases[randomNumber - 1];
};

button.addEventListener("click", buttonClick);



const MusicMans = ['Трубадур', 'Осёл', 'Пес', 'Кот', 'Петух']
console.log(MusicMans);
console.log(MusicMans[1]);
console.log(MusicMans.length)

const Месяцы = ['Декабрь', 'Январь', 'Февраль' , 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', ''

]

