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

if (window.matchMedia("(max-width: 600px)").matches) {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
    cards.forEach(function (card) {
        card.classList.add("card-wait");
    });
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.remove("card-wait");
                entry.target.classList.add("card-in");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.25 });
    cards.forEach(function (card) {
        observer.observe(card);
    });

    var photos = cards.map(function (card) {
        var img = card.querySelector(".card-photo img");
        var base = 0;
        if (img.classList.contains("photo-low")) {
            base = 7;
        }
        if (img.classList.contains("photo-mid")) {
            base = -22;
        }
        return { card: card, img: img, base: base };
    });
    var ticking = false;
    function parallax() {
        var vh = window.innerHeight;
        photos.forEach(function (item) {
            var rect = item.card.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > vh) {
                return;
            }
            var progress = (rect.top + rect.height / 2 - vh / 2) / vh;
            if (progress > 1) {
                progress = 1;
            }
            if (progress < -1) {
                progress = -1;
            }
            var shift = item.base + progress * 12;
            item.img.style.transform = "translateY(" + shift.toFixed(1) + "px) scale(1.08)";
        });
        ticking = false;
    }
    window.addEventListener("scroll", function () {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(parallax);
        }
    }, { passive: true });
    parallax();
}
