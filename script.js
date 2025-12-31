document.addEventListener('DOMContentLoaded', function() {
    // --- 1. Xử lý Nhạc (Tinh chỉnh UX) ---
    const music = document.getElementById('party-music');
    const toggleMusicButton = document.getElementById('toggle-music');
    const musicIcon = document.getElementById('music-icon');
    const musicText = document.getElementById('music-text');
    let isPlaying = false;

    if (toggleMusicButton && music) {
        // Đặt âm lượng vừa phải khi bắt đầu
        music.volume = 0.6;

        toggleMusicButton.addEventListener('click', function() {
            if (isPlaying) {
                music.pause();
                musicIcon.textContent = '🎵';
                musicText.textContent = 'Bật Nhạc Hội';
                toggleMusicButton.classList.remove('playing');
            } else {
                music.play().catch(error => {
                    console.warn("Autoplay prevented:", error);
                    alert("Vui lòng chạm nhẹ lần nữa để âm nhạc vang lên!");
                });
                musicIcon.textContent = '🔇';
                musicText.textContent = 'Tắt Nhạc';
                toggleMusicButton.classList.add('playing');
            }
            isPlaying = !isPlaying;
        });
    }

    // --- 2. Hiệu ứng "Bụi Vàng Rơi" (Premium Gold Dust) ---
    // Thay vì sao hay tim, ta dùng các hạt bụi vàng lấp lánh
    const dustContainer = document.querySelector('.gold-dust-container');

    function createGoldDust() {
        const particle = document.createElement('div');
        particle.classList.add('gold-particle');

        // Kích thước ngẫu nhiên (nhỏ và tinh tế)
        const size = Math.random() * 4 + 2 + 'px';
        particle.style.width = size;
        particle.style.height = size;

        // Vị trí xuất phát ngẫu nhiên theo chiều ngang
        particle.style.left = Math.random() * 100 + 'vw';

        // Thời gian rơi và độ trễ ngẫu nhiên để tạo cảm giác tự nhiên
        const duration = Math.random() * 5 + 8 + 's'; // Rơi chậm (8-13s)
        particle.style.animationDuration = duration;
        particle.style.animationDelay = Math.random() * 2 + 's';

        dustContainer.appendChild(particle);

        // Tự động dọn dẹp DOM sau khi rơi xong
        particle.addEventListener('animationend', () => {
            particle.remove();
        });
    }

    // Tạo hạt liên tục nhưng không quá dày đặc
    let dustInterval = setInterval(createGoldDust, 250);

    // Tối ưu hiệu năng: Giảm tần suất khi tab không hoạt động
    document.addEventListener("visibilitychange", function() {
        if (document.hidden) {
            clearInterval(dustInterval);
        } else {
            dustInterval = setInterval(createGoldDust, 250);
        }
    });
});