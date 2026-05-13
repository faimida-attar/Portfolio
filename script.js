let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// ACTIVE NAVBAR LINK ON SCROLL
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {

    let top = window.scrollY;

    sections.forEach(sec => {

        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){

            navLinks.forEach(links => {
                links.classList.remove('active');
            });

            document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
        }
    });

    // STICKY HEADER
    let header = document.querySelector('.header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // REMOVE MENU ICON
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// SCROLL REVEAL
ScrollReveal({
    reset: false,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', {
    origin: 'top'
});

ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .achievement-box, .contact form', {
    origin: 'bottom'
});

ScrollReveal().reveal('.about-img, .home-content h1', {
    origin: 'left'
});

ScrollReveal().reveal('.about-content, .home-content p', {
    origin: 'right'
});

// TYPED JS
const typed = new Typed('.multiple-text', {
    strings: [
        'CSE Student at DYPCET',
        'Web Developer',
        'Frontend Developer',
        'Data Analyst',
        'AI Learner'
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1200,
    loop: true
});