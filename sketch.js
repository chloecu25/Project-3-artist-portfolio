
let particles = [];
let mouseDisturbance = 0;
let cursorX = -1000;
let cursorY = -1000;

function setup() {
    let page = document.querySelector(".photography-page");

    let canvas = createCanvas(
        page.clientWidth,
        page.clientHeight
    );

    canvas.parent("film-particles");

    // Keep the canvas behind content
    canvas.style("pointer-events", "none");

    // Create particles
    for (let i = 0; i < 120; i++) {
        particles.push(new Particle());
    }

    // Track mouse in the photography page
    page.addEventListener("mousemove", function(event) {
        let bounds = page.getBoundingClientRect();
        cursorX = event.clientX - bounds.left;
        cursorY = event.clientY - bounds.top;
    });

    // Clicking the page creates burst particles
    page.addEventListener("click", function(event) {
        let bounds = page.getBoundingClientRect();

        let x = event.clientX - bounds.left;
        let y = event.clientY - bounds.top;

        for (let i = 0; i < 20; i++) {
            particles.push(new Particle(x, y));
        }

        if (particles.length > 250) {
            particles.splice(0, particles.length - 250);
        }
    });
}

function draw() {
    clear();

    // Animate particles
    for (let particle of particles) {
        particle.move();
        particle.display();
    }

    mouseDisturbance *= 0.94;
}

// Create individual particles
class Particle {
    constructor(x, y) {
        this.x = x === undefined ? random(width) : x;
        this.y = y === undefined ? random(height) : y;

       this.size = random(3, 5);
        this.speed = random(0.3, 0.7);
        this.alpha = random(180, 220);
        this.angle = random(TWO_PI);
    }

    move() {
        // Gentle floating movements
        this.x += cos(this.angle) * this.speed;
        this.y -= this.speed;

        // Mouse movement pushes particles (interactive)
        let distance = dist(
            this.x, this.y,
            cursorX, cursorY
        );

        if (distance < 100) {
            let angle = atan2(
                this.y - cursorY,
                this.x - cursorX
            );

            this.x += cos(angle) * 0.5;
            this.y += sin(angle) * 0.5;
        }

        // Return particles to bottom once off screen
        if (this.y < 0) {
            this.y = height;
            this.x = random(width);
        }

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
    }

    display() {
        noStroke();
        fill(238, 231, 218, this.alpha);
        circle(this.x, this.y, this.size);
    }
}

// Resize canvas depending on browsers
function windowResized() {
    let page = document.querySelector(".photography-page");

    resizeCanvas(
        page.clientWidth,
        page.clientHeight
    );
}
