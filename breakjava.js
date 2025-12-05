let breakTime = 10 * 60; // 10 minutes

function startBreakTimer() {
    const interval = setInterval(() => {

        let minutes = Math.floor(breakTime / 60);
        let seconds = breakTime % 60;
        if (seconds < 10) seconds = "0" + seconds;

        document.getElementById("break-timer").innerText = `${minutes}:${seconds}`;
        breakTime--;

        if (breakTime < 0) {
            clearInterval(interval);
            // Redirect when break ends
            window.location.href = "mat section.html";
        }

    }, 1000);
}

window.onload = startBreakTimer;
