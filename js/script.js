// =========================================================
// 1. IMAGE SLIDER (AUTO + BUTTON)
// =========================================================

const imageSlides = document.querySelectorAll(".slide");
let slideIndex = 0;

function showImageSlide(index) {
    if (imageSlides.length === 0) return;

    imageSlides.forEach(slide => slide.classList.remove("active"));
    imageSlides[index].classList.add("active");
}

function nextImageSlide() {
    slideIndex = (slideIndex + 1) % imageSlides.length;
    showImageSlide(slideIndex);
}

function prevImageSlide() {
    slideIndex = (slideIndex - 1 + imageSlides.length) % imageSlides.length;
    showImageSlide(slideIndex);
}

// Auto slide setiap 3 saat
if (imageSlides.length > 0) {
    showImageSlide(slideIndex);
    setInterval(nextImageSlide, 3000);
}

// Button slider
const sliderNext = document.getElementById("sliderNext");
const sliderPrev = document.getElementById("sliderPrev");

if (sliderNext) sliderNext.addEventListener("click", nextImageSlide);
if (sliderPrev) sliderPrev.addEventListener("click", prevImageSlide);


// =========================================================
// 2. PROFILE IMAGE FADE-IN
// =========================================================

window.addEventListener("load", () => {
    const img = document.querySelector(".profile-img");
    if (img) {
        setTimeout(() => {
            img.classList.add("active");
        }, 300);
    }
});


// =========================================================
// 3. MATRIX BACKGROUND
// =========================================================

const canvas = document.getElementById("matrix");
let ctx;
let drops = [];
const matrixLetters = "01<>[]{}/*-+ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function resizeMatrixCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drops = Array(Math.floor(canvas.width / 20)).fill(1);
}

function drawMatrix() {
    if (!canvas || !ctx) return;

    ctx.fillStyle = "rgba(0, 20, 50, 0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00f7ff";
    ctx.font = "20px monospace";

    drops.forEach((y, i) => {
        const text = matrixLetters[Math.floor(Math.random() * matrixLetters.length)];
        ctx.fillText(text, i * 20, y * 20);

        if (y * 20 > canvas.height && Math.random() > 0.95) drops[i] = 0;
        drops[i]++;
    });
}

if (canvas) {
    ctx = canvas.getContext("2d");
    resizeMatrixCanvas();
    window.addEventListener("resize", resizeMatrixCanvas);
    setInterval(drawMatrix, 50);
}


// =========================================================
// 4. PAGE SLIDER (NEXT / PREV PAGE)
// =========================================================

const pages = document.querySelectorAll(".page");
let currentPage = 0;

function showPage(index, direction) {
    pages.forEach((page, i) => {
        page.classList.remove("active", "slide-left", "slide-right");

        if (i === index) {
            page.classList.add("active");
            if (direction === "next") page.classList.add("slide-left");
            if (direction === "prev") page.classList.add("slide-right");
        }
    });
}

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

if (nextBtn) {
    nextBtn.addEventListener("click", () => {
        if (currentPage < pages.length - 1) {
            currentPage++;
            showPage(currentPage, "next");
        }
    });
}

if (prevBtn) {
    prevBtn.addEventListener("click", () => {
        if (currentPage > 0) {
            currentPage--;
            showPage(currentPage, "prev");
        }
    });
}
