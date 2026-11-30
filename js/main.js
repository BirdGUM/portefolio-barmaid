const fond = document.getElementById("fond-cocktails");

if (fond && window.Color4Bg?.ChaosWavesBg) {
    new window.Color4Bg.ChaosWavesBg({
        dom: fond.id,
        colors: [
            "#21121D",
            "#74344E",
            "#C07764",
            "#392033",
            "#965269",
            "#21121D"
        ],
        seed: 42,
        loop: !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });
}