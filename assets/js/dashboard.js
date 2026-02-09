const ctx = document.getElementById('salesChart');

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{
            label: 'Sales',
            data: [1200, 1900, 3000, 2500, 2200],
            backgroundColor: '#6a3eea'
        }]
    },
    options: {
        responsive: true
    }
});
