document.addEventListener("DOMContentLoaded", () => {
    const toolbar = document.getElementById("toolbar");
    const shape = document.getElementById("activeShape");
    const items = document.querySelectorAll(".ToolbarNew_btn_wrap__DY5dP");
    const toggleBtn = document.getElementById("toolbarToggle");

    // Set initial position to the first item
    function setPosition(item) {
        const top = item.offsetTop;
        const color = item.getAttribute("data-color");
        
        shape.style.top = `${top}px`;
        shape.style.backgroundColor = color;
    }

    // Initialize on the first item
    // Use slight delay to ensure layout is stable
    setTimeout(() => {
        if (items.length > 0) {
        setPosition(items[0]);
        }
    }, 50);

    items.forEach((item) => {
        item.addEventListener("mouseenter", () => {
            setPosition(item);
        });
    });
    
    toolbar.addEventListener("mouseleave", () => {
        if (items.length > 0) {
            setPosition(items[0]);
        }
    });
    
    // Handle Resize to keep alignment
    window.addEventListener('resize', () => {
        // Re-calculate if needed, though offsetTop assumes relative to container
        // and container size is fixed, so mostly fine.
        // However, if layout shifts, re-setting position of ACTIVE item (or default) is good.
        // Since we don't track active state explicitly in a var, we could just reset to top or do nothing.
        // Resetting to top for simplicity if user resizes:
        if (items.length > 0) setPosition(items[0]);
    });

    // State to track toolbar visibility and animations
    let isVisible = true;
    let isAnimating = false;
    let isManuallyToggled = false;

    if (toggleBtn) {
        toggleBtn.classList.add('show-close');
    }

    function showToolbar() {
        if (isVisible || isAnimating) return;
        isVisible = true;
        isAnimating = true;

        if (toggleBtn) {
            toggleBtn.classList.add('show-close');
            toggleBtn.classList.remove('show-arrows');
        }

        // Prepare items for animation: hidden and translated UP (coming from button)
        items.forEach((item) => {
            item.style.transition = 'none';
            item.style.opacity = '0';
            item.style.transform = 'translateY(-20px)';
            item.style.backgroundColor = 'rgba(128, 128, 128, 0.5)';
            item.style.borderRadius = '50%';
        });
        shape.style.transition = 'none';
        shape.style.opacity = '0';

        // Setup container without background initially
        toolbar.style.transition = 'none';
        toolbar.style.opacity = '1';
        toolbar.style.backgroundColor = 'transparent';
        toolbar.style.boxShadow = 'none';
        toolbar.style.pointerEvents = 'auto';
        toolbar.style.visibility = 'visible';

        // Trigger reflow to apply the initial state
        void toolbar.offsetWidth;

        // 1. Animate each item in sequence FIRST
        setTimeout(() => {
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.transition = 'opacity 0.2s ease, transform 0.2s ease, background-color 0.2s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                    item.style.backgroundColor = 'transparent';
                }, index * 60);
            });

            // Show the active shape bubble after items
            setTimeout(() => {
                shape.style.transition = 'top 0.2s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.2s ease, opacity 0.2s ease';
                shape.style.opacity = '1';
            }, items.length * 60);

            // 2. Fade the black outer div in AFTER icons (reduced delay)
            setTimeout(() => {
                toolbar.style.transition = 'background-color 0.2s ease, box-shadow 0.2s ease';
                toolbar.style.backgroundColor = ''; // Restores CSS value
                toolbar.style.boxShadow = '';       // Restores CSS value
                
                isAnimating = false;

                // Strip inline transitions after animation completes allowing natural hover
                setTimeout(() => {
                    items.forEach(item => {
                        item.style.transition = '';
                        item.style.backgroundColor = '';
                    });
                    shape.style.transition = 'top 0.2s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.2s ease';
                    toolbar.style.transition = '';
                }, 200);
            }, (items.length * 60) + 50);
        }, 20);
    }

    function hideToolbar() {
        if (!isVisible || isAnimating) return;
        isVisible = false;
        isAnimating = true;

        if (toggleBtn) {
            toggleBtn.classList.remove('show-close');
            toggleBtn.classList.add('show-arrows');
        }

        // 1. Fade out the black outer div FIRST
        toolbar.style.transition = 'background-color 0.2s ease, box-shadow 0.2s ease';
        toolbar.style.backgroundColor = 'transparent';
        toolbar.style.boxShadow = 'none';

        // Wait a reduced time for background to fade out
        setTimeout(() => {
            // 2. Staggered fade out in reverse order for icons
            const reversedItems = Array.from(items).reverse();
            reversedItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.transition = 'opacity 0.2s ease, transform 0.2s ease, background-color 0.2s ease';
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(-20px)'; // Slide UP to button
                    item.style.backgroundColor = 'rgba(128, 128, 128, 0.5)';
                }, index * 60);
            });

            shape.style.transition = 'opacity 0.2s ease';
            shape.style.opacity = '0';

            // Clean up and mark animation complete
            setTimeout(() => {
                toolbar.style.pointerEvents = 'none';
                if (!isVisible) {
                    toolbar.style.visibility = 'hidden';
                }
                isAnimating = false;

                // Clear inline animation styles
                items.forEach(item => {
                    item.style.transition = '';
                    item.style.opacity = '';
                    item.style.transform = '';
                    item.style.backgroundColor = '';
                });
                shape.style.transition = 'top 0.2s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.2s ease';
                shape.style.opacity = '';
            }, (reversedItems.length * 60) + 150);
        }, 150);
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            if (isAnimating) return; 
            isManuallyToggled = true;
            
            if (isVisible) {
                hideToolbar();
            } else {
                showToolbar();
            }
        });
    }

    // Handle Scroll
    window.addEventListener('scroll', () => {
        const y = window.scrollY;

        // Toggle button visibility based on natural state
        if (toggleBtn) {
            if (y < 100 && isVisible && !isManuallyToggled) {
                toggleBtn.style.opacity = '0';
                toggleBtn.style.pointerEvents = 'none';
            } else {
                toggleBtn.style.opacity = '1';
                toggleBtn.style.pointerEvents = 'auto';
            }
        }

        // If returned to top, clear manual toggle state so it runs naturally
        if (y < 100 && isManuallyToggled) {
            isManuallyToggled = false;
            if (toggleBtn && isVisible) {
                toggleBtn.style.opacity = '0';
                toggleBtn.style.pointerEvents = 'none';
            }
        }

        if (isManuallyToggled) return;

        if (y >= 100 && isVisible) {
            hideToolbar();
        } else if (y < 100 && !isVisible) {
            showToolbar();
        }
    });

    // Initialize the correct scroll state on load
    window.dispatchEvent(new Event('scroll'));
});
