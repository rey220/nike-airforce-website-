document.documentElement.classList.add("js-animations");

var since = document.querySelector(".line-since");
var sinceWord = since.textContent;
var typeEl = document.createElement("span");
var cursor = document.createElement("span");
cursor.className = "cur";
since.textContent = "";
since.appendChild(typeEl);
since.appendChild(cursor);

function typeLoop() {
    var i = 0;
    function type() {
        if (i <= sinceWord.length) {
            typeEl.textContent = sinceWord.slice(0, i);
            i++;
            setTimeout(type, 140);
        } else {
            setTimeout(erase, 5000);
        }
    }
    function erase() {
        if (i > 0) {
            i--;
            typeEl.textContent = sinceWord.slice(0, i);
            setTimeout(erase, 70);
        } else {
            setTimeout(typeLoop, 900);
        }
    }
    type();
}

var year = document.querySelector(".line-year");
var yearTarget = year.textContent;

function scrambleLoop() {
    var locked = 0;
    function frame() {
        var out = "";
        for (var k = 0; k < yearTarget.length; k++) {
            out += (k < locked) ? yearTarget[k] : Math.floor(Math.random() * 10);
        }
        year.textContent = out;
        if (locked < yearTarget.length) {
            locked++;
            setTimeout(frame, 160);
        } else {
            setTimeout(scrambleLoop, 5000);
        }
    }
    frame();
}

var forever = document.querySelector(".line-forever");
var letters = forever.textContent.split("");
forever.innerHTML = letters.map(function (letter, index) {
    return '<span style="animation-delay:' + (index * 0.07) + 's">' + letter + '</span>';
}).join("") + '<span class="sweep"></span>';

function foreverLoop() {
    forever.classList.remove("sweeping");
    void forever.offsetWidth;
    forever.classList.add("sweeping");
    setTimeout(foreverLoop, 6000);
}

var desc = document.querySelector(".hero-desc");
var words = desc.textContent.trim().split(" ");
desc.innerHTML = words.map(function (word, index) {
    return '<span class="w" style="transition-delay:' + (index * 0.09) + 's">' + word + '</span>';
}).join(" ") + '<span class="bar"></span>';

function focusLoop() {
    desc.classList.remove("off");
    desc.classList.remove("on");
    void desc.offsetWidth;
    desc.classList.add("on");
    setTimeout(function () {
        desc.classList.add("off");
        setTimeout(focusLoop, 800);
    }, 6000);
}

typeLoop();
scrambleLoop();
foreverLoop();
focusLoop();

var shoeStage = document.getElementById("shoeStage");
if (shoeStage) {
    var shoeTrack = document.getElementById("shoeTrack");
    var shoeCaption = document.getElementById("shoeCaption");
    var shoeDots = Array.prototype.slice.call(document.querySelectorAll(".shoe-dot"));
    var shoeSlides = Array.prototype.slice.call(document.querySelectorAll(".shoe-slide"));
    var shoeCount = shoeSlides.length;
    var shoeIndex = 0;
    var shoeTimer = null;
    var shoeClone = shoeSlides[0].cloneNode(true);
    shoeClone.setAttribute("aria-hidden", "true");
    shoeTrack.appendChild(shoeClone);
    function shoeCaptionShow(realIndex) {
        shoeCaption.style.opacity = 0;
        setTimeout(function () {
            shoeCaption.textContent = shoeSlides[realIndex].dataset.name + " — " + shoeSlides[realIndex].dataset.price;
            shoeCaption.style.opacity = 1;
        }, 150);
        shoeDots.forEach(function (d, k) {
            d.classList.toggle("is-active", k === realIndex);
        });
    }
    function shoeSnapTo(realIndex) {
        shoeTrack.style.transition = "none";
        shoeTrack.style.transform = "translateX(-" + (realIndex * 100) + "%)";
        void shoeTrack.offsetWidth;
        shoeTrack.style.transition = "";
        shoeIndex = realIndex;
    }
    function shoeShow(i) {
        if (i === shoeCount) {
            shoeIndex = shoeCount;
            shoeTrack.style.transform = "translateX(-" + (shoeCount * 100) + "%)";
            shoeCaptionShow(0);
            setTimeout(function () {
                if (shoeIndex === shoeCount) {
                    shoeSnapTo(0);
                }
            }, 700);
            return;
        }
        shoeIndex = (i + shoeCount) % shoeCount;
        shoeTrack.style.transform = "translateX(-" + (shoeIndex * 100) + "%)";
        shoeCaptionShow(shoeIndex);
    }
    function shoeNext() {
        if (shoeIndex === shoeCount) {
            return;
        }
        shoeShow(shoeIndex + 1);
    }
    function shoeStart() {
        shoeStop();
        shoeTimer = setInterval(shoeNext, 1800);
    }
    function shoeStop() {
        if (shoeTimer) {
            clearInterval(shoeTimer);
            shoeTimer = null;
        }
    }
    shoeTrack.addEventListener("transitionend", function (e) {
        if (e.target === shoeTrack && e.propertyName === "transform" && shoeIndex === shoeCount) {
            shoeSnapTo(0);
        }
    });
    shoeStage.addEventListener("mouseenter", shoeStart);
    shoeStage.addEventListener("mouseleave", function () {
        shoeStop();
        if (shoeIndex !== shoeCount) {
            shoeShow(0);
        }
    });
    shoeDots.forEach(function (d) {
        d.addEventListener("click", function () {
            shoeStop();
            if (shoeIndex === shoeCount) {
                shoeSnapTo(0);
            }
            shoeShow(+d.dataset.slide);
        });
    });
    shoeStage.addEventListener("click", function (e) {
        if (e.target.closest(".shoe-dot")) {
            return;
        }
        shoeNext();
    });
}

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
