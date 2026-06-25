const keyMap = {
    c: "C",
    d: "D",
    e: "E",
    f: "F",
    g: "G",
    a: "A",
    b: "B",

    j: "J",
    k: "K",
    l: "L",
    m: "M",
    n: "N"
};
function playSound(note) {
    const audio = document.getElementById(note);
    if (audio) {
        audio.currentTime = 0;
        audio.play();
    }
    const keys = document.querySelectorAll(".white-key, .black-key");
    keys.forEach(key => {
        if (key.textContent.trim() === note) {
            key.classList.add("active");
        }
    });
}
// Keyboard support
document.addEventListener("keydown", (event) => {
    const note = keyMap[event.key.toLowerCase()];
    if (note) {
        const audio = document.getElementById(note);
        if (audio) {
            audio.currentTime = 0;
            audio.play();
        }
    }
})
// Mouse Click Support
document.querySelectorAll(".white-key, .black-key").forEach(key => {
    key.addEventListener("click", () => {
        const note = key.textContent.trim();
        playSound(note);
    });
});
