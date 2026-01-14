

// Animación al hacer scroll (Intersection Observer)
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        threshold: 0.3
    };

    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-animation');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(animateOnScroll, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.discountimg, .discounttitle, .discountbtn');
    elementsToAnimate.forEach(el => {
        el.classList.add('hide-animation');
        observer.observe(el);
    });
});

