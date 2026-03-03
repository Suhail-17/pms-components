document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('profileTrack');
    const prevBtn = document.getElementById('profilePrevBtn');
    const nextBtn = document.getElementById('profileNextBtn');
    
    if (!track || !prevBtn || !nextBtn) return;

    const scrollAmount = 320; // Approx card width + gap

    // Scroll Functions
    prevBtn.addEventListener('click', () => {
        track.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });

    nextBtn.addEventListener('click', () => {
        track.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    // Validating Arrow Visibility
    function updateArrows() {
        const scrollLeft = track.scrollLeft;
        const maxScrollLeft = track.scrollWidth - track.clientWidth;
        
        // Tolerance of 2px for calc errors
        if (scrollLeft <= 2) {
            prevBtn.classList.add('hidden');
        } else {
            prevBtn.classList.remove('hidden');
        }

        if (scrollLeft >= maxScrollLeft - 2) {
            nextBtn.classList.add('hidden');
        } else {
            nextBtn.classList.remove('hidden');
        }
    }

    // Initial check
    updateArrows();

    // Listen for scroll events
    track.addEventListener('scroll', updateArrows);

    // Update on resize in case container width changes
    window.addEventListener('resize', updateArrows);
});
