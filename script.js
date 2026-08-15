/* =========================================
   LOADER
========================================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        document
            .getElementById("loader")
            .classList.add("hide");

    }, 2200);

});


/* =========================================
   ELEMENTS
========================================= */

const music = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");

const enterButton = document.getElementById("enterButton");

const sections = document.querySelectorAll(".section");

const openLetter = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");

const wishButton = document.getElementById("wishButton");

const restartButton =
    document.getElementById("restartButton");


/* =========================================
   MUSIC
========================================= */

let musicPlaying = false;

function playMusic() {

    music.play()
        .then(() => {

            musicPlaying = true;

            musicButton.classList.add("playing");

            musicIcon.textContent = "Ⅱ";

        })
        .catch(() => {

            console.log("Music needs user interaction.");

        });

}


function pauseMusic() {

    music.pause();

    musicPlaying = false;

    musicButton.classList.remove("playing");

    musicIcon.textContent = "♫";

}


musicButton.addEventListener("click", () => {

    if (musicPlaying) {

        pauseMusic();

    } else {

        playMusic();

    }

});


/* =========================================
   SECTION NAVIGATION
========================================= */

function showSection(id) {

    const target =
        document.getElementById(id);

    if (!target) return;

    target.scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================================
   ENTER
========================================= */

enterButton.addEventListener("click", () => {

    playMusic();

    createConfetti(40);

    setTimeout(() => {

        showSection("birthday");

    }, 300);

});


/* =========================================
   NEXT BUTTONS
========================================= */

document
    .querySelectorAll("[data-target]")
    .forEach(button => {

        button.addEventListener("click", () => {

            const target =
                button.getAttribute("data-target");

            showSection(target);

        });

    });


/* =========================================
   LETTER
========================================= */

const message = `
I hope this birthday brings you everything
your heart wishes for.

May you always have reasons to smile,
people who make you happy,
and memories that you will treasure forever.

Never stop being the amazing person you are.

Happy 16th Birthday, Siddhi.

May this year be your most beautiful
chapter yet. ❤️
`;

let typingStarted = false;


openLetter.addEventListener("click", () => {

    envelope.classList.add("open");

    openLetter.classList.add("hidden");

    if (!typingStarted) {

        typingStarted = true;

        typeMessage();

    }

});


function typeMessage() {

    const element =
        document.getElementById("typedMessage");

    let index = 0;

    function type() {

        if (index < message.length) {

            const character =
                message[index];

            if (character === "\n") {

                element.innerHTML += "<br>";

            } else {

                element.innerHTML += character;

            }

            index++;

            setTimeout(type, 25);

        }

    }

    type();

}


/* =========================================
   CANDLES
========================================= */

const candles =
    document.querySelectorAll(".candle");

let candlesOut = 0;

candles.forEach(candle => {

    candle.addEventListener("click", () => {

        if (candle.classList.contains("out")) {
            return;
        }

        candle
            .querySelector(".flame")
            .classList.add("out");

        candle.classList.add("out");

        candlesOut++;

        createSparkles(
            candle.getBoundingClientRect().left,
            candle.getBoundingClientRect().top
        );

        if (candlesOut === 3) {

            setTimeout(() => {

                wishButton.classList.remove("hidden");

                createConfetti(80);

            }, 700);

        }

    });

});


/* =========================================
   WISH
========================================= */

wishButton.addEventListener("click", () => {

    createConfetti(180);

    launchFireworks();

    createHearts(35);

    setTimeout(() => {

        showSection("final");

    }, 1000);

});


/* =========================================
   RESTART
========================================= */

restartButton.addEventListener("click", () => {

    location.reload();

});


/* =========================================
   CONFETTI
========================================= */

function createConfetti(amount = 50) {

    const container =
        document.getElementById("confetti");

    const pieces = [];

    for (let i = 0; i < amount; i++) {

        const piece =
            document.createElement("div");

        piece.className =
            "confetti-piece";

        piece.style.left =
            Math.random() * 100 + "%";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        piece.style.animationDuration =
            2 + Math.random() * 2 + "s";

        const colors = [
            "#ff6fae",
            "#ffd166",
            "#ffffff",
            "#b68cff",
            "#6dd5ed",
            "#ff9fbd"
        ];

        piece.style.background =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        container.appendChild(piece);

        pieces.push(piece);

    }

    setTimeout(() => {

        pieces.forEach(piece => piece.remove());

    }, 5000);

}


/* =========================================
   FIREWORKS
========================================= */

function launchFireworks() {

    const container =
        document.getElementById("fireworks");

    for (let i = 0; i < 15; i++) {

        setTimeout(() => {

            const firework =
                document.createElement("div");

            firework.className =
                "firework";

            firework.style.left =
                10 + Math.random() * 80 + "%";

            firework.style.top =
                10 + Math.random() * 60 + "%";

            container.appendChild(firework);

            setTimeout(() => {

                firework.remove();

            }, 1600);

        }, i * 250);

    }

}


/* =========================================
   HEARTS
========================================= */

function createHearts(amount) {

    for (let i = 0; i < amount; i++) {

        const heart =
            document.createElement("div");

        heart.innerHTML = "❤";

        heart.style.position =
            "fixed";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.bottom =
            "-30px";

        heart.style.fontSize =
            12 + Math.random() * 30 + "px";

        heart.style.color =
            "#ff6fae";

        heart.style.zIndex =
            "1001";

        heart.style.pointerEvents =
            "none";

        document.body.appendChild(heart);

        const duration =
            2500 + Math.random() * 3000;

        heart.animate(
            [
                {
                    transform:
                        "translateY(0) scale(.5)",
                    opacity: 0
                },

                {
                    transform:
                        `translateY(-${window.innerHeight + 100}px) scale(1.2)`,
                    opacity: 1
                },

                {
                    transform:
                        `translateY(-${window.innerHeight + 150}px) scale(.8)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-out"
            }
        );

        setTimeout(() => {

            heart.remove();

        }, duration);

    }

}


/* =========================================
   SPARKLES
========================================= */

function createSparkles(x, y) {

    for (let i = 0; i < 12; i++) {

        const sparkle =
            document.createElement("div");

        sparkle.innerHTML = "✦";

        sparkle.style.position =
            "fixed";

        sparkle.style.left =
            x + "px";

        sparkle.style.top =
            y + "px";

        sparkle.style.color =
            "#ffd166";

        sparkle.style.zIndex =
            "1000";

        sparkle.style.pointerEvents =
            "none";

        document.body.appendChild(sparkle);

        sparkle.animate(
            [
                {
                    transform:
                        "translate(0,0) scale(0)",
                    opacity: 0
                },

                {
                    transform:
                        `translate(
                            ${(Math.random()-.5)*150}px,
                            ${(Math.random()-.5)*150}px
                        ) scale(1)`,
                    opacity: 1
                },

                {
                    opacity: 0
                }
            ],
            {
                duration: 1000
            }
        );

        setTimeout(() => {

            sparkle.remove();

        }, 1000);

    }

}


/* =========================================
   PARTICLE SYSTEM
========================================= */

const canvas =
    document.getElementById("particleCanvas");

const ctx =
    canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

}

resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);


class Particle {

    constructor() {

        this.x =
            Math.random() * canvas.width;

        this.y =
            Math.random() * canvas.height;

        this.size =
            Math.random() * 1.8 + .3;

        this.speed =
            Math.random() * .25 + .05;

        this.opacity =
            Math.random() * .7 + .1;

        this.direction =
            Math.random() > .5 ? 1 : -1;

    }


    update() {

        this.y -=
            this.speed;

        this.x +=
            Math.sin(this.y * .01)
            * .15
            * this.direction;

        if (this.y < 0) {

            this.y =
                canvas.height;

            this.x =
                Math.random() * canvas.width;

        }

    }


    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255,190,220,${this.opacity})`;

        ctx.fill();

    }

}


function createParticles() {

    particles = [];

    const amount =
        Math.min(
            180,
            Math.floor(
                window.innerWidth / 7
            )
        );

    for (let i = 0; i < amount; i++) {

        particles.push(
            new Particle()
        );

    }

}


createParticles();


function animateParticles() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach(particle => {

        particle.update();

        particle.draw();

    });

    requestAnimationFrame(
        animateParticles
    );

}

animateParticles();


/* =========================================
   PHOTO 3D TILT
========================================= */

document
    .querySelectorAll(".photo-card")
    .forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                if (window.innerWidth < 800)
                    return;

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;

                const rotateY =
                    ((x / rect.width) - .5) * 15;

                const rotateX =
                    ((y / rect.height) - .5) * -15;

                card.style.transform =
                    `translateY(-10px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     scale(1.03)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform = "";

            }
        );

    });


/* =========================================
   MOUSE GLOW
========================================= */

const mouseGlow =
    document.createElement("div");

mouseGlow.style.position =
    "fixed";

mouseGlow.style.width =
    "250px";

mouseGlow.style.height =
    "250px";

mouseGlow.style.borderRadius =
    "50%";

mouseGlow.style.pointerEvents =
    "none";

mouseGlow.style.zIndex =
    "1";

mouseGlow.style.background =
    "radial-gradient(circle, rgba(255,111,174,.08), transparent 70%)";

mouseGlow.style.transform =
    "translate(-50%,-50%)";

document.body.appendChild(
    mouseGlow
);


window.addEventListener(
    "mousemove",
    event => {

        mouseGlow.style.left =
            event.clientX + "px";

        mouseGlow.style.top =
            event.clientY + "px";

    }
);


/* =========================================
   TOUCH FRIENDLY CANDLE EFFECT
========================================= */

document
    .querySelectorAll(".candle")
    .forEach(candle => {

        candle.addEventListener(
            "touchstart",
            () => {

                candle.click();

            },
            {
                passive: true
            }
        );

    });