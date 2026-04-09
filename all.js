document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.getElementById('invitation-trigger');
    const closeBtn = document.getElementById('close-card-btn');
    const envelopeContainer = document.getElementById('envelope-container');
    const mainCard = document.getElementById('main-card');
    const rsvpBtn = document.getElementById('rsvp-btn');
    
    // Open Card
    trigger.addEventListener('click', () => {
        envelopeContainer.style.opacity = '0';
        envelopeContainer.style.pointerEvents = 'none';
        
        setTimeout(() => {
            envelopeContainer.style.display = 'none';
            mainCard.style.display = 'block';
            createSparkles();
        }, 300);
    });

    // Close Card
    closeBtn.addEventListener('click', () => {
        mainCard.style.animation = 'cardClose 0.5s ease forwards';
        
        setTimeout(() => {
            mainCard.style.display = 'none';
            mainCard.style.animation = ''; // Reset animation
            envelopeContainer.style.display = 'block';
            setTimeout(() => {
                envelopeContainer.style.opacity = '1';
                envelopeContainer.style.pointerEvents = 'auto';
            }, 10);
        }, 500);
    });

    // RSVP Logic
    rsvpBtn.addEventListener('click', () => {
        rsvpBtn.textContent = '✨ 期待您的光臨 ✨';
        alert('願每一位嘉賓都能在我們的婚禮中感受到愛與魔法！');
    });

    function createSparkles() {
        for (let i = 0; i < 20; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerText = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * 100 + 'vw';
            sparkle.style.top = Math.random() * 100 + 'vh';
            sparkle.style.fontSize = Math.random() * 20 + 10 + 'px';
            sparkle.style.opacity = '0';
            sparkle.style.transition = 'all 1s ease';
            sparkle.style.zIndex = '9999';
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.style.opacity = '1';
                sparkle.style.transform = `translateY(-${Math.random() * 100}px)`;
            }, 10);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }
    }
});