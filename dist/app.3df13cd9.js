const ctx = document.getElementById("graph").getContext("2d");
console.log(ctx);
const sampleData = {
    labels: [
        '0',
        '1',
        '2',
        '3',
        '4',
        '5',
        '6'
    ],
    datasets: [
        {
            label: 'Velocity',
            data: [
                0,
                2,
                4,
                6,
                5,
                3,
                2
            ],
            borderColor: 'blue',
            fill: false,
            tension: 0.2
        }
    ]
};
console.log("hello i am live. ");
const motionChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: sampleData.labels,
        datasets: sampleData.datasets
    },
    options: {
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Time (s)'
                }
            },
            y: {
                title: {
                    display: true,
                    text: 'Velocity (m/s)'
                }
            }
        }
    }
});

//# sourceMappingURL=app.3df13cd9.js.map
