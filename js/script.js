let i = 0;
const slideList = document.querySelector('.main_img ul');

function slide() {
    if (i < 2) {
        i++;
    } else {
        i = 0;
    }
    slideList.style.top = (-100 * i) + '%';
}
setInterval(slide, 5000);