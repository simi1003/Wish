// Create snowfall
function createSnowfall() {
    const snowfall = document.querySelector('.snowfall');
    const snowflakeCount = 80;
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        
        // Random size
        const size = Math.random() * 6 + 4;
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        
        // Random position
        snowflake.style.left = `${Math.random() * 100}vw`;
        
        // Random animation
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        snowflake.style.animation = `
            fall ${duration}s linear ${delay}s infinite,
            sway ${Math.random() * 5 + 3}s ease-in-out ${delay}s infinite alternate
        `;
        
        snowfall.appendChild(snowflake);
    }
    
    // Add animations to style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(360deg);
            }
        }
        @keyframes sway {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(20px); }
        }
    `;
    document.head.appendChild(style);
}

// Open envelope
function openEnvelope() {
    const envelope = document.querySelector('.envelope-front');
    const letter = document.getElementById('letter');
    const audio = document.getElementById('openSound');
    
    // Play sound
    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(e => console.log("Audio error:", e));
    }
    
    // Hide envelope front
    envelope.style.opacity = '0';
    envelope.style.transform = 'translateY(-20px)';
    
    // Show letter
    letter.classList.add('open');
    
    // Create gentle confetti
    createGentleConfetti();
    
    // Remove click event
    envelope.style.pointerEvents = 'none';
    
    // Hide instructions
    document.querySelector('.instructions').style.opacity = '0';
}

// Create gentle confetti (like snow spray)
function createGentleConfetti() {
    const colors = ['#ff9a9e', '#fad0c4', '#a1c4fd', '#ffd1ff', '#c2e9fb'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.zIndex = '5';
        confetti.style.opacity = '0.7';
        confetti.style.boxShadow = '0 0 8px currentColor';
        document.body.appendChild(confetti);
        
        // Animate
        const anim = confetti.animate([
            { 
                transform: 'translateY(0) rotate(0deg)', 
                opacity: 0.8 
            },
            { 
                transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, 
                opacity: 0 
            }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
            delay: Math.random() * 500
        });
        
        anim.onfinish = () => confetti.remove();
    }// Create snowfall
function createSnowfall() {
    const snowfall = document.querySelector('.snowfall');
    const snowflakeCount = 80;
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        
        // Random size
        const size = Math.random() * 6 + 4;
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        
        // Random position
        snowflake.style.left = `${Math.random() * 100}vw`;
        
        // Random animation
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        snowflake.style.animation = `
            fall ${duration}s linear ${delay}s infinite,
            sway ${Math.random() * 5 + 3}s ease-in-out ${delay}s infinite alternate
        `;
        
        snowfall.appendChild(snowflake);
    }
    
    // Add animations to style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(360deg);
            }
        }
        @keyframes sway {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(20px); }
        }
    `;
    document.head.appendChild(style);
}

// Open envelope
function openEnvelope() {
    const envelope = document.querySelector('.envelope-front');
    const letter = document.getElementById('letter');
    const audio = document.getElementById('openSound');
    
    // Play sound
    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(e => console.log("Audio error:", e));
    }
    
    // Hide envelope front
    envelope.style.opacity = '0';
    envelope.style.transform = 'translateY(-20px)';
    
    // Show letter
    letter.classList.add('open');
    
    // Create gentle confetti
    createGentleConfetti();
    
    // Remove click event
    envelope.style.pointerEvents = 'none';
    
    // Hide instructions
    document.querySelector('.instructions').style.opacity = '0';
}

// Create gentle confetti (like snow spray)
function createGentleConfetti() {
    const colors = ['#ff9a9e', '#fad0c4', '#a1c4fd', '#ffd1ff', '#c2e9fb'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.zIndex = '5';
        confetti.style.opacity = '0.7';
        confetti.style.boxShadow = '0 0 8px currentColor';
        document.body.appendChild(confetti);
        
        // Animate
        const anim = confetti.animate([
            { 
                transform: 'translateY(0) rotate(0deg)', 
                opacity: 0.8 
            },
            { 
                transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, 
                opacity: 0 
            }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
            delay: Math.random() * 500
        });
        
        anim.onfinish = () => confetti.remove();
    }
}

// Initialize
window.addEventListener('load', () => {
    createSnowfall();
    
    // Add fade-in animation
    document.querySelector('.container').style.animation = 'fadeIn 1s ease';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
    
    console.log('✨ Elegant Best Wishes Card Ready!');
});
}

// Initialize
window.addEventListener('load', () => {
    createSnowfall();
    
    // Add fade-in animation
    document.querySelector('.container').style.animation = 'fadeIn 1s ease';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
    
    console.log('✨ Elegant Best Wishes Card Ready!');
});