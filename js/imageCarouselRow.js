document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('imgCarouselTrack');
    const prevBtn = document.getElementById('imgCarouselPrev');
    const nextBtn = document.getElementById('imgCarouselNext');

    if (!track || !prevBtn || !nextBtn) return;

    // Dynamic Scroll Amount
    const getScrollAmount = () => {
        const card = track.querySelector('.image-card');
        return card ? card.offsetWidth + 24 : 344; 
    };

    prevBtn.addEventListener('click', () => {
        track.scrollBy({
            left: -getScrollAmount(),
            behavior: 'smooth'
        });
    });

    nextBtn.addEventListener('click', () => {
        track.scrollBy({
            left: getScrollAmount(),
            behavior: 'smooth'
        });
    });

    // Optional: Hide/Show arrows based on scroll position
    const updateArrows = () => {
        const scrollLeft = track.scrollLeft;
        const maxScrollLeft = track.scrollWidth - track.clientWidth;

        // Tolerance for calculation errors
        if (scrollLeft <= 5) {
            prevBtn.style.opacity = '0.5';
            prevBtn.style.pointerEvents = 'none';
        } else {
            prevBtn.style.opacity = '1';
            prevBtn.style.pointerEvents = 'auto';
        }

        if (scrollLeft >= maxScrollLeft - 5) {
            nextBtn.style.opacity = '0.5';
            nextBtn.style.pointerEvents = 'none';
        } else {
            nextBtn.style.opacity = '1';
            nextBtn.style.pointerEvents = 'auto';
        }
    };

    track.addEventListener('scroll', updateArrows);
    window.addEventListener('resize', updateArrows); // Check on resize
    
    // Initial check
    updateArrows();
});
