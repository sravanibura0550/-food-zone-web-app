const fill = document.getElementById("loaderFill");

let progress = 0;

const interval = setInterval(() => {

    progress++;

    fill.style.width = progress + "%";

    if (progress >= 100) {

        clearInterval(interval);

        // Fade out animation
        document.body.classList.add("fade-out");

        // Redirect to Login page
        setTimeout(() => {

           window.location.href = "../log/login.html";
        }, 1200);

    }

}, 35);