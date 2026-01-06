document.addEventListener("DOMContentLoaded", () => {
    // ১. টার্গেট ডেট (৭ জানুয়ারি ২০২৬, রাত ১২টা)
    const TARGET_DATE = new Date("Jan 7, 2026 00:00:00").getTime();

    // এলিমেন্ট সিলেকশন
    const startButton = document.getElementById("start-button");
    const welcomeScreen = document.getElementById("welcome-screen");
    const timerScreen = document.getElementById("timer-screen");
    const candleBox = document.getElementById("candle-box");
    const birthdayScreen = document.getElementById("birthday-screen");
    const flame = document.getElementById("main-flame");
    const audio = document.getElementById("birthday-audio");

    // ২. স্টার্ট বাটন ক্লিক লজিক
    startButton.addEventListener("click", () => {
        switchScreen(welcomeScreen, timerScreen);
        startCountdown();
    });

    // ৩. টাইমার লজিক
    function startCountdown() {
        const countdownInterval = setInterval(() => {
            const now = new Date().getTime();
            const distance = TARGET_DATE - now;

            // সময় হিসাব
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // HTML আপডেট
            document.getElementById("days").innerText = String(days).padStart(2, "0");
            document.getElementById("hours").innerText = String(hours).padStart(2, "0");
            document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
            document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");

            // সময় শেষ হলে
            if (distance < 0) {
                clearInterval(countdownInterval);
                showCakeStep(); 
            }
        }, 1000);
    }

    // ৪. কেক এবং মোমবাতি দেখানোর ধাপ
    function showCakeStep() {
        timerScreen.classList.add("hidden");
        candleBox.classList.remove("hidden");
        candleBox.classList.add("active");
        
        // হার্ট রেইন শুরু
        createHeartRain(); 

        // ক্লিক বা টাচ করলে মোমবাতি নিভবে
        candleBox.addEventListener("click", blowOutCandle, { once: true });
        candleBox.addEventListener("touchstart", blowOutCandle, { once: true });
    }

    // ৫. মোমবাতি নেভানোর ফাংশন
    function blowOutCandle() {
        flame.style.transition = "all 0.5s ease";
        flame.style.opacity = "0";
        flame.style.transform = "scale(0) translateY(-20px)";

        setTimeout(() => {
            candleBox.classList.add("hidden");
            birthdayScreen.classList.remove("hidden");
            birthdayScreen.classList.add("active");
            startFinalCelebration();
        }, 1000);
    }

    // ৬. হার্ট রেইন ফাংশন
    function createHeartRain() {
        const container = document.createElement('div');
        container.className = 'heart-container';
        document.body.appendChild(container);

        setInterval(() => {
            const heart = document.createElement('div');
            const icons = ['❤️', '💖', '💗', '💓', '💕'];
            heart.innerHTML = icons[Math.floor(Math.random() * icons.length)];
            heart.className = 'heart-shape';
            
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = Math.random() * 20 + 10 + 'px';
            
            const duration = Math.random() * 3 + 2; 
            heart.style.animationDuration = duration + 's';
            
            const colors = ['#ff4d6d', '#ff758f', '#ff8fa3', '#ffb3c1'];
            heart.style.color = colors[Math.floor(Math.random() * colors.length)];

            container.appendChild(heart);

            setTimeout(() => { heart.remove(); }, duration * 1000);
        }, 300);
    }

    // ৭. ফাইনাল সেলিব্রেশন
    function startFinalCelebration() {
        if(audio) audio.play().catch(e => console.log("Audio blocked"));

        if (window.confetti) {
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        }

        // স্লাইডশো
        let photoIndex = 0;
        const photos = document.querySelectorAll(".gallery-img");
        if(photos.length > 0) {
            photos[0].classList.add("visible-photo");
            setInterval(() => {
                photos[photoIndex].classList.remove("visible-photo");
                photoIndex = (photoIndex + 1) % photos.length;
                photos[photoIndex].classList.add("visible-photo");
            }, 3000);
        }

        // টাইপিং মেসেজ
        const msgEl = document.getElementById("personal-message");
        const text = msgEl.innerText;
        msgEl.innerText = "";
        let i = 0;
        function type() {
            if (i < text.length) {
                msgEl.innerHTML += text.charAt(i++);
                setTimeout(type, 50);
            } else {
                msgEl.classList.add("typed");
            }
        }
        type();
    }

    function switchScreen(from, to) {
        from.classList.remove("active");
        from.classList.add("hidden");
        to.classList.remove("hidden");
        to.classList.add("active");
    }
});