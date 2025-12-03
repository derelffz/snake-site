// Main JavaScript
// Rubric #11: JavaScript usage
// Rubric #15: Date web site was lastly modified

document.addEventListener('DOMContentLoaded', function () {
    // Update Last Modified Date
    const lastModified = document.lastModified;
    const footerDate = document.getElementById('last-modified');
    if (footerDate) {
        footerDate.textContent = `Last Modified: ${lastModified}`;
    }

    // Rubric #11: Audio interaction (Hiss on click)
    const hissSound = new Audio('assets/media/Snake Hiss  Sound Effect.mp3');

    // Select all buttons and links styled as buttons
    const interactiveElements = document.querySelectorAll('button, .btn, input[type="submit"]');

    interactiveElements.forEach(element => {
        element.addEventListener('click', () => {
            // Play sound, resetting it if it's already playing
            hissSound.currentTime = 0;
            hissSound.play().catch(e => console.log("Audio play failed (user interaction required):", e));
        });
    });

    // Rubric #11: Audio interaction (Welcome sound on homepage)
    // Check if we are on the homepage (index.html or root)
    const path = window.location.pathname;
    const isHomePage = path.endsWith('index.html') || path.endsWith('/') || path.endsWith('SnakeWebsite/');

    if (isHomePage) {
        const welcomeSound = new Audio('assets/media/Audi Welcome Sound.mp3');
        // Attempt to play automatically
        const playPromise = welcomeSound.play();

        if (playPromise !== undefined) {
            playPromise.catch(error => {
                // Auto-play was prevented
                console.log("Autoplay prevented. Waiting for user interaction.");
                // Fallback: Play on first click anywhere on the page
                const playOnInteraction = () => {
                    welcomeSound.play();
                    document.removeEventListener('click', playOnInteraction);
                };
                document.addEventListener('click', playOnInteraction);
            });
        }
    }
});

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "block";
        // Play click sound if available
        const hissSound = new Audio('assets/media/Snake Hiss  Sound Effect.mp3');
        hissSound.play().catch(e => { });
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "none";
    }
}

// Close modal when clicking outside of it
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}
