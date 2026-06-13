let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let lapCount = 1;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function formatTime(time) {
    const ms = Math.floor((time % 1000) / 10);
    const sec = Math.floor((time / 1000) % 60);
    const min = Math.floor((time / (1000 * 60)) % 60);
    const hr = Math.floor((time / (1000 * 60 * 60)));

    return (
        String(hr).padStart(2, "0") + ":" +
        String(min).padStart(2, "0") + ":" +
        String(sec).padStart(2, "0") + "." +
        String(ms).padStart(2, "0")
    );
}

function updateTime() {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
}

document.getElementById("start").addEventListener("click", () => {
    if (!running) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateTime, 10);
        running = true;
    }
});

document.getElementById("pause").addEventListener("click", () => {
    clearInterval(timerInterval);
    running = false;
});

document.getElementById("reset").addEventListener("click", () => {
    clearInterval(timerInterval);
    running = false;
    elapsedTime = 0;
    lapCount = 1;
    display.textContent = "00:00:00.00";
    laps.innerHTML = "";
});

document.getElementById("lap").addEventListener("click", () => {
    if (running) {
        const li = document.createElement("li");
        li.innerHTML = `<strong>Lap ${lapCount}</strong> - ${display.textContent}`;
        laps.prepend(li);
        lapCount++;
    }
});