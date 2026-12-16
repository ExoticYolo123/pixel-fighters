const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Grond tekenen
ctx.fillStyle = "#555";
ctx.fillRect(0, 480, 960, 60);

// Speler 1 tekenen
ctx.fillStyle = "red";
ctx.fillRect(150, 380, 50, 100);

// Speler 2 tekenen
ctx.fillStyle = "blue";
ctx.fillRect(760, 380, 50, 100);
