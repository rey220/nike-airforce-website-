document.documentElement.classList.add("js-animations");

var navToggle = document.getElementById("navToggle");
var topnav = document.getElementById("topnav");
if (navToggle && topnav) {
    function navClose() {
        topnav.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
    }
    navToggle.addEventListener("click", function () {
        var open = topnav.classList.toggle("nav-open");
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
        navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    Array.prototype.slice.call(topnav.querySelectorAll(".nav-links a")).forEach(function (link) {
        link.addEventListener("click", navClose);
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            navClose();
        }
    });
    document.addEventListener("click", function (e) {
        if (!topnav.contains(e.target)) {
            navClose();
        }
    });
    window.addEventListener("resize", function () {
        if (window.innerWidth > 600) {
            navClose();
        }
    });
}

Array.prototype.slice.call(document.querySelectorAll(".about-headline")).forEach(function (headline) {
    Array.prototype.slice.call(headline.children).forEach(function (line, lineIndex) {
        var text = line.textContent;
        line.textContent = "";
        text.split("").forEach(function (ch, i) {
            var span = document.createElement("span");
            span.className = "ch";
            span.style.setProperty("--d", (lineIndex * 0.35 + i * 0.045) + "s");
            span.textContent = ch === " " ? "\u00A0" : ch;
            line.appendChild(span);
        });
    });
});

var eyebrowText = document.getElementById("eyebrowText");
if (eyebrowText) {
    var eyebrowWord = "OUR STORY";
    function typeEyebrow() {
        var i = 0;
        eyebrowText.textContent = "";
        var timer = setInterval(function () {
            i++;
            eyebrowText.textContent = eyebrowWord.slice(0, i);
            if (i >= eyebrowWord.length) {
                clearInterval(timer);
            }
        }, 110);
    }
    typeEyebrow();
}

var aboutSlides = Array.prototype.slice.call(document.querySelectorAll(".about-slide"));
if (aboutSlides.length) {
    var aboutIndex = 0;
    aboutSlides[0].classList.add("is-active");
    setInterval(function () {
        aboutSlides[aboutIndex].classList.remove("is-active");
        aboutIndex = (aboutIndex + 1) % aboutSlides.length;
        aboutSlides[aboutIndex].classList.add("is-active");
        if (eyebrowText) {
            typeEyebrow();
        }
    }, 7000);
}
