// =======================
// Creeper Face Hover Effect
// =======================
const creeperImg = document.getElementById("creeper");

if (creeperImg) {
    creeperImg.addEventListener("mouseover", () => {
        creeperImg.style.transform = "scale(1.2)";
        creeperImg.style.transition = "0.3s";
    });

    creeperImg.addEventListener("mouseout", () => {
        creeperImg.style.transform = "scale(1)";
    });
}

// =======================
// Night / Day Toggle
// =======================
const toggleBtn = document.getElementById("toggle-mode");
const body = document.body;

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        body.classList.toggle("night");
        if (body.classList.contains("night")) {
            toggleBtn.innerText = "☀️ Day Mode";
        } else {
            toggleBtn.innerText = "🌙 Night Mode";
        }
    });
}

// =======================
// Floating Bees Animation
// =======================
const bees = document.querySelectorAll(".bee");

bees.forEach((bee) => {
    let x = 0;
    let direction = 1;

    setInterval(() => {
        x += direction * 2;
        bee.style.transform = `translateX(${x}px)`;
        if (x > 50 || x < -50) direction *= -1;
    }, 100);
});
