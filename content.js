(function() {
    let overlay = null;
    let isHoldingAlt = false;

    function createOverlay() {
        if (overlay) return;
        overlay = document.createElement('div');
        overlay.id = 'yt-speed-overlay';
        overlay.innerHTML = '1.0<span>x</span>';
        document.body.appendChild(overlay);
    }

    function updateSpeed(event) {
        if (!isHoldingAlt) return;

        const video = document.querySelector('video');
        if (!video) return;

        const width = window.innerWidth;
        const x = event.clientX;
        let speed = 1.0;

        if (x <= width / 2) {
            // Left half: 0.1 to 2.0
            speed = 0.1 + (2.0 - 0.1) * (x / (width / 2));
        } else {
            // Right half: 2.0 to 8.0
            speed = 2.0 + (8.0 - 2.0) * ((x - width / 2) / (width / 2));
        }

        speed = Math.round(speed * 10) / 10; // Round to 1 decimal place
        
        // Safety bounds
        speed = Math.max(0.1, Math.min(8.0, speed));

        video.playbackRate = speed;
        
        if (overlay) {
            overlay.innerHTML = `${speed.toFixed(1)}<span>x</span>`;
            overlay.classList.add('active');
        }
    }

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Alt') {
            isHoldingAlt = true;
            createOverlay();
        }
    });

    window.addEventListener('keyup', (e) => {
        if (e.key === 'Alt') {
            isHoldingAlt = false;
            if (overlay) {
                overlay.classList.remove('active');
            }
        }
    });

    window.addEventListener('mousemove', updateSpeed);

    console.log('YouTube Mouse Speed Tracker loaded!');
})();
