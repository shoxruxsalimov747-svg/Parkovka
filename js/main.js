// main.js

document.addEventListener('DOMContentLoaded', () => {
    const parkingGrid = document.getElementById('parking-grid');
    const availableCountEl = document.getElementById('available-count');
    const occupiedCountEl = document.getElementById('occupied-count');

    /**
     * Parkovka joylarini DOM ga joylashtirish
     * @param {Array<Object>} spots - Parkovka joylari ma'lumotlari
     */
    const renderParkingMap = (spots) => {
        parkingGrid.innerHTML = ''; // Eski ma'lumotlarni tozalash
        let availableCount = 0;
        let occupiedCount = 0;

        spots.forEach(spot => {
            const spotEl = document.createElement('div');
            spotEl.className = `parking-spot ${spot.status}`;
            spotEl.dataset.spotId = spot.id;

            // Ikonka va matn
            let icon;
            let text;
            if (spot.status === 'available') {
                icon = '<i class="fas fa-check-circle"></i>';
                text = 'BO\'SH';
                availableCount++;
            } else if (spot.status === 'occupied') {
                icon = '<i class="fas fa-car"></i>';
                text = 'BAND';
                occupiedCount++;
            } else if (spot.status === 'reserved') {
                icon = '<i class="fas fa-bookmark"></i>';
                text = 'BRON';
            }

            spotEl.innerHTML = `
                ${icon}
                <span>${spot.id}</span>
                <small>${text}</small>
            `;

            // Joyni bosish (event listener)
            spotEl.addEventListener('click', () => handleSpotClick(spot));

            parkingGrid.appendChild(spotEl);
        });

        // Status ma'lumotlarini yangilash
        availableCountEl.textContent = availableCount;
        occupiedCountEl.textContent = occupiedCount;
    };

    /**
     * Parkovka joyini bosish funksiyasi
     * @param {Object} spot - Bosilgan joy ma'lumotlari
     */
    const handleSpotClick = (spot) => {
        if (spot.status === 'available') {
            const confirmBooking = confirm(`Siz ${spot.id} joyini bron qilmoqchimisiz?`);
            if (confirmBooking) {
                // Foydalanuvchini bron sahifasiga yo'naltirish
                window.location.href = `reservation.html?spot=${spot.id}`;
            }
        } else if (spot.status === 'reserved') {
             alert(`Diqqat: ${spot.id} joyi allaqachon bron qilingan.`);
        } else {
            alert(`${spot.id} joyi band. Iltimos, boshqa joy tanlang.`);
        }
    };

    /**
     * Asosiy ma'lumotlarni yuklash va yangilash (Polling)
     */
    const init = async () => {
        try {
            const parkingSpots = await getParkingData();
            renderParkingMap(parkingSpots);

            // Har 10 soniyada ma'lumotlarni yangilash (Real-time simulyatsiyasi)
            // setTimeout(init, 10000); 

        } catch (error) {
            console.error("Parkovka ma'lumotlarini olishda xato:", error);
            parkingGrid.innerHTML = '<p class="error-message">Ma\'lumotlarni yuklab bo\'lmadi.</p>';
        }
    };

    // Tizimni ishga tushirish
    init();
});