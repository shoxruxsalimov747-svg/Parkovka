// dashboard.js

document.addEventListener('DOMContentLoaded', () => {

    // 1. Statistik ma'lumotlarni simulyatsiya qilish
    const getDashboardData = () => {
        return {
            totalRevenue: 45000000 + Math.floor(Math.random() * 5000000), // 45-50mln
            currentOccupancy: 35, // Hozirgi band joylar
            totalSpots: 50,
            newCustomers: 120 + Math.floor(Math.random() * 30),
            avgDuration: (2.5 + Math.random()).toFixed(1),
            // Grafika ma'lumotlari (soatlik bandlik)
            occupancyHistory: [3, 5, 10, 15, 20, 25, 30, 35, 32, 28, 15, 8] // 12 soat
        };
    };

    const data = getDashboardData();

    // 2. Stat Kartochkalarni Yangilash
    const updateStats = (data) => {
        document.getElementById('total-revenue').textContent = `${data.totalRevenue.toLocaleString('uz-UZ')} UZS`;
        
        const occupancyRate = ((data.currentOccupancy / data.totalSpots) * 100).toFixed(1);
        document.getElementById('occupancy-rate').textContent = `${occupancyRate}% (${data.currentOccupancy}/${data.totalSpots})`;
        
        document.getElementById('new-customers').textContent = data.newCustomers.toLocaleString('uz-UZ');
        document.getElementById('avg-duration').textContent = `${data.avgDuration} soat`;
    };

    updateStats(data);

    // 3. Chart.js yordamida grafikni yaratish (Simulyatsiya)
    const ctx = document.getElementById('occupancyChart').getContext('2d');

    // Chart.js uchun data va options
    const occupancyChart = new Chart(ctx, {
        type: 'bar', // Ustunli grafik
        data: {
            labels: ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
            datasets: [{
                label: 'Band Qilingan Joylar Soni',
                data: data.occupancyHistory,
                backgroundColor: 'rgba(0, 123, 255, 0.6)',
                borderColor: 'rgba(0, 123, 255, 1)',
                borderWidth: 1,
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false,
                },
                title: {
                    display: true,
                    text: 'Soatlik Bandlik Trendi (Hozirgi Kun)',
                    font: { size: 16 }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: data.totalSpots,
                    title: { display: true, text: 'Joylar soni' }
                },
                x: {
                    title: { display: true, text: 'Vaqt (Soat)' }
                }
            }
        }
    });
});