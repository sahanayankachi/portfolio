
// ===== 1. Welcome Message =====

console.log("Welcome to Sonu's Portfolio!");


// ===== 2. Smooth Scrolling =====

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// ===== 3. Scroll Reveal Animation =====

const revealElements = document.querySelectorAll(
    ".section, .project-card, .skill-card, .hero-card"
);

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// ===== 4. Active Navigation =====

const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.style.color = "#cbd5e1";

        if (link.getAttribute("href") === "#" + currentSection) {
            link.style.color = "#38bdf8";
        }
    });
});


// ===== 5. Back To Top Button =====

const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.title = "Back to top";

topButton.style.position = "fixed";
topButton.style.bottom = "25px";
topButton.style.right = "25px";
topButton.style.width = "45px";
topButton.style.height = "45px";
topButton.style.borderRadius = "50%";
topButton.style.border = "none";
topButton.style.background = "#38bdf8";
topButton.style.color = "#080b16";
topButton.style.fontSize = "25px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "1000";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
    topButton.style.display =
        window.scrollY > 300 ? "block" : "none";
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ===== 6. Footer Year =====

const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = footer.innerHTML.replace(
        "2026",
        new Date().getFullYear()
    );
}

console.log("Portfolio JavaScript loaded successfully!");
