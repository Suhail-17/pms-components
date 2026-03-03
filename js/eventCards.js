document.addEventListener('DOMContentLoaded', () => {
    const slider = document.querySelector('.swiper-wrapper');
    let isDown = false;
    let startX;
    let scrollLeft;

    if (!slider) return;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('active');
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; // Scroll-fast
        slider.scrollLeft = scrollLeft - walk;
    });

    // Touch support for mobile
    slider.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('touchend', () => {
        isDown = false;
    });

    slider.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
    });

    /* Search Functionality */
    const searchInput = document.querySelector('.OurEvents_search_box__jnPYn input');
    const cards = document.querySelectorAll('.swiper-slide');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchText = e.target.value.toLowerCase().trim();

            cards.forEach(card => {
                const title = card.querySelector('.OurEvents_title__UjMEd')?.textContent.toLowerCase() || '';
                const description = card.querySelector('.OurEvents_description__oDP4t')?.textContent.toLowerCase() || '';
                const location = card.querySelector('.OurEvents_location__XA5Kn')?.textContent.toLowerCase() || '';

                if (title.includes(searchText) || description.includes(searchText) || location.includes(searchText)) {
                    card.style.display = ''; // Show matches
                } else {
                    card.style.display = 'none'; // Hide non-matches
                }
            });
        });
    }
});
