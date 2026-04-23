document.addEventListener('DOMContentLoaded', () => {
    const reservationData = JSON.parse(localStorage.getItem('lastReservation'));

    if (reservationData) {
        document.getElementById('receipt-id').textContent = reservationData.id;
        document.getElementById('receipt-spot-id').textContent = reservationData.spotId;
        document.getElementById('receipt-car-number').textContent = reservationData.carNumber;
        document.getElementById('receipt-start-time').textContent = reservationData.startTime;
        document.getElementById('receipt-duration').textContent = `${reservationData.duration} soat`;
        document.getElementById('receipt-method').textContent = reservationData.method.toUpperCase();
        document.getElementById('receipt-total-price').textContent = `${parseInt(reservationData.price).toLocaleString('uz-UZ')} UZS`;
        
        // Bron ma'lumotlarini tozalash
        localStorage.removeItem('lastReservation'); 

    } else {
        alert("Chek ma'lumotlari topilmadi.");
        window.location.href = 'index.html';
    }
});