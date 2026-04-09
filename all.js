document.addEventListener('DOMContentLoaded', () => {
    const rsvpBtn = document.getElementById('rsvp-btn');
    
    rsvpBtn.addEventListener('click', () => {
        rsvpBtn.textContent = '✨ 願望成真 ✨';
        rsvpBtn.style.background = 'linear-gradient(45deg, #ffd700, #ff80ab)';
        
        // Fairytale sparkle sound or alert
        setTimeout(() => {
            alert('願每一位嘉賓都能在我們的婚禮中感受到愛與魔法！');
        }, 500);
        
        // Add a "sparkle" animation effect if needed
        createSparkles();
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
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.style.opacity = '1';
                sparkle.style.transform = `translateY(-${Math.random() * 50}px)`;
            }, 10);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }
    }
});