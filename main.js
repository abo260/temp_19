let section = document.querySelector('section');
let span = document.querySelectorAll(".progress span");

window.onscroll = function () {
    if (window.scrollY >= section.offsetTop) {
        span.forEach((span) => {    
            span.style.width = span.dataset.width;
        });
    }
}