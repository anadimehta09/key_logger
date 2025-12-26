const logDiv = document.getElementById("log");
const stateDiv = document.getElementById("state");
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");

startBtn.addEventListener("click", () => {
    document.addEventListener('keydown', handledown);
    document.addEventListener('keyup', handleup);

    // Disable start button and enable stop button
    startBtn.disabled = true;
    stopBtn.disabled = false;

    // Visual feedback
    startBtn.style.backgroundColor = "#666"; // Darken the Start button
    stopBtn.style.backgroundColor = "#ffa500"; // Highlight the Stop button
});

stopBtn.addEventListener("click", () => {
    document.removeEventListener('keydown', handledown);
    document.removeEventListener('keyup', handleup);

    logDiv.textContent = " ";
    stateDiv.textContent = " ";

    // Disable stop button and enable start button
    stopBtn.disabled = true;
    startBtn.disabled = false;

    // Visual feedback reset
    startBtn.style.backgroundColor = "#ffa500"; // Reset Start button color
    stopBtn.style.backgroundColor = "#666"; // Darken Stop button
});

function handledown(e) {
    e.preventDefault(); 
    logDiv.textContent = `Key "${e.key}" is pressed down`;
    stateDiv.textContent = "Key is down";
}

function handleup(e) {
     e.preventDefault(); 
    logDiv.textContent = `Key "${e.key}" is pressed up`;
    stateDiv.textContent = "Key is up";
}
