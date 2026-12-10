/* =========================================================
   sunjunuh.zip — script.js
   1. HOME: ID card zoom + parallax
   2. POPUP (graphic design, artworks, coding)
   3. COMMS LAB: project switcher
   4. ALL PAGES: scroll reveal
   ========================================================= */


/* =========================================================
   1. HOME
   ========================================================= */

// ID card: click to zoom in, click again to zoom out
const idCard = document.querySelector('.id-card');

if (idCard) {
    idCard.addEventListener('click', function () {
        idCard.classList.toggle('zoomed');
    });
}

// PARALLAX: hero items move at different speeds while scrolling
const hero = document.querySelector('.hero');

if (hero) {
    window.addEventListener('scroll', function () {
        hero.style.setProperty('--scroll', window.scrollY);   // how far down we are
    });
}


/* =========================================================
   2. POPUP (lightbox) — graphic design, artworks, coding
   ========================================================= */

// lightbox: click card to make it bigger

// 1. finding the things we need

const lightbox = document.getElementById('lightbox');
const cards = document.querySelectorAll('.card');

let lbImages = [];   // the list of images for the open card
let lbIndex = 0;     // which one we're looking at

// 2. when a card is clicked...

cards.forEach(function (card) {
    card.addEventListener('click', function() {

        // copy title + bio into popup
        document.getElementById('lb-title').textContent = card.dataset.title;
        document.getElementById('lb-bio').textContent = card.dataset.bio;
        const lbImg = document.getElementById('lb-img');
        if (lbImg) lbImg.alt = card.dataset.title;

        // p5 sketch? load it into the popup
        const sketch = document.getElementById('lb-sketch');
        if (sketch && card.dataset.sketch) {
            sketch.src = card.dataset.sketch;
            // each sketch can have its own shape (square if none set)
            sketch.parentElement.style.aspectRatio = card.dataset.ratio || '1 / 1';
        }

        // wide sketches get a wider popup
        lightbox.classList.toggle('wide', card.hasAttribute('data-wide'));

        // load this card's slides into the popup
        if (card.dataset.img) {
            lbImages = card.dataset.img.split(',');
            lbIndex = card.slide || 0;     // start on the slide the card is showing
            showLbSlide();
        }

        // open popup
        lightbox.showModal();
        // big fixed-size games: shrink to fit the popup
        if (sketch && card.dataset.sketch) fitSketch(sketch, card);

    } );
});

// 3. close when x is clicked
if (document.getElementById('lb-close')) {
    document.getElementById('lb-close').addEventListener('click', function() {
        lightbox.close();
    });
}

// stop the sketch when the popup closes
if (lightbox) {
    lightbox.addEventListener('close', function () {
        const sketch = document.getElementById('lb-sketch');
        if (sketch) sketch.src = '';
    });
}

// 4. SLIDES: arrows on multi-slide cards

document.querySelectorAll('.card').forEach(function (card) {

    // find this card's arrows. no arrows = single image, so skip it
    const prev = card.querySelector('.prev');
    const next = card.querySelector('.next');
    if (!prev) return;

    // turn "a.png, b.png" into a list
    const imgs = card.dataset.img.split(',');
    const thumb = card.querySelector('.thumb');
    card.slide = 0;   // start on the first slide

    // right arrow
    next.addEventListener('click', function (event) {
        event.stopPropagation();              // don't open the popup
        card.slide = card.slide + 1;
        if (card.slide === imgs.length) {     // past the last one? loop to first
            card.slide = 0;
        }
        thumb.src = imgs[card.slide].trim();
    });

    // left arrow
    prev.addEventListener('click', function (event) {
        event.stopPropagation();
        card.slide = card.slide - 1;
        if (card.slide < 0) {                 // before the first one? loop to last
            card.slide = imgs.length - 1;
        }
        thumb.src = imgs[card.slide].trim();
    });
});

// 5. SLIDES IN THE POPUP

// show the current slide in the popup
function showLbSlide() {
    const img = document.getElementById('lb-img');
    if (!img) return;
    img.src = lbImages[lbIndex].trim();

    // only show arrows if there's more than 1 image
    const many = lbImages.length > 1;
    const prev = document.getElementById('lb-prev');
    const next = document.getElementById('lb-next');
    if (prev) {
        prev.hidden = !many;
        next.hidden = !many;
    }
}

// popup arrows (only on pages that have them)
if (document.getElementById('lb-next')) {

    document.getElementById('lb-next').addEventListener('click', function () {
        lbIndex = lbIndex + 1;
        if (lbIndex === lbImages.length) lbIndex = 0;
        showLbSlide();
    });

    document.getElementById('lb-prev').addEventListener('click', function () {
        lbIndex = lbIndex - 1;
        if (lbIndex < 0) lbIndex = lbImages.length - 1;
        showLbSlide();
    });
}

