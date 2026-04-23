// parkingData.js

/**
 * Avtoturargoh joylarini simulyatsiya qilish (API dan keladigan ma'lumot)
 * @returns {Promise<Array<Object>>} Parkovka joylari ro'yxati
 */
const getParkingData = async () => {
    // API chaqiruvi simulyatsiyasi (real time ma'lumot)
    return new Promise(resolve => {
        setTimeout(() => {
            const totalSpots = 50;
            const data = [];
            for (let i = 1; i <= totalSpots; i++) {
                const isOccupied = Math.random() < 0.4; // 40% band
                const isReserved = !isOccupied && Math.random() < 0.1; // Bo'sh joylarning 10% bron qilingan

                let status;
                if (isOccupied) {
                    status = 'occupied';
                } else if (isReserved) {
                    status = 'reserved';
                } else {
                    status = 'available';
                }

                data.push({
                    id: `A-${String(i).padStart(2, '0')}`, // Misol: A-01, A-02
                    status: status, // 'available', 'occupied', 'reserved'
                    type: 'standard',
                    location: 'A qism',
                });
            }
            resolve(data);
        }, 500); // 500ms kechikish bilan API chaqiruvini simulyatsiya qilish
    });
};