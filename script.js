
/* =================================
   WINTER WONDERLAND JAVASCRIPT
================================= */

// ❄️ SNOW ANIMATION

const snow = document.getElementById("snow");

function createSnow() {
    const flake = document.createElement("div");

    flake.className = "snowflake";
    flake.innerHTML = "❄";

    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = Math.random() * 15 + 10 + "px";
    flake.style.opacity = Math.random() * 0.8 + 0.2;
    flake.style.animationDuration = Math.random() * 5 + 4 + "s";

    snow.appendChild(flake);

    setTimeout(() => {
        flake.remove();
    }, 9000);
}

setInterval(createSnow, 120);


// ✨ MAGICAL SPARKLES

const sparkleContainer = document.getElementById("sparkles");

function createSparkle() {
    const star = document.createElement("div");

    star.className = "sparkle";
    star.innerHTML = Math.random() > 0.5 ? "✦" : "✨";

    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.fontSize = Math.random() * 20 + 10 + "px";

    sparkleContainer.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 2000);
}

setInterval(createSparkle, 250);


// 🎁 INTERACTIVE GIFTS

const gifts = [
    {
        icon: "❤️",
        title: "Gift of Love",
        message: "You deserve endless love, beautiful friendships and people who make your heart smile. May love surround you every day!"
    },

    {
        icon: "🌟",
        title: "Gift of Happiness",
        message: "May your life be filled with laughter, sunshine, wonderful memories and countless reasons to smile. Stay happy!"
    },

    {
        icon: "✨",
        title: "Gift of Dreams",
        message: "Never stop dreaming! May you find the courage to follow your dreams and turn every beautiful wish into reality."
    }
];

function openGift(index) {

    const gift = gifts[index];

    document.getElementById("popup-icon").innerHTML = gift.icon;

    document.getElementById("popup-title").innerText = gift.title;

    document.getElementById("popup-message").innerText = gift.message;

    document.getElementById("popup").classList.add("show");

    // Celebration sparkles
    for (let i = 0; i < 20; i++) {
        setTimeout(createSparkle, i * 80);
    }
}


// ❤️ CHRISTMAS WISH POPUP

function showWish() {

    document.getElementById("popup-icon").innerHTML = "🎄";

    document.getElementById("popup-title").innerText = "Merry Christmas!";

    document.getElementById("popup-message").innerText =
        "May this magical Christmas bring peace to your heart, happiness to your home and endless blessings to your life. Keep shining and spreading love! ❤️";

    document.getElementById("popup").classList.add("show");

    for (let i = 0; i < 30; i++) {
        setTimeout(createSparkle, i * 80);
    }
}


// CLOSE POPUP

function closePopup() {
    document.getElementById("popup").classList.remove("show");
}


// CLOSE WHEN CLICKING OUTSIDE

document.getElementById("popup").addEventListener("click", function(event) {

    if (event.target === this) {
        closePopup();
    }

});


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closePopup();
    }

});


// 🎅 CHRISTMAS WELCOME MESSAGE

console.log("🎄 Welcome to Winter Wonderland!");
console.log("❄️ Let the Christmas magic begin!");
