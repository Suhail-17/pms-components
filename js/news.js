document.addEventListener('DOMContentLoaded', () => {
    const swiperContainer = document.querySelector('.EventListing_swiper_wrap_swiper__aCDlI');
    const swiper = new Swiper(swiperContainer, {
        slidesPerView: 3,
        spaceBetween: 0,
        centeredSlides: false,
        navigation: {
            nextEl: '.EventListing_btn_next__pO5jg',
            prevEl: '.EventListing_btn_prev__pBK_3',
        },
        breakpoints: {
            576: {
                slidesPerView: 4,
                spaceBetween: 0,
            }
        },
        slideActiveClass: 'swiper-slide-active',
        on: {
            slideChange: function () {
                updateEvents(this);
            },
            click: function (swiper, event) {
                swiper.slideTo(swiper.clickedIndex);
                updateEvents(swiper);
            }
        }
    });

    function updateEvents(swiperInstance) {
        const activeIndex = swiperInstance.activeIndex;
        const slides = swiperContainer.querySelectorAll('.swiper-slide');

        if (!slides[activeIndex]) return;

        const activeSlide = slides[activeIndex];
        const activeDay = activeSlide.getAttribute('data-day');

        const events = document.querySelectorAll('#eventsContainer .EventItem_link_wrapper__jWcqY');

        let matchCount = 0;

        events.forEach(event => {
            const dataDays = event.getAttribute('data-days');
            if (!dataDays) {
                event.classList.add('d-none');
                return;
            }
            const days = dataDays.split(',');
            if (days && days.includes(activeDay)) {
                event.classList.remove('d-none');
                matchCount++;
            } else {
                event.classList.add('d-none');
            }
        });

        // Handle "No events" message
        const eventsContainer = document.getElementById('eventsContainer');
        let noEventsMsg = eventsContainer.querySelector('.no-events-msg');
        
        if (matchCount === 0) {
            if (!noEventsMsg) {
                noEventsMsg = document.createElement('div');
                noEventsMsg.className = 'no-events-msg text-white mt-3';
                noEventsMsg.innerHTML = '<p>No events scheduled for this date.</p>';
                eventsContainer.appendChild(noEventsMsg);
            }
            noEventsMsg.classList.remove('d-none');
        } else {
            if (noEventsMsg) {
                noEventsMsg.classList.add('d-none');
            }
        }
    }

    // Allow time for init
    setTimeout(() => updateEvents(swiper), 100);
});
