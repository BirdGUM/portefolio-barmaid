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

function initialiserFondCocktails() {
    const conteneur = document.getElementById("fond-cocktails");
    if (!conteneur || !window.Color4Bg?.ChaosWavesBg) return;

    const cocktails = [];

    for (const carte of document.querySelectorAll(".creation[data-palette]")) {
        const palette = carte.dataset.palette.trim().split(/\s+/);
        const valide = palette.length === 6
            && palette.every(couleur => /^#[0-9a-f]{6}$/i.test(couleur));

        if (valide) {
            cocktails.push({ carte, palette });
        } else {
            console.warn("Cette carte doit avoir six couleurs au format #RRGGBB.", carte);
        }
    }

    if (cocktails.length === 0) return;

    const fond = new window.Color4Bg.ChaosWavesBg({
        dom: conteneur.id,
        colors: cocktails[0].palette,
        seed: 42,
        loop: !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });

    function melangerCouleurs(depart, arrivee, progression) {
        let resultat = "#";

        for (const position of [1, 3, 5]) {
            const a = parseInt(depart.slice(position, position + 2), 16);
            const b = parseInt(arrivee.slice(position, position + 2), 16);
            const canal = Math.round(a + (b - a) * progression);
            resultat += canal.toString(16).padStart(2, "0");
        }

        return resultat;
    }

    let miseAJourPrevue = false;

    function actualiserPalette() {
        miseAJourPrevue = false;

        const repere = window.innerHeight / 2;
        let precedent = null;

        for (const { carte, palette } of cocktails) {
            const cadre = carte.getBoundingClientRect();
            if (cadre.height === 0) continue;

            const centre = cadre.top + cadre.height / 2;

            if (centre >= repere) {
                if (!precedent) {
                    fond.colors(palette);
                    return;
                }

                const progression = (repere - precedent.centre) / (centre - precedent.centre);
                const melange = precedent.palette.map((couleur, index) =>
                    melangerCouleurs(couleur, palette[index], progression)
                );

                fond.colors(melange);
                return;
            }

            precedent = { centre, palette };
        }

        if (precedent) fond.colors(precedent.palette);
    }

    function programmerMiseAJour() {
        if (miseAJourPrevue) return;
        miseAJourPrevue = true;
        requestAnimationFrame(actualiserPalette);
    }

    window.addEventListener("scroll", programmerMiseAJour, { passive: true });
    window.addEventListener("resize", programmerMiseAJour);

    const observateur = new ResizeObserver(programmerMiseAJour);
    cocktails.forEach(({ carte }) => observateur.observe(carte));

    actualiserPalette();
}

initialiserFondCocktails();