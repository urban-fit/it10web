
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

function closeMenu() {

    sidebar.classList.remove("open");

    menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

    menuToggle.setAttribute("aria-expanded", "false");

}

menuToggle.addEventListener("click", function () {

    sidebar.classList.toggle("open");

    const isOpen = sidebar.classList.contains("open");

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// =====================================
// ACTIVE NAVIGATION
// =====================================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        link.classList.add("active");

        closeMenu();

    });

});


// =====================================
// ACTIVE NAVIGATION WHILE SCROLLING
// =====================================

const sections = document.querySelectorAll("main section[id]");

function updateNavigation() {

    let currentSection = "home";
    const marker = window.innerHeight * 0.35;

    sections.forEach(function (section) {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop <= marker) {

            currentSection = section.id;

        }

    });

    const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

    if (atPageBottom) {

        currentSection = "contact";

    }

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateNavigation);

updateNavigation();


// =====================================
// CLOSE SIDEBAR WHEN CLICKING OUTSIDE
// =====================================

document.addEventListener("click", function (event) {

    if (
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        closeMenu();

    }

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeMenu();

    }

});


// =====================================
// PORTFOLIO PROJECT FILTER
// =====================================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(function (project) {

            const category = project.dataset.category;

            if (
                filter === "all" ||
                filter === category
            ) {

                project.classList.remove("hide");

            } else {

                project.classList.add("hide");

            }

        });

    });

});


// =====================================
// ANIMATED SKILL PROGRESS BARS
// =====================================

const skillsSection =
    document.getElementById("skills");

const progressBars =
    document.querySelectorAll(".progress");

const skillsObserver = new IntersectionObserver(

    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                progressBars.forEach(function (bar) {

                    bar.style.width = bar.dataset.width;

                });

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.2
    }

);

skillsObserver.observe(skillsSection);


// =====================================
// BACK TO TOP BUTTON
// =====================================

const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =====================================
// AUTOMATIC COPYRIGHT YEAR
// =====================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =====================================
// MISSING IMAGE PLACEHOLDER
// =====================================

const projectImages =
    document.querySelectorAll(".project-image img");

projectImages.forEach(function (img) {

    function showPlaceholder() {

        const parent = img.parentElement;

        img.style.display = "none";

        parent.style.fontSize = "45px";

        parent.style.color = "#faa410";

        if (!parent.querySelector(".placeholder-icon")) {

            const icon = document.createElement("i");

            icon.className =
                "fa-solid fa-laptop-code placeholder-icon";

            parent.appendChild(icon);

        }

    }

    img.addEventListener("error", showPlaceholder);

    if (img.complete && img.naturalWidth === 0) {

        showPlaceholder();

    }

});