// Smooth active link highlight
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", () => {
        links.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});

// Button interaction
document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Welcome to ASIF KHAN Fitness 💪🔥");
    });
});