// Snøfall i bakgrunnen. Krever <canvas id="sno"> på siden.
(function () {
    const c = document.getElementById('sno'), ctx = c.getContext('2d');
    let fnugg = [];
    function storrelse() {
        const dpr = window.devicePixelRatio || 1;
        c.width = innerWidth * dpr; c.height = innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fnugg = Array.from({ length: Math.min(160, Math.round(innerWidth / 8)) }, () => ({
            x: Math.random() * innerWidth, y: Math.random() * innerHeight,
            r: Math.random() * 2 + .8, v: Math.random() * .5 + .3, d: Math.random() * Math.PI * 2
        }));
    }
    function tegn() {
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        ctx.fillStyle = 'rgba(255,255,255,.75)';
        for (const f of fnugg) {
            f.y += f.v; f.d += .01; f.x += Math.sin(f.d) * .3;
            if (f.y > innerHeight) { f.y = -5; f.x = Math.random() * innerWidth; }
            ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
        }
        requestAnimationFrame(tegn);
    }
    addEventListener('resize', storrelse);
    storrelse(); tegn();
})();
