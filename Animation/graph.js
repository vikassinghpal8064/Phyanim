import { Chart, Ticks } from "./graphData";
const ctx = document.getElementById("graph").getContext("2d");
//console.log(ctx);
const sampleData = {
  labels: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15], // Time in seconds
  datasets: [{
    label: 'Velocity',
    data: [0, 2, 4, 6, 5, 3, 2], // Example velocity (m/s)
    borderColor: '#cccccc',
    fill: false,
    tension: 0.2
  }]
};
console.log("hello i am live. ");

const motionChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: sampleData.labels, // Time
    datasets: sampleData.datasets
  },
  options: {
     responsive: false,
    maintainAspectRatio: false,
    scales: {
      x: { title: { display: true, text: 'Time (s)' ,color:'#cccccc'},
     
        ticks: {
          color: '#ff6600' // Tick label color (X-axis)
        },
        grid: {
          color: '#cccccc', // Grid line color (X-axis)
          borderColor: '#cccccc' // Axis line color (X-axis)
        }
      },
      
      y: { title: {color:'#cccccc', display: true, text: 'Velocity (m/s)' },
    ticks: {
          color: '#3399ff' // Tick label color (Y-axis)
        },
        grid: {
          color: '#dddddd', // Grid line color (Y-axis)
          borderColor: '#00cc66' // Axis line color (Y-axis)
        }  }
    }
  }
});
