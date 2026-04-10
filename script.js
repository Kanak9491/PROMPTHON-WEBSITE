document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('vital-slider');
    const sliderVal = document.getElementById('slider-val');
    const clinicalUI = document.getElementById('clinical-ui');
    const burnLayer = document.getElementById('burn-layer');
    const vipUI = document.getElementById('vip-ui');
    const ashContainer = document.querySelector('.falling-ash');
    
    let isTriggered = false;

    // Helper: Dynamic Ash Particles for VIP Phase
    function generateVIPAsh() {
        if (!ashContainer) return;
        for (let i = 0; i < 45; i++) {
            const ash = document.createElement('div');
            ash.classList.add('ash');
            
            // Random properties to simulate embers
            const size = Math.random() * 5 + 2; 
            const left = Math.random() * 100;
            const duration = Math.random() * 6 + 4; // fall duration
            const delay = Math.random() * 6;
            
            ash.style.width = `${size}px`;
            ash.style.height = `${size}px`;
            ash.style.left = `${left}vw`;
            ash.style.animationDuration = `${duration}s`;
            ash.style.animationDelay = `${delay}s`;
            
            ashContainer.appendChild(ash);
        }
    }

    // THE TRIGGER INTERACTION
    slider.addEventListener('input', (e) => {
        if(isTriggered) return;
        
        const value = parseInt(e.target.value);
        sliderVal.innerText = `${(value * 1.5).toFixed(1)} Hz`;
        
        // Intensity mapping as they slide closer to 100%
        if (value > 15 && value < 100) {
            // Apply visual stress to the sterile UI
            const shakeIntensity = value / 15;
            clinicalUI.style.transform = `translate(${Math.random() * shakeIntensity}px, ${Math.random() * shakeIntensity}px)`;
            
            // Distort colors
            clinicalUI.style.filter = `contrast(${1 + value/100}) hue-rotate(${value}deg) saturate(${1 + value/40})`;
            document.body.style.backgroundColor = `rgba(${230 - value}, ${237 - value}, ${242 - value}, 1)`;
            
            // Add severe shaking near the end
            if (value > 75) {
                clinicalUI.classList.add('shaking');
                slider.style.background = `linear-gradient(90deg, #c0392b ${value}%, #bdc3c7 ${value}%)`;
            } else {
                clinicalUI.classList.remove('shaking');
                slider.style.background = "#bdc3c7";
            }
        } else {
            clinicalUI.style.transform = 'translate(0, 0)';
            clinicalUI.style.filter = 'none';
        }

        // TRIGGER THRESHOLD REACHED
        if (value >= 100) {
            isTriggered = true;
            sliderVal.innerText = "ACCESS PROTOCOL INITIATED";
            sliderVal.style.color = "#c0392b";
            slider.disabled = true;
            
            triggerRevealSequence();
        }
    });
    
    // Snap-back mechanic if user abandons the slider halfway
    slider.addEventListener('change', (e) => {
        if(!isTriggered && parseInt(e.target.value) < 100) {
            slider.value = 0;
            sliderVal.innerText = "0.0 Hz";
            slider.style.background = "#bdc3c7";
            
            // Revert FX seamlessly
            clinicalUI.style.transition = 'all 0.5s ease';
            clinicalUI.style.transform = 'translate(0, 0)';
            clinicalUI.style.filter = 'none';
            clinicalUI.classList.remove('shaking');
            document.body.style.backgroundColor = 'var(--clinical-bg)';
            
            setTimeout(() => {
                clinicalUI.style.transition = 'filter 0.5s ease, transform 0.1s';
            }, 500);
        }
    });

    // PHASE 3: THE DRAMATIC REVEAL
    function triggerRevealSequence() {
        // 1. Extreme Glitch Flash
        clinicalUI.style.animation = "glitchShake 0.05s infinite";
        clinicalUI.style.filter = "invert(1) hue-rotate(180deg) contrast(4) blur(1px)";
        document.body.style.backgroundColor = "#c00000";
        
        // 2. The Combustion (Burn starts expanding rapidly)
        setTimeout(() => {
            burnLayer.classList.remove('hidden');
            
            // Force browser reflow to run animation
            void burnLayer.offsetWidth; 
            
            burnLayer.classList.add('burning');
            
            // Prepare VIP Atmosphere
            generateVIPAsh();
            
            // 3. Clinical UI completely destroyed, VIP Dark mode asserts dominance
            setTimeout(() => {
                clinicalUI.classList.add('hidden');
                document.body.style.background = "#000000"; // Deep void
                
                vipUI.classList.remove('hidden');
                vipUI.classList.add('vip-ready');
            }, 1000); // Transitions exactly as the burn radial overtakes viewport
            
            // 4. Remove fire artifacts after DOM completes
            setTimeout(() => {
                burnLayer.style.display = 'none';
            }, 3000);
            
        }, 600); // Give user half a second to process the glitch
    }
});
