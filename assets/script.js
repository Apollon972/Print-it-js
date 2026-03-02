const slides = [
{
"image":"./assets/images/slideshow/slide1.jpg",
"tagLine":"Impressions tous formats<span>en boutique et en ligne</span>"
},
{
"image":"./assets/images/slideshow/slide2.jpg",
"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
},
{
"image":"./assets/images/slideshow/slide3.jpg",
"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
},
{
"image":"./assets/images/slideshow/slide4.png",
"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
}
]

const bannerImg = document.querySelector('.banner-img');
const bannerText = document.querySelector('#banner p');
const dotsContainer = document.querySelector('.dots');
const arrowLeft = document.querySelector('.arrow_left');
const arrowRight = document.querySelector('.arrow_right');
let dots;
let lastDotActive;

let currentIndex = 0;

// Function to create dots based on the number of slides
function createDots() {
slides.forEach((slide,index) => {
let dot = document.createElement("span")
dot.classList.add("dot")
dot.classList.add("dot" + index)

if (index == 0) {
dot.classList.add("dot_selected")
}
dotsContainer.appendChild(dot)
});
dots = document.querySelectorAll('.dot');
}
// Function to update the banner image, text, and selected dot
function updateBanner(){
arrowLeftClick ()
arrowRightClick ()
dotsClick()
}


// Event listeners au clic de la flèche droite
function arrowRightClick (){
// Au click de la flèche de gauche
arrowRight.addEventListener("click",() => {
lastDotActive = document.querySelector(".dot_selected");
lastDotActive.classList.remove("dot_selected")

let dotsTest = Array.prototype.slice.call(dots) // RAJOUT (équivalent tableau dots)
currentIndex = currentIndex + 1;
if (currentIndex >= slides.length){
currentIndex = 0;
}

dotsTest[currentIndex].classList.add('dot_selected');
bannerImg.src = slides[currentIndex].image
bannerText.innerHTML = slides[currentIndex].tagLine
})
}
// Event listeners au clic de la flèche gauche
function arrowLeftClick (){
// Au click de la flèche de gauche
arrowLeft.addEventListener("click",() => {
lastDotActive = document.querySelector(".dot_selected");
lastDotActive.classList.remove("dot_selected")

let dotsTest = Array.prototype.slice.call(dots) // RAJOUT (équivalent tableau dots)
currentIndex = currentIndex - 1;
if (currentIndex < 0){
currentIndex = slides.length - 1;
}

dotsTest[currentIndex].classList.add('dot_selected');
bannerImg.src = slides[currentIndex].image
bannerText.innerHTML = slides[currentIndex].tagLine
})
}
// Event listeners for dots clicks
function dotsClick () {
// Si je click sur un point
dots.forEach((dot) => {
// Actualiser la banniere en fonction du point selectionné
dot.addEventListener("click",() => {
lastDotActive = document.querySelector(".dot_selected");
bannerImg.src = slides[dot.classList[1].substring(3)].image
bannerText.innerHTML = slides[dot.classList[1].substring(3)].tagLine
currentIndex = dot.classList[1].substring(3); // RAJOUT
dot.classList.add("dot_selected")
// Supprimer l'état actif au dernier point
lastDotActive.classList.remove("dot_selected")
}) 
})
}


// Initialize the banner
createDots();
updateBanner();