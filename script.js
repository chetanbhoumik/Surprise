const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.getElementById("card");


noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 400 - 100;
    const y = Math.random() * 400 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});


yesBtn.addEventListener("click", () => {
    card.innerHTML = `
        <h1 class="big">Yeahhh, thanks for choosing me laddu!😍</h1>
        <img src="image/kiss.webp" class="valentine-img" alt=" ">
        <h1 class="small">-(you always have to!😁)</h1>
    `;
    startConfetti();
});

function startConfetti() {
    const emojis = ["❤️", "🌸", "😍", "🌸","😍","🌸","🎉"];

    setInterval(() => {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }, 200);
}

