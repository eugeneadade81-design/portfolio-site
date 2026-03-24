document.addEventListener("DOMContentLoaded", () => {
  alert("Welcome to Eugene's Portfolio!");
});
function drawMatrixTransformation() {
  const canvas = document.getElementById("matrixCanvas");
  const ctx = canvas.getContext("2d");

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw original grid
  ctx.strokeStyle = "#ccc";
  for (let x = 0; x <= 400; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 400);
    ctx.stroke();
  }
  for (let y = 0; y <= 400; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(400, y);
    ctx.stroke();
  }

  // Apply transformation (e.g., rotation)
  ctx.translate(200, 200);
  ctx.rotate(Math.PI / 6); // 30 degrees
  ctx.fillStyle = "rgba(0, 128, 255, 0.5)";
  ctx.fillRect(-50, -50, 100, 100);
}

document.addEventListener("DOMContentLoaded", () => {
  alert("Welcome to Eugene's Portfolio!");
  drawMatrixTransformation();
});
function drawFootballChart() {
  const ctx = document.getElementById("footballChart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Team A", "Team B", "Team C"],
      datasets: [{
        label: "Win Probability (%)",
        data: [45, 35, 20],
        backgroundColor: ["#007bff", "#28a745", "#ffc107"]
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  alert("Welcome to Eugene's Portfolio!");
  drawMatrixTransformation();
  drawFootballChart();
});
