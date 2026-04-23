// reservation.js

const HOURLY_RATE = 5000; // Soatlik narx (UZS)

document.addEventListener('DOMContentLoaded', () => {
    const spotIdInput = document.getElementById('spot-id');
    const durationSelect = document.getElementById('duration');
    const totalPriceEl = document.getElementById('total-price');
    const bookBtn = document.getElementById('book-btn');
    const paymentOptions = document.querySelectorAll('.payment-option');

    // 1. URL dan Joy ID sini olish
    const urlParams = new URLSearchParams(window.location.search);
    const selectedSpotId = urlParams.get('spot');

    if (selectedSpotId) {
        spotIdInput.value = selectedSpotId;
    } else {
        spotIdInput.value = 'Joy tanlanmagan';
        alert("Iltimos, avval Xarita sahifasida joy tanlang.");
        bookBtn.disabled = true;
    }

    // 2. Narxni hisoblash va yangilash
    const updatePrice = () => {
        const duration = parseInt(durationSelect.value);
        let rate = HOURLY_RATE;

        // 24 soatlik chegirma
        if (duration === 24) {
            rate = HOURLY_RATE * 24 * 0.8; // 20% chegirma
        } else {
            rate = HOURLY_RATE * duration;
        }

        totalPriceEl.textContent = `${rate.toLocaleString('uz-UZ')} UZS`;
        totalPriceEl.dataset.price = rate;
    };

    durationSelect.addEventListener('change', updatePrice);
    updatePrice(); // Sahifa yuklanganda birinchi hisoblash

    // 3. To'lov usulini tanlash
    let selectedMethod = 'payme';
    paymentOptions.forEach(option => {
        option.addEventListener('click', () => {
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            selectedMethod = option.dataset.method;
        });
    });

    // 4. Bronni Tasdiqlash va To'lovni Simulyatsiya Qilish
    bookBtn.addEventListener('click', () => {
        const carNumber = document.getElementById('car-number').value.trim();
        const duration = durationSelect.value;
        const totalPrice = totalPriceEl.dataset.price;

        if (!carNumber || carNumber.length < 5) {
            alert("Iltimos, avtomobil raqamini to'g'ri kiriting.");
            return;
        }

        bookBtn.disabled = true;
        bookBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> To\'lanmoqda...';

        // 5. To'lov simulyatsiyasi (Asenkron operatsiya)
        setTimeout(() => {
            console.log(`To'lov amalga oshirildi: ${totalPrice} UZS orqali ${selectedMethod}`);
            
            // Muvaffaqiyatli bron qilish ma'lumotlari
            const reservationDetails = {
                id: Math.random().toString(36).substr(2, 9).toUpperCase(),
                spotId: selectedSpotId,
                carNumber: carNumber,
                startTime: new Date().toLocaleTimeString('uz-UZ'),
                duration: duration,
                price: totalPrice,
                method: selectedMethod
            };

            // Chek sahifasiga yo'naltirish
            localStorage.setItem('lastReservation', JSON.stringify(reservationDetails));
            window.location.href = 'receipt.html';

        }, 2000); // 2 soniya kechikish (To'lov jarayoni)
    });
});