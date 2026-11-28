
"use strict";

/* =========================================
   BRIGHT SPARKS INSTITUTE
   WEBSITE JAVASCRIPT
========================================= */

const $ = selector => document.querySelector(selector);


/* 1. MOBILE NAVIGATION */

const menu = $(".menu");
const nav = $("#nav");

menu.addEventListener("click", () => {

    const open = nav.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(open));

});

nav.addEventListener("click", event => {

    if (event.target.closest("a")) {

        nav.classList.remove("open");

        menu.setAttribute("aria-expanded", "false");

    }

});


/* 2. CLASS-WISE COURSE CARDS */

const classes = [

    [
        "IX",
        "Build mathematical foundations"
    ],

    [
        "X",
        "Prepare for board examinations"
    ],

    [
        "XI",
        "Explore senior secondary mathematics"
    ],

    [
        "XII",
        "Strengthen concepts for board exams"
    ]

];

classes.forEach(([grade, description]) => {

    const card = document.createElement("article");

    card.className = "course";

    card.innerHTML = `
        <strong>${grade}</strong>

        <h3>Class ${grade}</h3>

        <p>${description}</p>

        <button type="button">
            Check availability ↗
        </button>
    `;

    card.querySelector("button").onclick = () => {

        $("#class").value = grade;

        $("#purpose").value = "Check batch availability";

        location.hash = "admissions";

        $("#name").focus({
            preventScroll: true
        });

    };

    $("#course-grid").append(card);

});


/* 3. STUDENT TESTIMONIALS */

const reviews = [

    [
        "R. T.",
        "My interest in Maths has increased so much ever since I joined"
    ],

    [
        "D. S.",
        "The teachers explain every concept clearly and patiently"
    ],

    [
        "M. B.",
        "He explains every concept in a simple and easy-to-understand way"
    ],

    [
        "D.",
        "Learning with joy truly defines this place."
    ],

    [
        "K. C.",
        "I started understanding concepts more clearly, developing stronger fundamentals"
    ],

    [
        "J. B.",
        "The newly introduced smart board makes learning more interactive"
    ]

];


/* 4. TESTIMONIAL CAROUSEL */

let index = 0;

let timer;


function show() {

    $("#quote").textContent =
        "“" + reviews[index][1] + "”";

    $("#reviewer").textContent =
        reviews[index][0];

    $("#review-count").textContent =
        `${index + 1} / ${reviews.length}`;

}


function move(number) {

    index =
        (index + number + reviews.length)
        % reviews.length;

    show();

}


function start() {

    timer = setInterval(() => {

        move(1);

    }, 6500);

    $("#pause").textContent = "Pause";

}


function stop() {

    clearInterval(timer);

    timer = null;

    $("#pause").textContent = "Play";

}


/* Previous Review Button */

$("#prev").onclick = () => {

    stop();

    move(-1);

};


/* Next Review Button */

$("#next").onclick = () => {

    stop();

    move(1);

};


/* Play and Pause Button */

$("#pause").onclick = () => {

    if (timer) {

        stop();

    } else {

        start();

    }

};


/* Display First Review */

show();


/* Automatic Carousel */

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {

    start();

} else {

    stop();

}


/* 5. STUDENT PHOTOGRAPH GALLERY */

const photos = [

    [
        "community",
        "Our student community"
    ],

    [
        "celebration",
        "Celebrations together"
    ],

    [
        "independence",
        "Independence Day"
    ],

    [
        "trip",
        "Student excursion"
    ],

    [
        "snow",
        "Snow park memories"
    ],

    [
        "classroom",
        "Inside the classroom"
    ]

];


const dialog = $("#lightbox");


photos.forEach(([file, label]) => {

    const button = document.createElement("button");

    button.type = "button";

    button.innerHTML = `
        <img
            loading="lazy"
            src="images/${file}.webp"
            alt="${label}"
        >

        <span>${label} ↗</span>
    `;


    /* Open Enlarged Photograph */

    button.onclick = () => {

        $("#large").src = `images/${file}.webp`;

        $("#large").alt = label;

        $("#caption").textContent = label;

        dialog.showModal();

    };


    $("#gallery").append(button);

});


/* 6. CLOSE PHOTOGRAPH LIGHTBOX */

$("#close").onclick = () => {

    dialog.close();

};


/* Close When Clicking Outside */

dialog.addEventListener("click", event => {

    if (event.target === dialog) {

        dialog.close();

    }

});


/* 7. WHATSAPP ADMISSION INQUIRY FORM */

$("#inquiry").addEventListener("submit", event => {

    event.preventDefault();


    /* Collect Form Information */

    const name = $("#name").value.trim();

    const grade = $("#class").value;

    const purpose = $("#purpose").value;


    /* Generate Personalised WhatsApp Message */

    const message =
        `Hello Bright Sparks Institute! ` +
        `I would like to ${purpose.toLowerCase()} ` +
        `for Class ${grade} Mathematics.` +
        `${name ? " My name is " + name + "." : ""}` +
        ` Please share the details. Thank you.`;


    /* Open WhatsApp */

    location.href =
        "https://wa.me/919813012079?text=" +
        encodeURIComponent(message);

});
