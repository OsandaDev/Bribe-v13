if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js");
    });
}

const logo = document.getElementById("logo-container");

logo.addEventListener("animationend", () => {
    window.location.href = "loading.html";
});