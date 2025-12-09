// ------------------------
// CUSTOM PROMPT
// ------------------------
function customPrompt(message, callback) {
    document.getElementById("promptTitle").innerText = message;
    const overlay = document.getElementById("fancyPromptOverlay");
    const input = document.getElementById("promptInput");

    overlay.style.display = "flex";
    input.value = "";
    input.focus();

    document.getElementById("promptOk").onclick = () => {
        const value = input.value.trim();
        overlay.style.display = "none";
        callback(value || null);
    };

    document.getElementById("promptCancel").onclick = () => {
        overlay.style.display = "none";
        callback(null);
    };
}

// ------------------------
// MAGIC 8 BALL
// ------------------------
function shakeMagic8Ball() {
    customPrompt("What is your question for the Magic 8 Ball?", (question) => {
        if (!question) {
            document.getElementById("response-text").innerText = "Please ask a valid question!";
            document.getElementById("response-text").className = "lead text-warning";
            document.getElementById("response-img").src = "unHappyFace.jpg";
            return;
        }

        runMagic8BallLogic();
    });
}

function runMagic8BallLogic() {
    const img = document.getElementById("response-img");
    const text = document.getElementById("response-text");

    img.classList.remove("shake");
    text.classList.remove("show-text");
    void img.offsetWidth; // restart animation

    img.classList.add("shake");

    const answers = [
        { msg: "Mhmmmmm", img: "yes-image.jpg", color: "text-success" },
        { msg: "Just stop", img: "no-image.gif", color: "text-danger" },
        { msg: "Wouldn't you like to know?", img: "would-image.png", color: "text-warning" },
        { msg: "Error 404: Answer not found", img: "error-image.png", color: "text-warning" },
        { msg: "I'm too old for this sh!t", img: "old-image.jpg", color: "text-danger" },
        { msg: "Play stupid games, win stupid prizes", img: "game-image.jpg", color: "text-danger" },
        { msg: "Only if pigs fly first!", img: "pig-image.jpg", color: "text-success" },
        { msg: "Ask me if I care", img: "ask-image.jpg", color: "text-warning" },
    ];

    const a = answers[Math.floor(Math.random() * answers.length)];

    text.innerText = a.msg;
    text.className = `display-6 fw-bold text-center ${a.color} show-text`;
    img.src = a.img;

    document.querySelector('.burst-wrapper').classList.add('burst-active');
    setTimeout(() => {
        document.querySelector('.burst-wrapper').classList.remove('burst-active');
    }, 600);
}
