// ===== CISEC PBU — Chart.js Configuration =====

Chart.defaults.color = "#94a3b8";
Chart.defaults.font.family = '-apple-system, "Segoe UI", system-ui, sans-serif';

function initCharts() {
  const gridColor = "rgba(51, 65, 85, 0.6)";

  // ===== BAR CHART — LOI & MOU per Tahun =====
  const barData = getChartDataByYear();
  const barCtx = document.getElementById("barChart").getContext("2d");

  new Chart(barCtx, {
    type: "bar",
    data: {
      labels: barData.years,
      datasets: [
        {
          label: "LOI",
          data: barData.loiCounts,
          backgroundColor: "rgba(139, 92, 246, 0.7)",
          borderColor: "rgba(139, 92, 246, 1)",
          borderWidth: 1,
          borderRadius: 5,
          borderSkipped: false
        },
        {
          label: "MOU",
          data: barData.mouCounts,
          backgroundColor: "rgba(59, 130, 246, 0.7)",
          borderColor: "rgba(59, 130, 246, 1)",
          borderWidth: 1,
          borderRadius: 5,
          borderSkipped: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: "top",
          labels: {
            color: "#e2e8f0",
            padding: 16,
            font: { size: 12 },
            usePointStyle: true,
            pointStyle: "circle"
          }
        },
        tooltip: {
          backgroundColor: "#1e293b",
          borderColor: "#334155",
          borderWidth: 1,
          titleColor: "#e2e8f0",
          bodyColor: "#94a3b8",
          padding: 10
        }
      },
      scales: {
        x: {
          grid: { color: gridColor },
          ticks: { color: "#94a3b8" },
          border: { color: gridColor }
        },
        y: {
          beginAtZero: true,
          grid: { color: gridColor },
          ticks: {
            color: "#94a3b8",
            stepSize: 1,
            callback: val => Number.isInteger(val) ? val : null
          },
          border: { color: gridColor }
        }
      }
    }
  });

  // ===== DOUGHNUT CHART — Taburan Status =====
  const statusData = getChartDataByStatus();
  const doughnutCtx = document.getElementById("doughnutChart").getContext("2d");

  new Chart(doughnutCtx, {
    type: "doughnut",
    data: {
      labels: statusData.labels,
      datasets: [
        {
          data: statusData.counts,
          backgroundColor: [
            "rgba(16, 185, 129, 0.75)",
            "rgba(239, 68, 68, 0.75)",
            "rgba(245, 158, 11, 0.75)"
          ],
          borderColor: [
            "rgba(16, 185, 129, 1)",
            "rgba(239, 68, 68, 1)",
            "rgba(245, 158, 11, 1)"
          ],
          borderWidth: 1.5,
          hoverOffset: 8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      cutout: "65%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: "#e2e8f0",
            padding: 16,
            font: { size: 12 },
            usePointStyle: true,
            pointStyle: "circle"
          }
        },
        tooltip: {
          backgroundColor: "#1e293b",
          borderColor: "#334155",
          borderWidth: 1,
          titleColor: "#e2e8f0",
          bodyColor: "#94a3b8",
          padding: 10,
          callbacks: {
            label: function(ctx) {
              const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
              const pct = ((ctx.parsed / total) * 100).toFixed(1);
              return ` ${ctx.label}: ${ctx.parsed} (${pct}%)`;
            }
          }
        }
      }
    }
  });
}
