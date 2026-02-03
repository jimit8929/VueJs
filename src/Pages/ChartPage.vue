 <script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { Chart } from "chart.js/auto";
import axios from "axios";

const chartCanvas = ref(null);
const chartInstance = ref(null);

const loading = ref(false);
const error = ref(null);

async function fetchChartData() {
  loading.value = true;
  error.value = null;

  try {
    const res = await axios.get("https://dummyjson.com/products");

    const labels = res.data.products.map((p) => p.title);
    const prices = res.data.products.map((p) => p.price);

    createChart(labels, prices);
  } catch (err) {
    error.value = "Failed to load chart data";
  } finally {
    loading.value = false;
  }
}

function createChart(labels, data) {
  if (chartInstance.value) {
    chartInstance.value.destroy();
  }

  chartInstance.value = new Chart(chartCanvas.value, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Product Price",
          data,
          backgroundColor: "#42b883",
          borderRadius: 6,

        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Product Title",
          },
        },
        y: {
          title: {
            display: true,
            text: "Price ($)",
          },
          beginAtZero: true,
        },
      },
    },
  });
}

onMounted(() => {
  fetchChartData();
});

onBeforeUnmount(() => {
  if (chartInstance.value) {
    chartInstance.value.destroy();
  }
});
</script>

<template>
  <div class="chart-page">
    <h2>Sales Chart</h2>

    <div v-if="loading">
      Loading Chart Data...
    </div>
    <div v-if="error">
      {{ error }}
    </div>

    <div style="height: 400px">
      <canvas ref="chartCanvas" />
    </div>
  </div>
</template>






