function playVideo(id) {
    const video = document.getElementById(id);

    if (!video) return;

    document.querySelectorAll("video").forEach(v => {
        if (v !== video) {
            v.pause();
            v.currentTime = 0;
        }
    });

    video.play();
    window.addEventListener("beforeunload", () => {

    sessionStorage.removeItem("playMusic");
    sessionStorage.removeItem("musicStart");

});
}