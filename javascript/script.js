const images = ["hero_image.jpg","her1.jpg","hero2.jpg","hero3.jpg","hero4.jpg"];
let currentIndex = 0;
let next = document.querySelector("#nextbtn");

// next.addEventListener('click', () => {
//     currentIndex = images.length;
//     const slider = document.querySelector(".hero-section");    
//     slider.src = images[currentIndex];
// })

function changeImage(direction) {
    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    } else if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    let slider = document.querySelector("#slider");    
    slider.src = images[currentIndex];
}