let seconds = 30;

const timer = setInterval(function () {
    console.log(seconds);
    seconds--;

    if (seconds < 0) {
        console.log("Time's up! Pass your papers!");
        clearInterval(timer);
    }
}, 100);