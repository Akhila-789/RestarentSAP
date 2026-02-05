const messages = [
    "I love you so much ❤️",
    "You mean the world to me 🌍",
    "Forever with you 💕",
    "My heart beats for you 💓",
    "You are my everything 😘"
];

function showLove() {
    const text = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById("loveText").innerText = text;
    createHeart();
}

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}
