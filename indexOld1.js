const button = document.querySelector(".button");
console.log(button);
const image = document.querySelector(".image");
console.log(image);
const phrase = document.querySelector(".phrase");
console.dir(phrase);

// console.log(phrase.textContent);
// phrase.textContent = "погулять";
// console.log(phrase.textContent);

// console.log(image.src);
// image.src = "./image/5.png";

button.addEventListener("click", function () {
  console.log("кнопка нажата");
  console.log(phrase.textContent);
  phrase.textContent = "погулять";
  console.log(phrase.textContent);

  console.log(image.src);
  const randomNumber = getRandomNumber();
  image.src = `./image/${randomNumber}.png`;
});

function getRandomNumber(){
  return Math.floor(Math.random() * 6)+1;
}

console.log(getRandomNumber());


// const a = 45;
// const b = 60;S

// function getPerimetr(a, b){
//     console.log('room 1', (a + b)*2);
// }

// function getPerimetr(a, b) {
//   return (a + b) * 2;
// }

// console.log("room 1", getPerimetr(34, 56));
// console.log("room 2", getPerimetr(11, 45));
// console.log("room 3", getPerimetr(89, 78));
// console.log("room 4", getPerimetr(34, 23));
// console.log("room 5", getPerimetr(89, 67));
// console.log("room", getPerimetr(89, 67) + getPerimetr(11, 45));

// function seyHello(name, age){
//   console.log("Hello", name);
//   console.log("Age", age + 45);
// }

// function seyHello(name){
//   return "Hello " + name;
// }

// let hello = seyHello("Alex");

// console.log(hello);

