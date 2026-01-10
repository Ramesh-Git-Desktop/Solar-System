function createStar() {
    const body = document.body;

    for (let i = 0; i < 800; i++) {
        const star = document.createElement("div");
        star.className = "star";

        const size = Math.random() * 2 + 1;
        star.style.width = size + "px";
        star.style.height = size + "px";
        star.style.top = Math.random() * 100 + "vh";
        star.style.left = Math.random() * 100 + "vw";

        body.appendChild(star);
    }
}

createStar();