// shrink a fixed-size sketch (like a 1280x720 game) to fit its box
function fitSketch(sketch, card) {
    if (card.dataset.w) {
        const w = Number(card.dataset.w);
        const h = Number(card.dataset.h);
        sketch.style.width = w + 'px';           // real game size
        sketch.style.height = h + 'px';
        const scale = sketch.parentElement.clientWidth / w;
        sketch.style.transform = 'scale(' + scale + ')';   // shrink it down
    } else {
        sketch.style.width = '100%';             // normal sketches just fill the box
        sketch.style.height = '100%';
        sketch.style.transform = 'none';
    }
}


/* =========================================================
   3. COMMS LAB — click a thumbnail to swap the project
   ========================================================= */

// 4 projects: edit words and link here

const projects = [
    {
        title: 'What (Not) To Do With a Dead Body',
        text: 'PROJECT 1 | You should watch our film! (Actually, please don\'t.)',
        link: 'https://sunjunuh.github.io/assignment1website/index.html',
        imgs: ['images/comms-lab/project1-1.png', 'images/comms-lab/project1-2.png', 'images/comms-lab/project1-3.png']
    },
    {
        title: 'NYUAD Experiences',
        text: 'PROJECT 2 | May the spirits of NYUAD always be by your side.',
        link: 'https://megandelvillar.github.io/project-2-nyuad-comic/index.html',
        imgs: ['images/comms-lab/project2-1.png','images/comms-lab/project2-2.png','images/comms-lab/project2-3.png']
    },
    {
        title: 'Murder Mystery',
        text: 'PROJECT 3 | A 2–3 minute sound piece with 5 suspects, on an interactive web page.',
        link: 'https://megandelvillar.github.io/audio-murder-mystery/',
        imgs: ['images/comms-lab/project3-1.png', 'images/comms-lab/project3-2.png', 'images/comms-lab/project3-3.png', 'images/comms-lab/project3-4.png']
    },
    {
        title: 'Same Day, Two Screens',
        text: 'PROJECT 4 | One day, shown on two screens side by side.',
        link: 'https://irmafirma.github.io/Project4_Video_CommsLab/index.html',
        imgs: ['images/comms-lab/project4-1.png', 'images/comms-lab/project4-2.png']
    }
];

let clIndex = 0;   // which project is open
let clSlide = 0;   // which screenshot of that project

// show the current screenshot in the preview
function showClSlide() {
    const p = projects[clIndex];
    document.getElementById('cl-preview').style.backgroundImage = "url('" + p.imgs[clSlide] + "')";

    // hide the arrows if this project only has 1 screenshot
    const many = p.imgs.length > 1;
    document.getElementById('cl-prev').hidden = !many;
    document.getElementById('cl-next').hidden = !many;
}

// only run on the comms lab page
if (document.getElementById('cl-preview')) {

    const clThumbs = document.querySelectorAll('.cl-thumb');

    // clicking a thumbnail: switch project
    clThumbs.forEach(function (thumb) {
        thumb.addEventListener('click', function () {
            clIndex = Number(thumb.dataset.index);
            clSlide = 0;                         // start on its first screenshot
            const p = projects[clIndex];

            document.getElementById('cl-title').textContent = p.title;
            document.getElementById('cl-text').textContent = p.text;
            document.getElementById('cl-link').href = p.link;
            showClSlide();

            // move the active outline
            clThumbs.forEach(function (t) { t.classList.remove('active'); });
            thumb.classList.add('active');
        });
    });

    // arrows: flip screenshots
    document.getElementById('cl-next').addEventListener('click', function () {
        clSlide = clSlide + 1;
        if (clSlide === projects[clIndex].imgs.length) clSlide = 0;
        showClSlide();
    });

    document.getElementById('cl-prev').addEventListener('click', function () {
        clSlide = clSlide - 1;
        if (clSlide < 0) clSlide = projects[clIndex].imgs.length - 1;
        showClSlide();
    });

    clThumbs[0].click();  // set things up when the page loads
}


/* =========================================================
   4. ALL PAGES — scroll reveal
   ========================================================= */

// SCROLL REVEAL: watch elements, show them when they enter the screen
const revealEls = document.querySelectorAll('.page-intro, .card, .folder, .window, .sketchbook-text, .cl-window, .drawer-front');

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');   // fade + slide in
            observer.unobserve(entry.target);        // only animate once
        }
    });
}, { threshold: 0.15 });   // trigger when 15% of it is visible

revealEls.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.setProperty('--d', (i % 4) * 0.08 + 's');   // tiny delay so a row ripples in
    observer.observe(el);
});