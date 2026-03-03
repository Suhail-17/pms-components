document.addEventListener("DOMContentLoaded", () => {
    const toolbar = document.getElementById("toolbar");
    const shape = document.getElementById("activeShape");
    const items = document.querySelectorAll(".ToolbarNew_btn_wrap__DY5dP");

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
});
