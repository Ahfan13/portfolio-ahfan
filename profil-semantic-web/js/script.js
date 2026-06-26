// =========================
// PORTFOLIO AHFAN
// =========================

console.log("Portfolio Ahfan berhasil dimuat");

// =========================
// AOS Animation
// =========================

AOS.init({
    duration: 1000,
    once: true
});

// =========================
// Navbar Effect Saat Scroll
// =========================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.background =
        "rgba(13,110,253,0.98)";

        navbar.style.boxShadow =
        "0 5px 20px rgba(0,0,0,.15)";

    } else {

        navbar.style.background =
        "rgba(13,110,253,.95)";

        navbar.style.boxShadow =
        "none";
    }

});

// =========================
// Active Menu
// =========================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.offsetHeight;

        if (
            pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight
        ) {
            current =
            section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});

// =========================
// Typing Effect
// =========================

const typingElement =
document.querySelector(".typing");

const texts = [
    "Mahasiswa Ilmu Komputer",
    "Web Developer",
    "Cloud Computing Enthusiast",
    "Laravel Developer"
];

let textIndex = 0;
let charIndex = 0;

function typeText() {

    if (!typingElement) return;

    if (
        charIndex <
        texts[textIndex].length
    ) {

        typingElement.textContent +=
        texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeText, 80);

    } else {

        setTimeout(eraseText, 1500);
    }

}

function eraseText() {

    if (
        charIndex > 0
    ) {

        typingElement.textContent =
        texts[textIndex].substring(
            0,
            charIndex - 1
        );

        charIndex--;

        setTimeout(eraseText, 40);

    } else {

        textIndex++;

        if (
            textIndex >= texts.length
        ) {
            textIndex = 0;
        }

        setTimeout(typeText, 300);
    }

}

document.addEventListener(
    "DOMContentLoaded",
    () => {

        if (typingElement) {
            typeText();
        }

    }
);

// =========================
// Scroll To Top Button
// =========================

const scrollBtn =
document.createElement("button");

scrollBtn.innerHTML =
'<i class="bi bi-arrow-up"></i>';

scrollBtn.classList.add(
    "scroll-top"
);

document.body.appendChild(
    scrollBtn
);

window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 300
        ) {

            scrollBtn.classList.add(
                "show"
            );

        } else {

            scrollBtn.classList.remove(
                "show"
            );
        }

    }
);

scrollBtn.addEventListener(
    "click",
    () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);

// =========================
// Fade In Animation
// =========================

const observer =
new IntersectionObserver(
(entries) => {

    entries.forEach(entry => {

        if (
            entry.isIntersecting
        ) {

            entry.target.classList.add(
                "show-card"
            );

        }

    });

},
{
    threshold: 0.15
});

document
.querySelectorAll(
".card, .skill-box, .project-card"
)
.forEach(el => {

    observer.observe(el);

});

// =========================
// Welcome Animation
// =========================

window.addEventListener(
    "load",
    () => {

        document.body.style.opacity =
        "0";

        setTimeout(() => {

            document.body.style.transition =
            "opacity .8s ease";

            document.body.style.opacity =
            "1";

        }, 100);

    }
);

// =========================
// Tahun Footer Otomatis
// =========================

const footer =
document.querySelector("footer");

if (footer) {

    footer.innerHTML +=
    `<p class="mt-2">
        © ${new Date().getFullYear()} Ahfan
    </p>`;
}