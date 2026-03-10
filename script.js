document.addEventListener("DOMContentLoaded", () => {
    // === Intersection Observer: 捲動進場動畫 ===
    const faders = document.querySelectorAll('.fade-up');

    // 當元素出現在畫面進入 15% 時觸發
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            // 還沒到可視範圍就不做動作
            if (!entry.isIntersecting) {
                return;
            } else {
                // 給定可見 class 以觸發 CSS 動畫
                entry.target.classList.add('visible');
                // 停止觀察該元素（動畫只進場一次）
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
});
